"""Musique du film de la Slav : 120 à la minute, à deux temps, 42 s, mi mineur harmonique (ré dièse), composition maison.
Une danse slave qui part lentement et se serre : d'abord un cymbalum seul dans la neige, puis une balalaïka qui tremble,
enfin toute la bande, basse sur le temps et accords à contretemps. La case b4 a sa note, le si 4 (B4 dans la notation anglaise) :
il sonne chaque fois que le film la nomme. Coups forts à 6, 9, 14,5, 23,25, 29,25, 33,5, 37,25 et 38,25 s.
Voir orchestre.py pour s'en servir.
"""
from orchestre import *


def cymbalum(note, t, vol=0.4, pan=0.1, d=2.4):
    """Des cordes de métal frappées par un petit marteau de bois : trois cordes par note, à peine désaccordées."""
    T, f = temps(d), hz(note)
    x = np.zeros_like(T)
    for c, g in ((0.9988, 0.8), (1, 1), (1.0014, 0.8)):
        for k in range(1, 13):
            fk = f * c * k * np.sqrt(1 + 0.0003 * k * k)
            if fk < 10000:
                x += g * (0.35 + abs(np.sin(np.pi * k * 0.13))) / k ** 0.85 * np.sin(2 * np.pi * fk * T + k * c) * np.exp(-T * (1.5 + 0.75 * k))
    x += filtre(al.normal(0, 1, len(T)), [1200, 5200], "band", 1) * np.exp(-T * 190) * 1.1
    poser(x * np.minimum(1, T / 0.0012) * np.clip((d - T) / 0.4, 0, 1) * 0.3, t, vol, pan, 0.45)


def rouler(note, t, d, vol=0.3, pan=0.1, pas=0.0625):
    """Le roulement des deux marteaux : la note tenue du cymbalum."""
    n = max(2, round(d / pas))
    for i in range(n):
        cymbalum(note, t + i * d / n, vol * (0.55 + 0.45 * np.sin(np.pi * (i + 0.6) / n)) * (1 if i % 2 else 0.82), pan + (0.12 if i % 2 else -0.12), 1.3)


def pincer(note, d=0.5, clair=1.0):
    """Une corde de balalaïka sous l'ongle : sèche, claire, dans une caisse en triangle."""
    T, f = temps(d), hz(note)
    x = np.zeros_like(T)
    for k in range(1, 15):
        if f * k < 9500:
            x += np.sin(np.pi * k * 0.17) / k ** (1.05 / clair) * np.sin(2 * np.pi * f * k * T + 1.7 * k) * np.exp(-T * (5 + 1.7 * k))
    x += 0.35 * np.sin(2 * np.pi * 420 * T) * np.exp(-T * 45) + filtre(al.normal(0, 1, len(T)), [1800, 6000], "band", 1) * np.exp(-T * 260) * 0.4
    return x * np.minimum(1, T / 0.001) * np.clip((d - T) / 0.12, 0, 1)


def balalaika(note, t, d, vol=0.3, pan=-0.2):
    """Une note longue tremble (l'ongle va et vient) ; une courte est pincée une seule fois."""
    if d <= 0.26:
        return poser(pincer(note, 0.6), t, vol, pan, 0.35)
    n = round(d / 0.0525)
    for i in range(n):
        poser(pincer(note, 0.3, 1 if i % 2 else 0.9), t + i * d / n, vol * (0.5 + 0.28 * np.sin(np.pi * (i + 0.5) / n) + 0.12 * (i % 2)), pan, 0.4)


def gratte(notes, t, vol=0.2, pan=-0.35):
    """L'accord à contretemps."""
    for i, n in enumerate(notes):
        poser(pincer(n, 0.28), t + i * 0.006, vol, pan, 0.25)


def basse(note, t, vol=0.5, d=0.7):
    """La grande balalaïka contrebasse, avec son plectre de cuir."""
    T, f = temps(d), hz(note)
    x = sum(np.sin(2 * np.pi * f * k * T) / k ** 1.3 * np.exp(-T * (3 + 1.6 * k)) for k in range(1, 9)) + filtre(al.normal(0, 1, len(T)), 1400) * np.exp(-T * 90) * 0.3
    poser(x * np.minimum(1, T / 0.003) * np.clip((d - T) / 0.2, 0, 1), t, vol, 0.05, 0.2)


