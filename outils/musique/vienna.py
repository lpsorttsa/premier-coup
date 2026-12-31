"""Musique du film de la Vienna : une valse viennoise, 180 à la minute, une mesure = 1 s, 42 s, ré majeur puis ré mineur.
La mélodie est celle du « Beau Danube bleu » de Johann Strauss fils (1867, domaine public), réorchestrée ; à 29 s, elle passe en mineur et devient l'attaque.
Le deuxième temps arrive un peu en avance, à la viennoise. Coups forts à 6, 8, 15, 22, 26, 31, 32, 35 et 37 s. Voir orchestre.py pour s'en servir.
"""
from orchestre import *

T3 = 1 / 3
haut = lambda n, k=1: n[:-1] + str(int(n[-1]) + k)


def chant(n, t, d, vol, clair=3000, vole=0.4):
    """Les violons, doublés une octave plus bas par les violoncelles."""
    poser(cordes(n, d, 0.035, 0.16, clair, 9), t, vol, 0.12, vole)
    poser(cordes(haut(n, -1), d, 0.04, 0.16, 1700, 5), t, vol * 0.5, -0.25, vole)


def perle(n, t, vol):
    """La réponse, tout en haut : deux petites notes."""
    piano(n, t, vol, 1.4, 0.3); piano(haut(n, -1), t, vol * 0.5, 1.2, 0.2); cloche(t, vol * 0.1, n, 1.2)


def valse(t, basse, accord, vol):
    """Poum-tchac-tchac."""
    poser(cordes(basse, 0.2, 0.008, 0.22, 900, 5), t, 0.95 * vol, -0.15, 0.3); sub(t, 0.22 * vol, 0.5, hz(basse) if hz(basse) > 45 else 2 * hz(basse))
    for k, dt in ((1, -0.03), (2, 0.0)):
        for i, n in enumerate(accord):
            spiccato(n, (0.4 if k == 1 else 0.32) * vol, t + k * T3 + dt, 2100, -0.35 + 0.35 * i)


# --- 0 à 5,5 s : les cordes tremblent, le thème s'éveille (comme au début de la vraie valse)
nappe(["D3", "A3", "D4"], 0.1, 3.4, 0.26, 1.6, 0.6, 1500, 0.8)
for n, t in (("D4", 0.333), ("D4", 1.333), ("F#4", 1.833), ("A4", 2.5)):
    piano(n, t, 0.42, 3, -0.1); poser(cordes(haut(n, -1), 0.5, 0.08, 0.4, 1200), t, 0.3, -0.2, 0.5)
cloche(3.5, 0.22, "D3", 5); sub(3.5, 0.35, 1.8, 73.4); chant("A4", 3.5, 1.5, 0.42)
nappe(["D2", "A2", "F#3", "D4"], 3.5, 1.6, 0.34, 0.25, 0.5, 1700)
perle("A5", 4.167, 0.3); perle("A5", 4.5, 0.26)
# --- 6 à 29 s : la valse
RE, LA7 = ("D2", ("F#3", "A3", "D4")), ("A1", ("G3", "C#4", "E4"))
RE2, LA2, MI = ("A1", ("F#3", "A3", "D4")), ("E2", ("G3", "A3", "C#4")), ("G2", ("G3", "B3", "E4"))
BASSE = {6: RE, 7: RE2, 8: RE, 9: RE2, 10: RE, 11: RE2, 12: LA2, 13: LA7, 14: LA2, 15: LA7, 16: LA2, 17: LA7, 18: LA2, 19: LA7, 20: RE, 21: RE2, 22: RE, 23: RE2, 24: RE, 25: RE2, 26: RE, 27: RE2, 28: MI}
force = lambda t: 0.62 if t < 12 else 0.5 if t < 15 else 0.72 if t < 19 else 0.85 if t < 22 else 1.05
for t, (b, a) in BASSE.items():
    valse(t, b, a, force(t))
# Chaque phrase : la levée, trois notes qui montent, une longue, puis la réponse perlée (deux fois).
PHRASES = [(6, "D4 D4 F#4 A4 A4", "A5", "F#5"), (10, "D4 D4 F#4 A4 A4", "A5", "G5"), (14, "C#4 C#4 E4 B4 B4", "B5", "G5"), (18, "C#4 C#4 E4 B4 B4", "B5", "F#5"),
           (22, "D4 D4 F#4 A4 D5", "D6", "A5"), (26, "D4 D4 F#4 A4 D5", "D6", "B5")]
for t, notes, p1, p2 in PHRASES:
    n, v = notes.split(), 0.55 * force(t) + 0.12
    for i, (q, d) in enumerate(zip(n, (0.26, 0.28, 0.28, 0.3, 0.6))):
        chant(q, t + (i - 1) * T3, d, v * (1.15 if i == 4 else 1))
        if t >= 22:
            poser(cordes(haut(q), d, 0.03, 0.15, 4200, 7), t + (i - 1) * T3, v * 0.42, 0.3, 0.45)
    for q, u in ((p1, 1 + 2 * T3), (p1, 2), (p2, 2 + 2 * T3), (p2, 3)):
        if t + u < 28.9:
            perle(q, t + u, 0.24 + 0.16 * force(t))
# Les coups forts du film, par-dessus la valse.
taiko(6, 0.45); sub(6, 0.45, 1.4, 73.4); taiko(8, 0.4, 1.2)
montee(14.1, 0.88, 0.14); taiko(15, 0.75); sub(15, 0.7, 1.8, 55); cuivre(["A2", "E3", "G3"], 0.9, 0.24, 15, 1200)
taiko(17, 0.5, 1.15)
for i, t in enumerate(np.arange(19, 22, T3)):
    taiko(t, 0.2 + 0.03 * i, 1.35 if i % 3 else 1, 0.25 * (-1) ** i)
