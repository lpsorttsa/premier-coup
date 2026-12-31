"""Musique du film de la King's Indian : le raga Malkauns (ré, fa, sol, si bémol, do), un raga de la nuit ; tanpura, santour, sitar et tabla.
Composée pour le film, 120 à la minute, 42 s. Lente et libre au début, le tabla double avec la vague de pions.
Coups forts à 6, 8,75, 16,5 (e5), 23,25 puis chaque seconde de 24,25 (f4) à 28,25 (g3), 31,75, 34,75 ; un tihai (la même phrase trois fois) tombe sur le mat, à 37,25 s.
Voir orchestre.py pour s'en servir.
"""
from orchestre import *


def bourdon(note, t, vol=1.0, d=4.5, pan=0.0):
    """Une corde de tanpura : le chevalet plat la fait friser, ses harmoniques s'allument l'une après l'autre."""
    T, f = temps(d), hz(note); x = np.zeros_like(T)
    for k in range(1, 34):
        fk = f * k * (1 + 0.00003 * k * k)
        if fk > 6500: break
        quand = 0.035 * k
        x += k ** -0.62 * np.sin(2 * np.pi * fk * T + al.random() * 6) * (0.35 * np.exp(-T * 3) + np.exp(-((T - quand) / (0.22 + 0.012 * k)) ** 2) + 0.4 * np.exp(-T * (0.5 + 0.05 * k)))
    poser(x * np.minimum(1, T / 0.006) * np.clip((d - T) / 1.0, 0, 1) * 0.1, t, vol, pan, 0.4)


def tanpura(t0, t1, vol=1.0):
    for i, t in enumerate(np.arange(t0, t1, 0.75)):
        bourdon(("G2", "D3", "D3", "D2")[i % 4], t, vol * (1.15 if i % 4 == 3 else 0.9), 4.5, (-0.3, 0.1, 0.3, 0)[i % 4])


def santour(note, t, vol=1.0, d=2.4, pan=0.2):
    """Trois cordes de métal frappées par un maillet léger."""
    T, f = temps(d), hz(note); x = np.zeros_like(T)
    for e in (-0.0011, 0.0004, 0.0013):
        for k in range(1, 12):
            fk = f * (1 + e) * k * np.sqrt(1 + 0.0004 * k * k)
            if fk > 11000: break
            x += k ** -0.9 * (1 if k != 7 else 0.3) * np.sin(2 * np.pi * fk * T + al.random() * 6) * np.exp(-T * (1.5 + 0.8 * k))
    x += filtre(al.normal(0, 1, len(T)), [1500, 6000], "band", 1) * np.exp(-T * 240) * 0.9
    poser(x * np.minimum(1, T / 0.0012) * np.clip((d - T) / 0.3, 0, 1) * 0.2, t, vol, pan, 0.42)


def rouler(note, t, d, vol, pan=0.2):
    """Le trémolo du santour, qui enfle."""
    n = int(d / 0.0625)
    for i in range(n):
        santour(note, t + i * 0.0625, vol * (0.35 + 0.65 * i / n) * (1 if i % 2 else 0.8), 0.9, pan)


def sitar(notes, t, vol=1.0, d=2.2, pan=-0.2):
    """Une corde pincée, puis tirée : `notes` = [(moment, note), …], la hauteur glisse de l'une à l'autre."""
    T = temps(d); f = np.interp(T, *zip(*[p for (m, n) in notes for p in ((m, hz(n)), (m + 0.2, hz(n)))])) if len(notes) > 1 else np.full_like(T, hz(notes[0][1]))
    f = f * (1 + 0.004 * np.sin(2 * np.pi * 5.2 * T) * np.clip((T - 0.35) / 0.4, 0, 1))
    ph = 2 * np.pi * np.cumsum(f) / SR; x = np.zeros_like(T)
    for k in range(1, 30):
        if f.max() * k > 9000: break
        x += k ** -0.55 * abs(np.sin(np.pi * k * 0.12)) * np.sin(k * ph + al.random() * 6) * (np.exp(-T * (1.1 + 0.16 * k)) + 0.7 * np.exp(-((T - 0.012 * k) / 0.09) ** 2))
    x = corps(x) + filtre(al.normal(0, 1, len(T)), [2000, 7000], "band", 1) * np.exp(-T * 300) * 0.8
    poser(x * np.minimum(1, T / 0.002) * np.clip((d - T) / 0.4, 0, 1) * 0.24, t, vol, pan, 0.34)


