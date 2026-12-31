"""Musique du film de l'Alien Gambit : 120 à la minute, 42 s, mi mineur avec un triton (mi, si, la dièse) : étrange, puis tendu.
Un thérémine chante, une soucoupe bourdonne, un synthé court sous la chasse au roi. Coups forts à 5,5, 7,25, 11,75, 17,25, 19, 25,25, 27,5, 34,75 et 37,25 s.
Voir orchestre.py pour s'en servir.
"""
from orchestre import *


def theremine(notes, vol=0.4, pan=0.1, glisse=0.09, tombe=0.5):
    """Une seule voix qui glisse d'une note à l'autre. `notes` : [(moment, note)…], la dernière (moment, None) est la fin."""
    depart, notes = notes[0][0], [(horloge(t), n) for t, n in notes]
    t0, fin = notes[0][0], notes[-1][0]
    T = temps(fin - t0 + tombe)
    cible = np.empty(len(T))
    for (t, n), (u, _) in zip(notes, notes[1:]):
        cible[int((t - t0) * SR):] = np.log2(hz(n))
    k = int(glisse * SR)
    h = filtre(np.concatenate([np.full(4 * k, cible[0]), cible]), 0.6 / glisse, "low", 1)[4 * k:]
    h += 0.17 / 12 * np.sin(2 * np.pi * 5.6 * T + 0.5 * np.sin(2 * np.pi * 0.7 * T)) * np.clip(T / 0.5, 0.25, 1)
    ph = 2 * np.pi * np.cumsum(2 ** h) / SR
    x = np.sin(ph + 0.35 * np.sin(ph)) + 0.22 * np.sin(2 * ph) + 0.09 * np.sin(3 * ph) + 0.04 * np.sin(5 * ph)
    x *= np.minimum(1, T / 0.16) * np.where(T < fin - t0, 1, np.exp(-(T - (fin - t0)) * 7)) * np.clip((T[-1] - T) / 0.05, 0, 1)
    poser(x * (0.9 + 0.1 * np.sin(2 * np.pi * 5.6 * T)) * 0.5, depart, vol, pan, 0.6)


def soucoupe(t, d, vol, f0=92, f1=92, bat=6.0, monte=0.8, tombe=0.8):
    """Le bourdon de la soucoupe : deux sinus qui battent, et un sifflement qui tourne."""
    d = long(t, d); T = temps(d); u = T / d
    f = f0 * (f1 / f0) ** u
    ph = 2 * np.pi * np.cumsum(f * (1 + 0.035 * np.sin(2 * np.pi * bat * T))) / SR
    x = np.sin(ph) + 0.5 * np.sin(2.01 * ph) + 0.22 * np.sin(5.03 * ph) * (0.5 + 0.5 * np.sin(2 * np.pi * bat * T))
    x *= np.clip(T / monte, 0, 1) * np.clip((d - T) / tombe, 0, 1) * 0.4
    g = 0.5 + 0.4 * np.sin(2 * np.pi * 0.45 * T)
    poser(np.stack([x * g, x * (1 - g)]) * 1.4, t, vol, 0, 0.4)


def synthe(note, t, vol=0.3, ouvre=1800, d=0.2, pan=0.0):
    """Une note de synthé courte et pincée."""
    T = temps(d + 0.12); L = len(T); f = hz(note)
    x = scie(f * 1.003, L) + scie(f * 0.997, L) + 0.8 * np.sin(np.pi * f * T)
    x = balayer(x * 0.35, 120 + ouvre * np.exp(-T * 16)) * np.minimum(1, T / 0.003) * np.exp(-T * 9) * np.clip((T[-1] - T) / 0.03, 0, 1)
    poser(x, t, vol, pan, 0.28)


def bip(t, note, vol=0.12, pan=0.4):
    T = temps(0.16)
    poser(np.sin(2 * np.pi * np.cumsum(hz(note) * (1 + 0.5 * np.exp(-T * 40))) / SR) * np.exp(-T * 26), t, vol, pan, 0.6)


# --- 0 à 5,25 s : le noir, un appel venu de loin
nappe(["E1", "B1", "E2"], 0.05, 5.0, 0.32, 1.8, 0.9, 360)
soucoupe(0.2, 5.4, 0.26, 70, 98)
theremine([(0.5, "E4"), (1.25, "B4"), (2.0, "A#4"), (2.9, None)], 0.34)
for t, n in ((1.25, "E6"), (1.375, "B6"), (2.0, "A#6"), (2.125, "E6")):
    bip(t, n, 0.09)
