"""Musique du film de la Scotch : 120 à la minute, 42 s, ré mixolydien, une gigue (chaque temps coupé en trois).
Un bourdon de cornemuse tient tout du long, la cornemuse chante par-dessus, les tambours courent. Coups forts à 6, 10, 13,75, 22,5, 26,75, 29,75, 32 et 36 s.
Voir orchestre.py pour s'en servir.
"""
from orchestre import *

TIERS = 0.5 / 3


def anche(note, d, clair=3000, n=2):
    """Une anche : une dent de scie pincée dans le nez, sans vibrato, avec un tout petit battement."""
    f, L = hz(note), int(SR * (d + 0.05))
    T = np.arange(L) / SR
    x = sum(scie(f * 2 ** (c / 1200), L) for c in (-4, 4)[:n])
    x = x - 0.55 * np.roll(x, int(SR / f * 0.22))  # une impulsion étroite
    x = filtre(x, clair) + 0.9 * filtre(x, [900, 1900], "band", 1) + 0.4 * filtre(x, [2400, 3600], "band", 1)
    return x * np.minimum(1, T / 0.012) * np.clip((d + 0.05 - T) / 0.05, 0, 1) * 0.22


def cornemuse(note, t, d, vol=0.5, orne=None):
    """Une note du chalumeau ; `orne` : une petite note éclair juste avant, comme les vrais sonneurs."""
    if orne:
        poser(anche(orne, 0.03), t - 0.035, vol * 0.8, 0.1, 0.35)
    poser(anche(note, long(t, d)), t, vol, 0.1, 0.45)


def bourdon(t, d, vol, notes=("D2", "D3", "A3"), monte=0.6, tombe=0.5):
    d = long(t, d)
    for i, n in enumerate(notes):
        x = anche(n, d, 1500)
        T = np.arange(len(x)) / SR
        x *= np.clip(T / monte, 0, 1) * np.clip((d - T) / tombe, 0, 1) * (1 + 0.05 * np.sin(2 * np.pi * (0.9 + 0.3 * i) * T))
        poser(x, t, vol * (1, 0.8, 0.45)[i % 3], (-0.3, 0.3, 0)[i % 3], 0.4)


def caisse(t, vol=0.4, pan=0.15):
    """Une caisse claire de régiment : sèche, haute."""
    T = temps(0.16)
    x = filtre(al.normal(0, 1, len(T)), [1400, 7000], "band", 1) * np.exp(-T * 34) + 0.5 * np.sin(2 * np.pi * 330 * T) * np.exp(-T * 60)
    poser(x, t, vol * 0.6, pan, 0.3)


def gigue(t, fin, vol=1.0):
    """Tambours : fort, léger, moyen, à chaque temps."""
    i = 0
    while t + i * TIERS < fin - 0.02:
        u, k = t + i * TIERS, i % 6
        if k == 0:
            taiko(u, 0.5 * vol, 1.0, -0.1)
        if k == 3:
            taiko(u, 0.34 * vol, 1.3, 0.2)
        caisse(u, vol * (0.42, 0.14, 0.26, 0.5, 0.16, 0.3)[k], 0.25 * (-1) ** i)
        i += 1


def roulement(t, d, vol):
    n = int(d * 20)
    for i in range(n):
        caisse(t + i * d / n, vol * (0.25 + 0.75 * (i / n) ** 1.6), 0.2 * (-1) ** i)


def air(t, notes, vol=0.5):
    """Notes en tiers de temps : (note, longueur)."""
    avant = None
    for n, l in notes:
        cornemuse(n, t, l * TIERS * 0.96, vol, "G4" if n == avant else ("A4" if l >= 2 and n != "A4" else None))
        avant, t = n, t + l * TIERS


def coup(t, basse, haut, vol=1.0):
    taiko(t, 0.9 * vol); taiko(t + 0.01, 0.5 * vol, 0.65); sub(t, 0.85 * vol, 2.0, hz(basse) if hz(basse) > 34 else hz(basse) * 2)
    cuivre(haut, 1.3, 0.34 * vol, t, 1500); cymbale(t, 0.12 * vol)


# --- 0 à 6 s : la poche se gonfle, le bourdon monte, un appel au loin
bourdon(0.1, 5.7, 0.42, monte=2.6, tombe=0.3)
for t in (0.5, 1.25, 2.5):
    taiko(t, 0.42, 0.8); sub(t, 0.35, 1.2, 36.7)
