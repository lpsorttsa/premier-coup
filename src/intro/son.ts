import { contexte } from '../ui/bruit.ts';
import { CONTACT, coup } from '../ui/coups.ts';
import type { Deroulement, Evenement } from './deroulement.ts';
import type { Partition } from './partition.ts';

/**
 * Le son d'un film : sa musique (un fichier, facile à remplacer) et les bruits des pièces.
 * Les bruits sont calculés ici, à l'échantillon près, à partir des coups de la partition : ils tombent toujours pile.
 */
export interface Bande { ctx: AudioContext; /** L'instant du film que l'on entend. */ temps: () => number; fermer: () => void }
interface Pistes { /** Arrive quand elle peut : le film garde ses bruits en attendant. */ musique: Promise<AudioBuffer | null>; bruits: Record<'pose' | 'prise' | 'boum' | 'souffle' | 'lueur', AudioBuffer[]>; salle: AudioBuffer }

const des = (graine: number) => { let s = graine; return () => (s = (s * 16807) % 2147483647) / 2147483647; };
/** Les mêmes coups que dans l'app. Dans le film, un grand coup est plus fort, plus grave, et la salle répond. */
function pieces(c: BaseAudioContext, quoi: 'pose' | 'prise'): AudioBuffer[] {
  return [1, 2, 3, 4].map((g) => { const d = coup(quoi, c.sampleRate, g), b = c.createBuffer(1, d.length, c.sampleRate); b.copyToChannel(d, 0); return b; });
}
function calculer(c: BaseAudioContext, duree: number, f: (t: number, bruit: () => number, R: number) => number, graine: number): AudioBuffer {
  const b = c.createBuffer(1, Math.ceil(c.sampleRate * duree), c.sampleRate), d = b.getChannelData(0), al = des(graine), bruit = () => al() * 2 - 1;
  for (let i = 0; i < d.length; i++) d[i] = f(i / c.sampleRate, bruit, c.sampleRate);
  return b;
}
function fabriquer(c: BaseAudioContext): Omit<Pistes, 'musique'> {
  let phase = 0, a = 0, z = 0;
  const boum = calculer(c, 1.5, (t, bruit, R) => {
    phase += (36 + 84 * Math.exp(-t * 20)) / R;
    a += (bruit() - a) * 0.06;
    return (Math.tanh(1.8 * Math.sin(2 * Math.PI * phase)) * Math.exp(-t * 3.4) + a * Math.exp(-t * 16) * 2.4) * Math.min(1, t / 0.002) * Math.min(1, (1.5 - t) / 0.1);
  }, 11);
  // L'air que déplace une pièce lancée : un bruit filtré qui s'ouvre, puis se referme.
  const souffle = calculer(c, 1, (t, bruit, R) => {
    const f = 2 * Math.sin(Math.PI * (260 + 1500 * Math.sin(Math.PI * t ** 1.6)) / R);
    a += f * z; const h = bruit() - a - 0.55 * z; z += f * h;
    return z * Math.sin(Math.PI * t ** 1.7) ** 2 * 0.8;
  }, 5);
  // Un rayon qui s'allume : un verre qu'on effleure.
  const lueur = calculer(c, 1.4, (t) => [[1, 1, 3], [2.01, 0.5, 4.5], [3.02, 0.22, 7], [5.4, 0.1, 12]].reduce((v, [f, a, k]) => v + a! * Math.sin(2 * Math.PI * 659.26 * f! * t) * Math.exp(-k! * t), 0) * 0.5 * Math.min(1, t / 0.02) * Math.min(1, (1.4 - t) / 0.1), 3);
  const N = Math.ceil(c.sampleRate * 1.5), salle = c.createBuffer(2, N, c.sampleRate);
  for (let k = 0; k < 2; k++) {
    const d = salle.getChannelData(k), al = des(77 + k);
    let bas = 0;
    for (let i = 0; i < N; i++) { const t = i / c.sampleRate; bas += (al() * 2 - 1 - bas) * (0.12 + 0.55 * Math.exp(-t * 5)); d[i] = t < 0.009 ? 0 : bas * Math.exp(-t * 4.4) * (1 - i / N); }
  }
  return {
    bruits: {
      pose: pieces(c, 'pose'), prise: pieces(c, 'prise'),
      boum: [boum], souffle: [souffle],
      lueur: [lueur],
    },
    salle,
  };
}

const lireMusique = async (c: AudioContext, url: string): Promise<AudioBuffer | null> => {
  try { const r = await fetch(url); return r.ok ? await c.decodeAudioData(await r.arrayBuffer()) : null; } catch { return null; }
};
/** À lancer tôt : lit la musique et calcule les bruits. */
export function preparerBande(p: Partition): Pistes | null {
  const c = contexte();
  if (!c) return null;
  const musique = lireMusique(c, p.musique);
  try { return { ...fabriquer(c), musique }; } catch { return null; }
}

