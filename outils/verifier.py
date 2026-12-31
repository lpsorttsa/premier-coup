"""Juge chaque situation avec Stockfish et écrit src/contenu/<opening>/verdicts.json.

Usage : npm run verifier  (exporte d'abord le contenu en JSON, puis lance ce script)
Un seul opening : .venv/bin/python outils/verifier.py caro-kann [-v]
Les chiffres sont vus du côté de l'élève.
Sort en erreur si un coup du plan perd plus de 40 centipions contre le meilleur (sauf un sacrifice assumé, `risque`,
ou le coup qui donne son nom à l'ouverture, `signature` : 100 au plus).
"""
import fcntl, hashlib, json, os, shutil, sys, time
from contextlib import contextmanager
from multiprocessing import Pool
from pathlib import Path
import chess, chess.engine

ICI = Path(__file__).parent
CACHE = ICI / ".cache"
CONTENU = ICI.parent / "src/contenu"
MOTEUR = shutil.which("stockfish") or "/opt/homebrew/bin/stockfish"
LARGE, PROFOND = 13, 18
MAX_IDEE, MAX_BON, MAX_MOYEN, GAGNANT = 40, 30, 100, 250
MAX_SIGNATURE = 100
VERSION = 2


def valeur(info):
    """Vu des Blancs, comme dans le cache."""
    return info["score"].white().score(mate_score=10000)


def openings():
    """Ceux demandés sur la ligne de commande, sinon tous."""
    return [a for a in sys.argv[1:] if not a.startswith("-")] or sorted(p.parent.name for p in CONTENU.glob("*/situations.ts"))


@contextmanager
def moteur_libre():
    """Cinq Stockfish en tout sur le Mac, même quand plusieurs outils tournent : les autres attendent une place."""
    dossier = CACHE / "places"
    dossier.mkdir(parents=True, exist_ok=True)
    places = [open(dossier / str(i), "w") for i in range(5)]
    try:
        while True:
            for p in places:
                try:
                    fcntl.flock(p, fcntl.LOCK_EX | fcntl.LOCK_NB)
                except BlockingIOError:
                    continue
                moteur = chess.engine.SimpleEngine.popen_uci(MOTEUR)
                try:
                    moteur.configure({"Threads": 1, "Hash": 64})
                    yield moteur
                finally:
                    moteur.quit()
                return
            time.sleep(0.1)
    finally:
        for p in places:
            p.close()


def analyser(moteur, plateau, profondeur, coups):
    infos = moteur.analyse(plateau, chess.engine.Limit(depth=profondeur), multipv=len(coups), root_moves=coups)
    return {i["pv"][0].uci(): (valeur(i), [m.uci() for m in i["pv"][1:5]]) for i in infos}


def depuis_cache(cle, calcul):
    """Un résultat par position : seules les positions changées sont recalculées."""
    fichier = CACHE / (hashlib.sha1(json.dumps([VERSION, *cle]).encode()).hexdigest() + ".json")
    if fichier.exists():
        return json.loads(fichier.read_text())
    with moteur_libre() as moteur:
        resultat = calcul(moteur)
    fichier.write_text(json.dumps(resultat))
    return resultat


def juger(sit):
    plateau = chess.Board()
    for san in sit["avant"].split():
        plateau.push_san(san)
    signe = 1 if plateau.turn else -1
    vus = lambda d: {u: (signe * v, s) for u, (v, s) in d.items()}
    idees = [plateau.parse_san(s) for s in sit["idee"]]
    ecrits = [plateau.parse_san(s) for s in sit.get("erreurs", {})]
    large = vus(depuis_cache(["large", LARGE, plateau.fen()], lambda m: analyser(m, plateau, LARGE, list(plateau.legal_moves))))
    tetes = sorted(large, key=lambda u: -large[u][0])[:5]
    choisis = sorted({*tetes, *(m.uci() for m in idees + ecrits)})
    profond = vus(depuis_cache(["profond", PROFOND, plateau.fen(), choisis],
                               lambda m: analyser(m, plateau, PROFOND, [chess.Move.from_uci(u) for u in choisis])))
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


def verifier(opening, groupe):
    """Écrit les verdicts d'un opening, ou rend le nombre de fautes."""
    depart = time.time()
    situations = json.loads((CACHE / f"{opening}.json").read_text())["situations"]
    verdicts, fautes = {}, 0
    for sit, (sid, fen, verdict) in zip(situations, groupe.imap(juger, situations)):
        verdicts[sid] = verdict
        plateau = chess.Board(fen)
        noms = {u: plateau.san(chess.Move.from_uci(u)) for u in verdict["coups"]}
        for u, c in verdict["coups"].items():
            premier = noms[u] == sit["idee"][0]
            limite = MAX_SIGNATURE if sit.get("signature") and premier else MAX_IDEE
            if c["v"] == "idee" and verdict["meilleur"] - c["cp"] > limite and not (sit.get("risque") and premier):
                fautes += 1
                print(f"FAUTE {sid}: {noms[u]} perd {verdict['meilleur'] - c['cp']}")
            if noms[u] in sit.get("erreurs", {}) and c["v"] in ("idee", "bon"):
                fautes += 1
                print(f"FAUTE {sid}: {noms[u]} est écrit comme une erreur, mais il est « {c['v']} » ({c['cp']:+})")
        if "-v" in sys.argv:
            tri = sorted(verdict["coups"].items(), key=lambda x: -x[1]["cp"])
            print(sid, sit["idee"], " ".join(f"{noms[u]}{c['cp']:+}{c['v'][0]}" for u, c in tri[:9]))
    if fautes:
        print(f"{opening} : {fautes} faute(s), rien n'est écrit.")
    else:
        (CONTENU / opening / "verdicts.json").write_text(json.dumps(verdicts, separators=(",", ":"), ensure_ascii=False))
        print(f"{opening} : {len(verdicts)} situations vérifiées en {time.time() - depart:.0f} s.")
    return fautes


if __name__ == "__main__":
    os.nice(10)
    with Pool(6) as groupe:
        sys.exit(1 if sum([verifier(o, groupe) for o in openings()]) else 0)
