"""Musique du film de la Scandinavian : 120 à la minute, à trois temps, 42 s, ré dorien (si bécarre), composition maison.
Une polska : l'accent tombe sur le premier et le troisième temps. Une vielle à clés imitée (un archet serré, une corde à vide
en bourdon, des cordes qui résonnent toutes seules), un appel de bergère au loin. La dame a sa note, le la : il sonne chaque fois
qu'elle regarde depuis a5. Coups forts à 6, 7,5, 10,5, 15, 18, 25,5, 30, 34 et 37,5 s.
Voir orchestre.py pour s'en servir.
"""
from orchestre import *


def vielle(note, t, d, vol=0.5, pan=0.12, vide="A3", clair=4600):
    """Vielle à clés : deux cordes sous l'archet, un nez dans l'aigu, et les cordes sympathiques qui restent après."""
    x = cordes(note, d, 0.018, 0.12, clair, 2)
    x = x + 0.55 * np.stack([filtre(c, [1300, 3000], "band", 1) for c in x])
    poser(x, t, vol, pan, 0.4)
    if vide:
        poser(cordes(vide, d, 0.02, 0.1, 1900, 2), t, vol * 0.34, -pan, 0.4)
    T, f = temps(2.2), hz(note)
    r = sum(a * np.sin(2 * np.pi * f * k * T + al.random() * 6) * np.exp(-T * e) for k, a, e in ((1, 0.5, 1.7), (2, 0.4, 2.0), (3, 0.2, 2.6), (4, 0.12, 3.4)))
    poser(r * np.minimum(1, T / 0.03) * np.clip((2.2 - T) / 0.4, 0, 1), t, vol * 0.13, -pan * 2, 0.7)


def appel(notes, t, vol):
    """L'appel aux vaches des montagnes : une voix claire et haute, qui glisse d'une note à l'autre. `notes` : (note, durée)."""
    f = np.concatenate([np.full(int(SR * long(t, d)), hz(n)) for n, d in notes])
    k = int(0.05 * SR)
    f = np.convolve(np.pad(f, (k, k), "edge"), np.ones(k) / k, "same")[k:-k]
    T = np.arange(len(f)) / SR
    ph = 2 * np.pi * np.cumsum(f * (1 + 0.006 * np.sin(2 * np.pi * 5.6 * T) * np.clip(T / 0.8, 0, 1))) / SR
    x = np.sin(ph) + 0.34 * np.sin(2 * ph) + 0.16 * np.sin(3 * ph) + 0.05 * np.sin(4 * ph) + 0.03 * filtre(al.normal(0, 1, len(T)), [1500, 5000], "band", 1)
    poser(x * np.minimum(1, T / 0.09) * np.clip((T[-1] - T) / 0.5, 0, 1), t, vol, 0.3, 0.95)


def pied(t, vol, pan=0.0):
    """Le talon sur le plancher."""
    taiko(t, vol, 1.5, pan); tic(t, vol * 0.05, True)


def la(t, vol=0.24):
    """La note de la dame."""
    cloche(t, vol * 0.5, "A4", 3.5); piano("A4", t, vol, 3.2, -0.15); piano("A5", t, vol * 0.4, 2.8, 0.2)


bourdon = lambda t, d, v=0.24, clair=700: nappe(["D2", "A2", "D3"], t, d, v, 0.5, 0.5, clair)

# --- 0 à 6 s : le fjord dans le noir, un appel, l'écho en face
nappe(["D2", "A2", "D3"], 0.05, 5.4, 0.3, 2.0, 1.0, 420)
appel([("A4", 0.75), ("D5", 1.0), ("C5", 0.25), ("A4", 0.75)], 0.4, 0.085)
appel([("D5", 0.5), ("E5", 0.25), ("A4", 0.9)], 3.8, 0.045)
cloche(3.5, 0.22, "D3"); sub(3.5, 0.32, 2.0, 36.7); vielle("D3", 3.5, 1.7, 0.4, 0.1, "A2", 2600); nappe(["D3", "A3", "D4", "E4"], 3.4, 2.0, 0.24, 0.7, 0.9, 1400)
# --- 6 à 12,5 s : les premiers coups, la vielle hésite encore
taiko(6, 0.65); sub(6, 0.6, 1.6, 36.7); cuivre(["D2", "A2"], 1.0, 0.2, 6, 800); bourdon(6, 1.4)
for n, t, d in (("D4", 6, 0.45), ("F4", 6.5, 0.2), ("E4", 6.75, 0.2), ("D4", 7, 0.4)):
    vielle(n, t, d, 0.34)