taiko(3, 0.55); sub(3, 0.45, 2.0, 41.2); cloche(3, 0.2, "E2")
nappe(["E2", "B2", "G3", "A#3"], 3, 2.0, 0.3, 0.4, 0.8, 1500)
theremine([(3.0, "E5"), (3.75, "B5"), (4.25, "A#5"), (5.0, None)], 0.3)
# --- 5,5 à 11 s : e4, c6, puis on file
taiko(5.5, 0.6); sub(5.5, 0.55, 1.6, 41.2); cuivre(["E2", "B2"], 1.0, 0.2, 5.5, 800)
taiko(7.25, 0.55, 1.15); sub(7.25, 0.45, 1.4, 58.3); cuivre(["A#1", "F2"], 1.2, 0.18, 7.25, 800)
for i, t in enumerate(np.arange(5.5, 9.75, 0.25)):
    synthe(("E2", "B2", "E3", "G3", "A#3", "G3", "E3", "B2")[i % 8], t, 0.24, 900 + 40 * i, 0.2, 0.3 * (-1) ** i)
nappe(["E2", "B2", "G3"], 7.3, 2.6, 0.2, 0.6, 0.5, 900)
theremine([(7.5, "G4"), (8.25, "A#4"), (9.0, "B4"), (9.6, None)], 0.22)
for i, t in enumerate(np.arange(9.75, 11.5, 0.125)):
    synthe(("E2", "E3", "B2", "G3", "F#2", "F#3", "C3", "A3")[i % 8], t, 0.24 + 0.012 * i, 1500 + 130 * i, 0.12, 0.35 * (-1) ** i)
for t in (9.75, 10, 10.25, 10.5, 10.75, 11):
    taiko(t, 0.34, 1.2)
# --- 11,75 à 14,25 s : le cavalier vise f7
taiko(11.75, 0.75); sub(11.75, 0.65, 1.8, 49); cuivre(["C2", "G2", "E3"], 1.5, 0.26, 11.75, 1200)
nappe(["C2", "G2", "E3", "F#3"], 11.75, 2.5, 0.3, 0.3, 0.5, 1300)
theremine([(12, "E5"), (12.5, "F#5"), (13.25, "B4"), (14.1, None)], 0.26)
for i, t in enumerate(np.arange(12, 14.5, 0.5)):
    tic(t, 0.07, i % 2 == 1)
# --- 14,5 à 17,25 s : chassé ; la soucoupe descend, le souffle se retient
taiko(14.5, 0.42, 1.2); nappe(["B1", "F2", "B2"], 14.5, 2.5, 0.3, 0.3, 0.3, 600)
for i, t in enumerate(np.arange(14.75, 16.25, 0.25)):
    synthe(("B2", "F3")[i % 2], t, 0.2 + 0.02 * i, 900, 0.16)
soucoupe(15.4, 1.85, 0.5, 60, 190, 8, 0.4, 0.05); montee(15.9, 1.3, 0.26)
theremine([(16.0, "B4"), (16.4, "F5"), (16.9, "B5"), (17.2, None)], 0.26, 0.1, 0.16, 0.06)
# --- 17,25 à 21,5 s : Cxf7, et le roi sort
cuivre(["E1", "E2", "B2", "A#3"], 1.9, 0.5, 17.25, 1900); taiko(17.25, 1.0); taiko(17.262, 0.5, 0.65); sub(17.25, 1.0, 2.2, 41.2); cymbale(17.25, 0.2); cloche(17.25, 0.24, "E3", 4)
nappe(["E2", "B2", "G3"], 17.4, 1.7, 0.22, 0.6, 0.3, 900)
taiko(19, 0.7, 0.85); sub(19, 0.6, 1.6, 36.7); cuivre(["D2", "A2"], 1.2, 0.22, 19, 900)
nappe(["D2", "A2", "F3", "G#3"], 19.1, 2.5, 0.3, 0.5, 0.4, 1100)
theremine([(19.25, "D5"), (19.75, "G#4"), (20.5, "A4"), (21.2, None)], 0.28)
# --- 21,5 à 25 s : c'est risqué, une alarme lente
taiko(21.5, 0.4)
nappe(["C2", "F#2", "C3"], 21.6, 3.5, 0.34, 0.5, 0.4, 700)
for i, t in enumerate(np.arange(21.75, 25, 0.5)):
    sub(t, 0.32, 0.4, 46); synthe(("C4", "F#4")[i % 2], t, 0.2, 1500, 0.3, 0.2)
