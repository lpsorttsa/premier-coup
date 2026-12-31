"""Juge chaque coup des leçons avec Stockfish et écrit tests/juges/<opening>.json.

Usage : npm run verifier  (exporter.ts écrit d'abord outils/.cache/<opening>.json)
Un seul opening : .venv/bin/python outils/verifier_chapitres.py caro-kann [-v]
Coup de l'élève : perd 40 centipions ou moins contre le meilleur. Coup du piège : en perd au moins 60.
Un sacrifice assumé (`risque`) est montré, sans limite. Le coup qui donne son nom à l'ouverture (`signature`) perd 100 au plus.
"""
import json, os, sys
from multiprocessing import Pool
from pathlib import Path
import chess, chess.engine
from verifier import CACHE, PROFOND, MAX_IDEE, MAX_SIGNATURE, analyser, depuis_cache, openings

SORTIE = Path(__file__).parent.parent / "tests/juges"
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


def verifier(opening, groupe):
    a_juger = []
    for c in json.loads((CACHE / f"{opening}.json").read_text())["chapitres"]:
        b = position(c["avant"])
        if c.get("reponse"):
            a_juger.append((c["id"], "adverse", b.fen(), c["reponse"])); b.push_san(c["reponse"])
        camp = b.turn
        for k in c["coups"]:
            a_juger.append((c["id"], "risque" if k.get("risque") else "nom" if k.get("signature") else "eleve", b.fen(), k["san"])); b.push_san(k["san"])
            if k.get("reponse"):
                a_juger.append((c["id"], "adverse", b.fen(), k["reponse"])); b.push_san(k["reponse"])
        if e := c.get("epilogue"):
            b = position(e["avant"])
            for san in e["coups"]:
                a_juger.append((c["id"], "adverse" if b.turn != camp else "piege" if e.get("piege") else "eleve", b.fen(), san)); b.push_san(san)
    # Une position revient dans plusieurs leçons : on ne la calcule qu'une fois.
    juges, fautes, a_juger = {}, 0, list({(x[2], x[3]): x for x in a_juger}.values())
    for ch, genre, fen, san, cp, perte, meilleur in groupe.imap(juger, a_juger):
        faute = (genre == "eleve" and perte > MAX_IDEE) or (genre == "nom" and perte > MAX_SIGNATURE) or (genre == "piege" and perte < MIN_PIEGE)
        fautes += faute
        if faute or genre != "eleve" or "-v" in sys.argv:
            print(f"{'FAUTE ' if faute else ''}{ch:9} {genre:7} {san:6} {cp:+6} perte {perte:5}  (meilleur {meilleur})")
        if genre != "adverse":
            juges[f"{fen} {san}"] = perte
    if fautes:
        print(f"{opening} : {fautes} faute(s), rien n'est écrit.")
    else:
        SORTIE.mkdir(exist_ok=True)
        (SORTIE / f"{opening}.json").write_text(json.dumps(juges, indent=0))
        print(f"{opening} : {len(juges)} coups de leçon vérifiés.")
    return fautes


if __name__ == "__main__":
    os.nice(10)
    with Pool(6) as groupe:
        sys.exit(1 if sum([verifier(o, groupe) for o in openings()]) else 0)