def tambourin(t, vol=0.2, pan=0.3):
    T = temps(0.3)
    x = filtre(al.normal(0, 1, len(T)), [5200, 11000], "band", 1) * (np.exp(-T * 26) + 0.4 * np.exp(-T * 9) * (np.sin(2 * np.pi * 34 * T) > 0)) + 0.5 * np.sin(2 * np.pi * 240 * T) * np.exp(-T * 40)
    poser(x, t, vol, pan, 0.3)


def grelots(t, vol=0.05):
    """Les grelots d'un traîneau, loin."""
    T = temps(0.7)
    x = sum(a * np.sin(2 * np.pi * f * T + f) * np.exp(-T * k) for f, a, k in ((3110, 1, 8), (3720, 0.8, 9), (4390, 0.6, 11), (5230, 0.5, 13), (6480, 0.3, 17)))
    poser(x * np.minimum(1, T / 0.002), t, vol, 0.5 * np.sin(t * 9), 0.7)


def si(t, vol=0.4):
    """La note de b4 : une cloche, un coup de cymbalum et son octave."""
    cloche(t, vol * 0.42, "B4", 4); cymbalum("B4", t, vol, 0, 3.2); cymbalum("B5", t + 0.03, vol * 0.4, 0.2, 2.6)


EM, AM, B7, CC, GG = ("E3", "G3", "B3"), ("E3", "A3", "C4"), ("D#3", "A3", "B3"), ("E3", "G3", "C4"), ("D3", "G3", "B3")
FOND = {EM: "E2", AM: "A2", B7: "B1", CC: "C2", GG: "G2"}


def danse(t0, accords, vol=1.0, serre=False):
    """Basse sur le temps, accord à contretemps, une seconde par accord ; `serre` : le tambourin double."""
    for i, a in enumerate(accords):
        t, bas = t0 + i, FOND[a]
        quinte = {"E2": "B1", "A2": "E2", "B1": "F#2", "C2": "G2", "G2": "D2"}[bas]
        basse(bas, t, 0.52 * vol); basse(quinte, t + 0.5, 0.42 * vol)
        for u in (0.25, 0.75):
            gratte(a, t + u, 0.2 * vol); tambourin(t + u, 0.09 * vol)
        taiko(t, 0.3 * vol, 1.25, -0.1)
        if serre:
            for u in np.arange(0, 1, 0.125):
                tambourin(t + u, 0.045 * vol, -0.3)
            taiko(t + 0.5, 0.24 * vol, 1.6, 0.2)


def air(notes, t0, qui, vol):
    for n, u, d in notes:
        qui(n, t0 + u, d, vol)


court = lambda n, t, d, v: cymbalum(n, t, v, 0.15, 1.6)
# Le thème : quatre secondes, il tourne autour du si.
THEME = [("B4", 0, 0.5), ("C5", 0.5, 0.25), ("B4", 0.75, 0.25), ("A4", 1, 0.25), ("G4", 1.25, 0.25), ("F#4", 1.5, 0.25), ("G4", 1.75, 0.25),
         ("A4", 2, 0.5), ("B4", 2.5, 0.25), ("A4", 2.75, 0.25), ("G4", 3, 0.25), ("F#4", 3.25, 0.25), ("D#4", 3.5, 0.25), ("F#4", 3.75, 0.25)]
VITE = [n for k in ("E5 F#5 G5 F#5 E5 D#5 E5 B4", "C5 D5 E5 D5 C5 B4 C5 A4", "B4 C5 D#5 C5 B4 A4 F#4 A4", "G4 A4 B4 C5 D#5 E5 F#5 G5") for n in k.split()]

# --- 0 à 6 s : la neige, des grelots, deux notes de cymbalum
nappe(["E2", "B2", "E3"], 0.05, 5.4, 0.26, 2.0, 1.0, 420)
for t in np.arange(0.5, 5.6, 0.5):
    grelots(t, 0.028 + 0.012 * (t % 1 == 0))
for n, t in (("E4", 0.5), ("G4", 0.75), ("B4", 1.25), ("C5", 2.0), ("B4", 2.25), ("F#4", 2.5), ("G4", 2.75)):
    cymbalum(n, t, 0.24, 0.15, 3)
