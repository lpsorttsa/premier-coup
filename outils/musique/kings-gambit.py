"""Musique du film du King's Gambit : une chevauchée, 120 à la minute, 42 s, do mineur, composition maison ; elle finit en do majeur.
Au loin d'abord, des cors et un tambour de camp ; puis une marche ; au roque, les cordes partent au galop (deux courtes, une longue).
La colonne f a son appel, do, sol, do, aux cors : il sonne chaque fois que le film la montre (9,7 · 17,2 · 26,8 · 32 · 35,1 · 38,25 s).
Coups forts à 3, 5,5, 7,75, 15, 17, 20,5, 25,75, 28, 31,75, 35 et 38,25 s. Voir orchestre.py pour s'en servir.
"""
from orchestre import *


def cor(note, t, d, vol, clair=1000, pan=0.15, loin=0.6):
    """Un cor : des cuivres ronds, dans la salle ; `clair` plus haut, c'est une trompette."""
    x = cordes(note, d, 0.045, 0.22, clair * 1.4, 4)
    poser(np.tanh(np.stack([filtre(c, clair) for c in x]) * 2.6), t, vol, pan, loin)


def caisse(t, vol=0.3, pan=0.1):
    """Un tambour de régiment : la peau, et le timbre qui grésille dessous."""
    T = temps(0.28)
    x = filtre(al.normal(0, 1, len(T)), [900, 7000], "band", 1) * np.exp(-T * 24) + 0.9 * np.sin(2 * np.pi * (185 * T + 1.2 * np.exp(-T * 40))) * np.exp(-T * 26)
    poser(x * np.minimum(1, T / 0.001), t, vol, pan, 0.35)


def roulement(t, d, vol, de=0.25):
    n = round(d / 0.0625)
    for i in range(n):
        caisse(t + i * d / n, vol * (de + (1 - de) * (i / n) ** 1.5) * (1 if i % 2 else 0.8), 0.1 * (-1) ** i)


def timbale(note, t, vol=0.5, d=1.6):
    T, f = temps(d), hz(note)
    x = sum(a * np.sin(2 * np.pi * (f * r * T + 0.12 * np.exp(-T * 30))) * np.exp(-T * k) for r, a, k in ((1, 1, 2.6), (1.5, 0.55, 3.6), (1.98, 0.35, 5), (2.44, 0.2, 7))) + filtre(al.normal(0, 1, len(T)), 600) * np.exp(-T * 60) * 0.7
    poser(x * np.minimum(1, T / 0.002) * np.clip((d - T) / 0.3, 0, 1), t, vol, -0.05, 0.4)


Cm, Eb, Ab, Fm, G, Bb, CM = ("C2", "G2", "C3", "D#3", "G3"), ("D#2", "A#2", "D#3", "G3", "A#3"), ("G#1", "D#2", "C3", "D#3", "G#3"), ("F2", "C3", "F3", "G#3", "C4"), ("G1", "D2", "B2", "D3", "G3"), ("A#1", "F2", "A#2", "D3", "F3"), ("C2", "G2", "C3", "E3", "G3")


def fort(ac, t, vol=1.0, ouvre=1700):
    """Tout l'orchestre ensemble."""
    cuivre(ac[:4], 1.3, 0.42 * vol, t, ouvre); taiko(t, 0.8 * vol); timbale(ac[0] if ac[0][-1] == "2" else ac[1], t, 0.5 * vol); sub(t, 0.65 * vol, 1.7, hz(ac[0]) if hz(ac[0]) > 40 else 2 * hz(ac[0])); cymbale(t, 0.11 * vol)


def appel(t, vol=0.5, haut=False):
    """L'appel de la colonne f : do, sol, do."""
    for n, u, d in (("C4", 0, 0.24), ("G4", 0.25, 0.24), ("C5", 0.5, 1.0)):
        cor(n, t + u, d, vol, 1300); cor(n[:-1] + str(int(n[-1]) - 1), t + u, d, vol * 0.7, 800, -0.2)
        if haut: cor(n[:-1] + str(int(n[-1]) + 1), t + u, d, vol * 0.4, 2600, 0.3, 0.45)


def marche(t0, accords, vol=1.0):
    """Un accord par seconde : basse sur le temps, tambour entre les pas."""
    for i, ac in enumerate(accords):
        t = t0 + i
        nappe(ac[1:], t, 0.95, 0.22 * vol, 0.1, 0.25, 1000)
        for u, n in ((0, ac[0]), (0.5, ac[1])):
            spiccato(n, 0.8 * vol, t + u, 1500, -0.2); timbale(n if n[-1] != "1" else n[:-1] + "2", t + u, 0.24 * vol, 0.8)
        for u, v in ((0.25, 0.5), (0.375, 0.6), (0.5, 1), (0.75, 0.6), (0.875, 0.8)):
            caisse(t + u, 0.13 * vol * v)


