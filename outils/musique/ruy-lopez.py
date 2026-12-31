"""Musique provisoire du film du Ruy Lopez : une cadence andalouse (la mineur, sol, fa, mi), guitare, mains et caisse.
120 à la minute, comptée en douze : un tour = 3 s, accents à 0 · 0,75 · 1,5 · 2 · 2,5. Coups forts à 6, 13,5, 21,75, 27, 28,5, 31,5, 33,75 et 36 s.
Voir orchestre.py pour s'en servir.
"""
from orchestre import *
from scipy.signal import lfilter

ACC = (0, 0.75, 1.5, 2, 2.5)
LA, SOL, FA, MI = ("A2", "E3", "A3", "C4", "E4"), ("G2", "D3", "G3", "B3", "G4"), ("F2", "C3", "F3", "A3", "C4", "F4"), ("E2", "B2", "E3", "G#3", "B3", "E4")
FAb = ("F2", "C3", "F3", "A3", "B3", "E4")  # le fa des guitaristes, avec les cordes à vide


def corde(note, t, vol=1.0, d=1.6, pan=0.0, vif=0.6, court=1.0):
    """Une corde de guitare pincée (Karplus-Strong), et la caisse de bois."""
    f = hz(note); P = SR / f - 0.5; n = int(P); a = P - n
    L = int(SR * d); x = np.zeros(L); b = al.uniform(-1, 1, n)
    x[:n] = filtre(b, 2000 + 7000 * vif, "low", 1); x[:n] -= x[:n].mean()
    g = 0.5 ** (1 / (f * 0.42 * court * (220 / f) ** 0.4))
    den = np.zeros(n + 3); den[0] = 1; den[n] = -g * 0.5 * (1 - a); den[n + 1] = -g * 0.5; den[n + 2] = -g * 0.5 * a
    y = lfilter([1], den, x)
    y = y + 0.8 * filtre(y, [90, 260], "band", 1) + 0.4 * filtre(y, [380, 700], "band", 1)
    y *= np.minimum(1, (L - np.arange(L)) / (0.05 * SR))
    poser(y / (np.abs(y).max() + 1e-9), t, vol * 0.62, pan, 0.22)


def gratter(ac, t, vol=1.0, haut=False, d=1.8, etale=0.011, court=1.0):
    for i, n in enumerate(ac[::-1] if haut else ac):
        corde(n, t + i * etale, vol * 0.5, d, -0.25 + 0.1 * i, 0.9, court)


def rasgueado(ac, t, vol=1.0, d=2.2):
    """Quatre doigts qui se déroulent juste avant le coup."""
    for k in range(4):
        gratter(ac, t - 0.24 + 0.06 * k, vol * (0.3 + 0.1 * k), k % 2 == 1, 0.22, 0.004)
    gratter(ac, t, vol, False, d, 0.006)


def main_(t, vol=1.0, sourde=False, pan=0.3):
    """Deux personnes qui claquent des mains, jamais tout à fait ensemble."""
    T = temps(0.16)
    for k, dt in enumerate((0, 0.009, 0.017)):
        b = al.normal(0, 1, len(T)) * np.exp(-T * (75 if sourde else 60)) * np.minimum(1, T / 0.0008)
        x = filtre(b, [420, 1100] if sourde else [1000 + 180 * k, 2900 + 300 * k], "band", 1)
        poser(x, t + dt, vol * 0.75, pan * (-1) ** k, 0.35)


def compas(t0, vol=1.0, plein=True):
    for i in range(12):
        t = t0 + i * 0.25; fort = i * 0.25 in ACC
        if fort: main_(t, vol)
        elif plein: main_(t, vol * 0.4, True, -0.35)


def caisse(t, vol=1.0, sec_=False):
    taiko(t, vol * 0.7, 1.7 if sec_ else 1.05)


