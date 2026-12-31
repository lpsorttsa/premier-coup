"""L'orchestre des films : chaque instrument est calculé, aucun échantillon.

Un film = un fichier `<id>.py` : `from orchestre import *`, des notes posées à leur seconde, puis `finir()`.
Usage (numpy et scipy) : python outils/musique/<id>.py sortie.wav
Puis : ffmpeg -y -i sortie.wav -c:a aac -b:a 96k src/intro/films/<id>.m4a
Les moments s'écrivent sur 42 s ; `horloge` les étire. `poser(x, t, vol, pan, salle)` place un son ; les autres (`cordes`, `piano`, `taiko`…) en fabriquent.
"""
import json, os, sys, wave
import numpy as np
from scipy.signal import fftconvolve, butter, sosfilt

# Le rythme où on regarde le film (src/intro/lenteur.json, le même que src/intro/lent.ts) : les notes s'écrivent au temps
# d'origine (42 s), et `poser` les range à leur vraie place. `long` : la vraie durée d'un son tenu.
_l = json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), "../../src/intro/lenteur.json")))
LENT, _zones = _l["base"], _l["double"].get(os.path.basename(sys.argv[0])[:-3], [])
horloge = lambda t: LENT * (t + sum(min(b, max(a, t)) - a for a, b in _zones))
long = lambda t, d: horloge(t + d) - horloge(t)
SR, DUREE = 44100, horloge(42.0)
N = int(SR * DUREE)
al = np.random.default_rng(7)
sec, salle = np.zeros((2, N + SR * 6)), np.zeros((2, N + SR * 6))  # direct, et envoi vers la salle
NOTES = {n: i for i, n in enumerate("C C# D D# E F F# G G# A A# B".split())}
hz = lambda n: 440 * 2 ** ((NOTES[n[:-1]] + 12 * (int(n[-1]) + 1) - 69) / 12)


def poser(x, t, vol=1.0, pan=0.0, salle_=0.3):
    if x.ndim == 1:
        a = (pan + 1) * np.pi / 4
        x = np.stack([x * np.cos(a), x * np.sin(a)]) * 1.2
    i = int(horloge(t) * SR)
    x = x[:, : sec.shape[1] - i] * vol
    sec[:, i:i + x.shape[1]] += x * (1 - salle_ * 0.5)
    salle[:, i:i + x.shape[1]] += x * salle_


filtre = lambda x, f, genre="low", o=2: sosfilt(butter(o, np.clip(np.array(f) / (SR / 2), 1e-4, 0.99), genre, output="sos"), x)
temps = lambda d: np.arange(int(SR * d)) / SR


def scie(f, n):
    """Dent de scie sans repliement (polyBLEP) ; `f` : fréquence par échantillon."""
    dt = np.broadcast_to(f, (n,)) / SR
    p = (np.cumsum(dt) + al.random()) % 1
    y = 2 * p - 1
    a = p < dt
    u = p[a] / dt[a]
    y[a] -= u + u - u * u - 1
    b = p > 1 - dt
    u = (p[b] - 1) / dt[b]
    y[b] -= u * u + u + u + 1
    return y


def balayer(x, fc):
    """Passe-bas dont la fréquence bouge (deux pôles en série)."""
    g = 1 - np.exp(-2 * np.pi * np.clip(fc, 20, SR * 0.45) / SR)
    for _ in range(3):
        y, s = np.empty_like(x), 0.0
        for i in range(len(x)):
            s += g[i] * (x[i] - s)
            y[i] = s
        x = y
    return x


def corps(x):
    """La caisse des cordes : quelques résonances."""
    y = x * 0.45
    for f, q, a in ((280, 3, 0.7), (460, 4, 0.5), (900, 3, 0.45), (1700, 3, 0.4), (2900, 3, 0.3)):
        y = y + a * filtre(x, [f * (1 - 0.5 / q), f * (1 + 0.5 / q)], "band", 1)
    return y


def cordes(note, d, attaque=0.01, chute=0.12, clair=3200, n=7, trem=0.0):
    if d > 0.1:
        d *= LENT
    f0, L = hz(note), int(SR * (d + chute))
    t, y = np.arange(L) / SR, np.zeros((2, L))
    for k in range(n):
        cents = al.normal(0, 7)
        vib = 1 + 0.0032 * np.sin(2 * np.pi * (5.1 + al.random()) * t + al.random() * 6) * np.clip(t / 0.5, 0, 1)
        v = scie(f0 * 2 ** (cents / 1200) * vib, L)
        r = int(al.random() * 0.018 * SR)
        v = np.roll(v, r); v[:r] = 0
        if trem:
            v *= 0.55 + 0.45 * np.abs(np.sin(2 * np.pi * (6.3 + al.random()) * t + al.random() * 6)) ** 0.7
        a = al.random()
        y[0] += v * a; y[1] += v * (1 - a)
    archet = filtre(al.normal(0, 1, L), [1500, 6000], "band", 1) * np.exp(-t * 40) * 0.8
    env = np.minimum(1, t / attaque) * np.where(t < d, 1, np.exp(-(t - d) / (chute / 3)))
    return np.stack([corps(filtre((c + archet) * env, clair)) for c in y]) / n