cloche(3.5, 0.24, "E3"); sub(3.5, 0.36, 2.0, 41.2); rouler("B4", 3.5, 1.9, 0.2); nappe(["E3", "G3", "B3", "F#4"], 3.4, 2.0, 0.26, 0.7, 0.9, 1400)
for i, n in enumerate(("E2", "B2", "E3", "G3")):
    cymbalum(n, 3.5 + i * 0.06, 0.34, -0.1, 3)
# --- 6 à 14,5 s : lent, le cymbalum raconte
for t, f, v in ((6, 41.2, 0.62), (9, 61.7, 0.62)):
    taiko(t, v); sub(t, 0.6, 1.8, f)
cuivre(["E2", "B2"], 1.0, 0.2, 6, 800); cuivre(["B1", "F#2", "B2"], 1.1, 0.24, 9, 1000)
for a, t, d in ((EM, 6, 1.2), (AM, 7.25, 0.8), (AM, 8, 1.0), (B7, 9, 1.4), (EM, 10.4, 1.1)):
    nappe([FOND[a], *a], t, d, 0.24, 0.3, 0.4, 900); basse(FOND[a], t, 0.4, 1.4)
for n, t in (("E4", 6), ("F#4", 6.5), ("G4", 6.75), ("A4", 7.25), ("C5", 7.75), ("B4", 8), ("A4", 8.25), ("G4", 8.5), ("F#4", 8.75)):
    cymbalum(n, t, 0.34, 0.12, 2.6)
taiko(7.25, 0.4, 1.2); taiko(8, 0.34, 1.2)
rouler("B4", 9, 0.9, 0.3); air([("A4", 1.0, 0.25), ("B4", 1.25, 0.25), ("G4", 1.5, 0.25), ("F#4", 1.75, 0.25), ("E4", 2, 0.5)], 9, court, 0.34)
for t, a in ((11.5, AM), (12, EM), (12.5, B7), (13, CC), (13.75, AM)):
    basse(FOND[a], t, 0.5); gratte(a, t + 0.25, 0.2); tambourin(t + 0.25, 0.08)
taiko(13, 0.62); sub(13, 0.5, 1.4, 65); cymbale(13, 0.05)
air([("C5", 0, 0.25), ("B4", 0.25, 0.25), ("A4", 0.5, 0.25), ("G4", 0.75, 0.25), ("A4", 1, 0.25), ("B4", 1.25, 0.25), ("G4", 1.5, 0.5), ("E4", 2.0, 0.25), ("F#4", 2.25, 0.25), ("G4", 2.5, 0.25)], 11.5, balalaika, 0.3)
# --- 14,5 à 16,6 s : a4, ils avancent
taiko(14.5, 0.8); sub(14.5, 0.75, 2.2, 49); cuivre(["C2", "G2", "C3"], 1.4, 0.3, 14.5, 1200); cymbale(14.5, 0.07)
nappe(["C3", "E3", "A3"], 14.6, 1.9, 0.26, 0.2, 0.5, 1000, 0.5)
air([("A4", 0.5, 0.25), ("G4", 0.75, 0.25), ("F#4", 1, 0.5), ("D#4", 1.5, 0.5)], 14.5, court, 0.3)
# --- 16,6 à 20 s : le trou. Un seul si, et le silence autour
nappe(["E3", "B3"], 16.7, 3.2, 0.2, 0.8, 0.3, 700); sub(16.9, 0.34, 2.0, 41.2)
si(16.9, 0.46); si(17.9, 0.34); rouler("B4", 18.85, 1.1, 0.34); cloche(18.85, 0.14, "B4", 4); nappe(["G3", "D#4"], 18.8, 1.2, 0.16, 0.6, 0.2, 1300)
for t in (17.4, 18.4):
    grelots(t, 0.035)