# --- 0 à 6 s : le noir, deux mains, trois notes
nappe(["E2", "B2"], 0.1, 3.4, 0.28, 1.6, 0.6, 420)
for a in ACC: main_(a, 0.3 + 0.08 * a)
for n, t in (("E4", 0.75), ("F4", 1.5), ("E4", 2), ("D4", 2.5), ("C4", 2.75), ("B3", 3)):
    corde(n, t, 0.75, 2.4, 0.1)
montee(3.0, 0.72, 0.16)
rasgueado(MI, 3.75, 1.15, 2.4); taiko(3.75, 0.75); sub(3.75, 0.6, 2.0, 41.2); cloche(3.75, 0.16, "E3", 5)
gratter(FAb, 4.5, 0.6); gratter(MI, 5, 0.75); main_(4.5, 0.7); main_(5, 0.8); main_(5.5, 0.8)
# --- 6 à 18 s : la mineur, sol, fa, mi : un accord par idée
gratter(LA, 6, 1.0); caisse(6, 0.8); sub(6, 0.5, 1.5, 55); gratter(LA, 6.75, 0.8); caisse(6.75, 0.5, True)
gratter(LA, 8, 0.9); caisse(8, 0.6); compas(6, 0.42, False)
for n, t in (("A3", 7.25), ("B3", 7.5), ("C4", 7.75), ("E4", 8.25), ("D4", 8.5), ("C4", 8.75)): corde(n, t, 0.6, 1.4, 0.25)
gratter(SOL, 9, 0.75); caisse(9, 0.4); compas(9, 0.45, False)
for n, t in (("B3", 9.5), ("C4", 9.75), ("D4", 10), ("G4", 10.5), ("F4", 11), ("D4", 11.25), ("B3", 11.5)): corde(n, t, 0.62, 1.4, 0.25)
cuivre(["G1", "G2", "D3"], 1.3, 0.24, 10.5, 800); caisse(10.5, 0.8); sub(10.5, 0.5, 1.6, 49)
gratter(FAb, 12, 0.7); compas(12, 0.5, False); montee(12.7, 0.78, 0.18)
rasgueado(FAb, 13.5, 1.15); taiko(13.5, 0.85); sub(13.5, 0.75, 2.0, 43.7); cuivre(["F1", "F2", "C3"], 1.3, 0.34, 13.5, 1300); cymbale(13.5, 0.09)
# La chaîne : le mi tient, une note s'ajoute à chaque rayon.
nappe(["E2", "B2", "G#3"], 14.9, 3.0, 0.32, 0.4, 0.4, 1100)
gratter(MI, 15, 0.9, d=2.6); caisse(15, 0.55)
for i, t in enumerate(np.arange(15.25, 17.75, 0.25)): corde(("G#3", "B3", "E4", "F4", "E4", "G#4", "F4", "E4", "D4", "B3")[i], t, 0.55 + 0.02 * i, 1.6, 0.3 * (-1) ** i)
for t in (15.75, 16.5, 17, 17.5): main_(t, 0.45)
# --- 18 à 27 s : ça s'anime, la tour arrive, la chaîne au complet
compas(18, 0.6); compas(21, 0.68)
for t, ac in ((18, LA), (18.75, LA), (19.5, SOL), (20, SOL), (20.5, FAb), (21, SOL), (22.5, SOL), (23, FAb), (23.5, FAb)):
    gratter(ac, t, 0.85, court=0.6); caisse(t, 0.5, t % 1 != 0)
    gratter(ac, t + 0.25, 0.4, True, 0.5, court=0.3)