def na(t, vol=1.0, ouvert=False, pan=0.18):
    """La peau aiguë du tabla, accordée sur ré ; `ouvert` : « tin », plus doux et plus long."""
    T, f = temps(0.9), hz("D4"); x = np.zeros_like(T)
    for r, a, k in ((1, 1.0 if ouvert else 0.35, 5), (2.0, 0.5, 9), (3.01, 0.9 if not ouvert else 0.3, 11), (4.02, 0.4, 16), (5.05, 0.25, 22)):
        x += a * np.sin(2 * np.pi * f * r * T) * np.exp(-T * k)
    x += filtre(al.normal(0, 1, len(T)), [1800, 7000], "band", 1) * np.exp(-T * 190) * 1.1
    poser(x * np.minimum(1, T / 0.0008) * 0.42, t, vol, pan, 0.2)


def ge(t, vol=1.0, monte=1.35, pan=-0.18):
    """La peau grave : la paume appuie, le son monte."""
    T = temps(0.8)
    f = 74 * (1 + (monte - 1) * np.clip(T / 0.16, 0, 1) - 0.12 * np.clip((T - 0.2) / 0.4, 0, 1)) + 60 * np.exp(-T * 70)
    ph = 2 * np.pi * np.cumsum(f) / SR
    x = (np.sin(ph) + 0.35 * np.sin(2 * ph) + 0.12 * np.sin(3 * ph)) * np.exp(-T * 5.5) + filtre(al.normal(0, 1, len(T)), 1200) * np.exp(-T * 90) * 0.8
    poser(np.tanh(1.4 * x) * 0.62, t, vol, pan, 0.16)


def te(t, vol=1.0, pan=0.12):
    T = temps(0.12)
    x = filtre(al.normal(0, 1, len(T)), [500, 3400], "band", 1) * np.exp(-T * 95) * 1.3 + np.sin(2 * np.pi * 410 * T) * np.exp(-T * 70) * 0.5
    poser(x * 0.6, t, vol, pan, 0.18)


def tabla(mot, t, pas, vol=1.0):
    """Un mot du tabla, une syllabe par pas : D = dha, N = na, I = dhin, T = tin, t = te, G = ge, . = silence."""
    for i, c in enumerate(mot):
        u = t + i * pas; v = vol * (1.1 if i % 4 == 0 else 0.86)
        if c in "DIG": ge(u, v * 0.95, 1.5 if c == "I" else 1.3)
        if c in "DN": na(u, v)
        if c in "IT": na(u, v * 0.85, True)
        if c == "t": te(u, v * 0.8)


def fort(t, vol=1.0, note="D2", haut="D4"):
    taiko(t, 0.62 * vol); sub(t, 0.7 * vol, 1.8, 36.7); ge(t, vol); na(t, 0.8 * vol)
    for i, n in enumerate((note, note[:-1] + "3", haut)): santour(n, t + 0.012 * i, 0.5 * vol, 3, -0.2 + 0.2 * i)


