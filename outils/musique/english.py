"""Musique du film de l'English Opening : une pavane pour consort élisabéthain, sol mineur, 120 à la minute, 42 s, composition maison ;
elle finit en sol majeur, comme le voulait l'époque. Un luth seul sous la pluie, puis les violes, une flûte à bec et un petit tambour ;
quand le cavalier prend la dame, la pavane devient une gaillarde.
La case d5 a sa note, qui porte le même nom : le ré, D5 dans la notation anglaise. La flûte la tient chaque fois que le film montre la case.
Coups forts à 3, 5,5, 9,75, 13, 20, 23,5, 30,5, 35,25, 36,75 et 38,5 s. Voir orchestre.py pour s'en servir.
"""
from orchestre import *


def luth(note, t, vol=0.4, pan=-0.12, d=2.6):
    """Un chœur de luth : deux cordes de boyau pincées du bout du doigt, la grave doublée à l'octave."""
    T, f = temps(d), hz(note)
    x = np.zeros_like(T)
    for c, g in ((0.9991, 1), (1.0009, 0.85)) + (((2.001, 0.4),) if f < 170 else ()):
        for k in range(1, 16):
            if f * c * k < 8000:
                x += g * abs(np.sin(np.pi * k * 0.21)) / k ** 0.95 * np.sin(2 * np.pi * f * c * k * T + 0.7 * k) * np.exp(-T * (1.5 + 0.55 * k + f / 500))
    x += filtre(al.normal(0, 1, len(T)), [700, 2600], "band", 1) * np.exp(-T * 170) * 0.5 + 0.25 * np.sin(2 * np.pi * 190 * T) * np.exp(-T * 32)
    poser(x * np.minimum(1, T / 0.0025) * np.clip((d - T) / 0.4, 0, 1) * 0.42, t, vol, pan, 0.42)


def egrener(notes, t, vol=0.32, pas=0.016, pan=-0.12):
    """L'accord, du pouce vers l'aigu."""
    for i, n in enumerate(notes):
        luth(n, t + i * pas, vol * (1 - 0.06 * i), pan)


def viole(note, t, d, vol=0.3, pan=0.0, clair=2600):
    """Une viole de gambe : deux archets, le son qui s'enfle, un peu de nez, presque pas de vibrato."""
    x = cordes(note, d, 0.075, 0.24, clair, 2)
    x = x + 0.4 * np.stack([filtre(c, [700, 1500], "band", 1) for c in x])
    u = np.linspace(0, 1, x.shape[1])
    x = x * (0.72 + 0.28 * np.sin(np.pi * np.clip(u * 1.15, 0, 1)))
    poser(np.stack([x[0] * (1 - pan * 0.6), x[1] * (1 + pan * 0.6)]), t, vol * 0.36, 0, 0.45)


def flute(note, t, d, vol=0.3, pan=0.2, octave=False):
    """Une flûte à bec : presque un son pur, un petit « tu » au départ, du souffle, un vibrato qui vient tard."""
    D = long(t, d); T, f = temps(D + 0.12), hz(note)
    ph = 2 * np.pi * np.cumsum(f * (1 + 0.0035 * np.sin(2 * np.pi * 4.7 * T) * np.clip((T - 0.35) / 0.5, 0, 1) - 0.012 * np.exp(-T * 45))) / SR
    x = np.sin(ph) + 0.13 * np.sin(2 * ph + 0.4) + 0.16 * np.sin(3 * ph) + 0.03 * np.sin(5 * ph)
    if octave: x += 0.35 * np.sin(2 * ph) + 0.05 * np.sin(6 * ph)
    b = al.normal(0, 1, len(T))
    x += filtre(b, [f * 0.9, min(f * 3.2, 9000)], "band", 1) * (0.05 + 0.5 * np.exp(-T * 60))
    env = np.minimum(1, T / 0.028) * np.where(T < D, 1, np.exp(-(T - D) * 38)) * (0.9 + 0.1 * np.exp(-T * 6))
    poser(x * env * 0.3, t, vol, pan, 0.5)


def tabor(t, vol=0.3, pan=0.15, haut=1.0):
    """Le petit tambour de danse, avec sa corde de timbre."""
    T = temps(0.5)
    x = np.sin(2 * np.pi * (112 * haut * T + 1.1 * np.exp(-T * 38))) * np.exp(-T * 13) + 0.35 * np.sin(2 * np.pi * 178 * haut * T) * np.exp(-T * 20)
    x += filtre(al.normal(0, 1, len(T)), [900, 4200], "band", 1) * (np.exp(-T * 75) * 0.8 + np.exp(-T * 17) * 0.12)
    poser(x * np.minimum(1, T / 0.0015), t, vol * 0.75, pan, 0.38)


