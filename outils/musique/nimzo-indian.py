"""Musique du film de la Nimzo-Indian : une valse de port, la mineur dorien, une mesure = 1 s, 42 s, composition maison.
Un accordéon seul au bord de l'eau, puis un violon et une contrebasse pincée ; quand le centre s'ouvre, la valse devient une gigue à six-huit
et les talons frappent le quai. Elle finit en la majeur.
La case e4 a sa note, qui porte le même nom : le mi, E4 dans la notation anglaise. Une cloche de bateau et l'accordéon la tiennent
chaque fois que le film montre la case ; elle reste en l'air (la dominante) jusqu'à ce que ton cavalier s'y pose.
Coups forts à 6, 7, 11,5, 14, 21,5, 32,5, 34,5, 36,5 et 38,5 s. Voir orchestre.py pour s'en servir.
"""
from orchestre import *

C = 1 / 6  # une croche


def accordeon(note, t, d, vol, pan=-0.12, clair=3000, attaque=0.03, salle_=0.35, enfle=0.0):
    """Trois anches par note, une juste, une trop basse, une trop haute : elles battent doucement, moins qu'à Paris."""
    d = long(t, d); L = int(SR * (d + 0.09)); T = np.arange(L) / SR; y = np.zeros((2, L)); f = hz(note)
    souffle = 1 + 0.05 * np.sin(2 * np.pi * 4.6 * T) * np.clip((T - 0.25) / 0.4, 0, 1)
    for cents, a, p in ((-7, 0.8, 0.3), (0, 1.0, 0.5), (8, 0.8, 0.7)):
        v = scie(f * 2 ** (cents / 1200), L)
        v = v - 0.55 * np.roll(v, int(SR / f / 2))
        y[0] += v * a * (1 - p); y[1] += v * a * p
    env = np.minimum(1, T / attaque) * np.where(T < d, 1, np.exp(-(T - d) * 45)) * (1 - enfle + enfle * np.minimum(1, T / max(d, 0.01)) ** 1.5) * souffle
    y = np.stack([filtre(c, clair) + 0.5 * filtre(c, [900, 2300], "band", 1) for c in y]) * env / 2.4
    poser(np.stack([y[0] * (1 - pan * 0.5), y[1] * (1 + pan * 0.5)]), t, vol, 0, salle_)


def soufflet(notes, t, d, vol, **k):
    for n in notes:
        accordeon(n, t, d, vol / len(notes) ** 0.5, **k)


def violon(note, t, d, vol, pan=0.3, clair=4200):
    """Un violon de danse : deux archets à peine décalés, un peu de nez."""
    x = cordes(note, d, 0.022, 0.13, clair, 2)
    poser(x + 0.4 * np.stack([filtre(c, [1200, 2800], "band", 1) for c in x]), t, vol, pan, 0.4)


def pincee(note, t, vol, d=0.55):
    """La contrebasse, pincée du bout du doigt."""
    f, T = hz(note), temps(d + 0.25)
    x = sum(np.sin(2 * np.pi * f * k * T + 0.6 * k) / k ** 1.25 * np.exp(-T * (2.6 + 1.9 * k)) for k in range(1, 9)) + filtre(al.normal(0, 1, len(T)), 1100) * np.exp(-T * 80) * 0.3
    poser(x * np.minimum(1, T / 0.004) * np.clip((d + 0.25 - T) / 0.2, 0, 1), t, vol, -0.05, 0.2)


def vague(t, d, vol, pan):
    """L'eau contre la pierre du quai."""
    T = temps(long(t, d)); u = T / T[-1]
    poser(filtre(al.normal(0, 1, len(T)), [260, 1500], "band", 1) * np.sin(np.pi * u ** 0.6) ** 2, t, vol, pan, 0.5)


def talon(t, vol, pan=0.0):
    taiko(t, vol, 1.5, pan); tic(t, vol * 0.05, True)


def mi(t, vol=0.4, d=1.2):
    """La note de e4 : la cloche du bateau et une anche."""
    cloche(t, vol * 0.5, "E4", 4.5); piano("E4", t, vol * 0.8, 3.2, 0); accordeon("E4", t, d, vol * 0.6, 0, 2400, 0.05, 0.6)


LAM, SOL, RE, DO, MI7 = ("A3", "C4", "E4"), ("G3", "B3", "D4"), ("A3", "D4", "F#4"), ("G3", "C4", "E4"), ("G#3", "B3", "D4")
FOND = {LAM: ("A1", "E2"), SOL: ("G1", "D2"), RE: ("D2", "A1"), DO: ("C2", "G1"), MI7: ("E2", "B1")}


