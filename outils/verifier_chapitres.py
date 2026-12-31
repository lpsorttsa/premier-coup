"""Juge chaque coup des leçons avec Stockfish et écrit tests/chapitres-juges.json.

Usage : npm run verifier  (exporter.ts écrit d'abord chapitres.json)
Coup de l'élève : perd 40 centipions ou moins contre le meilleur. Coup du piège : en perd au moins 60.
"""
import json, os, sys
from multiprocessing import Pool
from pathlib import Path
import chess, chess.engine
from verifier import CACHE, PROFOND, MAX_IDEE, analyser, depuis_cache

SORTIE = Path(__file__).parent.parent / "tests/chapitres-juges.json"
MIN_PIEGE = 60


def position(suite):
    b = chess.Board()
    for san in suite.split():
        b.push_san(san)
    return b


def juger(x):
    ch, genre, fen, san = x
    b = chess.Board(fen)
    coup = b.parse_san(san)
    signe = 1 if b.turn else -1

    def calcul(m):
        tous = analyser(m, b, 14, list(b.legal_moves))
        tetes = [chess.Move.from_uci(u) for u in sorted(tous, key=lambda u: -signe * tous[u][0])[:4]]
        return analyser(m, b, PROFOND, list({*tetes, coup}))
    juste = depuis_cache(["lecon", PROFOND, fen, san], calcul)
    meilleur = max(juste, key=lambda u: signe * juste[u][0])
    cp = juste[coup.uci()][0]
    return ch, genre, fen, san, cp, signe * (juste[meilleur][0] - cp), b.san(chess.Move.from_uci(meilleur))


if __name__ == "__main__":
    os.nice(10)
    a_juger = []
    for c in json.loads((CACHE / "chapitres.json").read_text()):
        b = position(c["avant"])
        if c.get("noir"):
            a_juger.append((c["id"], "noir", b.fen(), c["noir"])); b.push_san(c["noir"])
        for k in c["coups"]:
            a_juger.append((c["id"], "blanc", b.fen(), k["san"])); b.push_san(k["san"])
            if k.get("noir"):
                a_juger.append((c["id"], "noir", b.fen(), k["noir"])); b.push_san(k["noir"])
        if e := c.get("epilogue"):
            b = position(e["avant"])
            for san in e["coups"]:
                a_juger.append((c["id"], "noir" if not b.turn else "piege" if e.get("piege") else "blanc", b.fen(), san)); b.push_san(san)
    # Une position revient dans plusieurs leçons : on ne la calcule qu'une fois.
    juges, fautes, a_juger = {}, 0, list({(x[2], x[3]): x for x in a_juger}.values())
    with Pool(6) as p:
        for ch, genre, fen, san, cp, perte, meilleur in p.imap(juger, a_juger):
            faute = (genre == "blanc" and perte > MAX_IDEE) or (genre == "piege" and perte < MIN_PIEGE)
            fautes += faute
            if faute or genre != "blanc" or "-v" in sys.argv:
                print(f"{'FAUTE ' if faute else ''}{ch:9} {genre:6} {san:6} {cp:+6} perte {perte:5}  (meilleur {meilleur})")
            if genre != "noir":
                juges[f"{fen} {san}"] = perte
    if fautes:
        sys.exit(f"{fautes} faute(s) : rien n'est écrit.")
    SORTIE.write_text(json.dumps(juges, indent=0))
    print(f"{len(juges)} coups de leçon vérifiés.")
