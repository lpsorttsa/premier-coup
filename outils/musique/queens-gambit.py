"""Musique du film du Queen's Gambit : une ouverture à la française (ré mineur, rythmes pointés), clavecin, cordes et cors ; elle finit en ré majeur.
Composée pour le film, 120 à la minute, 42 s. Coups forts à 6, 8,5 (c4), 12, 21,5 (a4), 25, 27 (Df3), 31,75, 34,5 et 36,5 (e4) s.
Voir orchestre.py pour s'en servir.
"""
from orchestre import *


def clavecin(note, t, vol=1.0, d=2.4, pan=0.0):
    """Une corde pincée par un bec : beaucoup d'harmoniques, et une deuxième corde une octave plus haut."""
    T = temps(d); x = np.zeros_like(T)
    for f, g in ((hz(note), 1.0), (hz(note) * 2.001, 0.35)):
        for k in range(1, 26):
            fk = f * k * np.sqrt(1 + 0.00012 * k * k)
            if fk > 11000: break
            a = g * abs(np.sin(np.pi * k * 0.13)) / k ** 0.55
            x += a * np.sin(2 * np.pi * fk * T + al.random() * 6) * np.exp(-T * (1.5 + 0.28 * k + f / 500))
    x += filtre(al.normal(0, 1, len(T)), [1800, 7000], "band", 1) * np.exp(-T * 260) * 0.7
    poser(x * np.minimum(1, T / 0.0015) * np.clip((d - T) / 0.3, 0, 1) * 0.16, t, vol, pan, 0.34)


def egrener(ac, t, vol=1.0, d=2.6, pas=0.028):
    for i, n in enumerate(ac):
        clavecin(n, t + i * pas, vol, d, -0.3 + 0.12 * i)


def cor(note, t, d, vol):
    """Un cor : des cuivres doux, seuls, dans la salle."""
    x = cordes(note, d, 0.07, 0.35, 900, 3)
    poser(np.tanh(np.stack([filtre(c, 700) for c in x]) * 2.4), t, vol, 0.15, 0.6)


def fort(ac, t, vol=1.0, basse=36.7):
    """Le coup de tout l'orchestre : cuivres, timbale, grave, clavecin roulé."""
    cuivre(ac[:3], 1.5, 0.34 * vol, t, 1500); taiko(t, 0.75 * vol); sub(t, 0.65 * vol, 1.8, basse); egrener(ac, t, 0.6 * vol)


REm, SOLm, LA, SIb, FA, DO, RE = ("D2", "A2", "D3", "F3", "A3", "D4"), ("G2", "D3", "G3", "A#3", "D4"), ("A2", "E3", "A3", "C#4", "E4"), ("A#1", "F2", "D3", "F3", "A#3", "D4"), ("F2", "C3", "F3", "A3", "C4"), ("C2", "G2", "E3", "G3", "C4"), ("D2", "A2", "D3", "F#3", "A3", "D4")
# --- 0 à 6 s : la salle vide, un clavecin seul, puis le nom
nappe(["D2", "A2", "D3"], 0.1, 5.4, 0.28, 2.0, 1.0, 480)
for n, t, v in (("D4", 0.5, 0.5), ("A4", 1.25, 0.5), ("G4", 1.625, 0.36), ("F4", 1.75, 0.46), ("E4", 2.125, 0.34), ("D4", 2.25, 0.46), ("C#4", 2.5, 0.52), ("E4", 2.875, 0.36), ("A3", 3.0, 0.5)):
    clavecin(n, t, v, 2.6)
montee(2.6, 0.9, 0.14)
fort(REm, 3.5, 0.85); cloche(3.5, 0.16, "D3")
for n, t, d in (("A3", 3.5, 0.7), ("D4", 4.25, 0.6), ("F4", 4.9, 0.55)):
    cor(n, t, d, 0.5)