montee(18.9, 1.1, 0.14)
# --- 20 à 29,25 s : la danse part, la balalaïka chante, le cymbalum répond
danse(20, [EM, EM, AM, B7, EM, CC, AM, B7], 0.85); danse(28, [EM], 0.9, True); basse("B1", 29, 0.5)
taiko(20, 0.5); air(THEME[:7], 20, balalaika, 0.36); air(THEME[7:], 20, balalaika, 0.36)
si(21.15, 0.24)
taiko(23.25, 0.85); sub(23.25, 0.8, 2.0, 61.7); cuivre(["B1", "F#2", "B2"], 1.2, 0.32, 23.25, 1400); cymbale(23.25, 0.1); si(23.4, 0.42)
air([(n, u, d) for n, u, d in THEME], 24, balalaika, 0.38)
for i, n in enumerate("E5 D#5 E5 B4 C5 B4 A4 G4 A4 G4 F#4 E4 F#4 G4 A4 B4".split()):
    cymbalum(n, 24 + i * 0.25 + 0.125, 0.15, 0.4, 1.0)
for i, n in enumerate("E4 F#4 G4 A4 B4 C5 D#5 E5".split()):
    cymbalum(n, 28.25 + i * 0.125, 0.24 + 0.02 * i, 0.15, 1.2)
montee(28.2, 1.03, 0.2)
# --- 29,25 à 33,5 s : échec ; la danse se serre, des doubles croches partout
taiko(29.25, 0.95); sub(29.25, 0.9, 2.2, 41.2); cuivre(["E2", "B2", "E3", "G3"], 1.5, 0.44, 29.25, 1700); cymbale(29.25, 0.14); si(29.35, 0.4)
rouler("G5", 29.25, 1.2, 0.2, 0.3)
danse(30.5, [AM, EM, B7], 1.0, True)
for i in range(24):
    n = VITE[(i + 8) % 32]; cymbalum(n, 30.5 + i * 0.125, 0.27, 0.2, 1.0)
    if i % 2 == 0:
        balalaika(n, 30.5 + i * 0.125, 0.2, 0.3)
si(32.35, 0.22); montee(32.5, 0.98, 0.24)
# --- 33,5 à 37,25 s : échec encore, puis tout s'emballe
taiko(33.5, 1.0); sub(33.5, 0.95, 2.2, 61.7); cuivre(["B1", "F#2", "B2", "D#3"], 1.5, 0.48, 33.5, 1800); cymbale(33.5, 0.16); si(33.6, 0.42)
rouler("B4", 33.5, 1.2, 0.3, 0.2); danse(34.25, [EM, AM, B7], 1.1, True)
for i in range(24):
    n = VITE[i]; cymbalum(n, 34.25 + i * 0.125, 0.28 + 0.004 * i, 0.2, 1.0); balalaika(n, 34.25 + i * 0.125, 0.12, 0.24 + 0.004 * i)
si(35.4, 0.26); montee(36.0, 1.22, 0.24)
# --- 37,25 à 39,4 s : deux grands coups, un souffle entre les deux
taiko(37.25, 0.95); sub(37.25, 0.85, 1.4, 61.7); cuivre(["B1", "F#2", "A2", "D#3"], 0.9, 0.5, 37.25, 1900); cymbale(37.25, 0.14)
rouler("D#5", 37.35, 0.8, 0.26, 0.2, 0.055); taiko(37.75, 0.5, 1.3); montee(37.5, 0.73, 0.22)
cuivre(["E2", "B2", "E3", "G3"], 2.0, 0.68, 38.25, 2200); taiko(38.25, 1.1); taiko(38.262, 0.6, 0.65); sub(38.25, 1.1, 2.4, 41.2); cymbale(38.25, 0.22); cloche(38.25, 0.34, "E3")
for i, n in enumerate(("E3", "B3", "E4", "G4", "B4", "E5")):
    cymbalum(n, 38.25 + i * 0.03, 0.42, 0.1, 3)
sub(39.35, 0.5, 1.4, 41.2)
# --- 39,4 à 42 s : la neige revient, le thème au ralenti
nappe(["E2", "B2", "E3", "G#3", "B3"], 39.4, 1.8, 0.36, 0.5, 1.2, 1300); cloche(39.5, 0.2, "E3", 3)
for n, t in (("B4", 39.5), ("C5", 40), ("B4", 40.25), ("G#4", 40.5), ("E4", 40.75)):
    cymbalum(n, t, 0.32, 0.12, 2.4)
for t in np.arange(39.75, 41.3, 0.5):
    grelots(t, 0.035)
finir()