def galop(t0, accords, vol=1.0, plein=False):
    """Un accord par seconde, deux foulées : deux courtes, une longue."""
    for i, ac in enumerate(accords):
        for k in (0, 0.5):
            t = t0 + i + k
            for u, v, j in ((0, 1, 0), (0.25, 0.5, 3), (0.375, 0.62, 4)):
                spiccato(ac[j if j else (0 if k == 0 else 1)], 0.85 * v * vol, t + u, 1900 if not j else 3000, -0.3 if j else 0)
                if j or plein: spiccato(ac[2 + (j + int(k * 2)) % 3], 0.5 * v * vol, t + u, 3400, 0.35)
                caisse(t + u, (0.2 if plein else 0.12) * v * vol)
            taiko(t, 0.3 * vol, 1.25)
        nappe(ac[1:], t0 + i, 0.95, (0.32 if plein else 0.2) * vol, 0.08, 0.25, 1500 if plein else 1000)


def chant(t0, notes, vol=0.4, tutti=False):
    for n, u, d in notes:
        cor(n, t0 + u, d * 0.96, vol, 1500, 0.1, 0.5)
        if tutti:
            cor(n, t0 + u, d * 0.96, vol * 0.45, 3200, 0.35, 0.4); poser(cordes(n, d * 0.96, 0.03, 0.2, 4200, 7), t0 + u, vol * 0.7, -0.2, 0.45)


# Le thème : deux phrases de quatre secondes, sur Cm Mib Lab Sol, puis Cm Mib Fam Sol.
UN = [("G4", 0, 0.5), ("C5", 0.5, 0.75), ("D5", 1.25, 0.25), ("D#5", 1.5, 0.5), ("C5", 2, 0.5), ("D#5", 2.5, 0.25), ("C5", 2.75, 0.25), ("B4", 3, 0.5), ("D5", 3.5, 0.5)]
DEUX = [("D#5", 0, 0.5), ("G5", 0.5, 0.75), ("F5", 1.25, 0.25), ("D#5", 1.5, 0.5), ("F5", 2, 0.375), ("D#5", 2.375, 0.125), ("D5", 2.5, 0.25), ("C5", 2.75, 0.25), ("D5", 3, 0.5), ("G4", 3.5, 0.5)]
bout = lambda notes, a, b: [(n, u - a, d) for n, u, d in notes if a <= u < b]

# --- 0 à 5,5 s : le camp, la nuit ; un tambour au loin, puis le nom
nappe(["C2", "G2", "C3"], 0.05, 3.2, 0.26, 1.6, 0.6, 460)
for t in (0.5, 1, 1.5, 2, 2.5):
    timbale("C2", t, 0.16 + 0.05 * t, 1.0); caisse(t + 0.25, 0.04); caisse(t + 0.375, 0.05)