def spiccato(note, vol, t, clair=2600, pan=0.0):
    x = cordes(note, 0.055, 0.004, 0.16, clair, 5)
    T = np.arange(x.shape[1]) / SR
    x = x * np.exp(-T * 13)
    poser(np.stack([x[0] * (1 - pan * 0.5), x[1] * (1 + pan * 0.5)]), t, vol, 0, 0.32)


def cuivre(notes, d, vol, t, ouvre=1500, attaque=0.03):
    L = int(SR * (d + 0.6)); T = np.arange(L) / SR; y = np.zeros((2, L))
    for n in notes:
        for k in range(5):
            f = hz(n) * 2 ** (al.normal(0, 6) / 1200) * (1 - 0.03 * np.exp(-T * 22))
            v = scie(f, L); a = al.random(); y[0] += v * a; y[1] += v * (1 - a)
    env = np.minimum(1, T / attaque) * np.exp(-T * 1.1 / d) * np.where(T < d, 1, np.exp(-(T - d) * 8))
    fc = 90 + ouvre * np.minimum(1, T / (attaque * 2)) * np.exp(-T * 2.0 / d)
    y = np.stack([np.tanh(1.6 * balayer(c * env, fc) / len(notes) ** 0.7) for c in y])
    poser(y, t, vol, 0, 0.3)


def taiko(t, vol=1.0, haut=1.0, pan=0.0):
    T = temps(1.3)
    ph = lambda f0, f1, k: 2 * np.pi * np.cumsum(f1 + (f0 - f1) * np.exp(-T * k)) / SR
    x = np.sin(ph(150 * haut, 54 * haut, 26)) * np.exp(-T * 5.2) + 0.45 * np.sin(ph(210 * haut, 86 * haut, 30)) * np.exp(-T * 9)
    x += filtre(al.normal(0, 1, len(T)), 900) * np.exp(-T * 45) * 0.9 + filtre(al.normal(0, 1, len(T)), [2000, 5000], "band", 1) * np.exp(-T * 160) * 0.5
    poser(np.tanh(1.5 * x) * 0.7, t, vol, pan, 0.34)


def sub(t, vol=1.0, d=1.6, f=41.2):
    T = temps(d)
    x = np.sin(2 * np.pi * np.cumsum(f + 38 * np.exp(-T * 18)) / SR) * np.exp(-T * 3 / d) * np.minimum(1, T / 0.004)
    poser(np.tanh(1.3 * x), t, vol, 0, 0.02)


def cloche(t, vol=1.0, note="E3", d=7.0):
    T, f = temps(d), hz(note)
    x = np.zeros_like(T)
    for r, a, k in ((0.5, 0.55, 0.42), (1, 0.6, 0.62), (1.19, 0.42, 0.8), (1.5, 0.2, 1.1), (2, 0.55, 1.0), (2.51, 0.22, 1.7), (2.66, 0.18, 1.9), (3.01, 0.2, 2.2), (4.02, 0.13, 3.2), (5.3, 0.08, 4.6), (6.7, 0.05, 6.5)):
        for e in (-0.35, 0.35):
            x += 0.5 * a * np.sin(2 * np.pi * (f * r + e * r ** 0.5) * T + al.random() * 6) * np.exp(-T * k)
    x += filtre(al.normal(0, 1, len(T)), [900, 4200], "band", 1) * np.exp(-T * 55) * 0.5
    poser(x * np.minimum(1, T / 0.002) * np.clip((d - T) / 0.6, 0, 1), t, vol, 0, 0.55)


def piano(note, t, vol=1.0, d=3.0, pan=0.0):
    T, f = temps(d), hz(note)
    x = np.zeros_like(T)
    for k in range(1, 11):
        fk = f * k * np.sqrt(1 + 0.0005 * k * k)
        if fk < 9000:
            a = np.exp(-0.62 * (k - 1)) * (0.6 + 0.4 * al.random())
            x += a * (np.sin(2 * np.pi * fk * T) + 0.6 * np.sin(2 * np.pi * fk * 1.0007 * T + 1)) * (0.7 * np.exp(-T * (1.4 + 0.9 * k)) + 0.3 * np.exp(-T * (0.5 + 0.35 * k)))
    x += filtre(al.normal(0, 1, len(T)), 700) * np.exp(-T * 60) * 0.35
    poser(x * np.minimum(1, T / 0.003) * np.clip((d - T) / 0.4, 0, 1) * 0.5, t, vol, pan, 0.5)