# Les accords, du grave à l'aigu : la basse, puis quatre voix.
Gm = ["G2", "D3", "G3", "A#3", "D4"]
GM = ["G2", "D3", "G3", "B3", "D4"]
Cm = ["C3", "G3", "C4", "D#4", "G4"]
Bb = ["A#2", "F3", "A#3", "D4", "F4"]
F = ["F2", "C3", "A3", "C4", "F4"]
Eb = ["D#3", "A#3", "D#4", "G4", "A#4"]
D = ["D3", "A3", "D4", "F#4", "A4"]
D7 = ["D3", "A3", "C4", "F#4", "A4"]
Fd = ["F#2", "C3", "A3", "D#4", "F#4"]
bas = lambda n: n[:-1] + str(int(n[-1]) - 1)


def consort(ac, t, d, vol=0.3, clair=1800):
    for n, p in zip(ac[:4], (-0.1, -0.45, 0.4, 0.15)):
        viole(n, t, d, vol, p, clair)


def fort(ac, t, vol=1.0):
    """Tous les joueurs ensemble."""
    b = ac[0] if hz(ac[0]) < 90 else bas(ac[0])
    egrener(ac, t, 0.5 * vol, 0.011); consort(ac, t, 0.9, 0.34 * vol, 2500); viole(b, t, 1.0, 0.4 * vol, 0, 1300)
    taiko(t, 0.62 * vol, 0.95); tabor(t, 0.42 * vol); sub(t, 0.42 * vol, 1.5, hz(b) if hz(b) < 90 else hz(b) / 2); cymbale(t, 0.035 * vol)


def pavane(t0, accords, vol=1.0, tambour=True):
    """Un accord par seconde : une longue, deux courtes."""
    for i, ac in enumerate(accords):
        t = t0 + i
        consort(ac, t, 0.94, 0.25 * vol)
        egrener(ac, t, 0.3 * vol)
        for u, n in ((0.5, ac[2]), (0.75, ac[3])): luth(n, t + u, 0.24 * vol)
        if tambour:
            for u, v in ((0, 1), (0.5, 0.5), (0.75, 0.65)): tabor(t + u, 0.24 * vol * v)


def gaillarde(t0, accords, vol=1.0, plein=True):
    """Un accord par seconde, huit notes de luth qui courent ; le tambour saute."""
    for i, ac in enumerate(accords):
        t = t0 + i
        consort(ac, t, 0.9, 0.3 * vol, 2300)
        for k, j in enumerate((0, 2, 3, 4, 1, 3, 4, 2)):
            luth(ac[j], t + k * 0.125, (0.42 if k in (0, 4) else 0.27) * vol, -0.25 if k % 2 else 0.05, 1.4)
        for u, v in ((0, 1), (0.25, 0.45), (0.5, 0.75), (0.625, 0.4), (0.75, 0.6)): tabor(t + u, 0.34 * vol * v, 0.2, 1 if u != 0.5 else 1.2)
        if plein:
            taiko(t, 0.3 * vol, 1.15); spiccato(ac[0], 0.6 * vol, t, 1500); spiccato(ac[1], 0.45 * vol, t + 0.5, 1800)


def chant(t0, notes, vol=0.3, tutti=False):
    for n, u, d in notes:
        flute(n, t0 + u, d * 0.95, vol, 0.22, tutti)
        if tutti: viole(n, t0 + u, d * 0.95, vol * 0.85, -0.3, 3000)


def case(t, d=1.0, vol=0.34):
    """La note de d5."""
    flute("D5", t, d, vol, 0.1); luth("D5", t, vol * 0.8, 0.1); luth("D4", t + 0.02, vol * 0.5, -0.1)


# Le chant : quatre secondes sur Gm Cm Gm D, puis quatre sur Sib Fa Mib Ré, qui finit sur la note de la case.
UN = [("D5", 0, 0.75), ("C5", 0.75, 0.25), ("D#5", 1, 0.5), ("D5", 1.5, 0.25), ("C5", 1.75, 0.25), ("A#4", 2, 0.5), ("C5", 2.5, 0.25), ("A#4", 2.75, 0.25), ("A4", 3, 1)]
DEUX = [("D5", 0, 0.5), ("F5", 0.5, 0.5), ("F5", 1, 0.25), ("D#5", 1.25, 0.25), ("C5", 1.5, 0.5), ("D#5", 2, 0.5), ("G5", 2.5, 0.25), ("F#5", 2.75, 0.25), ("D5", 3, 1)]
bout = lambda notes, a, b: [(n, u - a, d) for n, u, d in notes if a <= u < b]

