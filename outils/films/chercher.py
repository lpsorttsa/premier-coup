"""Cherche une fin de film : des parties plausibles qui finissent par un vrai mat, et qui racontent la bonne idée.

L'adversaire joue des coups humains (parmi les six meilleurs, sans gaffe énorme), l'élève joue les meilleurs coups.
Usage : .venv/bin/python outils/films/chercher.py w|b "e4 c6 d4 d5 e5 Bf5" CRITERE SECONDES DEMI_COUPS_MAX
CRITERE : mate=c8 (la pièce partie de c8 donne le mat) ; aide=c8 (elle garde une case de fuite, le mat ou la case du mat) ;
case=f7 (le mat se donne là) ; coup=Nc2+ (pas de mat : on s'arrête quand l'élève joue ce coup, `x` compris, et gagne) ; prise=d4 (l'élève a pris là) ; tout. Plusieurs critères séparés par des virgules : tous vrais.
Sort les plus plausibles d'abord : [pire coup de l'adversaire, total] puis les coups.
"""
import math, os, random, shutil, sys, time
from multiprocessing import Pool
import chess, chess.engine

FAUTE = int(os.environ.get("FAUTE", 260))  # la pire erreur permise à l'adversaire, en centipions
MOTEUR = shutil.which("stockfish") or "/opt/homebrew/bin/stockfish"


def convient(b0, coups, criteres):
    """Rejoue la partie en suivant l'origine de chaque pièce."""
    b, ou = chess.Board(), {s: s for s in chess.SQUARES}
    prises = set()
    camp = coups_camp
    for m in coups:
        if b.turn == camp and b.is_capture(m):
            prises.add(m.to_square)
        if b.is_castling(m):
            r = chess.square_rank(m.from_square)
            de, a = ((7, 5) if chess.square_file(m.to_square) == 6 else (0, 3))
            ou[chess.square(a, r)] = ou[chess.square(de, r)]
        ou[m.to_square] = ou[m.from_square]
        b.push(m)
    fin, roi = coups[-1].to_square, b.king(not camp)
    for c in criteres:
        k, _, v = c.partition("=")
        q = chess.parse_square(v) if v else None
        if k == "mate" and ou[fin] != q: return False
        if k == "case" and fin != q: return False
        if k == "prise" and q not in prises: return False
        if k == "aide":
            zone = set(chess.SquareSet(chess.BB_KING_ATTACKS[roi])) | {roi, fin}
            if not any(b.piece_at(s) and b.color_at(s) == camp and ou.get(s) == q and zone & set(b.attacks(s)) for s in chess.SQUARES): return False
    return True


def jouer(a):
    graine, camp, debut, criteres, maxi = a
    global coups_camp
    coups_camp = camp
    al, b = random.Random(graine), chess.Board()
    for s in debut.split():
        b.push_san(s)
    e = chess.engine.SimpleEngine.popen_uci(MOTEUR)
    pertes, fini = [], False
    arret = [c[5:] for c in criteres if c.startswith("coup=")]
    criteres = [c for c in criteres if not c.startswith("coup=")]
    try:
        e.configure({"Threads": 1, "Hash": 16})
        while not fini and not b.is_game_over() and len(b.move_stack) < maxi:
            eleve = b.turn == camp
            r = e.analyse(b, chess.engine.Limit(depth=11 if eleve else 8), multipv=3 if eleve else 8)
            v = [(x["pv"][0], x["score"].pov(b.turn).score(mate_score=10000)) for x in r]
            top = v[0][1]
            if eleve:
                if top < -60: return None
                bons = [m for m, s in v if top - s <= (25 if top < 500 else 0)]
                m = al.choice(bons)
                fini = top >= 250 and b.san(m).replace("x", "") in arret
                b.push(m)
            else:
                ok = [(m, min(top, 0) - min(s, 0) if top > 0 else top - s) for m, s in v if top - s <= FAUTE or top < -700]
                m, p = al.choices(ok, [math.exp(-min(x, FAUTE) / (FAUTE / 2.9)) for _, x in ok])[0]
                pertes.append(p if top > -500 else 0)
                b.push(m)
    finally:
        e.quit()
    if arret and fini: pass
    elif arret or not b.is_checkmate() or b.turn == camp or not convient(None, b.move_stack, criteres):
        return None
    c, s = chess.Board(), []
    for m in b.move_stack:
        s.append(c.san(m)); c.push(m)
    return max(pertes), sum(pertes), " ".join(s)


if __name__ == "__main__":
    camp, debut, criteres, duree, maxi = chess.WHITE if sys.argv[1] == "w" else chess.BLACK, sys.argv[2], [c for c in sys.argv[3].split(",") if c != "tout"], int(sys.argv[4]), int(sys.argv[5])
    os.nice(10)
    vus = set()
    n, stop = 0, time.time() + duree
    with Pool(int(os.environ.get("PROCS", 2))) as p:
        for r in p.imap_unordered(jouer, ((random.randrange(1 << 30), camp, debut, criteres, maxi) for _ in range(5000))):
            n += 1
            if r: vus.add(r)
            if time.time() > stop: break
        p.terminate()
    print(f"{n} parties, {len(vus)} retenues")
    for pire, total, s in sorted(vus, key=lambda r: (r[0] + 12 * len(r[2].split()), r[1]))[:14]:
        print(f"[{pire}, {total}] {len(s.split())} : {s}")
