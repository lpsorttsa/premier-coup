"""Juge les films avec Stockfish : le camp de l'élève ne joue aucun coup faible, et un « Mat. » en est un vrai.

Les coups sont lus dans src/intro/films/*.ts (`san: '…'`), dans l'ordre. `risques: ['Nxf7']` laisse passer un coup risqué, que le film annonce. Sort en erreur si un coup est illégal
ou s'il perd plus de 60 centipions contre le meilleur alors que la position n'est pas déjà gagnée.
"""
import re, shutil, sys
from multiprocessing import Pool
from pathlib import Path
import chess, chess.engine

FILMS = Path(__file__).parent.parent / "src/intro/films"
MOTEUR = shutil.which("stockfish") or "/opt/homebrew/bin/stockfish"
PROFONDEUR, MAX, GAGNANT = 18, 60, 250


def juger(q):
    fen, uci = q
    b, e = chess.Board(fen), chess.engine.SimpleEngine.popen_uci(MOTEUR)
    try:
        e.configure({"Threads": 1, "Hash": 64})
        lim, coup = chess.engine.Limit(depth=PROFONDEUR), chess.Move.from_uci(uci)
        v = lambda i: i["score"].pov(b.turn).score(mate_score=10000)
        m, j = e.analyse(b, lim), e.analyse(b, lim, root_moves=[coup])
        return b.san(coup), b.san(m["pv"][0]), v(m), v(j)
    finally:
        e.quit()


if __name__ == "__main__":
    mauvais = 0
    for f in sorted(FILMS.glob("*.ts")):
        s = f.read_text()
        coups = re.findall(r"san: '([^']+)'", s)
        if not coups:
            continue
        b, travail = chess.Board(), []
        for san in coups:
            m = b.parse_san(san)
            travail.append((b.fen(), m.uci(), b.turn))
            b.push(m)
        r = re.search(r"risques: \[([^\]]*)\]", s)
        risques = re.findall(r"'([^']+)'", r[1]) if r else []
        gagnant = chess.BLACK if re.search(r"camp: 'b'", s) else chess.WHITE
        if "'Mat.'" in s and not b.is_checkmate():
            print(f"{f.name} : écrit « Mat. » sans mat"); mauvais += 1
        with Pool(6) as p:
            for san, mieux, vm, vj in p.imap(juger, [(fen, u) for fen, u, t in travail if t == gagnant]):
                ok = vm - vj <= MAX or vj >= GAGNANT or san in risques
                mauvais += not ok
                print(f"  {san:7} {vj:+6} (mieux : {mieux} {vm:+}){'' if ok else '  <-- FAIBLE'}")
        print(f"{f.name} : {len(coups)} demi-coups, mat : {b.is_checkmate()}")
    sys.exit(1 if mauvais else 0)
