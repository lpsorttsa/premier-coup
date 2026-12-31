"""Musique provisoire du film du London : 120 à la minute, 42 s, mi mineur. Les instruments sont dans orchestre.py.
Le thème est le carillon de Westminster (domaine public), en mineur ; il revient en majeur à la fin.

Usage (numpy et scipy) : python outils/musique/london.py sortie.wav
Puis : ffmpeg -y -i sortie.wav -c:a aac -b:a 96k src/intro/films/london.m4a
Une autre musique la remplace en prenant la place de london.m4a (coups forts à 9, 17, 26, 29, 31, 32 et 34 s).
"""
from orchestre import *

# --- 0 à 6 s : le noir, l'horloge, le thème qui s'égrène
for i, t in enumerate(np.arange(0.5, 11, 0.5)):
    tic(t, 0.15 if t < 9 else 0.1, i % 2 == 1)
nappe(["E1", "E2", "B2"], 0.1, 5.9, 0.34, 2.5, 1.2, 420)
for n, t in (("G4", 1.5), ("F#4", 2.25), ("E4", 3.0)):
    piano(n, t, 0.42)
cloche(4.0, 0.3)
piano("B3", 4.0, 0.5, 4); sub(4.0, 0.35, 2.2)
nappe(["E2", "B2", "G3", "E4"], 3.4, 2.4, 0.26, 1.0, 1.6, 1100)
# --- 6 à 11 s : deux coups
for t, n, v in ((6.5, "E2", 0.7), (7.5, "D2", 0.55)):
    taiko(t, 0.32 * v / 0.7); poser(cordes(n, 0.25, 0.005, 0.5, 1500), t, v, 0, 0.4)
nappe(["E2", "B2"], 6.0, 3.0, 0.24, 1.5, 0.5, 700)
nappe(["E4", "B4"], 8.0, 1.0, 0.24, 0.9, 0.3, 2400, 1)
taiko(9.0, 0.62); sub(9.0, 0.6); cuivre(["E1", "E2", "B2"], 1.5, 0.3, 9.0, 900)
nappe(["C2", "G2", "E3"], 9.0, 2.0, 0.3, 0.3, 0.4, 900)
for n, t in (("G4", 9.5), ("F#4", 10.0), ("E4", 10.5)):
    piano(n, t, 0.34); poser(cordes(n, 0.4, 0.05, 0.3, 1800), t, 0.2, 0, 0.45)
montee(10.0, 1.0, 0.12)
# --- 11 à 17 s : la mise en place, un temps, un coup
accords = [(11, ("E2", "B2", "G3", "B3")), (13, ("C2", "G2", "E3", "G3")), (15, ("A1", "E2", "C3", "E3")), (16, ("B1", "F#2", "D#3", "F#3"))]
for i, t in enumerate(np.arange(11, 17, 0.25)):
    ac = [a for d0, a in accords if t >= d0][-1]
    m = (t - 11) / 6
    spiccato(ac[[0, 2, 1, 3][i % 4]], (0.9 if i % 4 == 0 else 0.62) * (0.7 + 0.6 * m), t, 2400 + 2600 * m, -0.4)
    if t >= 13:
        spiccato(ac[[3, 1, 2, 3][i % 4]].replace("3", "4").replace("2", "3"), 0.42 + 0.26 * m, t, 5200, 0.5)
for i, t in enumerate(np.arange(11, 17, 0.5)):
    m = i / 12
    tic(t, 0.09, i % 2 == 1)
    taiko(t, (0.42 if i % 4 == 0 else 0.2) + 0.24 * m, 1 if i % 4 == 0 else 1.35, 0.25 * (-1) ** i)
for n, t, d in (("G3", 11, 1), ("F#3", 12, 1), ("E3", 13, 1.5), ("B2", 14.5, 0.5), ("E3", 15, 0.5), ("G3", 15.5, 0.5), ("F#3", 16, 1)):
    poser(cordes(n, d, 0.06, 0.2, 2600, 9), t, 0.62, -0.1, 0.4)
for k in range(8):
    taiko(16 + k * 0.125, 0.1 + 0.035 * k, 1.5, 0.4 * (-1) ** k)
montee(15.6, 1.4, 0.16)
# --- 17 à 20 s : la pyramide, enfin un accord majeur
taiko(17, 0.75); sub(17, 0.7, 2.2, 32.7); cymbale(17, 0.1); cloche(17, 0.2, "C4", 4)
nappe(["C2", "G2", "C3", "E3", "G3", "C4"], 17, 1.45, 0.55, 0.05, 0.4, 1700)
nappe(["G1", "D2", "B2", "D3", "G3", "B3"], 18.5, 1.3, 0.52, 0.15, 0.5, 1500)
cuivre(["C2", "G2", "E3"], 1.6, 0.24, 17, 1100, 0.06)
for n, t in (("E4", 17.5), ("G4", 18.0), ("F#4", 18.5), ("B3", 19.25)):
    piano(n, t, 0.34)
