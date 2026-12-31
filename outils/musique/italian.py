"""Musique provisoire du film de l'Italian Game : une tarentelle en sol majeur, 150 à la minute (un temps = 0,4 s, trois croches par temps), 42 s.
Mandoline, basse pincée et tambourin. Le motif de f7 : trois notes qui montent (ré, sol, si). Coups forts à 6,4, 10,4, 18,8, 25,6, 31,2, 33,2 et 35,6 s.
Voir orchestre.py pour s'en servir.
"""
from orchestre import *

T, C = 0.4, 0.4 / 3


def mandoline(note, t, vol=1.0, d=1.1, pan=0.2):
    """Corde double pincée : des harmoniques qui s'éteignent vite, deux cordes à peine désaccordées."""
    u, f = temps(d), hz(note)
    x = np.zeros_like(u)
    for corde in (1, 1.0022):
        for k in range(1, 15):
            fk = f * corde * k * np.sqrt(1 + 0.0002 * k * k)
            if fk < 11000:
                x += np.sin(np.pi * k * 0.13) / k ** 0.75 * np.sin(2 * np.pi * fk * u + k) * np.exp(-u * (3.2 + 1.5 * k))
    x += filtre(al.normal(0, 1, len(u)), [1800, 6000], "band", 1) * np.exp(-u * 260) * 0.3
    poser(x * np.minimum(1, u / 0.0012) * np.clip((d - u) / 0.2, 0, 1) * 0.42, t, vol, pan, 0.36)


def tremolo(note, t, d, vol, pan=0.2):
    n = int(d / (C / 2))
    for i in range(n):
        mandoline(note, t + i * C / 2, vol * (0.55 + 0.45 * np.sin(np.pi * (i + 1) / (n + 1))) * (1 if i % 2 == 0 else 0.8), 0.5, pan)


def tambourin(t, vol=1.0, sec_=True):
    u = temps(0.3)
    x = filtre(al.normal(0, 1, len(u)), 6500, "high") * np.exp(-u * 26) * 0.5
    for f in (5200, 6900, 8300, 9700):
        x += 0.12 * np.sin(2 * np.pi * f * u + al.random() * 6) * np.exp(-u * 19)
    if sec_:
        x += np.sin(2 * np.pi * (190 * u + 5 * (1 - np.exp(-u * 40)))) * np.exp(-u * 24) * 0.7
    poser(x * np.minimum(1, u / 0.001), t, vol, -0.3, 0.3)


def basse(note, t, vol=0.7):
    poser(cordes(note, 0.09, 0.004, 0.32, 1500, 5), t, vol, 0, 0.25)


def danse(t0, t1, accords, vol=1.0, plein=False):
    """Le pas de la tarentelle : basse sur le temps, accords pincés sur les deux autres croches."""
    for i, t in enumerate(np.arange(t0, t1 - 0.01, T)):
        a = accords[int((t - t0) / (2 * T) + 0.01) % len(accords)]
        basse(a[0] if i % 2 == 0 else a[1], t, 0.75 * vol)
        for k in (1, 2):
            for n in a[2:]:
                mandoline(n, t + k * C, (0.2 if k == 1 else 0.26) * vol, 0.4, -0.35)
        for k in range(3):
            tambourin(t + k * C, (0.3, 0.1, 0.17)[k] * vol, k == 0)
        if plein:
            taiko(t, (0.5 if i % 2 == 0 else 0.3) * vol, 1.1 if i % 2 == 0 else 1.4, 0.2 * (-1) ** i)
            for k in range(3):
                spiccato(a[2 + k % (len(a) - 2)], (0.5 if k == 0 else 0.3) * vol, t + k * C, 3600, 0.4)


def air(t0, notes, vol=0.5):
    """Une note par croche ; « - » prolonge, « . » se tait."""
    for i, n in enumerate(notes.split()):
        if n not in "-.":
            mandoline(n, t0 + i * C, vol * (1.15 if i % 3 == 0 else 0.9), 0.9)


def coup(t, notes, force=1.0):
    cuivre(notes, 1.2, 0.34 * force, t, 1500); taiko(t, 0.85 * force); sub(t, 0.75 * force, 1.6, 49); tambourin(t, 0.5 * force)


SOL, DO, RE, MIm, SI7 = ("G2", "D3", "G3", "B3", "D4"), ("C2", "G2", "G3", "C4", "E4"), ("D2", "A2", "F#3", "C4", "D4"), ("E2", "B2", "G3", "B3", "E4"), ("B1", "F#2", "F#3", "A3", "D#4")
# --- 0 à 5,6 s : le noir, la mandoline seule, puis le nom
nappe(["G1", "D2", "B2"], 0.05, 3.6, 0.3, 1.6, 0.5, 520)
for n, t in (("D5", 0.4), ("G5", 1.2), ("B5", 2.4)):
    tremolo(n, t, 0.8, 0.42); piano(n[:-1] + "4", t, 0.3)
for i in range(9):
    tambourin(3.6 - (9 - i) * C / 2, 0.04 + 0.022 * i, False)
coup(3.6, ["G1", "G2", "D3", "B3"], 0.7); cloche(3.6, 0.16, "G3", 4); nappe(["G2", "D3", "B3", "G4"], 3.6, 1.7, 0.36, 0.05, 0.5, 1900)
air(4.4, "D5 E5 F#5 G5 - D5 B4 - -", 0.42)
# --- 5,6 à 10,4 s : la danse part
danse(5.6, 10.4, [SOL, SOL, DO, SOL, DO, RE], 0.8)
air(5.6, "B4 C5 D5 E5 D5 C5 D5 - B4 G4 - - B4 C5 D5 E5 F#5 G5 E5 - C5 C5 - - B4 C5 D5 E5 D5 C5 A4 B4 C5 D5 E5 F#5", 0.55)
for t, v in ((6.4, 0.6), (7.2, 0.35), (8.4, 0.4), (9.2, 0.35)):
    taiko(t, v)