# --- 0 à 5,5 s : la pluie, un luth ; la case ; puis le nom, tout le consort
viole("G2", 0.1, 2.8, 0.22, 0, 900); viole("D3", 0.8, 2.1, 0.18, 0.3, 900)
for t, n in ((0.25, "G3"), (0.5, "A#3"), (0.75, "D4"), (1.0, "G4"), (1.25, "F4"), (1.5, "D#4"), (1.75, "C4"), (2.0, "A3")): luth(n, t, 0.36)
case(2.25, 0.7, 0.28); montee(2.0, 1.0, 0.07)
fort(Gm, 3, 0.95); flute("G5", 3, 0.95, 0.26); flute("D5", 3, 0.95, 0.2, -0.2); consort(Cm, 4, 0.7, 0.28); egrener(Cm, 4, 0.34); flute("D#5", 4, 0.7, 0.26); consort(D, 4.75, 0.7, 0.28); egrener(D, 4.75, 0.34); flute("F#5", 4.75, 0.65, 0.26)
for t in (4, 4.5, 4.75, 5, 5.25): tabor(t, 0.2)
# --- 5,5 à 13 s : la pavane. Le pion, puis le cavalier
fort(Gm, 5.5, 0.7); pavane(5.5, [Gm, Cm, Gm, D], 0.85); case(6.2, 0.7, 0.3); chant(5.5, [n for n in UN if n[1] >= 1.5], 0.26)
fort(Bb, 9.75, 0.75); pavane(9.75, [Bb, F, Eb], 0.95); chant(9.75, bout(DEUX, 0, 3), 0.28); viole("D3", 12.65, 0.35, 0.3); tabor(12.75, 0.25); tabor(12.875, 0.3)
# --- 13 à 16,25 s : le fou. Trois voix entrent l'une après l'autre, comme les trois rayons
fort(Gm, 13, 0.85)
viole("G3", 13.3, 2.8, 0.34, -0.3); luth("G3", 13.3, 0.4); viole("A#3", 13.8, 2.3, 0.32, 0.3); luth("A#3", 13.8, 0.4); case(14.3, 1.7, 0.36); viole("D4", 14.3, 1.8, 0.3)
viole("G2", 13.2, 2.9, 0.3, 0, 1100)
for k, n in enumerate(("G4", "A#4", "D5", "A#4", "G4", "D4")): luth(n, 14.75 + k * 0.25, 0.24, 0.2)
# --- 16,25 à 20 s : il pousse d5, on échange
taiko(16.25, 0.5, 1.1); consort(Fd, 16.25, 0.72, 0.3); egrener(Fd, 16.25, 0.4)
for t, ac in ((17, Cm), (17.75, Fd)): tabor(t, 0.42); taiko(t, 0.35, 1.2); egrener(ac, t, 0.42); consort(ac, t, 0.7, 0.28)
case(18.5, 0.6, 0.28); pavane(18.75, [D], 0.8); flute("A4", 19.25, 0.3, 0.24); flute("C5", 19.6, 0.35, 0.24); montee(19.1, 0.88, 0.1)
# --- 20 à 23,5 s : le fou cloue le cavalier ; le temps s'arrête
fort(Eb, 20, 0.85); nappe(["D#3", "A#3", "D#4", "G4"], 20.1, 1.1, 0.24, 0.1, 0.2, 1500, 0.5); nappe(["C3", "G3", "C4", "D#4"], 21.2, 1.0, 0.24, 0.1, 0.2, 1500, 0.5)
nappe(["D3", "A3", "C4", "F#4"], 22.2, 1.2, 0.3, 0.1, 0.1, 1900, 0.7)
for k in range(13): luth("D4", 20.25 + k * 0.25, 0.22 + 0.012 * k, 0.15 * (-1) ** k, 1.2)
for k, n in enumerate(("G4", "D#4", "C4", "D#4")): flute(n, 20.5 + 0.375 * k, 0.34, 0.2)
montee(22.4, 1.08, 0.17)
# --- 23,5 à 27,5 s : le cavalier prend d5
fort(Gm, 23.5, 1.05); case(23.6, 1.1, 0.4); gaillarde(23.5, [Gm, Cm], 0.75, False); gaillarde(25.5, [Gm, D], 0.8, False); chant(24.75, [("C5", 0, 0.25), ("D#5", 0.25, 0.25), ("D5", 0.75, 0.5), ("A#4", 1.25, 0.5), ("A4", 1.75, 0.5), ("F#4", 2.25, 0.5)], 0.28)
taiko(26.75, 0.5, 1.15)
# --- 27,5 à 30,5 s : il donne son fou, puis sa dame arrive avec échec
fort(Cm, 27.5, 0.7); flute("G5", 27.5, 0.6, 0.26); taiko(28.25, 0.5); egrener(Eb, 28.25, 0.4); consort(Eb, 28.25, 0.7, 0.3)
fort(Fd, 29, 0.8); nappe(["F#2", "C3", "A3", "D#4", "F#4"], 29.1, 1.36, 0.36, 0.1, 0.06, 1900, 0.8); montee(29.3, 1.18, 0.22)
for k in range(8): tabor(29.5 + k * 0.125, 0.14 + 0.03 * k)
# --- 30,5 à 35,25 s : le cavalier prend la dame ; la gaillarde
fort(Gm, 30.5, 1.2); gaillarde(30.5, [Gm, Bb, F], 1.0); chant(30.5, [("D5", 0, 0.5), ("G5", 0.5, 0.375), ("F5", 0.875, 0.125), ("D5", 1, 0.25), ("F5", 1.25, 0.5), ("D#5", 1.75, 0.25), ("C5", 2, 0.5), ("A5", 2.5, 0.25), ("G5", 2.75, 0.25)], 0.3, True)
# La case vide : presque plus rien, et sa note.
taiko(33.5, 0.35); consort(D7, 33.5, 1.65, 0.26); case(33.75, 1.2, 0.38)
for k, n in enumerate(("A3", "C4", "D4", "F#4", "A4", "C5")): luth(n, 33.75 + k * 0.25, 0.26 + 0.02 * k, 0.2)
montee(34.2, 1.03, 0.2)
# --- 35,25 à 38,5 s : il y revient ; la dame donne échec ; tout le monde retient son souffle
fort(Gm, 35.25, 1.15); case(35.3, 1.2, 0.42); gaillarde(35.25, [Gm], 0.9); tabor(36.25, 0.4); tabor(36.375, 0.3); tabor(36.5, 0.45); egrener(Cm, 36.25, 0.4)
fort(D, 36.75, 1.05); flute("F#5", 36.75, 0.6, 0.28); nappe(["D2", "A2", "D3", "F#3", "C4"], 37.1, 1.32, 0.36, 0.1, 0.06, 1700, 0.8); taiko(37.5, 0.4, 1.1)
for k in range(8): tabor(37.5 + k * 0.125, 0.12 + 0.035 * k)
montee(37.3, 1.18, 0.24)
# --- 38,5 à 42 s : mat, sol majeur
fort(GM, 38.5, 1.45); taiko(38.512, 0.5, 0.7); cloche(38.5, 0.2, "G3", 4.5); flute("D5", 38.5, 0.85, 0.36, 0.1, True); flute("B5", 38.5, 0.85, 0.24, -0.2)
taiko(39.4, 0.45, 0.8); sub(39.4, 0.4, 1.4, 49)
consort(GM, 38.6, 2.9, 0.36, 2200); viole("G2", 38.6, 2.9, 0.34, 0, 1300); viole("G4", 38.6, 2.9, 0.22, 0.3)
for n, u, d in (("C5", 39.5, 0.25), ("B4", 39.75, 0.25), ("A4", 40, 0.25), ("B4", 40.25, 0.25), ("D5", 40.5, 1.1)): flute(n, u, d, 0.3)
egrener(["G2", "D3", "G3", "B3", "D4", "G4", "D5"], 40.5, 0.42, 0.05); tabor(40.5, 0.25)
# --- les nuances, d'un bout à l'autre : le consort chuchote pendant qu'on explique, et ouvre aux coups forts
NUANCES = [(0, 0.2), (2.9, 0.28), (3, 0.72), (5.4, 0.55), (5.5, 0.5), (9.7, 0.55), (9.75, 0.62), (12.9, 0.62), (13, 0.8), (13.3, 0.4), (16.2, 0.5), (16.25, 0.7), (19.9, 0.62), (20, 0.85), (20.4, 0.36), (23.4, 0.6),
           (23.5, 1.05), (27.4, 0.75), (29, 0.8), (30.4, 0.85), (30.5, 1.3), (33.4, 1.05), (33.55, 0.4), (35.2, 0.6), (35.25, 1.35), (37, 1), (37.4, 0.6), (38.45, 0.85), (38.5, 1.6), (42, 1.2)]
souffle = np.interp(np.arange(sec.shape[1]) / SR, [horloge(t) for t, _ in NUANCES], [v for _, v in NUANCES])
sec *= souffle; salle *= souffle
finir()
