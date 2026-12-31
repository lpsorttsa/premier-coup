/**
 * Le son d'une pièce qu'on pose ou qui en mange une autre, calculé dans l'app : aucun fichier.
 * Un grain de bruit très court fait sonner la matière (`modes` : fréquence, force, extinction par seconde), et la table répond dessous.
 */
type Trio = readonly [number, number, number];
/** « Presque silencieux », choisi par le user à l'écoute parmi cinq (2026-12-30) : un feutre qui glisse, puis un contact sourd. */
const M = {
  modes: [[235, 1, 55], [430, 0.6, 80], [760, 0.2, 120]] as readonly Trio[],
  /** Durée du contact, en secondes. */ grain: 0.008, /** Part du bruit sec. */ brut: 0.02, table: [120, 0.3, 50] as Trio, niveau: 0.28, /** Le feutre qui glisse avant le contact. */ frotte: 0.22,
};

const des = (graine: number) => { let s = graine; return () => ((s = (s * 16807) % 2147483647) / 2147483647) * 2 - 1; };

function choc(d: Float32Array, R: number, t0: number, force: number, hauteur: number, al: () => number) {
  const i0 = Math.round(t0 * R), n = d.length - i0, g = Math.max(4, Math.round(M.grain * R * 3)), grain = new Float32Array(g);
  let e = 0;
  for (let i = 0; i < g; i++) { grain[i] = al() * Math.sin((Math.PI * i) / g) ** 2; e += grain[i]! ** 2; }
  e = 0.8 / Math.sqrt(e || 1);
  for (const [f, a, k] of M.modes) {
    const w = (2 * Math.PI * f * hauteur * (1 + al() * 0.025)) / R, r = Math.exp((-k * (1 + al() * 0.1)) / R), b1 = 2 * r * Math.cos(w), b2 = -r * r, s = Math.sin(w) * a * force * (1 + al() * 0.18);
    let y1 = 0, y2 = 0;
    for (let i = 0; i < n; i++) { const x = i < g ? grain[i]! * e + (i ? 0 : 0.6) : 0, y = x * s + b1 * y1 + b2 * y2; d[i0 + i]! += y; y2 = y1; y1 = y; }
  }
  const [tf, ta, tk] = M.table;
  let bas = 0;
  for (let i = 0; i < n; i++) {
    const t = i / R;
    bas += (al() - bas) * 0.45;
    d[i0 + i]! += force * (ta * Math.sin(2 * Math.PI * tf * t * (1 + 0.25 * Math.exp(-t * 70))) * Math.exp(-t * tk) * Math.min(1, t / 0.0015) + M.brut * bas * Math.exp(-t * 420));
  }
}

/** Le moment du contact dans le son : avant, on n'entend que le feutre qui glisse. */
export const CONTACT = 0.055;
/** `R` échantillons par seconde ; chaque `graine` donne une variante, pour que deux coups ne sonnent jamais pareil. */
export function coup(quoi: 'pose' | 'prise', R: number, graine: number): Float32Array<ArrayBuffer> {
  const al = des(graine * 7919 + 13), d = new Float32Array(Math.ceil(R * 0.42)), h = 1 + al() * 0.03, prise = quoi === 'prise';
  const n = (prise ? 0.1 : 0.07) * R;
  let b = 0, c = 0;
  for (let i = 0; i < n; i++) { b += (al() - b) * 0.18; c += (b - c) * 0.02; d[i]! += (b - c) * M.frotte * Math.sin((Math.PI * i) / n) ** 2; }
  // Une prise : pièce contre pièce, plus clair, puis la pièce qui se pose, plus lourde.
  const pose = prise ? CONTACT + 0.075 : CONTACT;
  if (prise) choc(d, R, CONTACT, 0.75, h * 1.22, al);
  choc(d, R, pose, prise ? 1.15 : 1, prise ? h * 0.84 : h, al);
  let max = 0;
  for (const x of d) max = Math.max(max, Math.abs(x));
  const g = (M.niveau * (prise ? 1.2 : 1)) / max;
  for (let i = 0; i < d.length; i++) d[i]! *= g * Math.min(1, (d.length - i) / (0.03 * R));
  return d;
}