sub(6.4, 0.5, 1.2, 49)
# --- 10,4 à 16,4 s : le fou vise f7, puis le roi, seul
coup(10.4, ["G1", "G2", "D3", "G3"]); cymbale(10.4, 0.1)
nappe(["G2", "D3", "B3", "F#4"], 10.5, 2.5, 0.4, 0.3, 0.4, 1700)
for n, t in (("D5", 10.8), ("G5", 11.2), ("B5", 11.6)):
    mandoline(n, t, 0.7, 1.6); cloche(t, 0.07, n, 2.5)
tremolo("B5", 12, 0.9, 0.32)
nappe(["E2", "B2", "G3", "E4"], 13.2, 2.9, 0.42, 0.25, 0.4, 1200); cuivre(["E1", "E2", "B2"], 1.5, 0.26, 13.2, 800); taiko(13.2, 0.45); sub(13.2, 0.4, 1.6, 41)
for n, t in (("E4", 13.6), ("G4", 14), ("F#4", 14.4), ("D#4", 14.8)):
    piano(n, t, 0.42)
for t in (13.6, 14.4, 15.2):
    sub(t, 0.3, 0.5, 44)
for i in range(12):
    tambourin(15.6 + i * C / 2, 0.03 + 0.015 * i, False)
# --- 16,4 à 24 s : la danse en mineur
danse(16.4, 19.2, [MIm, MIm, SI7, MIm], 0.8)
air(16.4, "E5 F#5 G5 F#5 E5 D#5 E5 - B4 G4 - - F#4 G4 A4 B4 A4 F#4 E4 - -", 0.52)
for t in (16.8, 17.6):
    taiko(t, 0.4)
coup(18.8, ["E1", "E2", "B2"], 0.75)
danse(19.2, 22, [MIm, DO, SI7, SI7], 0.42)
nappe(["E3", "B3", "G4"], 19.2, 2.6, 0.24, 0.3, 0.3, 1400)
for n, t in (("B4", 19.6), ("C5", 20.4), ("A4", 21.2)):
    tremolo(n, t, 0.7, 0.32)
danse(22, 24, [DO, RE], 0.8)
air(22, "C5 D5 E5 G5 E5 C5 D5 E5 F#5 A5 F#5 D5", 0.52)
for t in (22.4, 23.2):
    taiko(t, 0.42)
# --- 24 à 30,8 s : le cavalier saute, le piège, puis f7 encore
tremolo("D5", 24, 1.4, 0.34); nappe(["D2", "A2", "C3"], 24, 1.4, 0.3, 0.9, 0.1, 700); montee(24.4, 1.2, 0.22)
coup(25.6, ["G1", "D2", "G2", "D3"]); cymbale(25.6, 0.12)
nappe(["C#2", "G2", "E3", "A#3"], 25.8, 2.5, 0.34, 0.4, 0.2, 1000, 1)
for t in (26, 26.4, 27.2, 27.6):
    sub(t, 0.36, 0.4, 44)
piano("A#3", 26, 0.4); piano("G3", 27.2, 0.4)
nappe(["D2", "A2", "F#3", "C4"], 28.4, 2.3, 0.42, 0.2, 0.2, 1800)
for t0, v in ((28.4, 0.6), (29.6, 0.75)):
    for i, n in enumerate(("D5", "G5", "B5")):
        mandoline(n, t0 + i * T, v, 1.2); cloche(t0 + i * T, 0.07, n, 2.2)
    taiko(t0, 0.4)
# --- 30,8 à 35,6 s : tout s'emballe
danse(30.8, 35.2, [MIm, MIm, SI7, DO, RE, RE], 1.0, True)
coup(31.2, ["E1", "E2", "B2", "G3"], 0.9)
air(31.2, "E5 F#5 G5 B5 G5 E5 D#5 E5 F#5 A5 F#5 D#5 E5 F#5 G5 G5 A5 B5 C5 D5 E5 G5 E5 C5 F#5 G5 A5 C5 A5 F#5", 0.6)
coup(33.2, ["C2", "G2", "E3", "G3"], 1.0); cymbale(33.2, 0.12); taiko(34.4, 0.7)
montee(34.7, 0.88, 0.24)
coup(35.6, ["G1", "D2", "G2", "B2", "D3"], 1.35); taiko(35.612, 0.6, 0.65); cymbale(35.6, 0.24); cloche(35.6, 0.28, "G2", 5)
# --- 35,8 à 38,8 s : les cases se ferment, le roi tombe
nappe(["G2", "D3", "B3", "G4"], 35.8, 2.8, 0.36, 0.3, 0.4, 1600)
for n, t in (("D5", 35.8), ("G5", 36), ("B5", 36.2), ("D5", 36.6), ("G5", 36.8), ("B5", 37)):
    mandoline(n, t, 0.5, 1.4)
taiko(37.5, 0.45); cloche(37.6, 0.2, "G3", 3); sub(38.5, 0.55, 1.2, 36); taiko(38.5, 0.35, 0.7)
# --- 38,8 à 42 s : la danse revient, en majeur, et s'arrête net
danse(38.8, 40.4, [SOL, RE], 0.9)
air(38.8, "B4 C5 D5 E5 D5 C5 A4 B4 C5 D5 E5 F#5 G5 - - D5 - - G5", 0.62)
coup(40.4, ["G1", "G2", "D3", "B3"], 0.7); coup(41.2, ["G1", "G2", "D3", "G3"], 0.8)
nappe(["G2", "D3", "B3", "G4"], 40.4, 1.4, 0.3, 0.05, 0.2, 1800)
finir()