taiko(7.5, 0.62, 1.15); sub(7.5, 0.5, 1.4, 49); nappe(["G2", "D3", "B3"], 7.5, 1.4, 0.28, 0.2, 0.4, 1200)
for n, t, d in (("G4", 7.5, 0.45), ("B4", 8, 0.2), ("A4", 8.25, 0.2), ("G4", 8.5, 0.4)):
    vielle(n, t, d, 0.36, vide="D4")
pied(9, 0.5); bourdon(9, 1.4); vielle("F4", 9, 0.4, 0.34); vielle("E4", 9.5, 0.4, 0.34); vielle("C4", 10, 0.4, 0.34); montee(9.7, 0.8, 0.12)
taiko(10.5, 0.8); sub(10.5, 0.75, 2.0, 36.7); cuivre(["D2", "A2", "D3"], 1.3, 0.3, 10.5, 1300); cymbale(10.5, 0.07)
vielle("D4", 10.5, 1.1, 0.42); nappe(["A#1", "F2", "D3", "A3"], 11, 2.0, 0.26, 0.5, 0.4, 800)
for i, t in enumerate(np.arange(11.75, 13, 0.25)):
    piano(("A3", "D4", "F4", "E4", "D4")[i], t, 0.24, 2.2, 0.2)
# --- 13 à 15 s : le cavalier l'attaque, elle s'élance
taiko(13, 0.42); cuivre(["C2", "G2"], 0.9, 0.16, 13, 700); nappe(["C3", "G3", "A#3"], 13, 1.6, 0.24, 0.2, 0.4, 1100, 0.6)
for i, t in enumerate((13.5, 13.75, 14, 14.25, 14.5, 14.75)):
    vielle(("C4", "D4", "E4", "F4", "G4", "G#4")[i], t, 0.2, 0.26 + 0.03 * i, 0.15, None)
montee(13.9, 1.1, 0.18)
# --- 15 à 18 s : a5. Sa note, puis le thème
taiko(15, 0.85); sub(15, 0.8, 2.2, 55); cuivre(["A1", "E2", "A2"], 1.4, 0.32, 15, 1400); cymbale(15, 0.1); la(15, 0.4)
THEME = [("A4", 0, 0.45), ("B4", 0.5, 0.2), ("C5", 0.75, 0.2), ("A4", 1, 0.45), ("D5", 1.5, 0.45), ("C5", 2, 0.2), ("B4", 2.25, 0.2), ("A4", 2.5, 0.45)]
SUITE = [("G4", 0, 0.45), ("A4", 0.5, 0.2), ("B4", 0.75, 0.2), ("G4", 1, 0.45), ("F4", 1.5, 0.2), ("E4", 1.75, 0.2), ("F4", 2, 0.2), ("G4", 2.25, 0.2), ("A4", 2.5, 0.45)]
nappe(["D2", "A2", "F3", "A3"], 15.2, 1.4, 0.32, 0.4, 0.4, 1100); nappe(["G2", "D3", "B3"], 16.5, 1.5, 0.32, 0.3, 0.3, 1300)
for n, t, d in THEME:
    vielle(n, 15 + t, d, 0.42)
for t in (16, 16.5, 17.5):
    pied(t, 0.3)
la(16.25, 0.22)
# --- 18 à 22,5 s : la diagonale s'ouvre, le cavalier est cloué ; un la tenu au-dessus de tout
taiko(18, 0.7); sub(18, 0.65, 2.0, 49); cuivre(["G1", "D2", "G2"], 1.3, 0.26, 18, 1200)
nappe(["G2", "D3", "G3", "B3"], 18, 1.6, 0.34, 0.2, 0.4, 1500); nappe(["C2", "G2", "E3"], 19.5, 1.5, 0.3, 0.3, 0.4, 1200); nappe(["D2", "A2", "D3", "F3"], 21, 1.7, 0.3, 0.3, 0.4, 1100)
nappe(["A5"], 18.75, 3.6, 0.07, 0.9, 0.8, 3200, 0.4)
for n, t, d in SUITE:
    vielle(n, 18 + t, d, 0.42, vide="D4")
for n, t, d in (("D5", 21, 0.45), ("A4", 21.5, 0.2), ("F4", 21.75, 0.2), ("D4", 22, 0.45)):
    vielle(n, t, d, 0.38)
for t in (18.75, 20.6):
    la(t, 0.28)
for t in (19, 19.5, 20.5, 21, 22):
    pied(t, 0.32)
