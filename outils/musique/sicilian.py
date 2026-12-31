"""Musique du film de la Sicilian : une tarentelle sombre en ré mineur, 160 à la minute (un temps = 0,375 s, trois croches par temps), 42 s.
Guitare battente, guimbarde (le marranzano sicilien), grand tambour sur cadre, un violon au plus fort. La note du film est le ré 4 (D4), comme la case d4.
Coups forts à 6, 8,25, 13,5, 15, 21,75, 27,375, 32,625 et 37,125 s. Voir orchestre.py pour s'en servir.
"""
from orchestre import *

T, C = 0.375, 0.125


def guitare(note, t, vol=1.0, d=1.6, pan=-0.15, dur=0.21):
    """Corde de métal grattée près du chevalet : claire, un peu sèche, avec le bois de la caisse. `dur` : où l'on pince."""
    u, f = temps(d), hz(note)
    x = np.zeros_like(u)
    for corde, g in ((1, 1), (1.0015, 0.8)):
        for k in range(1, 17):
            fk = f * corde * k * np.sqrt(1 + 0.00012 * k * k)
            if fk < 9500:
                x += g * np.sin(np.pi * k * dur) / k ** 0.95 * np.sin(2 * np.pi * fk * u + k) * np.exp(-u * (1.9 + 0.95 * k))
    x += 0.5 * np.sin(2 * np.pi * 105 * u) * np.exp(-u * 30) + filtre(al.normal(0, 1, len(u)), [900, 4500], "band", 1) * np.exp(-u * 210) * 0.35
    poser(x * np.minimum(1, u / 0.0015) * np.clip((d - u) / 0.25, 0, 1) * 0.42, t, vol, pan, 0.38)


def gratter(notes, t, vol=1.0, haut=True, d=0.9):
    """Un accord gratté, corde après corde."""
    for i, n in enumerate(notes if haut else notes[::-1]):
        guitare(n, t + i * 0.011, vol * 0.62, d, -0.3)


def guimbarde(t, vol=0.4, voyelle=(500, 1500), d=0.5, note="D2"):
    """Le marranzano : une lame qui bourdonne sur une seule note, la bouche fait glisser les harmoniques."""
    u, f = temps(d), hz(note)
    x, g = np.zeros_like(u), voyelle[0] + (voyelle[1] - voyelle[0]) * np.clip(u / (d * 0.55), 0, 1)
    for k in range(1, 40):
        fk = f * k
        bouche = np.exp(-(((fk - g) / 170) ** 2)) + 0.45 * np.exp(-(((fk - 2 * g) / 260) ** 2)) + 0.10
        x += np.sin(2 * np.pi * fk * u + k * 1.7) / k ** 0.25 * bouche
    poser(x * np.exp(-u * 5.5) * np.minimum(1, u / 0.002) * np.clip((d - u) / 0.1, 0, 1) * 0.3, t, vol, 0.35, 0.25)


def tammorra(t, vol=1.0, grave=True):
    """Le grand tambour sur cadre : une peau grave, des cymbalettes de fer-blanc."""
    u = temps(0.5)
    x = filtre(al.normal(0, 1, len(u)), [3800, 9000], "band", 1) * np.exp(-u * 24) * 0.5
    for f in (3900, 5100, 6700):
        x += 0.08 * np.sin(2 * np.pi * f * u + al.random() * 6) * np.exp(-u * 20)
    if grave:
        x += np.sin(2 * np.pi * (92 * u + 3.2 * (1 - np.exp(-u * 28)))) * np.exp(-u * 11) * 1.1
    poser(x * np.minimum(1, u / 0.001), t, vol, -0.2, 0.3)


def danse(t0, t1, accords, vol=1.0, plein=False):
    """Basse sur le temps, la guitare gratte les deux autres croches, la guimbarde répond."""
    for i, t in enumerate(np.arange(t0, t1 - 0.01, T)):
        a = accords[int((t - t0) / (2 * T) + 0.01) % len(accords)]
        guitare(a[0] if i % 2 == 0 else a[1], t, 0.95 * vol, 1.2, 0, 0.3)
        gratter(a[2:], t + C, 0.3 * vol, True, 0.4); gratter(a[2:], t + 2 * C, 0.42 * vol, False, 0.5)
        guimbarde(t, 0.3 * vol, (420, 1300) if i % 2 == 0 else (1300, 600), 0.36)
        for k in range(3):
            tammorra(t + k * C, (0.5, 0.13, 0.26)[k] * vol, k == 0)
        if plein:
            taiko(t, (0.55 if i % 2 == 0 else 0.32) * vol, 1.0 if i % 2 == 0 else 1.35, 0.2 * (-1) ** i)
            for k in range(3):
                spiccato(a[2 + k % (len(a) - 2)], (0.55 if k == 0 else 0.32) * vol, t + k * C, 3400, 0.4)