# --- 6 à 15 s : l'ouverture ; rythmes pointés, un accord par mesure
def pointe(ac, t0, t1, vol=1.0):
    """Long, court, long, court : le pas des rois."""
    t, i = t0, 0
    while t < t1 - 0.01:
        spiccato(ac[2 + i % (len(ac) - 2)], 0.62 * vol, t, 2400, -0.3)
        if t + 0.375 < t1: spiccato(ac[2 + (i + 1) % (len(ac) - 2)], 0.4 * vol, t + 0.375, 2800, 0.3)
        t += 0.5; i += 1
    nappe(ac[:4], t0, t1 - t0, 0.26 * vol, 0.12, 0.35, 1100)
def chant(notes, vol=0.4, clair=2600):
    """Le chant : violons et clavecin ensemble."""
    for n, t, d in notes:
        poser(cordes(n, d, 0.04, 0.2, clair, 8), t, vol, -0.05, 0.45); clavecin(n, t, vol * 0.85, 1.8, 0.2)
fort(REm, 6, 0.7); pointe(REm, 6, 7)
taiko(7, 0.4, 1.2); pointe(SOLm, 7, 8); montee(7.6, 0.88, 0.14)
fort(LA, 8.5, 1.0, 55); cymbale(8.5, 0.09)
pointe(LA, 8.75, 10); pointe(REm, 10, 11.5)
chant((("A4", 6, 0.7), ("D5", 6.75, 0.25), ("A#4", 7, 0.7), ("G4", 7.75, 0.6), ("C#5", 8.5, 1.0), ("D5", 9.5, 0.35), ("E5", 9.875, 0.12), ("F5", 10, 0.7), ("E5", 10.75, 0.25), ("D5", 11, 0.7)))
fort(SIb, 12, 0.85, 58.3)
nappe(["A#1", "F2", "D3", "A#3"], 12.2, 1.2, 0.3, 0.3, 0.4, 1100); nappe(["F2", "C3", "A3", "C4"], 13.4, 1.9, 0.32, 0.3, 0.4, 1300)
for i, n in enumerate(("D4", "F4", "A#4", "F4", "C4", "F4", "A4", "C5", "A4", "F4")):
    clavecin(n, 12.5 + 0.25 * i, 0.36, 1.6, 0.3 * (-1) ** i)
cor("F4", 13.25, 0.8, 0.42); cor("C4", 14.25, 0.7, 0.4)
# --- 15 à 21 s : plus léger, en fa ; puis le pion têtu
fait = ((15, FA), (16.5, DO), (18, REm), (19.5, SOLm))
for t0, ac in fait:
    nappe(ac[:4], t0, 1.45, 0.26, 0.2, 0.3, 1200); taiko(t0 + (0.5 if t0 in (15, 18) else 0), 0.34, 1.15)
    for i in range(6):
        clavecin(ac[[1, 2, 3, -1, 3, 2][i]], t0 + 0.25 * i, 0.4, 1.4, 0.3 * (-1) ** i)
chant((("C5", 15, 0.45), ("A4", 15.5, 0.7), ("A#4", 16.25, 0.2), ("C5", 16.5, 0.7), ("G4", 17.25, 0.6), ("F4", 18, 0.4), ("A4", 18.5, 0.9), ("A#4", 19.5, 0.6), ("G4", 20.25, 0.4)), 0.32)
montee(20.5, 0.98, 0.18)
# --- 21,5 à 27 s : a4, la chaîne se défait, l'orchestre accourt
fort(REm, 21.5, 1.05); cymbale(21.5, 0.1); cor("D4", 21.5, 0.7, 0.5); cor("A4", 22.25, 1.0, 0.5)
pointe(REm, 21.75, 23); pointe(SIb, 23, 24.25)
for t, v in ((24.25, 0.5), (25, 0.85), (25.75, 0.55)):
    taiko(t, v); sub(t, v * 0.6, 1.0, 49)
marche = ((24.25, SOLm), (25, LA), (26, LA))
for i, t in enumerate(np.arange(24.25, 27, 0.125)):
    ac = [a for d0, a in marche if t >= d0][-1]; m = (t - 24.25) / 2.75
    spiccato(ac[[0, 2, 1, 3, 2, 4, 3, 1][i % 8]], (0.55 if i % 4 == 0 else 0.32) * (0.8 + 0.7 * m), t, 2600 + 2600 * m, -0.4 if i % 2 else 0.35)