def valse(t, a, vol, gigue=False):
    """Une mesure : la basse, puis l'accord. En valse, sur les temps 2 et 3 ; en gigue, sur la troisième croche de chaque moitié."""
    b, q = FOND[a]
    pincee(b, t, 0.75 * vol)
    if gigue:
        pincee(q, t + 0.5, 0.6 * vol)
        for u in (2 * C, 5 * C):
            soufflet(a, t + u, 0.09, 0.4 * vol, clair=2400, attaque=0.008)
        talon(t, 0.42 * vol, -0.1); talon(t + 0.5, 0.3 * vol, 0.15)
        for u in range(6):
            tic(t + u * C, (0.07 if u % 3 == 0 else 0.035) * vol)
    else:
        for u in (2 * C, 4 * C):
            soufflet(a, t + u, 0.13, 0.33 * vol, clair=2000, attaque=0.012)


def air(t0, mesures, joue, vol):
    """Une mesure par morceau, séparés par « | » ; « A4:2 » dure deux croches."""
    for i, m in enumerate(mesures.split("|")):
        u = 0
        for x in m.split():
            n, _, k = x.partition(":")
            k = int(k or 1)
            if n != "-":
                joue(n, t0 + i + u * C, k * C * 0.93, vol)
            u += k


THEME = "A4:2 C5:2 E5:2|D5:3 C5 B4:2|C5:2 A4:2 F#4:2|G4:4 E4:2|A4:2 B4:2 C5:2|D5:2 E5 D5 B4:2|C5:2 B4:2 G#4:2"
GIGUE = "A4 B4 C5 E5 C5 A4|G4 B4 D5 G5 D5 B4|F#4 A4 D5 F#5 D5 A4|E4 G4 C5 E5 C5 G4|A4 C5 E5 A5 E5 C5|B4 D5 G5 B5 G5 D5|G#4 B4 E5 D5 C5 B4"
GRILLE = [LAM, SOL, RE, DO, LAM, SOL, MI7]
accord = lambda n, t, d, v: accordeon(n, t, d, v)
haut = lambda n, t, d, v: violon(n, t, d, v)

# --- 0 à 6 s : le port dans le noir, l'eau, une cloche, un accordéon seul
for t, d, p in ((0.05, 1.7, -0.6), (1.5, 1.9, 0.5), (3.2, 1.8, -0.3), (4.7, 1.6, 0.6)):
    vague(t, d, 0.05, p)
nappe(["A1", "E2", "A2"], 0.1, 5.6, 0.28, 2.0, 1.0, 420)
for n, t, d in (("A4", 0.5, 0.45), ("C5", 1.0, 0.3), ("B4", 1.333, 0.3), ("A4", 1.667, 0.3), ("G4", 2.0, 0.5)):
    accordeon(n, t, d, 0.26, 0, 2400, 0.05, 0.6)
mi(2.6, 0.4, 0.85)
cloche(3.5, 0.24, "A2"); sub(3.5, 0.36, 2.0, 55); soufflet(("A3", "C4", "E4", "B4"), 3.5, 1.8, 0.44, enfle=0.3, salle_=0.55); violon("E5", 3.7, 1.5, 0.22)
# --- 6 à 14 s : la valse commence, à pas comptés
for t, v, f in ((6, 0.62, 55), (7, 0.6, 49)):
    taiko(t, v); sub(t, 0.55, 1.6, f)
cuivre(["A1", "E2"], 0.8, 0.18, 6, 800); cuivre(["G1", "D2", "G2"], 0.9, 0.2, 7, 900)
for i in range(7):
    valse(6 + i, GRILLE[i], 0.62 + 0.03 * i)
air(6, THEME, accord, 0.36)
mi(7.3, 0.26); mi(8.3, 0.2, 0.6)
taiko(11.5, 0.75); sub(11.5, 0.65, 1.8, 41.2); cuivre(["E2", "B2", "E3"], 1.0, 0.26, 11.5, 1200); mi(11.9, 0.36)
pincee("A1", 13, 0.55); accordeon("A4", 13, 0.8, 0.32); montee(13.1, 0.88, 0.14)
# --- 14 à 16,5 s : ton fou se pose, le gardien est visé
taiko(14, 0.85); sub(14, 0.8, 2.0, 43.7); cuivre(["F1", "C2", "F2", "A2"], 1.3, 0.32, 14, 1400); cymbale(14, 0.08)
nappe(["F2", "C3", "A3"], 14, 2.2, 0.26, 0.2, 0.4, 1000, 0.5); mi(14.7, 0.3, 1.0)
violon("C5", 14.333, 0.6, 0.26); violon("B4", 15, 0.45, 0.26); violon("G#4", 15.5, 0.8, 0.26)
# --- 17 à 21,5 s : le violon prend l'air, l'accordéon l'accompagne
for i in range(4):
    valse(17 + i, GRILLE[i], 0.85); talon(17 + i, 0.24)
