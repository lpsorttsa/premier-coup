"""Musique provisoire du film de la Caro-Kann : 120 à la minute, 42 s, la mineur, calme puis serré.
Une berceuse au piano (la porte qui s'ouvre : la, do, mi, puis la quinte du dessus), un violoncelle qui marche. Coups forts à 6, 8, 12, 20, 30, 32,25 et 36,5 s.
Voir orchestre.py pour s'en servir.
"""
from orchestre import *

PORTE = ("A3", "C4", "E4", "B4")
# --- 0 à 6 s : le noir, le motif de la porte
nappe(["A1", "A2", "E3"], 0.1, 5.6, 0.32, 2.4, 1.0, 420)
for i, t in enumerate((0.5, 1.25, 2.0, 2.5)):
    piano(PORTE[i], t, 0.4, 3.5, -0.2 + 0.15 * i)
cloche(3.5, 0.22, "A2"); piano("A2", 3.5, 0.5, 4); sub(3.5, 0.3, 2.0, 55)
nappe(["A2", "E3", "C4", "B4"], 3.3, 2.2, 0.26, 0.9, 1.0, 1300)
# --- 6 à 14 s : e4 frappe, c6 répond
taiko(6, 0.6); sub(6, 0.6, 1.8, 41); cuivre(["E2", "B2"], 1.1, 0.22, 6, 800)
nappe(["D2", "A2", "F3"], 6, 2.0, 0.24, 0.3, 0.3, 800)
taiko(8, 0.5, 1.2); poser(cordes("A2", 0.5, 0.01, 0.6, 1600), 8, 0.6, 0, 0.4); sub(8, 0.4, 1.4, 55)
nappe(["A2", "E3", "C4"], 8, 2.9, 0.26, 0.4, 0.4, 1000)
for i, t in enumerate(np.arange(8.5, 11, 0.5)):
    piano(("C4", "E4", "B4", "A4", "E4")[i], t, 0.32, 2.5, 0.2)
taiko(11, 0.35); poser(cordes("D3", 0.3, 0.01, 0.4, 1600), 11, 0.5)
taiko(12, 0.65); sub(12, 0.6, 2.0, 43.7); cuivre(["F2", "C3", "A3"], 1.4, 0.2, 12, 1000, 0.05)
nappe(["F2", "C3", "A3", "E4"], 12, 2.2, 0.34, 0.2, 0.4, 1500)
# --- 14 à 17 s : la porte ouverte, en majeur
nappe(["C2", "G2", "E3", "G3", "D4"], 14.25, 2.8, 0.44, 0.9, 0.6, 1700); cloche(14.5, 0.16, "C4", 4)
for i, t in enumerate(np.arange(14.5, 17, 0.25)):
    piano(("C4", "E4", "G4", "D5", "G4", "E4", "C5", "G4", "E5", "D5")[i], t, 0.26 + 0.01 * i, 2.2, 0.35 * (-1) ** i)
# --- 17 à 20 s : le violoncelle marche, le fou s'élance
for i, t in enumerate(np.arange(17.25, 20, 0.25)):
    spiccato(("A2", "E3", "C3", "E3")[i % 4], 0.55 + 0.04 * i, t, 2200 + 150 * i, -0.3)
for t in (17.5, 18, 18.5):
    taiko(t, 0.4, 1.1)
montee(18.9, 1.1, 0.2)
cuivre(["A1", "A2", "E3"], 1.6, 0.36, 20, 1400); taiko(20, 0.85); sub(20, 0.85, 2.2, 55); cymbale(20, 0.12); cloche(20, 0.2, "A3", 5)
for n, t in (("E4", 20.5), ("B4", 21), ("C5", 21.5), ("B4", 22)):
    piano(n, t, 0.36); poser(cordes(n, 0.45, 0.05, 0.3, 2000), t, 0.2, 0, 0.45)
nappe(["A2", "E3", "C4"], 20.2, 2.6, 0.26, 0.5, 0.4, 1000)
for t in (22.5, 23):
    taiko(t, 0.42); spiccato("D3", 0.7, t, 2600)
nappe(["F2", "C3", "A3", "E4"], 23.25, 2.2, 0.36, 0.4, 0.3, 1500)
for i, t in enumerate(np.arange(23.5, 25.5, 0.5)):
    piano(("A4", "C5", "E5", "B4")[i], t, 0.3, 2.5, 0.3)
    tic(t, 0.07, i % 2 == 1)
# --- 25,5 à 31,75 s : tout le monde sort
accords = [(25.5, ("A2", "E3", "A3", "C4")), (27, ("F2", "C3", "F3", "A3")), (28.5, ("D2", "A2", "D3", "F3")), (30, ("E2", "B2", "E3", "G#3"))]
for i, t in enumerate(np.arange(25.5, 32, 0.125)):
    ac = [a for d0, a in accords if t >= d0][-1]; m = (t - 25.5) / 6.5
    spiccato(ac[[0, 2, 1, 3, 2, 1, 3, 2][i % 8]], (0.62 if i % 4 == 0 else 0.34) * (0.8 + 0.6 * m), t, 2600 + 2600 * m, -0.4 if i % 2 else 0.35)
    if i % 4 == 0:
        taiko(t, (0.4 if i % 8 == 0 else 0.2) + 0.24 * m, 1 if i % 8 == 0 else 1.35, 0.25 * (-1) ** (i // 4))
for n, t, d in (("A4", 25.5, 1), ("C5", 26.5, 0.5), ("B4", 27, 1), ("A4", 28, 0.5), ("F4", 28.5, 1), ("A4", 29.5, 0.5), ("G#4", 30, 1), ("B4", 31, 0.75)):
    poser(cordes(n, d, 0.05, 0.15, 3600, 9), t, 0.46, 0.1, 0.4)
taiko(30, 0.8); sub(30, 0.7, 1.4, 41); cymbale(30, 0.08)
# --- 32 à 36,5 s : trois pièces, trois notes, le souffle retenu
cuivre(["E1", "E2", "B2"], 1.2, 0.36, 32.25, 1300); taiko(32.25, 0.75); sub(32.25, 0.7, 1.4, 41)
nappe(["E1", "B1", "E2"], 32.4, 4.0, 0.32, 0.4, 0.15, 300)
for n, t in (("E4", 32.5), ("G#4", 33), ("B4", 33.5)):
    piano(n, t, 0.46, 3); cloche(t, 0.1, n, 2.5)
for t in (34.75, 35.05, 35.6, 35.9):
    sub(t, 0.36, 0.4, 44)
nappe(["E5", "F5"], 34.6, 1.8, 0.16, 1.5, 0.05, 3800, 1); montee(35.0, 1.45, 0.3)
cuivre(["A1", "E2", "A2", "C3"], 2.0, 0.7, 36.5, 2300); taiko(36.5, 1.1); taiko(36.512, 0.6, 0.65); sub(36.5, 1.1, 2.4, 55); cymbale(36.5, 0.24); cloche(36.5, 0.36, "A2")
sub(37.6, 0.5, 1.4, 36)
# --- 38,5 à 42 s : la berceuse, en majeur
nappe(["A1", "E2", "A2", "C#3", "E3"], 38.4, 2.4, 0.42, 0.8, 1.2, 1200); cloche(38.75, 0.24, "A2", 3.2)
for n, t in (("A3", 38.75), ("C#4", 39.25), ("E4", 39.75), ("B4", 40.25)):
    piano(n, t, 0.5, 2.6); piano(n[:-1] + str(int(n[-1]) + 1), t, 0.15, 2.2, 0.3)
finir()