# --- 22,5 à 29,75 s : la polska au complet, tout le monde sort
ACC = [("D2", "A2", "D3", "F3"), ("G2", "D3", "G3", "B3"), ("A2", "E3", "A3", "C4"), ("C2", "G2", "E3", "G3"), ("D2", "A2", "D3", "A3")]
for i, t in enumerate(np.arange(22.5, 29.75, 0.125)):
    m, k = (t - 22.5) / 7.25, i % 12
    ac = ACC[min(4, i // 12)]
    spiccato(ac[[0, 2, 1, 3, 2, 3, 1, 2, 0, 3, 2, 1][k]], (0.56 if k in (0, 8) else 0.28) * (0.85 + 0.5 * m), t, 2400 + 2000 * m, -0.45 if i % 2 else 0.35)
    if k in (0, 8):
        taiko(t, 0.42 + 0.2 * m if k == 0 else 0.34 + 0.16 * m, 1 if k == 0 else 1.3, -0.15 if k == 0 else 0.2)
    if k in (4, 6, 10):
        tic(t, 0.045 + 0.03 * m, k == 6)
AIR = THEME + [(n, t + 3, d) for n, t, d in SUITE]
for n, t, d in AIR:
    vielle(n, 22.5 + t, d, 0.44)
for n, t, d in (("C5", 27, 0.2), ("D5", 27.25, 0.2), ("E5", 27.5, 0.45), ("D5", 28, 0.2), ("C5", 28.25, 0.2), ("D5", 28.5, 0.45), ("E5", 29, 0.2), ("F5", 29.25, 0.2), ("G5", 29.5, 0.2)):
    vielle(n, t, d, 0.46)
taiko(25.5, 0.75); sub(25.5, 0.6, 1.4, 55); cuivre(["A1", "E2", "A2"], 1.0, 0.22, 25.5, 1200); montee(28.9, 1.1, 0.22)
# --- 30 à 34 s : échec ; sa note tient le fou, puis elle descend toute la gamme
taiko(30, 0.95); sub(30, 0.9, 2.2, 55); cuivre(["A1", "E2", "A2", "E3"], 1.6, 0.44, 30, 1700); cymbale(30, 0.14)
nappe(["A2", "E3", "A3", "B3"], 30.1, 2.0, 0.34, 0.3, 0.4, 1500, 0.4); la(30.25, 0.42); vielle("A4", 30, 1.4, 0.46, vide="E4"); vielle("E5", 30.6, 0.9, 0.22, -0.2, None)
for t, v in ((32, 0.34), (32.5, 0.42), (33, 0.5)):
    taiko(t, v, 1.1); spiccato("A2", 0.7, t, 2400)
nappe(["G2", "D3", "B3"], 32, 1.9, 0.3, 0.2, 0.2, 1300)
for i, t in enumerate(np.arange(32.5, 34, 0.125)):
    vielle(("A5", "G5", "F5", "E5", "D5", "C5", "B4", "A4", "G4", "F4", "E4", "C#4")[i], t, 0.1, 0.26 + 0.018 * i, 0.15, None)
montee(33.0, 0.98, 0.2)
cuivre(["D2", "A2", "D3", "A3"], 1.6, 0.52, 34, 1900); taiko(34, 1.0); sub(34, 0.95, 2.0, 36.7); cymbale(34, 0.16); la(34, 0.34); vielle("D4", 34, 0.6, 0.46)
for t in (34.75, 35.25, 35.75):
    taiko(t, 0.42, 1.1); spiccato("D3", 0.7, t, 2600); spiccato("A2", 0.5, t + 0.25, 2200)
# --- 35,75 à 37,5 s : deux pièces, deux notes, le souffle retenu
nappe(["A1", "E2", "A2"], 35.8, 1.7, 0.32, 0.4, 0.1, 320); nappe(["A5", "A#5"], 36, 1.45, 0.12, 1.1, 0.05, 3800, 1)
piano("E4", 35.8, 0.44, 3); piano("A4", 36.05, 0.48, 3); cloche(36.05, 0.1, "A4", 2.5)
for t in (36.5, 36.7, 37.0, 37.2):
    sub(t, 0.34, 0.4, 44)
montee(36.3, 1.18, 0.28)
cuivre(["D2", "A2", "D3", "F3"], 2.0, 0.68, 37.5, 2200); taiko(37.5, 1.1); taiko(37.512, 0.6, 0.65); sub(37.5, 1.1, 2.4, 36.7); cymbale(37.5, 0.22); cloche(37.5, 0.34, "D3")
sub(38.55, 0.5, 1.4, 36)
# --- 38,75 à 42 s : le thème, en grand, puis l'appel qui s'éloigne
nappe(["D2", "A2", "D3", "F#3", "A3"], 38.7, 2.2, 0.4, 0.5, 1.2, 1300); cloche(39, 0.22, "D3", 3.2); pied(39, 0.4)
for n, t, d in (("A4", 39, 0.4), ("B4", 39.5, 0.2), ("C#5", 39.75, 0.2), ("D5", 40, 1.0)):
    vielle(n, t, d, 0.42)
appel([("A4", 0.3), ("D5", 1.0)], 40.1, 0.05)
finir()
