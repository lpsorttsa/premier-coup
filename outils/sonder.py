"""Pour choisir les coups d'une leçon. Une ligne par suite de coups (SAN anglais), sur l'entrée standard.

  position   `e4 c6 d4 d5`          les meilleurs coups de la position, et leur perte
  suite      `> w e4 c6 d4 d5`      chaque coup d'un camp (w ou b), avec sa perte contre le meilleur
Chiffres en centipions, vus du camp qui joue. Un coup du plan perd 40 ou moins ; un piège, 60 ou plus.
`-p 18` règle la profondeur (16 par défaut), `-n 8` le nombre de coups montrés, `-j 4` le nombre de positions à la fois.
"""
import os, sys
from multiprocessing import Pool
import chess, chess.engine
from verifier import moteur_libre


def option(nom, defaut):
    return int(sys.argv[sys.argv.index(nom) + 1]) if nom in sys.argv else defaut


PROF, N = option("-p", 16), option("-n", 7)


def sonder(ligne):
    ligne = ligne.strip()
    camp = {"w": True, "b": False}.get(ligne[2]) if ligne.startswith(">") else None
    b, sortie = chess.Board(), []
    try:
        with moteur_libre() as e:
            v = lambda i: i["score"].pov(b.turn).score(mate_score=10000)
            lim = chess.engine.Limit(depth=PROF)
            for san in (ligne[3:] if camp is not None else ligne).split():
                if camp is not None and b.turn == camp:
                    m = b.parse_san(san)
                    tete, lui = e.analyse(b, lim), e.analyse(b, lim, root_moves=[m])
                    perte = v(tete) - v(lui)
                    sortie.append(f"{san}({v(lui):+}{f' PERD {perte}, mieux {b.san(tete['pv'][0])}' if perte > 25 else ''})")
                b.push_san(san)
            if camp is None:
                r = e.analyse(b, lim, multipv=N)
                for i in r:
                    c = b.copy(stack=False); suite = []
                    for m in i["pv"][:4]:
                        suite.append(c.san(m)); c.push(m)
                    sortie.append(f"\n   {v(i):+5} {' '.join(suite)}")
    except Exception as x:
        sortie.append(f" ERREUR {x}")
    return f"{ligne}\n  {' '.join(sortie)}"


if __name__ == "__main__":
    os.nice(10)
    with Pool(option("-j", 2)) as p:
        for r in p.imap(sonder, [l for l in sys.stdin if l.strip()]):
            print(r, flush=True)
