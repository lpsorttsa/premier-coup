"""Musique du film de la Dutch : un carillon de beffroi et un orgue de barbarie, 120 à la minute, une mesure = 2 s, 42 s, composition maison.
Des cloches seules dans la brume, puis l'orgue de la place joue une marche en sol majeur, la manivelle un peu bancale.
Quand ton cavalier se pose en e4, tout passe en mi mineur : la même marche se resserre, le tambour de l'orgue roule, le carillon court après.
Elle finit en mi majeur, à toute volée.
La case e4 a sa note, qui porte le même nom : le mi, E4 dans la notation anglaise. Un gardien de plus, une octave de plus.
Coups forts à 6, 7, 14,25, 20,25, 27, 28,75, 30,25, 34,25, 37,5 et 38,75 s. Voir orchestre.py pour s'en servir.
"""
from orchestre import *

Q = 0.25  # une croche


def tuyau(note, t, d, vol, pan=0.0, clair=1.0, salle_=0.28):
    """Deux rangs de tuyaux de bois : un souffle à l'attaque, une justesse de fête, et la manivelle qui ne tourne pas tout à fait rond."""
    d = long(t, d); T = temps(d + 0.07); f = hz(note); y = np.zeros((2, len(T)))
    tour = 1 + 0.0022 * np.sin(2 * np.pi * 0.85 * (T + horloge(t)))
    for rang, a, p, cents in ((1, 1.0, 0.35, -3), (1, 0.7, 0.65, 5), (2, 0.42, 0.5, 2)):
        ph = 2 * np.pi * np.cumsum(f * rang * 2 ** (cents / 1200) * tour) / SR
        for k, b in ((1, 1.0), (2, 0.22), (3, 0.34), (4, 0.07), (5, 0.15), (7, 0.06)):
            if f * rang * k < 9000:
                x = a * b * clair ** (k - 1) * np.sin(k * ph)
                y[0] += x * (1 - p); y[1] += x * p
    souffle = filtre(al.normal(0, 1, len(T)), [min(f * 1.6, 6000), min(f * 4.5, 12000)], "band", 1) * (np.exp(-T * 55) * 0.55 + 0.018)
    env = np.minimum(1, T / 0.014) * np.where(T < d, 1, np.exp(-(T - d) * 60))
    y = (y / 2.6 + souffle * 0.4) * env
    poser(np.stack([y[0] * (1 - pan * 0.5), y[1] * (1 + pan * 0.5)]), t, vol, 0, salle_)


def carillon(note, t, vol, d=3.2):
    """Une cloche du beffroi, là-haut."""
    cloche(t, vol, note, d)


def tambour(t, vol, pan=0.2):
    """La caisse claire de l'orgue, deux baguettes de bois."""
    T = temps(0.22)
    x = filtre(al.normal(0, 1, len(T)), [1300, 7000], "band", 1) * np.exp(-T * 26) + 0.6 * np.sin(2 * np.pi * 205 * T) * np.exp(-T * 34)
    poser(x * np.minimum(1, T / 0.001), t, vol, pan, 0.22)


def ailes(t, vol, pan):
    """Une aile du moulin passe : un souffle de toile, un craquement de bois."""
    T = temps(1.5); u = T / 1.5
    x = filtre(al.normal(0, 1, len(T)), [180, 900], "band", 1) * np.sin(np.pi * u ** 0.7) ** 3
    c = np.sin(2 * np.pi * np.cumsum(170 + 40 * np.sin(2 * np.pi * 3 * T)) / SR) * np.exp(-((T - 0.8) * 9) ** 2) * 0.05
    poser(x + c, t, vol, pan, 0.45)


def coup(t, v, f, cuivres=(), ouvre=1500):
    taiko(t, v); sub(t, v * 0.9, 1.7, f)
    if cuivres:
        cuivre(list(cuivres), 1.0, 0.42 * v, t, ouvre)


def mi(t, vol=0.4, octaves=("E4",)):
    """La note de e4."""
    for n in octaves:
        carillon(n, t, vol * 0.7, 4.0)
    piano("E4", t, vol * 0.7, 3.0)


SOL, DO, RE, MIM, LAM, SI7 = ("G2", "D3", ("G3", "B3", "D4")), ("C3", "G2", ("G3", "C4", "E4")), ("D3", "A2", ("F#3", "A3", "D4")), ("E2", "B2", ("G3", "B3", "E4")), ("A2", "E3", ("A3", "C4", "E4")), ("B2", "F#2", ("A3", "B3", "D#4"))


