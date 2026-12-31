import { coup } from './coups.ts';

/** Les sons de l'app, fabriqués sur place. Aucun fichier à télécharger. */
let ctx: AudioContext | null = null;
let ouvert = true;
export const reglerSon = (oui: boolean): void => { ouvert = oui; };

/** Le seul contexte audio de l'app, partagé avec l'intro : Safari n'accepte le son que s'il est lancé dans un geste. */
export function contexte(): AudioContext | null {
  if (!ouvert) return null;
  try {
    ctx ??= new AudioContext();
    if (ctx.state === 'suspended') void ctx.resume().catch(() => {});
    return ctx;
  } catch { return null; }
}

/** À appeler dans un geste (clic, doigt levé, touche). */
export const debloquer = (): void => { contexte(); };

/** Une page qui bouge toute seule reste muette avant le premier geste : le navigateur refuserait le son de toute façon. */
const permis = () => (!ctx && navigator.userActivation?.hasBeenActive === false ? null : contexte());
function note(f: number, quand: number, duree: number, force: number, type: OscillatorType = 'sine') {
  const c = permis();
  if (!c) return;
  const t = c.currentTime + quand, o = c.createOscillator(), g = c.createGain();
  o.type = type;
  o.frequency.setValueAtTime(f, t);
  o.frequency.exponentialRampToValueAtTime(f * 0.7, t + duree);
  g.gain.setValueAtTime(force, t);
  g.gain.exponentialRampToValueAtTime(0.0001, t + duree);
  o.connect(g).connect(c.destination);
  o.start(t);
  o.stop(t + duree);
}
/** Les coups déjà calculés : quatre variantes de chaque, pour que deux coups ne sonnent jamais pareil. */
const prets = new Map<string, AudioBuffer>();
let tour = 0;
function frapper(quoi: 'pose' | 'prise') {
  const c = permis();
  if (!c) return;
  const n = tour++ % 4, cle = quoi + n;
  let b = prets.get(cle);
  if (!b) { const d = coup(quoi, c.sampleRate, n + 1); b = c.createBuffer(1, d.length, c.sampleRate); b.copyToChannel(d, 0); prets.set(cle, b); }
  const s = c.createBufferSource();
  s.buffer = b;
  s.connect(c.destination);
  s.start();
}
export const toc = (): void => frapper('pose');
export const prise = (): void => frapper('prise');
export const juste = (): void => { note(523, 0.05, 0.16, 0.1); note(784, 0.14, 0.26, 0.1); };
export const faux = (): void => { note(196, 0.05, 0.22, 0.14, 'triangle'); };
