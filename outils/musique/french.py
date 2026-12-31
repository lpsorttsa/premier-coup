"""Musique du film de la French : 120 à la minute, à quatre temps, 42 s, ré mineur. Un accordéon musette, seul dans la nuit, puis la contre-attaque :
la guitare fait la pompe, comme dans le jazz manouche, et l'accordéon s'emballe. Mélodie écrite pour le film.
Coups forts à 6, 7,5, 10,25, 16,5, 26,5, 27,5 (d4 tombe), 29,75, 32, 33, 34,75 et 36,75 s (le mat). Voir orchestre.py pour s'en servir.
"""
from orchestre import *


def accordeon(note, t, d, vol, pan=0.0, clair=3400, attaque=0.03, salle_=0.35, enfle=0.0):
    """Trois anches par note, une juste, une trop basse, une trop haute : elles battent entre elles, c'est le son musette."""
    d = long(t, d); L = int(SR * (d + 0.09)); T = np.arange(L) / SR; y = np.zeros((2, L)); f = hz(note)
    souffle = 1 + 0.05 * np.sin(2 * np.pi * 5.2 * T) * np.clip((T - 0.25) / 0.4, 0, 1)
    for cents, a, p in ((-13, 0.8, 0.3), (0, 1.0, 0.5), (15, 0.8, 0.7)):
        v = scie(f * 2 ** (cents / 1200), L)
        v = v - 0.55 * np.roll(v, int(SR / f / 2))  # une anche : creuse, un peu nasale
        y[0] += v * a * (1 - p); y[1] += v * a * p
    env = np.minimum(1, T / attaque) * np.where(T < d, 1, np.exp(-(T - d) * 45)) * (1 - enfle + enfle * np.minimum(1, T / max(d, 0.01)) ** 1.5) * souffle
    y = np.stack([filtre(c, clair) + 0.5 * filtre(c, [900, 2300], "band", 1) for c in y]) * env / 2.4
    poser(np.stack([y[0] * (1 - pan * 0.5), y[1] * (1 + pan * 0.5)]), t, vol, 0, salle_)


def soufflet(notes, t, d, vol, **k):
    for n in notes:
        accordeon(n, t, d, vol / len(notes) ** 0.5, **k)


def corde(note, d, brillant=0.5, amorti=0.996):
    """Une corde pincée (Karplus-Strong)."""
    f, L = hz(note), int(SR * d); n = max(2, round(SR / f + 0.5)); y = np.empty(L + n)
    y[:n] = filtre(al.normal(0, 1, n * 4), 1200 + 6000 * brillant)[-n:]
    y[:n] -= y[:n].mean(); y[:n] /= np.abs(y[:n]).max()
    for i in range(n, L + n, n - 1):  # par blocs : chaque période dérive de la précédente
        j = min(i + n - 1, L + n); b = y[i - n:j - n]; c = y[i - n + 1:j - n + 1]
        y[i:j] = amorti * 0.5 * (b + c[:len(b)])
    return y[n:] * np.clip((d - np.arange(L) / SR) / 0.03, 0, 1)


def contrebasse(note, t, vol, d=0.45):
    x = filtre(corde(note, d + 0.2, 0.05, 0.992), 700) * 1.6
    T = np.arange(len(x)) / SR
    poser(x * np.where(T < d, 1, np.exp(-(T - d) * 30)), t, vol, -0.1, 0.2)


def pompe(notes, t, vol, long=0.1, pan=0.3):
    """Un coup de guitare sec, les cordes l'une après l'autre."""
    for i, n in enumerate(notes):
        x = corde(n, 0.32, 0.75, 0.994); T = np.arange(len(x)) / SR
        poser(x * np.where(T < long, 1, np.exp(-(T - long) * 38)), t + i * 0.006, vol / len(notes) ** 0.5, pan, 0.2)


def arpege(notes, t, pas, vol, d=1.6):
    for i, n in enumerate(notes):
        poser(corde(n, d, 0.45, 0.998), t + i * pas, vol, 0.3 * (-1) ** i, 0.45)


RE, SOL, LA, SIB = ("D3", "A3", "D4", "F4"), ("D3", "G3", "A#3", "D4"), ("C#3", "G3", "A3", "E4"), ("D3", "F3", "A#3", "D4")

# --- 0 à 6 s : la nuit, un accordéon seul, puis le nom
nappe(["D1", "D2", "A2"], 0.1, 5.6, 0.3, 2.2, 1.0, 420)
for n, t, d in (("A4", 0.5, 0.7), ("A#4", 1.25, 0.22), ("A4", 1.5, 0.7), ("F5", 2.25, 0.7), ("E5", 3.0, 0.45)):
    accordeon(n, t, d, 0.3, 0.1, 2600, 0.05, 0.6)