def marche(t, a, temps_, vol, serre=False):
    """La main gauche de l'orgue : basse, accord, basse, accord. Serrée : une basse à chaque croche."""
    b, q, acc = a
    for i in range(temps_):
        u = t + i * 0.5
        tuyau(q if i % 2 and not serre else b, u, 0.2, 0.42 * vol, -0.2, 0.8)
        if serre:
            tuyau(b, u + Q, 0.14, 0.34 * vol, -0.2, 0.9)
        for n in acc:
            if serre:
                tuyau(n, u + Q, 0.1, 0.15 * vol, 0.15)
            elif i % 2 or temps_ < 4:
                tuyau(n, u, 0.16, 0.17 * vol, 0.15)
        tambour(u + (Q if serre else 0), (0.05 if i % 2 == 0 else 0.08) * vol)
        if serre:
            tambour(u, 0.06 * vol, -0.1); tambour(u + 0.375, 0.035 * vol)


def air(t, notes, joue, vol, tenue=0.88):
    """« D5:2 » dure deux croches, « - » est un silence."""
    for x in notes.split():
        n, _, k = x.partition(":")
        k = float(k or 1)
        if n != "-":
            joue(n, t, k * Q * tenue, vol)
        t += k * Q


flute = lambda n, t, d, v: tuyau(n, t, d, v, 0.1)
def doublee(n, t, d, v):
    tuyau(n, t, d, v, 0.1); tuyau(n[:-1] + str(int(n[-1]) + 1), t, d, v * 0.35, 0.3, 0.7)
haut = lambda n, t, d, v: carillon(n, t, v, 2.2)

# --- 0 à 6 s : la brume, les ailes, le beffroi qui se réveille
for t, p in ((0.0, -0.6), (1.35, -0.4), (2.7, -0.6), (4.05, -0.4), (5.1, -0.5)):
    ailes(t, 0.11, p)
nappe(["G2", "D3", "B3"], 0.1, 5.6, 0.3, 2.0, 1.0, 620)
for n, t, v in (("D5", 0.4, 0.17), ("B4", 1.0, 0.15), ("G4", 1.75, 0.17)):
    carillon(n, t, v, 4.5)
mi(2.6, 0.42)
coup(3.5, 0.45, 49); carillon("G3", 3.5, 0.3, 6); carillon("D5", 3.5, 0.16); carillon("B5", 3.75, 0.1); carillon("G5", 4.0, 0.1); carillon("A5", 4.5, 0.1); carillon("D5", 5.0, 0.12)
# --- 6 à 14 s : l'orgue de la place
coup(6, 0.62, 49); coup(7, 0.7, 41.2, ("E2", "B2"), 1000)
for t, a, n, v in ((6, SOL, 2, 0.6), (7, MIM, 2, 0.6), (8, DO, 4, 0.7), (10, SOL, 4, 0.75), (12, RE, 4, 0.85)):
    marche(t, a, n, v)
air(6, "D5:2 B4 G4 E4:2 G4 B4 C5:2 E5 C5 B4:2 G4:2 B4 A4 G4 B4 D5:4 A4 B4 C5 A4 F#4:2 D5:2", flute, 0.3)
mi(7.3, 0.34); mi(9.75, 0.3, ("E4", "E5")); montee(13.1, 1.12, 0.14)
# --- 14,25 à 16 s : trois gardiens, trois octaves
coup(14.25, 0.8, 49, ("G1", "D2", "G2", "B2"), 1400); cymbale(14.25, 0.07); nappe(["G2", "D3", "B3"], 14.25, 1.8, 0.28, 0.2, 0.4, 1000)
mi(14.5, 0.34, ("E4",)); mi(14.8, 0.3, ("E5",)); mi(15.1, 0.26, ("E6",))
# --- 16 à 20,25 s : la marche repart, le carillon s'en mêle
for t, a, n, v in ((16, SOL, 4, 0.9), (18, DO, 2, 0.95), (19, RE, 2, 0.95)):
    marche(t, a, n, v)
air(16, "D5:2 B4 G4 A4 B4 C5 D5 E5 C5 G4 C5 D5 C5 A4 F#4", doublee, 0.3)
air(16, "G5:2 D5:2 B5:2 G5:2 E5:2 G5:2 F#5:2", haut, 0.07); montee(19.3, 0.93, 0.2)
# --- 20,25 à 22,5 s : ton cavalier est en e4, la note est chez elle, et le ton change
coup(20.25, 1.0, 41.2, ("E2", "B2", "E3", "G3"), 1800); cymbale(20.25, 0.13); mi(20.25, 0.6, ("E4", "E5")); nappe(["E2", "B2", "G3"], 20.25, 2.2, 0.36, 0.15, 0.4, 1100, 0.3)
air(21.25, "B4 G4 E4:3", flute, 0.24); mi(21.25, 0.24, ("E5",)); mi(21.5, 0.2, ("E6",))
# --- 22,5 à 27 s : la marche en mineur, sourde, et les échanges
for t, a, n, v in ((22.5, MIM, 3, 0.6), (24, LAM, 2, 0.7), (25, SI7, 2, 0.8), (26, MIM, 1, 0.85)):
    marche(t, a, n, v, True)