cor("G3", 0.5, 0.5, 0.26, 700, -0.3, 0.9); cor("C4", 1, 0.9, 0.28, 700, -0.3, 0.9); cor("D#4", 2, 0.4, 0.28, 700, -0.3, 0.9); cor("D4", 2.5, 0.5, 0.28, 700, -0.3, 0.9)
roulement(2.4, 0.6, 0.12); fort(Cm, 3, 0.85); cor("C5", 3, 0.9, 0.36, 1500); cor("G4", 3, 0.9, 0.34); cor("D#5", 4, 1.1, 0.34, 1500); cor("G4", 4, 1.1, 0.3)
nappe(["C2", "G2", "D#3", "G3"], 3.1, 2.1, 0.32, 0.3, 0.5, 1200)
# --- 5,5 à 13,5 s : la marche. Le pion f part, il est pris, la colonne s'ouvre
fort(Cm, 5.5, 0.6); marche(5.5, [Cm, Ab], 0.8); chant(5.5, bout(UN, 0, 2), 0.32)
roulement(7.25, 0.5, 0.12); fort(Ab, 7.75, 0.85); cor("G#4", 7.75, 0.7, 0.36, 1500); cor("C5", 8.5, 0.9, 0.36, 1500); marche(8.5, [Fm], 0.7)
taiko(9.5, 0.55); timbale("G2", 9.5, 0.45); appel(9.7, 0.46); nappe(["C2", "G2", "C3", "G3"], 9.7, 1.9, 0.3, 0.2, 0.4, 1000); sub(9.7, 0.4, 2)
nappe(["C#2", "G#2", "F3", "G#3"], 11.65, 0.95, 0.32, 0.15, 0.3, 1100, 0.6); nappe(["B1", "G2", "D3", "F3"], 12.6, 0.9, 0.34, 0.15, 0.2, 1200, 0.6)
cor("F4", 11.65, 0.9, 0.3, 900); cor("D4", 12.6, 0.8, 0.3, 900)
# --- 13,5 à 17 s : on se rapproche, il chasse le cavalier
marche(13.5, [Cm], 0.8); chant(13.5, bout(DEUX, 0, 1.25), 0.3); taiko(14.5, 0.5, 1.2)
fort(Fm, 15, 0.7); marche(15.25, [Fm], 0.7); cor("G#4", 15.1, 0.8, 0.32, 1300); cor("B4", 16, 0.9, 0.34, 1500)
roulement(16, 1.0, 0.2); montee(15.9, 1.08, 0.2)
# --- 17 à 25,75 s : le roque ; la tour a sa colonne, et le galop commence
fort(Cm, 17, 1.05); appel(17.2, 0.56); galop(17.5, [Cm, Cm], 0.7); galop(19.5, [G], 0.7); chant(18.9, [("G4", 0, 0.3), ("F4", 0.35, 0.25), ("D#4", 0.6, 0.25)], 0.26)
taiko(19.75, 0.5, 1.2); montee(19.7, 0.78, 0.16)
fort(Ab, 20.5, 0.9); galop(20.5, [Ab, Eb], 0.8); chant(20.5, [("C5", 0, 0.5), ("D#5", 0.5, 0.75), ("D5", 1.25, 0.25), ("A#4", 1.5, 0.5)], 0.36)
galop(22.5, [Fm, G, Cm], 0.75); chant(22.5, bout(DEUX, 2, 4), 0.32); roulement(24.5, 1.25, 0.2); montee(24.6, 1.13, 0.2)
# --- 25,75 à 31,75 s : le fou se donne, le roi vient sur la colonne
fort(Fm, 25.75, 1.0); nappe(Fm, 25.8, 0.9, 0.36, 0.1, 0.2, 1500, 0.5); taiko(26.75, 0.7); timbale("G2", 26.75, 0.5); appel(26.8, 0.5); nappe(["C2", "G2", "C3", "D#3"], 26.75, 1.2, 0.34, 0.1, 0.2, 1300, 0.6); roulement(27.4, 0.6, 0.16)
fort(Cm, 28, 1.05); galop(28, [Cm, Eb, Ab, G], 0.95, True); chant(28, bout(UN, 0, 3.6), 0.4, True)
# --- 31,75 à 37 s : la tour prend, puis les deux tours ; tout le monde galope
fort(Cm, 31.75, 1.1); appel(32, 0.56, True); galop(32, [Cm, Eb, Fm], 0.95, True); chant(33.25, bout(DEUX, 1.25, 3), 0.4, True)
fort(Ab, 35, 1.1); appel(35.1, 0.56, True); galop(35, [Ab, Bb], 1.05, True)
for i, n in enumerate("G4 A4 B4 C5 D5 D#5 F5 G5".split()):
    poser(cordes(n, 0.09, 0.01, 0.12, 4200, 7), 36.5 + 0.0625 * i, 0.3 + 0.03 * i, 0, 0.35)
# --- 37 à 38,25 s : l'orchestre se tait, un roulement, la tour s'élance
taiko(37, 0.8); timbale("G2", 37, 0.6); nappe(G, 37, 1.1, 0.36, 0.1, 0.08, 1500, 0.8); roulement(37, 1.2, 0.3, 0.2); montee(37.1, 1.13, 0.24)
# --- 38,25 à 42 s : mat, do majeur
fort(CM, 38.25, 1.4, 2300); taiko(38.262, 0.6, 0.65); cloche(38.25, 0.26, "C3", 5); appel(38.25, 0.62, True); sub(39.35, 0.5, 1.4, 41.2); taiko(39.35, 0.5, 0.8)
nappe(["C2", "G2", "C3", "E3", "G3", "C4"], 38.5, 3.0, 0.46, 0.4, 1.0, 1600)
for n, u, d in (("E5", 39.75, 0.45), ("D5", 40.25, 0.2), ("C5", 40.5, 1.2)):
    cor(n, u, d, 0.36, 1500)
cor("G4", 39.75, 0.7, 0.3); cor("E4", 40.5, 1.2, 0.3); timbale("C2", 40.5, 0.4, 2)
finir()