/** Le son des pièces est presque silencieux : sous la musique d'un film, il faut le monter pour l'entendre encore. */
const PRESENCE = 1.8;
/** Ce que chaque événement fait entendre : [bruit, décalage, force, hauteur]. */
export function sonner(e: Evenement): [keyof Pistes['bruits'], number, number, number][] {
  const grave = { p: 1.18, n: 1, b: 1.02, r: 0.92, q: 0.88, k: 0.84 }[e.piece] ?? 1;
  switch (e.quoi) {
    case 'envol': return [['souffle', 0, 0.16 + 0.12 * Math.min(1.5, e.force), 1 / Math.max(0.3, e.force)]];
    case 'rayon': return [['lueur', 0, 0.16, 2 ** ([0, 3, 7, 10, 12][Math.min(4, e.force)]! / 12)]];
    case 'prise': return [['prise', 0, 1.15, grave], ['boum', 0, 0.5 * e.force, 1.1], ['pose', 0.98, 0.16, 0.85], ['pose', 1.16, 0.1, 1.05], ['pose', 1.27, 0.06, 0.95]];
    case 'roi': return [['prise', 0, 1.25, 0.62], ['boum', 0, 0.75, 0.9], ['pose', 0.35, 0.45, 0.7], ['pose', 0.7, 0.22, 0.75], ['pose', 0.92, 0.1, 0.8]];
    default: return e.force >= 1 ? [['pose', 0, 1.2, grave * 0.88], ['boum', 0, 0.62, 1]] : [['pose', 0, 0.75, grave]];
  }
}

/** Rend `null` si le navigateur refuse le son : le film continue, muet. */
export async function jouerBande(d: Deroulement, pistes: Pistes, depuis: () => number): Promise<Bande | null> {
  const c = contexte();
  if (!c) return null;
  await Promise.race([c.resume().catch(() => {}), new Promise((r) => setTimeout(r, 500))]);
  if (c.state !== 'running') return null;

  const debut = depuis(), t0 = c.currentTime + 0.06 - debut;
  const maitre = c.createGain(), limite = c.createDynamicsCompressor(), envoi = c.createGain(), salle = c.createConvolver();
  limite.threshold.value = -5; limite.ratio.value = 12; limite.attack.value = 0.002; limite.release.value = 0.12;
  maitre.gain.value = 0.85;
  envoi.gain.value = 0.35;
  salle.buffer = pistes.salle;
  maitre.connect(limite).connect(c.destination);
  envoi.connect(salle).connect(maitre);
  const sources: AudioBufferSourceNode[] = [];
  const jouer = (b: AudioBuffer, t: number, force: number, hauteur: number, avecSalle: boolean) => {
    const saute = Math.max(0, Math.max(debut, c.currentTime + 0.01 - t0) - t);
    if (saute >= b.duration / hauteur) return;
    const s = c.createBufferSource(), g = c.createGain();
    s.buffer = b; s.playbackRate.value = hauteur; g.gain.value = force;
    s.connect(g).connect(maitre);
    if (avecSalle) g.connect(envoi);
    s.start(t0 + t + saute, saute * hauteur);
    sources.push(s);
  };
  let ferme = false;
  void pistes.musique.then((b) => { if (b && !ferme) jouer(b, 0, 0.8, 1, false); });
  let n = 0;
  for (const e of d.evenements) for (const [nom, dt, force, hauteur] of sonner(e)) {
    const choix = pistes.bruits[nom];
    const piece = nom === 'pose' || nom === 'prise';
    // Le contact tombe pile sur le coup.
    jouer(choix[n++ % choix.length]!, e.t + dt - (piece ? CONTACT / hauteur : 0), force * (piece ? PRESENCE : 1), hauteur, nom !== 'boum');
  }
  return {
    ctx: c,
    // Ce qu'on entend sort un peu plus tard que ce qu'on joue, surtout avec des écouteurs sans fil.
    temps: () => c.currentTime - t0 - Math.min(0.4, c.outputLatency || c.baseLatency || 0),
    fermer: () => {
      // Un fondu court : « Passer » ne claque pas.
      ferme = true;
      const t = c.currentTime;
      maitre.gain.setValueAtTime(maitre.gain.value, t);
      maitre.gain.linearRampToValueAtTime(0, t + 0.12);
      for (const s of sources) try { s.stop(t + 0.15); } catch { /* déjà finie */ }
      setTimeout(() => { limite.disconnect(); envoi.disconnect(); }, 400);
      if (c.state === 'suspended') void c.resume().catch(() => {});
    },
  };
}