air(22.5, "E4 F#4 G4 B4 G4 E4 A4 C5 E5 C5 B4 A4 F#4 D#4 E4:2", flute, 0.27)
for t in (24.75, 25.75):
    coup(t, 0.55, 46, ("B1", "F#2"), 1100)
montee(26.1, 0.88, 0.24)
# --- 27 à 31,5 s : fou en h2, dame en h4, fou en e4
MARCHE = [(27, MIM, 3), (28.5, SI7, 3), (30, MIM, 3)]
for t, a, n in MARCHE:
    marche(t, a, n, 1.0, True)
air(27, "E5 B4 G4 B4 E5 F#5 F#5 D#5 B4 D#5 F#5 A5 G5 E5 B4 E5 G5 B5", doublee, 0.31)
coup(27, 1.0, 41.2, ("E2", "B2", "E3", "G3"), 1900); cymbale(27, 0.14); carillon("E4", 27, 0.2)
coup(28.75, 0.95, 46.2, ("B1", "F#2", "B2", "D#3"), 1900); cymbale(28.75, 0.1); carillon("B4", 28.75, 0.18)
coup(30.25, 1.0, 41.2, ("E2", "B2", "E3", "G3"), 1900); cymbale(30.25, 0.13); mi(30.25, 0.55, ("E4", "E5")); mi(30.8, 0.24, ("E6",))
# --- 31,5 à 34,25 s : le carillon court, la tour arrive
for t, a, n in ((31.5, LAM, 2), (32.5, DO, 2), (33.5, SI7, 2)):
    marche(t, a, n, 1.1, True)
air(31.5, "A4 C5 E5 A5 G5 E5 C5 G4 F#4 B4 D#5", doublee, 0.32)
air(31.5, "E6 C6 A5 E6 G5 C6 E6 G5 B5 F#5 D#6", haut, 0.075); montee(33.2, 1.02, 0.26)
coup(34.25, 1.05, 41.2, ("E2", "B2", "E3", "G3"), 1900); cymbale(34.25, 0.13); carillon("E4", 34.25, 0.22)
# --- 34,25 à 38,75 s : tout se retient, la dame se donne
for i in range(8):
    tuyau("E2" if i % 2 == 0 else "F2", 34.5 + i * Q, 0.17, 0.42, -0.2); tic(34.5 + i * Q, 0.07, i % 2 == 1)
taiko(35.25, 0.5); air(35.25, "B4:2 A#4:2", flute, 0.26); nappe(["E2", "B2", "A#3"], 35.25, 1.2, 0.26, 0.2, 0.4, 900, 0.5)
taiko(36.25, 0.65); sub(36.25, 0.55, 1.0, 41.2); taiko(36.75, 0.5)
marche(36.5, SI7, 2, 1.0, True); air(36.25, "B4 D#5 F#5 A5 B5", doublee, 0.32)
coup(37.5, 0.95, 46.2, ("B1", "F#2", "A2", "D#3"), 1700); carillon("B4", 37.5, 0.24); cymbale(37.5, 0.08)
for i in range(4):
    tic(37.75 + i * Q, 0.1, i % 2 == 1)
taiko(38, 0.5); montee(37.85, 0.88, 0.32)
# --- 38,75 à 42 s : mi majeur, le beffroi à toute volée
coup(38.75, 1.15, 41.2, ("E2", "B2", "E3", "G#3"), 2300); taiko(38.762, 0.6, 0.65); cymbale(38.75, 0.22); carillon("E3", 38.75, 0.34, 6)
for n in ("E3", "B3", "E4", "G#4", "B4", "E5"):
    tuyau(n, 38.75, 0.7, 0.2)
air(38.75, "E6 B5 G#5 E5 F#5 B5 G#5 E6 D#6 B5 G#5 E5:2", haut, 0.11)
sub(39.5, 0.6, 1.5, 41.2); taiko(39.5, 0.5); nappe(["E2", "B2", "G#3", "E4"], 39.5, 1.8, 0.36, 0.4, 1.2, 1300)
air(40, "B4 G#4 F#4 G#4 E4:3", flute, 0.24); mi(41, 0.4, ("E4", "E5")); ailes(40.3, 0.09, -0.4)
finir()