def tic(t, vol=1.0, bas=False):
    T = temps(0.14)
    x = np.zeros_like(T)
    for f, a, k in ((1850, 1, 90), (2930, 0.7, 120), (4700, 0.5, 170), (640, 0.5, 70), (7100, 0.25, 260)):
        x += a * np.sin(2 * np.pi * f * (0.76 if bas else 1) * T) * np.exp(-T * k)
    x += filtre(al.normal(0, 1, len(T)), 5000, "high") * np.exp(-T * 420) * 0.6
    poser(x, t, vol, -0.25 if bas else 0.25, 0.4)


def nappe(notes, t, d, vol, monte=1.0, tombe=1.0, clair=900, trem=0.0):
    d = long(t, d) / LENT  # `cordes` étire déjà de LENT
    for n in notes:
        x = cordes(n, d, monte * LENT, tombe * LENT, clair, 7, trem)
        poser(x, t, vol / len(notes) ** 0.5, 0, 0.45)


def montee(t, d, vol):
    d = long(t, d)
    T = temps(d); u = T / d
    b = al.normal(0, 1, (2, len(T)))
    y = np.stack([filtre(c, 700, "high", 1) * 0.35 + filtre(c, [300, 1400], "band", 1) for c in b])
    for c in y:
        c *= u ** 2.6
    voix = sum(scie(110 * 2 ** (u * 2 + k * 0.5 / 12), len(T)) for k in (-0.3, 0, 0.3)) * u ** 2 * 0.16
    y = y * 0.8 + balayer(voix, 200 + 4200 * u ** 2)
    y[:, -int(0.012 * SR):] *= np.linspace(1, 0, int(0.012 * SR))
    poser(y, t, vol, 0, 0.16)


def cymbale(t, vol):
    T = temps(3.2)
    y = np.stack([filtre(al.normal(0, 1, len(T)), 3500, "high", 1) for _ in range(2)]) * (np.exp(-T * 1.7) * 0.6 + np.exp(-T * 14))
    poser(y, t, vol, 0, 0.4)


def finir():
    """La salle, le grave au centre, un limiteur doux, une fin qui s'éteint, puis le fichier."""
    # --- la salle : une grande église, plus longue dans le grave
    T = temps(3.4)
    ri = np.stack([sum(filtre(al.normal(0, 1, len(T)), b, "band", 1) * np.exp(-T * k) * g for b, k, g in (([60, 350], 1.7, 1.0), ([350, 1800], 2.2, 0.8), ([1800, 6500], 3.8, 0.5))) for _ in range(2)])
    ri *= np.minimum(1, T / 0.03)
    ri = np.concatenate([np.zeros((2, int(0.018 * SR))), ri], 1)
    ri /= np.sqrt((ri ** 2).sum(1, keepdims=True))
    mouille = np.stack([fftconvolve(filtre(salle[c], 90, "high"), ri[c])[: sec.shape[1]] for c in (0, 1)])
    mix = (sec + 0.85 * mouille)[:, :N]
    mix = np.stack([filtre(c, 28, "high") for c in mix])
    mix = np.stack([c + 0.55 * filtre(c, 2200, "high", 1) for c in mix])  # un peu d'air
    # Le grave au centre, un limiteur doux, une fin qui s'éteint.
    grave = filtre(mix.mean(0), 110)
    mix = np.stack([c - filtre(c, 110) + grave for c in mix])
    env, r = np.abs(mix).max(0), int(0.004 * SR)
    suivi, s, k = np.empty(N), 0.0, np.exp(-1 / (0.16 * SR))
    for i in range(N):
        s = env[i] if env[i] > s else s * k + env[i] * (1 - k)
        suivi[i] = s
    seuil = 0.5
    gain = np.where(suivi > seuil, (seuil + (suivi - seuil) * 0.28) / np.maximum(suivi, 1e-9), 1)
    gain = np.minimum(gain, np.roll(gain, -r))
    mix = np.tanh(mix * gain * 1.25) * 0.92
    fin = np.clip((DUREE - np.arange(N) / SR) / 1.6, 0, 1) ** 1.5
    mix *= fin
    with wave.open(sys.argv[1], "wb") as w:
        w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR)
        w.writeframes((np.clip(mix, -1, 1).T * 32767).astype("<i2").tobytes())