cuivre(["A2", "E3", "A3"], 0.7, 0.24, 25, 1300)
for i, n in enumerate(("A4", "B4", "C#5", "D5", "E5", "F5", "G5", "G#5")):  # la gamme qui s'élance, comme en 1700
    poser(cordes(n, 0.07, 0.01, 0.12, 4200, 7), 26.5 + 0.0625 * i, 0.3 + 0.025 * i, 0, 0.35)
montee(26, 0.98, 0.24)
# --- 27 à 32 s : Df3, la dame entre
fort(("D2", "A2", "D3", "F3", "A3", "D4", "F4"), 27, 1.3); cymbale(27, 0.2); cloche(27, 0.26, "D3", 6); taiko(27.012, 0.5, 0.65)
chant((("A5", 27, 1.0), ("F5", 28, 0.7), ("D5", 28.75, 0.25), ("E5", 29, 0.9)), 0.46, 4000)
nappe(["D2", "A2", "F3", "A3", "D4"], 27.2, 1.7, 0.42, 0.2, 0.3, 1700); nappe(["A2", "E3", "A3", "C#4"], 29, 1.2, 0.34, 0.3, 0.3, 1400)
for t in (28, 28.375, 28.5, 29, 29.375, 29.5): taiko(t, 0.3, 1.3)
taiko(30.25, 0.45, 1.1); nappe(["G2", "D3", "A#3"], 30.25, 1.4, 0.32, 0.1, 0.2, 1000, 1)
montee(30.8, 0.93, 0.2)
fort(LA, 31.75, 1.1, 55); cymbale(31.75, 0.12)
# --- 32,75 à 36,5 s : tout le monde sort, en majeur
suite_ = ((32.75, SOLm), (33.5, LA), (34.5, ("G2", "D3", "G3", "B3", "D4")), (35.5, LA))
for i, t in enumerate(np.arange(32.75, 36.5, 0.125)):
    ac = [a for d0, a in suite_ if t >= d0][-1]; m = (t - 32.75) / 3.75
    spiccato(ac[[0, 2, 1, 3, 2, 4, 3, 1][i % 8]], (0.56 if i % 4 == 0 else 0.32) * (0.85 + 0.6 * m), t, 2800 + 2400 * m, -0.4 if i % 2 else 0.35)
    if i % 2 == 0: clavecin(ac[2 + (i // 2) % (len(ac) - 2)], t, 0.3 + 0.12 * m, 0.9, 0.3 * (-1) ** (i // 2))
    if i % 4 == 0: taiko(t, 0.28 + 0.2 * m, 1.2)
taiko(34.5, 0.85); sub(34.5, 0.7, 1.4, 49); cuivre(["G2", "D3", "G3", "B3"], 1.0, 0.3, 34.5, 1700)
chant((("D5", 32.75, 0.6), ("E5", 33.5, 0.45), ("C#5", 34, 0.4), ("D5", 34.5, 0.45), ("G5", 35, 0.45), ("E5", 35.5, 0.45), ("C#5", 36, 0.4)), 0.42, 3800)
# --- 36,5 à 42 s : le centre, ré majeur, tout l'orchestre
cuivre(["D2", "A2", "D3", "F#3"], 2.4, 0.6, 36.5, 2200); fort(RE, 36.5, 1.2); cymbale(36.5, 0.24); cloche(36.5, 0.34, "D3")
nappe(["D2", "A2", "D3", "F#3", "A3", "D4"], 36.6, 4.4, 0.5, 0.3, 1.1, 1700)
for n, t, d in (("A3", 37, 0.65), ("D4", 37.75, 0.2), ("F#4", 38, 0.9), ("E4", 39, 0.4), ("D4", 39.5, 1.6)):
    cor(n, t, d, 0.55)
egrener(RE + ("F#4", "A4"), 39.5, 0.5, 2.5, 0.07)
finir()