# --- 20 à 24 s : trois coups secs, puis presque rien
for n, t in (("E2", 20.5), ("F#2", 21.0), ("G2", 21.5)):
    taiko(t, 0.42); spiccato(n, 0.8, t, 2600); spiccato(n.replace("2", "3"), 0.6, t, 3200)
for i, t in enumerate(np.arange(20, 24.01, 0.5)):
    tic(t, 0.09 + 0.02 * i, i % 2 == 1)
nappe(["E6"], 21.6, 2.6, 0.05, 1.2, 0.4, 6000)
nappe(["E1", "B1"], 21.6, 4.1, 0.3, 1.0, 0.15, 260)
for t in (22.0, 22.3, 23.0, 23.3, 24.0, 24.3, 24.9, 25.2):
    sub(t, 0.42 if round(t * 10) % 10 in (0, 9) else 0.26, 0.4, 44)
montee(24.2, 1.7, 0.3)
nappe(["B4", "C5"], 24.0, 1.85, 0.2, 1.7, 0.05, 3600, 1)
# --- 26 à 33 s : l'attaque
cuivre(["E1", "B1", "E2", "G2"], 1.9, 0.62, 26, 2100); taiko(26, 1.0); taiko(26.01, 0.5, 0.7); sub(26, 1.0, 2.4); cymbale(26, 0.24); cloche(26, 0.3)
attaque = [(26, ("E2", "B2", "E3", "G3")), (28, ("C2", "G2", "C3", "E3")), (30, ("A1", "E2", "A2", "C3")), (31, ("B1", "F#2", "B2", "D#3"))]
for i, t in enumerate(np.arange(26.5, 32.76, 0.125)):
    ac = [a for d0, a in attaque if t >= d0][-1]
    fort = 0.55 if i % 4 == 0 else 0.3
    spiccato(ac[[0, 1, 2, 1, 3, 1, 2, 1][i % 8]], fort * 1.35, t, 4200, -0.45)
    if i % 2 == 0:
        spiccato(ac[[2, 3][i // 2 % 2]].replace("3", "4").replace("2", "3"), fort * 0.95, t, 6000, 0.5)
for b in np.arange(26, 32.6, 1.0):
    for dt, v, h in ((0, 0.62, 1), (0.375, 0.3, 1.3), (0.5, 0.4, 1.1), (0.75, 0.34, 1.35), (0.875, 0.22, 1.5)):
        if b + dt < 32.6 and b + dt > 26.2:
            taiko(b + dt, v, h, 0.3 * (1 if h > 1.2 else 0))
for n, t, d in (("G4", 26.5, 1), ("F#4", 27.5, 0.5), ("E4", 28, 1), ("E4", 29, 1), ("G4", 30, 0.5), ("A4", 30.5, 0.5), ("B4", 31, 1), ("D#5", 32, 0.7)):
    for o, v in ((0, 0.42), (1, 0.24)):
        poser(cordes(n[:-1] + str(int(n[-1]) + o), d, 0.03, 0.12, 6000, 9), t, v, 0.1, 0.4)
for t, ac, v in ((29, ["C1", "C2", "G2"], 0.5), (31, ["B1", "F#2", "B2"], 0.5), (32, ["B1", "F#2", "D#3"], 0.6)):
    cuivre(ac, 0.8, v, t, 1900); sub(t, 0.7, 1.0); cymbale(t, 0.1)
# --- 32,8 à 34 s : le temps se suspend
nappe(["B5", "C6"], 32.75, 1.15, 0.13, 0.9, 0.04, 6000, 1)
montee(32.8, 1.08, 0.26); sub(32.8, 0.5, 0.9, 36)
# --- 34 s : mat
cuivre(["E1", "B1", "E2", "G2"], 2.4, 0.72, 34, 2400); taiko(34, 1.1); taiko(34.012, 0.6, 0.65); sub(34, 1.1, 3.0); cymbale(34, 0.28); cloche(34, 0.42)
nappe(["E1", "E2", "B2"], 34.2, 2.6, 0.36, 0.4, 1.4, 380)
sub(35.5, 0.6, 1.8, 36)
# --- 36 à 42 s : le carillon, en majeur
cloche(37, 0.3); nappe(["E2", "B2", "E3", "G#3", "B3"], 36.6, 4.0, 0.42, 1.3, 1.5, 1200)
for n, t in (("G#4", 37.0), ("F#4", 37.5), ("E4", 38.0), ("B3", 38.5)):
    piano(n, t, 0.5, 4); piano(n[:-1] + str(int(n[-1]) + 1), t, 0.16, 3, 0.3)
piano("E3", 39.5, 0.5, 3); piano("G#4", 39.5, 0.32, 3); cloche(39.5, 0.24, "E3", 5)
for i, t in enumerate(np.arange(40.5, 42, 0.5)):
    tic(t, 0.08, i % 2 == 1)

finir()