pincee("E2", 16.5, 0.5); pincee("G#1", 16.75, 0.45)
air(17, "|".join(THEME.split("|")[:4]), haut, 0.36); air(17, "C4:6|B3:6|D4:6|C4:6", accord, 0.22)
mi(18.15, 0.24, 0.8); mi(19.7, 0.3, 0.9); montee(20.6, 0.88, 0.18)
# --- 21,5 à 26 s : le gardien tombe
taiko(21.5, 0.95); sub(21.5, 0.9, 2.0, 55); cuivre(["A1", "E2", "A2", "C3"], 1.2, 0.42, 21.5, 1700); cymbale(21.5, 0.13); violon("E5", 21.5, 0.9, 0.34); violon("A5", 21.5, 0.9, 0.2)
for i, a in enumerate((RE, SOL, LAM)):
    valse(23 + i, a, 0.95); talon(23 + i, 0.3); talon(23.5 + i, 0.2)
air(22.5, "C5 B4 A4|", haut, 0.32); air(23, "F#4:2 A4:2 D5:2|B4:2 D5:2 G5:2|E5:2 C5:2 A4:2", haut, 0.36); air(23, "A3:6|D4:6|C4:6", accord, 0.24)
# --- 26 à 28 s : plus personne ne garde la case ; le mi, tout seul
taiko(26, 0.4); nappe(["A2", "E3"], 26, 1.9, 0.18, 0.4, 0.3, 700); sub(26.4, 0.4, 1.8, 41.2); mi(26.4, 0.52, 1.3); mi(27.3, 0.3, 0.6); vague(26.2, 1.6, 0.045, 0.5); montee(27.1, 0.88, 0.16)
# --- 28 à 34,5 s : la gigue
for i in range(6):
    valse(28 + i, GRILLE[i], 0.95 + 0.05 * i, True)
air(28, "|".join(GIGUE.split("|")[:6]), haut, 0.34)
air(28, "A4:3 C5:3|B4:3 D5:3|A4:3 D5:3|G4:3 E4:3|A4:3 C5:3|D5:3 G4:3", accord, 0.28)
cymbale(28, 0.08); taiko(31.5, 0.6); sub(31.5, 0.5, 1.2, 49)
taiko(32.5, 0.9); sub(32.5, 0.8, 1.6, 55); cuivre(["A1", "E2", "A2"], 0.9, 0.38, 32.5, 1600); cymbale(32.5, 0.1)
montee(33.4, 1.08, 0.24)
# --- 34,5 à 38,5 s : ton cavalier est en e4, la note est enfin chez elle ; puis la gigue se serre
taiko(34.5, 1.05); sub(34.5, 1.0, 2.2, 41.2); cuivre(["E2", "B2", "E3", "G#3"], 1.3, 0.5, 34.5, 1800); cymbale(34.5, 0.16); mi(34.5, 0.62, 1.2); violon("E5", 34.5, 0.9, 0.34)
for i, a in enumerate((LAM, DO, MI7)):
    valse(35.5 + i, a, 1.15, True)
air(35.5, "A4 C5 E5 A5 E5 C5|G4 C5 E5 G5 E5 C5|G#4 B4 D5 E5 D5 B4", haut, 0.38); air(35.5, "C5:3 E5:3|E5:3 C5:3|B4:3 E4:3", accord, 0.32)
taiko(36.5, 0.85); sub(36.5, 0.75, 1.4, 65.4); cuivre(["C2", "G2", "C3", "E3"], 0.8, 0.38, 36.5, 1700); mi(36.7, 0.34, 0.8); montee(37.4, 1.08, 0.28)
# --- 38,5 à 42 s : la majeur, puis l'eau
cuivre(["A1", "E2", "A2", "C#3"], 2.0, 0.66, 38.5, 2200); taiko(38.5, 1.1); taiko(38.512, 0.6, 0.65); sub(38.5, 1.1, 2.4, 55); cymbale(38.5, 0.22); cloche(38.5, 0.34, "A3")
soufflet(("A3", "C#4", "E4", "A4"), 38.5, 0.9, 0.55); violon("E5", 38.5, 0.9, 0.34); violon("A5", 38.5, 0.9, 0.26)
sub(39.4, 0.5, 1.4, 41.2); nappe(["A1", "E2", "C#3", "A3"], 39.4, 1.8, 0.34, 0.5, 1.2, 1300)
for n, t, d in (("A4", 39.667, 0.3), ("C#5", 40, 0.3), ("B4", 40.333, 0.3), ("A4", 40.667, 0.3), ("E4", 41, 0.8)):
    accordeon(n, t, d, 0.3, 0, 2400, 0.05, 0.6)
vague(39.6, 1.7, 0.05, -0.5); vague(40.9, 1.1, 0.04, 0.5); cloche(41, 0.16, "E4", 3)
finir()