# --- 0 à 6 s : la nuit, le tanpura, trois phrases libres
tanpura(0.1, 40.5, 0.5)
nappe(["D2", "G2"], 0.1, 5.6, 0.2, 2.4, 0.8, 380)
sitar([(0, "A#3"), (0.35, "C4"), (0.6, "D4")], 0.6, 0.62, 2.4)
sitar([(0, "F4"), (0.4, "G4"), (0.85, "F4")], 1.9, 0.5, 1.8)
santour("D5", 2.9, 0.22, 2); santour("C5", 3.0625, 0.24, 2); santour("A#4", 3.1875, 0.28, 2); santour("G4", 3.3125, 0.32, 2)
taiko(3.5, 0.5); sub(3.5, 0.42, 2.2, 36.7); cloche(3.5, 0.14, "D3", 4)
for i, n in enumerate(("D3", "G3", "D4", "F4", "G4", "D5")): santour(n, 3.5 + 0.0625 * i, 0.42, 3, -0.4 + 0.15 * i)
nappe(["D2", "G2", "D3", "F3"], 3.5, 2.2, 0.24, 0.3, 0.8, 1000)
# --- 6 à 9,5 s : les premiers coups, vite
fort(6, 0.55)
for t, n in ((7.25, "F4"), (7.5, "G4"), (7.75, "A#4"), (8, "C5")): santour(n, t, 0.42); te(t, 0.6)
tabla("I.NN", 6.75, 0.25, 0.4); tabla("I.NNT.", 8, 0.125, 0.45)
fort(8.75, 0.5, "G2", "G4"); sitar([(0, "D4"), (0.2, "G4")], 8.75, 0.5, 1.4)
# --- 9,5 à 15 s : le grand centre d'en face, large ; puis la cachette, tout bas
taiko(9.5, 0.42, 0.8); sub(9.5, 0.38, 2.0, 43.7); nappe(["F2", "C3", "F3", "A#3"], 9.5, 2.3, 0.26, 0.25, 0.5, 1100)
for i, t in enumerate(np.arange(9.75, 11.75, 0.25)): santour(("C4", "D4", "F4", "G4", "F4", "D4", "C4", "A#3")[i], t, 0.26, 2)
for t in (12, 12.25): santour("G4", t, 0.32); te(t, 0.6)
tabla("G.N.", 12, 0.25, 0.4)
fort(13, 0.55, "D2", "D4")
sitar([(0, "D4"), (0.5, "C4"), (0.8, "A#3")], 13.25, 0.56, 1.6); sitar([(0, "G3"), (0.5, "A#3")], 14.25, 0.5, 1.5)
# --- 15 à 20,75 s : e5, le centre se ferme ; le tabla s'installe
rouler("D4", 15.5, 0.95, 0.3); montee(15.6, 0.9, 0.14)
fort(16.5, 1.1); cuivre(["D2", "G2", "D3"], 1.4, 0.26, 16.5, 1100); cymbale(16.5, 0.08)
nappe(["D2", "A#2", "D3", "F3"], 16.6, 2.0, 0.26, 0.4, 0.4, 1100)
tabla("I.NNI.N.", 17, 0.25, 0.5)
for i, t in enumerate(np.arange(17, 18.5, 0.25)): santour(("F4", "G4", "A#4", "C5", "A#4", "G4")[i], t, 0.28)
taiko(18.5, 0.55); sub(18.5, 0.5, 1.6, 43.7); nappe(["G2", "D3", "G3", "A#3"], 18.5, 2.2, 0.28, 0.3, 0.4, 1000)
sitar([(0, "A#4"), (0.3, "G4"), (0.7, "F4")], 18.75, 0.58, 1.6); sitar([(0, "D4"), (0.3, "F4")], 19.75, 0.52, 1.4)
tabla("T.NNI.NN", 19, 0.1666667, 0.46); fort(20, 0.4, "D2", "A#4"); tabla("NtN", 20.5, 0.1666667, 0.46)
# --- 21 à 23,25 s : le roi est là, on accélère
tabla("I.NN", 21, 0.125, 0.6); tabla("DtNN", 21.5, 0.125, 0.65); tabla("DtNNDtNNDttt", 22, 0.1041667, 0.7)
nappe(["D2", "D3"], 21, 2.3, 0.3, 1.6, 0.1, 700); montee(22.2, 1.05, 0.2)
for i, t in enumerate(np.arange(21.75, 23.2, 0.125)): santour(("D4", "F4", "G4", "A#4", "C5", "A#4")[i % 6], t, 0.16 + 0.014 * i, 1.2, 0.3 * (-1) ** i)
# --- 23,25 à 28,25 s : la tempête, un pion par seconde ; le tabla passe de quatre à huit coups par temps
VAGUE = ((23.25, "D"), (24.25, "F"), (25.25, "G"), (26.25, "A#"), (27.25, "C"), (28.25, "D"))
for i, (t, n) in enumerate(VAGUE):
    m = i / 5; o = "3" if i < 5 else "4"
    taiko(t, 0.75 + 0.35 * m + (0.2 if i == 1 else 0)); sub(t, 0.62 + 0.35 * m, 0.9, 36.7); cuivre([n + "2" if i < 5 else "D3", n + o], 0.7, (0.4 if i == 1 else 0.26) + 0.16 * m, t, 1100 + 900 * m)
    santour(n + "4" if i < 5 else "D5", t, 0.5); santour(n + "5" if i < 5 else "D4", t, 0.3)
    if i < 5:
        tabla(("DtNNDtNN", "DtNNDtNN", "DtttDNtNDtNNDtNN", "DtNNDttNDtNNDttt", "DtttDtNNDtDtNNNN")[i], t, 0.125 if i < 2 else 0.0625, 0.8 + 0.25 * m)
        for k in range(8):
            u = t + 0.125 * k; g = "D2" if k % 2 == 0 else n + "3"
            spiccato(g, 0.5 + 0.35 * m, u, 1900 + 1800 * m, -0.35 if k % 2 else 0.3)
        sitar([(0, n + "4"), (0.25, "D5" if i > 2 else "G4")], t + 0.5, 0.42 + 0.14 * m, 0.7)