cloche(3.5, 0.2, "D3"); sub(3.5, 0.35, 2.0, 36.7 * 1.5); arpege(("D3", "A3", "D4", "F4", "A4", "E5"), 3.5, 0.08, 0.4, 2.4)
soufflet(("D4", "F4", "A4", "D5"), 3.5, 1.9, 0.42, enfle=0.35, salle_=0.55)
# --- 6 à 11,25 s : e4, puis e6, puis d5
taiko(6, 0.6); sub(6, 0.55, 1.6, 49); cuivre(["G2", "D3"], 1.0, 0.2, 6, 800); arpege(("G2", "D3", "A#3", "D4"), 6, 0.05, 0.36)
taiko(7.5, 0.55, 1.15); sub(7.5, 0.45, 1.4, 55); arpege(("A2", "E3", "A3", "C#4", "G4"), 7.5, 0.05, 0.42, 2.0)
for n, t, d in (("A4", 7.75, 0.45), ("A#4", 8.25, 0.2), ("A4", 8.5, 0.45), ("E5", 9.0, 0.45), ("D5", 9.5, 0.22)):
    accordeon(n, t, d, 0.34, 0.1, 3000, salle_=0.45)
contrebasse("D2", 9.75, 0.7, 0.4); taiko(9.75, 0.32)
taiko(10.25, 0.8); sub(10.25, 0.7, 1.8, 58); cuivre(["A#1", "F2", "A#2", "D3"], 1.0, 0.28, 10.25, 1300); soufflet(("D4", "F4", "A#4", "D5"), 10.25, 0.9, 0.5)
# --- 11,5 à 14 s : les Blancs avancent, la chaîne se tend
taiko(11.5, 0.6, 0.85); sub(11.5, 0.5, 1.6, 49); nappe(["G2", "D3", "A#3"], 11.5, 2.5, 0.3, 0.2, 0.4, 1000)
for i, t in enumerate(np.arange(11.75, 14, 0.5)):
    contrebasse(("G2", "D2", "G2", "D2", "C#2")[i], t, 0.6); pompe(SOL if i < 4 else LA, t + 0.25, 0.3)
for n, t, d in (("A#4", 11.75, 0.7), ("A4", 12.5, 0.22), ("G4", 12.75, 0.45), ("D5", 13.25, 0.45), ("C#5", 13.75, 0.4)):
    accordeon(n, t, d, 0.34, 0.1, 3000)
# --- 14,25 à 16,25 s : le fou enfermé ; presque plus rien
nappe(["D2", "A2"], 14.2, 2.1, 0.22, 0.4, 0.3, 500)
for n, t, d in (("F4", 14.25, 0.7), ("E4", 15.0, 0.45), ("D4", 15.5, 0.75)):
    accordeon(n, t, d, 0.3, 0, 1500, 0.06, 0.65)
montee(15.7, 0.8, 0.14)
# --- 16,5 à 24 s : la contre-attaque ; la pompe s'installe
taiko(16.5, 0.85); sub(16.5, 0.75, 1.6, 55); cuivre(["D2", "A2", "D3"], 0.9, 0.32, 16.5, 1600)
grille = [(16.5, RE, "D2", "A1"), (18.5, SOL, "G2", "D2"), (20.5, LA, "A1", "E2"), (22.5, RE, "D2", "A1"), (24.0, SIB, "A#1", "F2")]
for i, t in enumerate(np.arange(16.5, 24, 0.25)):
    _, ac, b1, b2 = [g for g in grille if t >= g[0]][-1]; m = (t - 16.5) / 7.5
    if i % 2 == 0: contrebasse(b1 if i % 4 == 0 else b2, t, 0.7 + 0.15 * m, 0.2); pompe(ac, t, 0.14, 0.05)
    else: pompe(ac, t, 0.42 + 0.15 * m); tic(t, 0.05 + 0.04 * m)
    if i % 4 == 0: taiko(t, 0.3 + 0.15 * m, 1.1)
for n, t, d in (("D5", 16.75, 0.2), ("E5", 17.0, 0.2), ("F5", 17.25, 0.45), ("E5", 17.75, 0.1), ("D5", 17.875, 0.1), ("C#5", 18.0, 0.2), ("D5", 18.25, 0.7),
                ("A#4", 19.0, 0.2), ("D5", 19.25, 0.2), ("G5", 19.5, 0.45), ("F5", 20.0, 0.1), ("E5", 20.125, 0.1), ("D5", 20.25, 0.2),
                ("C#5", 20.5, 0.2), ("E5", 20.75, 0.2), ("G5", 21.0, 0.2), ("A#5", 21.25, 0.2), ("A5", 21.5, 0.8), ("F5", 22.5, 0.2), ("E5", 22.75, 0.2), ("D5", 23.0, 0.2), ("A5", 23.25, 0.6)):
    accordeon(n, t, d, 0.36, 0.12)