montee(21.0, 0.98, 0.14); cymbale(22, 0.12); taiko(22, 0.75); sub(22, 0.6, 1.6, 73.4); cuivre(["D3", "A3", "D4"], 1.0, 0.26, 22, 1500)
taiko(25, 0.45, 1.2); cymbale(26, 0.12); taiko(26, 0.8); sub(26, 0.65, 1.6, 73.4); cuivre(["D3", "A3", "F#4"], 1.1, 0.28, 26, 1600)
for t in (23, 24, 27, 28):
    taiko(t, 0.3)
montee(28.0, 0.98, 0.16)
# --- 29 à 35 s : la même montée, en mineur, en croches : l'attaque
MINEUR = {29: ("D2", "D3 F3 A3 D4 A3 F3"), 30: ("A#1", "D3 F3 A#3 D4 A#3 F3"), 31: ("G1", "D3 G3 A#3 D4 A#3 G3"), 32: ("A1", "C#3 E3 A3 C#4 A3 E3"), 33: ("D2", "D3 F3 A3 D4 F4 D4")}
for t, (b, a) in MINEUR.items():
    m = (t - 29) / 5
    poser(cordes(b, 0.7, 0.01, 0.2, 1500, 7), t, 0.7, 0, 0.3); sub(t, 0.5, 0.9, hz(b) if hz(b) > 45 else 2 * hz(b))
    for i, n in enumerate(a.split()):
        spiccato(n, (0.8 if i % 2 == 0 else 0.5) * (0.85 + 0.4 * m), t + i / 6, 2800 + 2000 * m, -0.35 if i % 2 else 0.35)
        spiccato(haut(n), 0.3 + 0.2 * m, t + i / 6, 4200, 0.2)
    for k in range(3):
        taiko(t + k * T3, (0.6 if k == 0 else 0.3) + 0.15 * m, 1 if k == 0 else 1.35, 0.25 * (-1) ** k)
for n, t, d in (("D4", 28.667, 0.26), ("D4", 29, 0.28), ("F4", 29.333, 0.28), ("A4", 29.667, 0.3), ("A#4", 30, 0.6), ("D4", 30.667, 0.26), ("D4", 31, 0.28), ("G4", 31.333, 0.28), ("A#4", 31.667, 0.3), ("C#5", 32, 0.85), ("D5", 33, 0.8)):
    chant(n, t, d, 0.62, 3800); poser(cordes(haut(n), d, 0.03, 0.12, 4600, 7), t, 0.3, 0.3, 0.4)
cuivre(["G2", "D3", "A#3"], 0.9, 0.3, 31, 1500)
cuivre(["A1", "E3", "A3", "C#4"], 0.95, 0.46, 32, 2000); taiko(32, 0.9); sub(32, 0.8, 1.6, 55); cymbale(32, 0.16)
cuivre(["D2", "A2", "D3", "F3"], 0.9, 0.36, 33, 1600); taiko(33, 0.7)
# --- 34 à 37 s : le souffle retenu, puis la colonne s'ouvre
nappe(["A1", "E2", "A2"], 33.9, 3.0, 0.3, 0.2, 0.1, 500)
for i in range(6):
    tic(34 + i / 6, 0.05 + 0.012 * i, i % 3 == 0)
sub(34, 0.4, 0.5, 55); sub(34.333, 0.3, 0.4, 55); montee(34.0, 0.98, 0.26)
cuivre(["A#1", "F2", "D3", "A#3"], 1.0, 0.5, 35, 2100); taiko(35, 0.95); sub(35, 0.9, 1.6, 58.3); cymbale(35, 0.16)
for i, n in enumerate("D4 F4 A#4 D5 F5 A#5 C#5 E5 A5 C#6 E6 A6".split()):
    spiccato(n, 0.42 + 0.03 * i, 35 + i / 6, 4600, 0.3 * (-1) ** i)
    spiccato(haut(n, -1), 0.5 + 0.03 * i, 35 + i / 6, 3200, -0.2)
cuivre(["A1", "E2", "C#3", "G3"], 0.9, 0.42, 36, 1900); taiko(36, 0.6)
for k in range(1, 6):
    taiko(36 + k / 6, 0.22 + 0.07 * k, 1.2)
# --- 37 s : le mat, en majeur. Puis la valse salue.
cuivre(["D2", "A2", "D3", "F#3", "A3"], 1.7, 0.68, 37, 2500); taiko(37, 1.1); taiko(37.012, 0.6, 0.65); sub(37, 1.05, 2.2, 73.4); cymbale(37, 0.24); cloche(37, 0.3, "D3", 5)
chant("D5", 37, 1.2, 0.6, 4200); poser(cordes("D6", 1.2, 0.03, 0.4, 5000), 37, 0.3, 0.2, 0.5)
sub(38.3, 0.45, 1.2, 36.7)
nappe(["D2", "A2", "F#3", "A3"], 38.6, 2.2, 0.36, 0.6, 1.0, 1300)
for n, t in (("D4", 38.667), ("D4", 39), ("F#4", 39.333), ("A4", 39.667), ("D5", 40)):
    piano(n, t, 0.48, 2.6); poser(cordes(n, 0.3 if t < 40 else 1.2, 0.05, 0.4, 2400), t, 0.26, 0, 0.5)
for t in (40.667, 41):
    perle("D6", t, 0.3)
finir()