cornemuse("A4", 1.25, 1.1, 0.2); cornemuse("D5", 2.5, 0.9, 0.24, "A4")
coup(3.5, "D1", ["D2", "A2", "D3"], 0.8); cloche(3.5, 0.18, "D3")
air(3.5, (("D5", 3), ("E5", 1), ("F#5", 2), ("E5", 2), ("C5", 1), ("A4", 3)), 0.44)
roulement(5, 0.95, 0.5)
# --- 6 à 10 s : quatre coups, la gigue part, puis se retient avant d4
bourdon(6, 3.2, 0.36, monte=0.05)
coup(6, "D1", ["D2", "A2"], 0.65); gigue(6, 9, 0.75)
air(6, (("D5", 2), ("E5", 1), ("F#5", 2), ("D5", 1), ("E5", 2), ("C5", 1), ("A4", 2), ("C5", 1), ("D5", 1), ("E5", 1), ("D5", 1), ("C5", 3)), 0.44)
montee(9, 1.0, 0.24); roulement(9, 0.95, 0.55)
# --- 10 à 13,75 s : d4 frappe
coup(10, "D1", ["D2", "A2", "D3", "F#3"]); bourdon(10, 3.6, 0.36, monte=0.05); cloche(10, 0.16, "D3", 5)
air(10.25, (("A4", 1.5), ("D5", 3), ("F#5", 3), ("E5", 3)), 0.46)
for t in (10.5, 11, 11.5, 12):
    taiko(t, 0.3, 1.2); caisse(t + 2 * TIERS, 0.25)
taiko(12.75, 0.6); caisse(12.75, 0.5); roulement(13.1, 0.62, 0.45)
# --- 13,75 à 19,25 s : le centre s'ouvre, grand accord large
coup(13.75, "D1", ["D2", "A2", "D3"], 0.85)
nappe(["D2", "A2", "F#3", "A3", "E4"], 13.8, 2.4, 0.3, 0.4, 0.5, 1700); bourdon(13.8, 5.4, 0.28, monte=0.3)
air(14, (("D5", 3), ("F#5", 2), ("G5", 1), ("A5", 6)), 0.4)
nappe(["C2", "G2", "E3", "G3", "D4"], 16.4, 2.7, 0.34, 0.4, 0.5, 1800)
for n, t in (("G5", 16.5), ("E5", 17), ("D5", 17.5)):
    cornemuse(n, t, 0.45, 0.38, "A4"); taiko(t, 0.45, 1.15); cloche(t, 0.08, n, 2)
cornemuse("E5", 18, 1.0, 0.36); roulement(18.4, 0.85, 0.5)
# --- 19,25 à 25,5 s : ça sort, la gigue à fond
bourdon(19.25, 6.3, 0.36, monte=0.05); gigue(19.5, 22.5, 1.05)
air(19.5, (("D5", 1), ("E5", 1), ("F#5", 1), ("A5", 2), ("F#5", 1), ("E5", 1), ("F#5", 1), ("D5", 1), ("E5", 2), ("C5", 1), ("A4", 1), ("D5", 1), ("E5", 1), ("F#5", 1), ("G5", 1), ("E5", 1)), 0.5)
coup(22.5, "D1", ["D2", "A2", "D3", "A3"], 0.9); gigue(23, 25.4, 0.6)
air(22.5, (("A5", 4), ("G5", 1), ("F#5", 1), ("E5", 2), ("F#5", 1), ("D5", 3), ("C5", 2), ("E5", 1), ("D5", 2)), 0.44)
# --- 25,5 à 31,5 s : la bagarre en d4, le bourdon descend
taiko(25.75, 0.8); cuivre(["C2", "G2", "C3"], 0.8, 0.32, 25.75, 1500); sub(25.75, 0.6, 1, 32.7 * 2); roulement(26, 0.7, 0.5)
coup(26.75, "D1", ["D2", "A2", "D3", "F#3"]); bourdon(26.75, 2.9, 0.34, monte=0.05); gigue(27.25, 29.2, 0.55)
air(27, (("D5", 3), ("F#5", 3), ("A5", 5)), 0.44)
coup(29.75, "B0", ["B1", "F#2", "B2", "D3"], 0.95); nappe(["B1", "F#2", "B2", "D3"], 29.8, 1.9, 0.3, 0.2, 0.3, 500)
sub(30.6, 0.35, 0.5, 44); sub(31, 0.38, 0.5, 44)
# --- 31,25 à 36 s : le filet se ferme
roulement(31.3, 0.68, 0.55); coup(32, "G1", ["G1", "D2", "G2", "B2"], 0.85); cornemuse("G5", 32, 0.8, 0.42, "A4")
taiko(33, 0.55, 1.2); bourdon(33, 3.0, 0.32, ("D2", "D3", "A3"), 0.8, 0.05)
for i, t in enumerate(np.arange(33.25, 35.2, 0.5)):
    taiko(t, 0.34 + 0.05 * i, 1.25 if i % 2 else 0.9); cornemuse(("D5", "E5", "D5", "E5")[i], t, 0.4, 0.28 + 0.03 * i, "A4")
montee(35, 1.0, 0.34); roulement(35, 0.97, 0.7)
# --- 36 s : mat ; le bourdon s'arrête net, puis revient chanter
coup(36, "D1", ["D2", "A2", "D3", "F#3", "A3"], 1.15); cloche(36, 0.34, "D3"); sub(37.35, 0.5, 1.4, 36.7)
bourdon(37.6, 4.0, 0.34, monte=0.5, tombe=1.2); nappe(["D2", "A2", "D3", "F#3"], 38, 3.0, 0.32, 0.8, 1.0, 1300)
air(38, (("D5", 3), ("E5", 1), ("F#5", 2), ("A5", 4), ("F#5", 1), ("E5", 1), ("D5", 9)), 0.4)
for t in (38, 39, 40, 40.5):
    taiko(t, 0.4, 0.9)
finir()