def air(t0, notes, vol=0.6, violon=0.0):
    """Une note par croche ; « - » prolonge, « . » se tait."""
    l = notes.split()
    for i, n in enumerate(l):
        if n in "-.":
            continue
        j = i + 1
        while j < len(l) and l[j] == "-":
            j += 1
        guitare(n, t0 + i * C, vol * (1.15 if i % 3 == 0 else 0.88), 1.2, 0.2, 0.12)
        if violon:
            poser(cordes(n, (j - i) * C * 0.9, 0.012, 0.08, 4200, 5), t0 + i * C, violon, 0.15, 0.4)


def coup(t, notes, force=1.0, grave=36.7):
    cuivre(notes, 1.2, 0.34 * force, t, 1400); taiko(t, 0.88 * force); sub(t, 0.8 * force, 1.8, grave); tammorra(t, 0.5 * force)
    gratter(["D3", "A3", "D4", "F4", "A4"] if notes[0][0] == "D" else notes[-3:], t, 0.7 * force, True, 1.8)


REm, SOLm, LA7, SIb = ("D2", "A2", "F3", "A3", "D4"), ("G2", "D3", "G3", "A#3", "D4"), ("A2", "E3", "G3", "C#4", "E4"), ("A#1", "F2", "F3", "A#3", "D4")
# --- 0 à 5,6 s : le noir, la guimbarde seule, le volcan qui gronde, puis le nom
nappe(["D1", "A1", "D2"], 0.05, 3.7, 0.34, 1.8, 0.4, 380)
for i, t in enumerate(np.arange(0.375, 3.5, 0.75)):
    guimbarde(t, 0.5, ((420, 1500), (1500, 520))[i % 2], 0.9); guimbarde(t + 0.5, 0.26, (700, 1200), 0.3)
for n, t in (("D4", 0.75), ("F4", 1.5), ("D#4", 2.25), ("D4", 3.0)):
    guitare(n, t, 0.85, 2.4)
for i in range(6):
    tammorra(3.75 - (6 - i) * C, 0.06 + 0.04 * i, False)
coup(3.75, ["D1", "D2", "A2", "D3"], 0.85); cloche(3.75, 0.2, "D3", 5); nappe(["D2", "A2", "F3", "D4"], 3.75, 1.8, 0.4, 0.05, 0.5, 1700)
air(4.5, "A4 A#4 A4 G4 F4 E4 D4 - -", 0.6)
# --- 6 à 10,5 s : e4 frappe, c5 répond, la danse part
coup(6, ["G1", "G2", "D3"], 0.62, 49); nappe(["G2", "D3", "A#3"], 6, 2.0, 0.26, 0.2, 0.3, 900)
for t in (6.75, 7.125, 7.5):
    guimbarde(t, 0.34, (500, 1400), 0.36); tammorra(t, 0.24)
coup(8.25, ["D1", "D2", "A2", "D3"], 0.95); cymbale(8.25, 0.08)
danse(8.25, 10.5, [REm, REm, LA7], 0.72)
air(8.25, "D5 E5 F5 E5 D5 C#5 D5 - A4 F4 - A4 A#4 A4 G4 E4 - C#4", 0.62)
# --- 10,5 à 13,5 s : le rayon vers d4, le ré 4 qui sonne
nappe(["D2", "A2", "F3", "E4"], 10.5, 2.6, 0.36, 0.3, 0.4, 1300)
for i, t in enumerate(np.arange(10.6875, 13.1, T)):
    guitare("D4", t, 0.8 - 0.05 * i, 1.8); guimbarde(t, 0.26, (500, 1600), 0.4)
    if i % 2 == 0:
        cloche(t, 0.09, "D4", 3)
montee(12.6, 0.88, 0.16)
# --- 13,5 à 17,4 s : d4, et l'échange
coup(13.5, ["A#0", "A#1", "F2", "D3"], 0.75, 58.3); nappe(["A#1", "F2", "D3", "A3"], 13.5, 1.5, 0.34, 0.1, 0.2, 1200)
for t in (13.875, 14.25, 14.625):
    tammorra(t, 0.3); guimbarde(t, 0.3, (1300, 500), 0.36)
coup(15, ["D1", "D2", "A2", "D3"], 0.95)
danse(15, 17.25, [REm, SOLm, REm], 0.72)
air(15, "A4 A#4 C5 D5 C5 A#4 A#4 A4 G4 A4 - - F4 G4 A4 D4 - -", 0.62)
# --- 17,4 à 21,75 s : trois prises, puis on compte les pions
for t, n in ((17.625, ["G3", "A#3", "D4"]), (18, ["A3", "C#4", "E4"]), (18.375, ["A#3", "D4", "F4"])):
    gratter(n, t, 1.0, True, 0.8); taiko(t, 0.5, 1.15); tammorra(t, 0.4)