rasgueado(SOL, 21.75, 1.1); taiko(21.75, 0.85); sub(21.75, 0.75, 2.0, 49); cuivre(["G1", "G2", "D3", "G3"], 1.2, 0.34, 21.75, 1400)
nappe(["F2", "C3", "A3", "E4"], 23.8, 1.5, 0.36, 0.2, 0.3, 1500, 1); nappe(["E2", "B2", "G#3", "E4"], 25.25, 1.5, 0.42, 0.2, 0.2, 1900, 1)
for i, t in enumerate(np.arange(23.75, 26.75, 0.125)): corde(("A3", "C4", "E4", "F4", "E4", "C4")[i % 6] if t < 25.25 else ("G#3", "B3", "E4", "F4", "E4", "B3")[i % 6], t, 0.34 + 0.014 * i, 0.9, 0.3 * (-1) ** i)
for i, t in enumerate((23.75, 24.25, 24.75, 25.25)): caisse(t, 0.55 + 0.1 * i); main_(t, 0.7)
montee(25.6, 1.35, 0.26)
# --- 27 à 30 s : trois prises en e5, trois coups
for t, ac, f, v in ((27, LA, 55, 0.85), (27.75, SOL, 49, 0.75), (28.5, FAb, 43.7, 1.1)):
    rasgueado(ac, t, 1.1 * v + 0.1, 1.3); taiko(t, v); sub(t, 0.8 * v, 1.2, f); main_(t, 1.0); main_(t + 0.5, 0.6)
cuivre(["F1", "F2", "C3", "A3"], 1.5, 0.44, 28.5, 1900); cymbale(28.5, 0.14)
for t in (29, 29.25, 29.5, 29.75): main_(t, 0.7); caisse(t, 0.4 + 0.5 * (t - 29), True)
# --- 30 à 36 s : tout le monde frappe, puis on retient son souffle
compas(30, 0.95); compas(33, 0.9)
for i, t in enumerate(np.arange(30, 33.75, 0.25)):
    ac = (LA, SOL, FAb, MI)[min(3, int((t - 30) / 0.75))]
    gratter(ac, t, 0.95 if i % 3 == 0 else 0.5, i % 2 == 1, 0.8, court=0.45); caisse(t, 0.6 if i % 3 == 0 else 0.32, i % 3 != 0)
    spiccato(ac[0], 0.7, t, 2800, -0.3); spiccato(ac[2], 0.45, t + 0.125, 3200, 0.3)
taiko(31.5, 0.9); sub(31.5, 0.7, 1.4, 43.7); cymbale(31.5, 0.08)
rasgueado(MI, 33.75, 1.2, 1.4); taiko(33.75, 0.95); sub(33.75, 0.8, 1.4, 41.2); cuivre(["E1", "E2", "B2", "F3"], 1.2, 0.4, 33.75, 1700)
nappe(["E2", "B2", "F3"], 34.4, 1.5, 0.36, 0.7, 0.05, 1400, 1); caisse(34.5, 0.6)
for i, t in enumerate(np.arange(34.75, 35.9, 0.125)): main_(t, 0.35 + 0.07 * i, i % 2 == 1); caisse(t, 0.16 + 0.05 * i, True)
montee(34.7, 1.25, 0.3)
# --- 36 s : mat, sur un grand mi majeur
rasgueado(MI, 36, 1.4, 3.0); cuivre(["E1", "B1", "E2", "G#2", "B2"], 2.0, 0.66, 36, 2400); taiko(36, 1.1); taiko(36.012, 0.6, 0.65); sub(36, 1.1, 2.4, 41.2); cymbale(36, 0.24); cloche(36, 0.26, "E3", 6)
sub(37.2, 0.5, 1.4, 36)
# --- 38,5 à 42 s : la cadence une dernière fois, tranquille
for t, ac, v in ((38.25, LA, 0.6), (39, SOL, 0.62), (39.75, FAb, 0.66)): gratter(ac, t, v, etale=0.03); main_(t + 0.5, 0.35)
rasgueado(MI, 40.5, 0.95, 1.5); caisse(40.5, 0.6); main_(40.5, 0.7); nappe(["E2", "B2", "E3", "G#3"], 38.6, 2.2, 0.3, 1.2, 1.0, 1100)
finir()
