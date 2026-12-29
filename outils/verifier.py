"""Juge chaque situation avec Stockfish et écrit src/contenu/london/verdicts.json.

Usage : npm run verifier  (exporte d'abord le contenu en JSON, puis lance ce script)
Sort en erreur si un coup du plan perd plus de 40 centipions contre le meilleur.
"""
import hashlib, json, os, shutil, sys, time
from multiprocessing import Pool
from pathlib import Path
import chess, chess.engine

ICI = Path(__file__).parent
CACHE = ICI / ".cache"
SOURCE = Path(sys.argv[1]) if len(sys.argv) > 1 else CACHE / "situations.json"
SORTIE = Path(sys.argv[2]) if len(sys.argv) > 2 else ICI.parent / "src/contenu/london/verdicts.json"
MOTEUR = shutil.which("stockfish") or "/opt/homebrew/bin/stockfish"
LARGE, PROFOND = 13, 18
MAX_IDEE, MAX_BON, MAX_MOYEN, GAGNANT = 40, 30, 100, 250
VERSION = 2


def valeur(info):
    return info["score"].white().score(mate_score=10000)


def analyser(moteur, plateau, profondeur, coups):
    infos = moteur.analyse(plateau, chess.engine.Limit(depth=profondeur), multipv=len(coups), root_moves=coups)
    return {i["pv"][0].uci(): (valeur(i), [m.uci() for m in i["pv"][1:5]]) for i in infos}


def depuis_cache(cle, calcul):
    """Un résultat par position : seules les positions changées sont recalculées."""
    fichier = CACHE / (hashlib.sha1(json.dumps([VERSION, *cle]).encode()).hexdigest() + ".json")
    if fichier.exists():
        return json.loads(fichier.read_text())
    moteur = chess.engine.SimpleEngine.popen_uci(MOTEUR)
    try:
        moteur.configure({"Threads": 1, "Hash": 64})
        resultat = calcul(moteur)
    finally:
        moteur.quit()
    fichier.write_text(json.dumps(resultat))
    return resultat


def juger(sit):
    plateau = chess.Board()
    for san in sit["avant"].split():
        plateau.push_san(san)
    idees = [plateau.parse_san(s) for s in sit["idee"]]
    ecrits = [plateau.parse_san(s) for s in sit.get("erreurs", {})]
    large = depuis_cache(["large", LARGE, plateau.fen()], lambda m: analyser(m, plateau, LARGE, list(plateau.legal_moves)))
    tetes = sorted(large, key=lambda u: -large[u][0])[:5]
    choisis = sorted({*tetes, *(m.uci() for m in idees + ecrits)})
    profond = depuis_cache(["profond", PROFOND, plateau.fen(), choisis],
                           lambda m: analyser(m, plateau, PROFOND, [chess.Move.from_uci(u) for u in choisis]))
    meilleur = max(v for v, _ in profond.values())
    meilleur_large = max(v for v, _ in large.values())
    sans_idee = {m.uci() for m in idees}
    coups = {}
    for uci in sorted(large):
        if uci in profond:
            cp, suite = profond[uci]
        else:
            # Coup vu seulement à faible profondeur : on garde l'écart, ramené à l'échelle profonde.
            cp, suite = meilleur - (meilleur_large - large[uci][0]), large[uci][1]
        perte = meilleur - cp
        if uci in sans_idee: v = "idee"
        elif perte <= MAX_BON: v = "bon"
        elif perte <= MAX_MOYEN or (cp >= GAGNANT and meilleur >= GAGNANT): v = "moyen"
        else: v = "erreur"
        coups[uci] = {"v": v, "cp": cp, "suite": suite}
    return sit["id"], plateau.fen(), {"meilleur": meilleur, "coups": coups}


if __name__ == "__main__":
    os.nice(10)
    CACHE.mkdir(exist_ok=True)
    depart = time.time()
    situations = json.loads(SOURCE.read_text())
    verdicts, fautes = {}, 0
    with Pool(6) as groupe:
        for sid, fen, verdict in groupe.imap(juger, situations):
            verdicts[sid] = verdict
            plateau = chess.Board(fen)
            noms = {u: plateau.san(chess.Move.from_uci(u)) for u in verdict["coups"]}
            sit = next(s for s in situations if s["id"] == sid)
            for u, c in verdict["coups"].items():
                if c["v"] == "idee" and verdict["meilleur"] - c["cp"] > MAX_IDEE:
                    fautes += 1
                    print(f"FAUTE {sid}: {noms[u]} perd {verdict['meilleur'] - c['cp']}")
                if noms[u] in sit.get("erreurs", {}) and c["v"] in ("idee", "bon"):
                    fautes += 1
                    print(f"FAUTE {sid}: {noms[u]} est écrit comme une erreur, mais il est « {c['v']} » ({c['cp']:+})")
            if "-v" in sys.argv or "--details" in sys.argv:
                tri = sorted(verdict["coups"].items(), key=lambda x: -x[1]["cp"])
                print(sid, sit["idee"], " ".join(f"{noms[u]}{c['cp']:+}{c['v'][0]}" for u, c in tri[:9]))
    if fautes:
        print(f"{fautes} faute(s) : rien n'est écrit.")
        sys.exit(1)
    SORTIE.write_text(json.dumps(verdicts, separators=(",", ":"), ensure_ascii=False))
    print(f"{len(verdicts)} situations vérifiées en {time.time() - depart:.0f} s.")