cymbale(24.25, 0.08); cymbale(28.25, 0.16)
# --- 28,5 à 34,5 s : on s'arrête sur le pion ; deux notes, un souffle
nappe(["D2", "D3", "G3"], 28.4, 2.5, 0.28, 0.3, 0.4, 800)
sitar([(0, "D5"), (0.45, "C5"), (0.8, "A#4"), (1.2, "G4")], 28.75, 0.6, 2.2); cloche(28.75, 0.1, "D4", 3)
tabla("G.....N.G.N.", 29, 0.125, 0.4)
te(31, 0.7); tabla("DtNN", 31.25, 0.125, 0.6)
fort(31.75, 0.95, "A#1", "A#3"); cuivre(["A#1", "F2", "D3"], 1.0, 0.24, 31.75, 1200)
nappe(["A#1", "F2", "D3"], 32.1, 2.4, 0.3, 0.5, 0.15, 520)
for n, t in (("F4", 32.5), ("G4", 33)): sitar([(0, n)], t, 0.5, 1.4); cloche(t, 0.07, n, 2)
for t in (33.5, 33.8, 34.1, 34.35): ge(t, 0.42, 1.1); sub(t, 0.28, 0.35, 44)
rouler("C5", 33.5, 1.15, 0.24); montee(33.7, 1.0, 0.22)
# --- 34,75 à 37,25 s : les prises, puis le tihai
fort(34.75, 1.1, "G2", "G4"); cuivre(["G1", "G2", "D3"], 0.8, 0.36, 34.75, 1700); cymbale(34.75, 0.12)
for k, (t, n) in enumerate(((35.25, "G4"), (36.0, "A#4"), (36.75, "C5"))):
    tabla("tNtN", t, 0.125, 0.8 + 0.1 * k)
    for i in range(4): santour(("D4", "F4", "G4", n)[i], t + 0.125 * i, 0.34 + 0.08 * k, 1.2, 0.3 * (-1) ** i)
    if k < 2: fort(t + 0.5, 0.75 + 0.1 * k, "D2", n); cuivre(["D2", "D3"], 0.45, 0.24, t + 0.5, 1300)
montee(36.2, 1.0, 0.24)
fort(37.25, 1.5, "D2", "D5"); cuivre(["D1", "A1", "D2", "F3"], 2.0, 0.66, 37.25, 2200); taiko(37.262, 0.7, 0.65); sub(37.25, 1.0, 2.4, 36.7); cymbale(37.25, 0.24); cloche(37.25, 0.28, "D3")
sub(38.35, 0.5, 1.4, 36)
# --- 38,5 à 42 s : le calme revient sur le bassin
nappe(["D2", "G2", "D3", "G3"], 38.5, 2.4, 0.34, 0.8, 1.2, 1000)
sitar([(0, "A#3"), (0.3, "C4"), (0.55, "D4")], 38.75, 0.6, 2.6)
for i, n in enumerate(("G4", "A#4", "C5", "D5")): santour(n, 39.75 + 0.125 * i, 0.32, 2.2)
finir()
