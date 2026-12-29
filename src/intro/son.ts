import { contexte } from '../ui/bruit.ts';
import type { Partition } from './partition.ts';

/** Toute la bande sonore est fabriquée avec WebAudio : basse, impacts, cloche, montée, bois. */
export interface Bande { ctx: AudioContext; fermer: () => void }

function bruitBlanc(c: AudioContext): AudioBuffer {
  const b = c.createBuffer(1, c.sampleRate * 3, c.sampleRate), d = b.getChannelData(0);
  for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  return b;
}

/** Rend `null` si le navigateur refuse le son : l'intro continue, muette. */
export async function jouerBande(p: Partition, depuis: () => number): Promise<Bande | null> {
  const c = contexte();
  if (!c) return null;
  await Promise.race([c.resume().catch(() => {}), new Promise((r) => setTimeout(r, 500))]);
  if (c.state !== 'running') return null;

  const t0 = c.currentTime + 0.05 - depuis();
  const sortie = c.createDynamicsCompressor(), maitre = c.createGain();
  maitre.gain.value = 0.8;
  maitre.connect(sortie).connect(c.destination);
  const bruit = bruitBlanc(c);
  const quand = (t: number) => t0 + t;
  const gain = (t: number, points: [number, number][]) => {
    const g = c.createGain();
    g.gain.setValueAtTime(0.0001, Math.max(c.currentTime, quand(t)));
    for (const [dt, v] of points) g.gain.exponentialRampToValueAtTime(Math.max(0.0001, v), Math.max(c.currentTime + 0.001, quand(t + dt)));
    g.connect(maitre);
    return g;
  };
  const osc = (type: OscillatorType, f: number, t: number, duree: number, vers: AudioNode) => {
    const o = c.createOscillator();
    o.type = type;
    o.frequency.value = f;
    o.connect(vers);
    o.start(Math.max(c.currentTime, quand(t)));
    o.stop(quand(t + duree));
    return o;
  };
  const souffle = (t: number, duree: number, f1: number, f2: number, q: number, vers: AudioNode) => {
    const s = c.createBufferSource(), f = c.createBiquadFilter();
    s.buffer = bruit; s.loop = true;
    f.type = 'bandpass'; f.Q.value = q;
    f.frequency.setValueAtTime(f1, Math.max(c.currentTime, quand(t)));
    f.frequency.exponentialRampToValueAtTime(f2, quand(t + duree));
    s.connect(f).connect(vers);
    s.start(Math.max(c.currentTime, quand(t)));
    s.stop(quand(t + duree));
  };

  // Basse continue : elle s'ouvre peu à peu, puis se retire pour le mat.
  const filtre = c.createBiquadFilter();
  filtre.type = 'lowpass';
  filtre.frequency.setValueAtTime(90, quand(0));
  filtre.frequency.linearRampToValueAtTime(260, quand(24));
  filtre.frequency.linearRampToValueAtTime(900, quand(32.5));
  filtre.frequency.linearRampToValueAtTime(120, quand(34));
  filtre.connect(gain(0, [[3, 0.16], [24, 0.2], [32.4, 0.3], [33.2, 0.05], [36, 0.14], [p.duree, 0.0001]]));
  for (const f of [55, 55.35, 82.4, 110.3]) osc('sawtooth', f, 0, p.duree, filtre);
  // Battement sous l'attaque.
  for (let t = 25.1; t < 32.6; t += 0.5) osc('sine', 52, t, 0.3, gain(t, [[0.01, 0.32], [0.28, 0.0001]])).frequency.exponentialRampToValueAtTime(38, quand(t + 0.25));

  for (const s of p.sons) {
    if (s.t < depuis()) continue;
    const v = s.force ?? 1;
    if (s.quoi === 'impact') {
      osc('sine', 130, s.t, 1.3, gain(s.t, [[0.008, 0.85 * v], [1.2, 0.0001]])).frequency.exponentialRampToValueAtTime(34, quand(s.t + 0.5));
      souffle(s.t, 0.5, 1800, 120, 0.7, gain(s.t, [[0.005, 0.5 * v], [0.45, 0.0001]]));
    } else if (s.quoi === 'cloche') {
      for (const [r, a, l] of [[0.5, 0.2, 5], [1, 0.22, 4.4], [1.19, 0.12, 3.2], [1.5, 0.08, 2.6], [2, 0.12, 2.2], [2.52, 0.05, 1.4], [3.01, 0.04, 1]] as const)
        osc('sine', 164.8 * r, s.t, l, gain(s.t, [[0.006, a * v], [l - 0.05, 0.0001]]));
    } else if (s.quoi === 'montee') souffle(s.t, 2.9, 200, 5200, 1.6, gain(s.t, [[2.7, 0.26 * v], [2.88, 0.0001]]));
    else souffle(s.t, 0.6, 900, 3000, 3, gain(s.t, [[0.03, 0.1 * v], [0.5, 0.0001]]));
  }
  for (const m of p.coups) {
    const t = m.t + (m.d ?? 0.32) - 0.03;
    if (t < depuis()) continue;
    osc('triangle', 220, t, 0.1, gain(t, [[0.003, 0.3], [0.09, 0.0001]]));
    souffle(t, 0.05, 2600, 900, 1, gain(t, [[0.002, 0.2], [0.045, 0.0001]]));
  }
  return { ctx: c, fermer: () => { sortie.disconnect(); if (c.state === 'suspended') void c.resume().catch(() => {}); } };
}