theremine([(22, "F#5"), (23, "C5"), (24, "B4"), (24.8, None)], 0.18)
# --- 25,25 à 27,25 s : l'erreur
taiko(25.25, 0.75); sub(25.25, 0.6, 1.4, 49); cuivre(["C2", "G2", "D#3"], 1.3, 0.24, 25.25, 1100)
for i, t in enumerate(np.arange(25.5, 27.25, 0.25)):
    synthe(("C3", "G3", "D#3", "F#3")[i % 4], t, 0.2 + 0.02 * i, 1000 + 150 * i, 0.16)
montee(26.5, 0.98, 0.24)
# --- 27,5 à 30 s : l'échec double
cuivre(["E1", "E2", "B2", "E3"], 1.7, 0.46, 27.5, 1900); taiko(27.5, 0.95); sub(27.5, 0.9, 2.0, 41.2); cymbale(27.5, 0.15); cloche(27.5, 0.2, "E3", 4)
nappe(["E2", "B2", "G3", "D4"], 27.6, 2.3, 0.34, 0.3, 0.3, 1600)
theremine([(27.75, "B4"), (28.25, "E5"), (28.75, "G5"), (29.6, None)], 0.32)
# --- 30 à 35 s : la chasse
accords = [(30, ("E2", "B2", "E3", "G3")), (31, ("F2", "C3", "F3", "A3")), (32.25, ("G2", "D3", "G3", "A#3")), (33, ("A2", "E3", "A3", "C4")), (34, ("A#2", "F3", "A#3", "D4"))]
for i, t in enumerate(np.arange(30, 35, 0.125)):
    ac = [a for d0, a in accords if t >= d0][-1]; m = (t - 30) / 5
    synthe(ac[[0, 2, 1, 3, 2, 1, 3, 2][i % 8]], t, (0.42 if i % 4 == 0 else 0.26) * (0.8 + 0.5 * m), 1500 + 2600 * m, 0.13, -0.4 if i % 2 else 0.35)
    if i % 2 == 0:
        spiccato(ac[i // 2 % 2], 0.34 + 0.2 * m, t, 2400 + 1500 * m, -0.2)
    if i % 4 == 0:
        taiko(t, (0.42 if i % 8 == 0 else 0.24) + 0.24 * m, 1 if i % 8 == 0 else 1.35, 0.25 * (-1) ** (i // 4))
theremine([(30, "E5"), (30.5, "G5"), (31, "F5"), (31.5, "A5"), (32.25, "G5"), (33, "C6"), (33.75, "A5"), (34, "D6"), (34.6, None)], 0.3, 0.1, 0.06, 0.2)
for t in (30.5, 31.5, 33, 33.75, 34.5):
    cuivre(["E2", "B2"] if t < 33 else ["A2", "E3"], 0.4, 0.2, t, 1500, 0.015)
# --- 34,75 à 37,25 s : chez toi ; le souffle retenu
taiko(34.75, 0.9); sub(34.75, 0.8, 2.0, 41.2); cymbale(34.75, 0.08)
nappe(["E1", "B1", "E2"], 34.8, 2.6, 0.34, 0.3, 0.12, 320); soucoupe(34.9, 2.3, 0.3, 82, 164, 7, 0.4, 0.05)
for t in (35.25, 35.5):
    sub(t, 0.34, 0.4, 44)
taiko(36, 0.5, 1.2); taiko(36.5, 0.6, 1.1); montee(36.0, 1.22, 0.28)
nappe(["B5", "C6"], 35.2, 2.0, 0.12, 1.5, 0.05, 3800, 1)
cuivre(["E1", "B1", "E2", "G2", "B2"], 2.0, 0.7, 37.25, 2300); taiko(37.25, 1.1); taiko(37.262, 0.6, 0.65); sub(37.25, 1.1, 2.4, 41.2); cymbale(37.25, 0.24); cloche(37.25, 0.34, "E2")
sub(38.3, 0.5, 1.4, 36)
# --- 38,75 à 42 s : l'appel revient, en majeur, et la soucoupe repart
nappe(["E1", "B1", "E2", "G#2", "B2"], 38.7, 2.2, 0.42, 0.6, 1.1, 1200); cloche(39, 0.22, "E3", 3)
theremine([(38.9, "E4"), (39.35, "B4"), (39.8, "G#4"), (40.3, "E5"), (41.2, None)], 0.32)
soucoupe(39.4, 2.5, 0.22, 98, 260, 7, 0.6, 0.8)
finir()
