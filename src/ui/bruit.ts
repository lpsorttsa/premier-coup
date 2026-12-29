/** Petits sons de bois, fabriqués sur place. Aucun fichier à télécharger. */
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

function note(f: number, quand: number, duree: number, force: number, type: OscillatorType = 'sine') {
  const c = contexte();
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
export const toc = (): void => { note(210, 0, 0.07, 0.28, 'triangle'); note(900, 0, 0.02, 0.06, 'square'); };
export const juste = (): void => { note(523, 0.05, 0.16, 0.1); note(784, 0.14, 0.26, 0.1); };
export const faux = (): void => { note(196, 0.05, 0.22, 0.14, 'triangle'); };