nappe(["D2", "A2", "D3", "F3"], 18.9, 2.6, 0.34, 0.3, 0.4, 1100); cloche(19.125, 0.13, "A3", 3)
for n, t in (("F4", 19.125), ("A4", 19.875), ("D5", 20.25)):
    guitare(n, t, 0.8, 2.2); piano(n, t, 0.22)
for i in range(8):
    tammorra(20.75 + i * C, 0.05 + 0.03 * i, False)
montee(20.9, 0.85, 0.16)
# --- 21,75 à 24 s : le cavalier vise d4
coup(21.75, ["D1", "D2", "A2", "F3"], 0.85)
nappe(["D2", "A2", "F3", "E4"], 21.9, 2.0, 0.34, 0.3, 0.3, 1400)
for i, t in enumerate(np.arange(22.125, 23.8, T)):
    guitare("D4", t, 0.8, 1.6); guimbarde(t, 0.28, (500, 1600), 0.4); tammorra(t, 0.18)
# --- 24 à 28 s : tout le monde sort
danse(24, 27.375, [REm, SOLm, LA7, REm, LA7], 0.95, True)
air(24, "D5 E5 F5 G5 F5 E5 D5 A#4 D5 G5 F5 D5 C#5 E5 G5 A5 G5 E5 F5 E5 D5 A4 D5 F5 E5 C#5 A4", 0.62, 0.42)
coup(27.375, ["D1", "D2", "A2", "D3"], 1.0); cymbale(27.375, 0.1)
# --- 28 à 32 s : dame et cavalier visent h2, un gardien, la faute
nappe(["D2", "A2", "F3"], 27.6, 1.9, 0.34, 0.2, 0.3, 1200)
for n, t in (("A4", 28.125), ("F4", 28.5)):
    guitare(n, t, 0.8, 1.8); cloche(t, 0.08, n, 2.5)
nappe(["D#2", "A#2", "G3"], 29.25, 1.6, 0.36, 0.2, 0.2, 1000); cuivre(["D#1", "D#2"], 1.2, 0.24, 29.25, 700)
for t in (29.25, 29.625, 30, 30.375):
    guimbarde(t, 0.32, (1300, 500), 0.36); sub(t, 0.24, 0.4, 44)
taiko(30.75, 0.6, 1.2); gratter(["C#4", "E4", "G4"], 30.75, 0.9, False, 1.2); nappe(["A1", "E2", "C#3", "G3"], 30.8, 1.9, 0.34, 0.6, 0.05, 1300, 1)
for i in range(14):
    tammorra(30.875 + i * C, 0.05 + 0.024 * i, i % 3 == 0)
montee(31.3, 1.32, 0.28)
# --- 32,625 à 36,5 s : le saut en d4
coup(32.625, ["D1", "A1", "D2", "D3", "D4"], 1.25); taiko(32.637, 0.55, 0.65); cymbale(32.625, 0.2); cloche(32.625, 0.26, "D4", 5)
danse(33, 34.5, [REm, SOLm], 0.7, True)
air(33, "D5 F5 A5 D5 F5 A5 D5 G5 A#5 D5 G5 A#5", 0.6, 0.38)
coup(34.875, ["A0", "A1", "E2", "C#3"], 0.75, 55)
nappe(["A1", "E2", "A2"], 35, 2.1, 0.32, 0.4, 0.05, 420)
for t in (35.25, 35.55, 36, 36.3, 36.6):
    sub(t, 0.36, 0.4, 44)
guimbarde(35.25, 0.4, (420, 1500), 0.8); guimbarde(36, 0.4, (1500, 420), 0.8)
nappe(["A4", "A#4"], 35.4, 1.7, 0.15, 1.4, 0.05, 3600, 1); montee(35.7, 1.4, 0.3)
# --- 37,125 s : mat, le roi tombe
coup(37.125, ["D1", "A1", "D2", "F2", "D3"], 1.4); taiko(37.137, 0.6, 0.65); cymbale(37.125, 0.24); cloche(37.125, 0.32, "D3", 5)
sub(38.25, 0.55, 1.3, 36); taiko(38.25, 0.35, 0.7)
# --- 38,6 à 42 s : la danse revient une dernière fois et s'arrête net
danse(38.625, 40.5, [REm, SOLm, LA7], 0.85)
air(38.625, "D5 E5 F5 E5 D5 C#5 D5 - A#4 G4 - A#4 A4 - C#5", 0.66, 0.3)
coup(40.5, ["D1", "D2", "A2", "D3"], 0.8); nappe(["D2", "A2", "F3", "D4"], 40.5, 1.2, 0.32, 0.05, 0.3, 1600); guitare("D4", 40.875, 0.8, 1.2); guimbarde(40.5, 0.4, (420, 1500), 0.9)
sec *= 0.86; salle *= 0.86  # aussi fort que les autres films
finir()