# --- 24,25 à 26,5 s : ils roquent ; le souffle retenu
taiko(24.25, 0.55, 0.9); arpege(("A#2", "F3", "A#3", "D4"), 24.25, 0.06, 0.4)
soufflet(("G#4", "B4", "D5"), 24.5, 1.75, 0.4, enfle=0.75, clair=3600); nappe(["E2", "B2"], 24.4, 2.0, 0.26, 0.6, 0.1, 700)
for i, t in enumerate(np.arange(25.5, 26.5, 0.125)): spiccato("E3", 0.3 + 0.05 * i, t, 2200 + 200 * i)
montee(25.4, 1.1, 0.24)
# --- 26,5 à 31 s : d4 tombe, puis e5
taiko(26.5, 0.9); sub(26.5, 0.7, 0.9, 55); soufflet(("A3", "C#4", "G4", "A4"), 26.5, 0.35, 0.5); cuivre(["A1", "E2", "A2"], 0.5, 0.36, 26.5, 1800)
taiko(27, 0.55, 1.2); pompe(LA, 27, 0.6)
taiko(27.5, 1.1); sub(27.5, 1.0, 2.0, 73.4 / 2 * 1.5); cymbale(27.5, 0.17); cuivre(["D2", "A2", "D3", "F3"], 1.4, 0.55, 27.5, 2100); cloche(27.5, 0.22, "D3", 5)
soufflet(("D4", "F4", "A4", "D5"), 27.5, 0.7, 0.55)
grille = [(27.5, RE, "D2", "A1"), (29.5, SIB, "A#1", "F2"), (30.5, LA, "A1", "E2"), (32, SOL, "G2", "D2"), (33, RE, "D2", "A1")]
for i, t in enumerate(np.arange(28, 34.5, 0.25)):
    _, ac, b1, b2 = [g for g in grille if t >= g[0]][-1]
    if i % 2 == 0: contrebasse(b1 if i % 4 == 0 else b2, t, 0.85, 0.2); pompe(ac, t, 0.18, 0.05)
    else: pompe(ac, t, 0.58); tic(t, 0.09)
    if i % 2 == 0: taiko(t, 0.42 if i % 4 == 0 else 0.25, 1.1)
for n, t, d in (("F5", 28.25, 0.2), ("E5", 28.5, 0.1), ("F5", 28.625, 0.1), ("A5", 28.75, 0.45), ("D6", 29.25, 0.45), ("C6", 29.75, 0.2), ("A#5", 30.0, 0.2), ("F5", 30.25, 0.2),
                ("E5", 30.5, 0.1), ("F5", 30.625, 0.1), ("G5", 30.75, 0.2), ("A#5", 31.0, 0.2), ("A5", 31.25, 0.6), ("G5", 32.0, 0.2), ("A#5", 32.25, 0.2), ("D6", 32.5, 0.45),
                ("A5", 33.0, 0.2), ("D6", 33.25, 0.2), ("F6", 33.5, 0.45), ("E6", 34.0, 0.2), ("D6", 34.25, 0.2)):
    accordeon(n, t, d, 0.36, 0.12); accordeon(n[:-1] + str(int(n[-1]) - 1), t, d, 0.18, -0.2, 2400)
taiko(29.75, 0.9); sub(29.75, 0.8, 1.4, 58); cuivre(["A#1", "F2", "A#2"], 0.8, 0.4, 29.75, 1800); cymbale(29.75, 0.08)
taiko(32, 0.8); sub(32, 0.7, 1.0, 49); cuivre(["G1", "D2", "G2"], 0.6, 0.36, 32, 1600)
taiko(33, 0.9); sub(33, 0.8, 1.2, 55); cuivre(["D2", "A2", "F3"], 0.8, 0.42, 33, 1900); cloche(33, 0.16, "A3", 4)
# --- 34,75 à 36,75 s : la dame devant le fou ; tout s'arrête
taiko(34.75, 0.9); sub(34.75, 0.8, 1.4, 55); soufflet(("C#4", "E4", "G4", "A#4"), 34.75, 1.85, 0.5, enfle=0.7, clair=4200); cuivre(["A1", "E2"], 0.9, 0.34, 34.75, 1400)
for t in (35.25, 35.55, 36.0, 36.3): sub(t, 0.42, 0.4, 44)
montee(35.3, 1.42, 0.3)
taiko(36.75, 1.1); taiko(36.762, 0.6, 0.65); sub(36.75, 1.1, 2.4, 55); cymbale(36.75, 0.24); cloche(36.75, 0.34, "D3")
cuivre(["D2", "A2", "D3", "F3"], 1.9, 0.7, 36.75, 2400); soufflet(("D4", "F4", "A4", "D5"), 36.75, 0.9, 0.6)
sub(37.85, 0.5, 1.4, 36)
# --- 38,5 à 42 s : le même air, en majeur
nappe(["D2", "A2", "F#3"], 38.3, 2.6, 0.34, 0.8, 1.2, 1100); arpege(("D3", "A3", "D4", "F#4", "A4"), 38.5, 0.12, 0.4, 2.6)
for n, t, d in (("A4", 38.75, 0.45), ("B4", 39.25, 0.2), ("A4", 39.5, 0.45), ("F#5", 40.0, 0.45), ("E5", 40.5, 0.22), ("D5", 40.75, 1.1)):
    accordeon(n, t, d, 0.34, 0.1, 2800, 0.05, 0.6)
finir()
