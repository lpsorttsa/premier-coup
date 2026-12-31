import type { CanvasTexture } from 'three';
import { des, toile } from '../modeles.ts';
import type { Partition } from '../partition.ts';
import { horizon, lueur, monument, reunir, type Couche, type Decor } from './commun.ts';

/** Un polder hollandais au lever du jour : un canal tout droit, des tulipes en rangs, la brume, et des moulins qui tournent lentement. */
type Pinceau = CanvasRenderingContext2D;
const TULIPES = ['#c8323a', '#e8b23a', '#d9628e', '#7d4a9a', '#e07a34', '#e9d9cf', '#b3274f'];

/** Le ciel de l'aube : or au ras du sol, puis rose, puis bleu lavande. Il s'efface en montant. */
const aurore = (): CanvasTexture => toile(1024, 256, (x) => {
  const al = des(61), g = x.createLinearGradient(0, 0, 0, 256);
  g.addColorStop(0, '#5a6aa000'); g.addColorStop(0.3, '#6472a8b0'); g.addColorStop(0.55, '#a58bb0'); g.addColorStop(0.74, '#e39c94'); g.addColorStop(0.86, '#f7c08a'); g.addColorStop(1, '#ffdca4');
  x.clearRect(0, 0, 1024, 256); x.fillStyle = g; x.fillRect(0, 0, 1024, 256);
  // Des nuages en longs traits, éclairés par en dessous.
  for (let i = 0; i < 46; i++) {
    const l = 60 + al() * 170, u = al() * (1024 - l), v = 84 + al() * 118, h = 1.5 + al() * 4.5;
    x.fillStyle = al() < 0.55 ? '#ffc9a82e' : '#7a6a9c34';
    x.beginPath(); x.ellipse(u + l / 2, v, l / 2, h, 0, 0, 7); x.fill();
  }
});

/** Tout autour : la plaine, des rangs de peupliers, un clocher, de tout petits moulins. */
const plaine = (): CanvasTexture => toile(1024, 256, (x) => {
  const al = des(1642), sol = 190;
  x.clearRect(0, 0, 1024, 256);
  x.fillStyle = '#8a7f96';
  for (let u = 0; u < 1024; u += 5) { const h = 5 + 5 * Math.sin((u / 1024) * Math.PI * 6) ** 2 + al() * 5; x.beginPath(); x.ellipse(u, sol, 6, h, 0, 0, 7); x.fill(); }
  // Les peupliers, bien alignés.
  x.fillStyle = '#5f5c78';
  for (const [a, n] of [[90, 9], [420, 7], [700, 11]] as const) for (let i = 0; i < n; i++) { const h = 24 + al() * 5; x.beginPath(); x.ellipse(a + i * 11, sol - h / 2, 3, h / 2 + 2, 0, 0, 7); x.fill(); }
  // Le clocher du village et ses toits.
  x.fillStyle = '#6b5a72'; x.fillRect(588, sol - 34, 9, 34); x.beginPath(); x.moveTo(586, sol - 33); x.lineTo(592.5, sol - 62); x.lineTo(599, sol - 33); x.fill();
  for (let i = 0; i < 7; i++) { const u = 556 + i * 13 + (i > 2 ? 8 : 0); x.beginPath(); x.moveTo(u, sol); x.lineTo(u, sol - 9); x.lineTo(u + 6, sol - 16); x.lineTo(u + 12, sol - 9); x.lineTo(u + 12, sol); x.fill(); }
  for (const [u, k] of [[250, 1], [345, 0.7], [880, 0.9]] as const) {
    x.fillStyle = '#5a5470'; x.beginPath(); x.moveTo(u - 7 * k, sol); x.lineTo(u - 4 * k, sol - 28 * k); x.lineTo(u + 4 * k, sol - 28 * k); x.lineTo(u + 7 * k, sol); x.fill();
    x.strokeStyle = '#5a5470'; x.lineWidth = 2 * k; for (const a of [0.5, 0.5 + Math.PI / 2]) { x.beginPath(); x.moveTo(u - 21 * k * Math.cos(a), sol - 28 * k - 21 * k * Math.sin(a)); x.lineTo(u + 21 * k * Math.cos(a), sol - 28 * k + 21 * k * Math.sin(a)); x.stroke(); }
  }
  // Le sol, rayé de couleurs pâles, puis la brume posée dessus.
  const g = x.createLinearGradient(0, sol, 0, 256); g.addColorStop(0, '#8f8a86'); g.addColorStop(1, '#2f4238'); x.fillStyle = g; x.fillRect(0, sol, 1024, 66);
  for (let i = 0; i < 34; i++) { const v = sol + 3 + (i / 34) ** 1.6 * 60; x.fillStyle = TULIPES[i % 7]! + '70'; x.fillRect(0, v, 1024, 0.8 + (i / 34) * 2.4); }
  const b = x.createLinearGradient(0, sol - 26, 0, sol + 26); b.addColorStop(0, '#ffdcc000'); b.addColorStop(0.5, '#ffdcc0a0'); b.addColorStop(1, '#ffdcc000');
  x.fillStyle = b; x.fillRect(0, sol - 26, 1024, 52);
});

/** Le champ d'en face, en perspective : les rangs et le canal fuient vers le même point, sous le soleil. */
const L = 2048, H = 420, FUITE = 1180;
const champ = (): CanvasTexture => toile(L, H, (x) => {
  const al = des(77), pied = (k: number) => FUITE + k * 150;
  const coin = (a: number, b: number, c: string | CanvasGradient) => { x.fillStyle = c; x.beginPath(); x.moveTo(FUITE, 0); x.lineTo(pied(a), H); x.lineTo(pied(b), H); x.fill(); };
  x.clearRect(0, 0, L, H);
  x.fillStyle = '#31493a'; x.fillRect(0, 2, L, H);
  for (let k = -34, i = 0; k < 34; k += 0.62, i++) {
    const c = TULIPES[Math.floor(i / 2) % 7]!;
    coin(k, k + 0.46, c); coin(k + 0.34, k + 0.46, '#1d2f2670');
  }
  // Les têtes des fleurs, plus grosses de près.
  for (let i = 0; i < 2600; i++) {
    const v = al() ** 0.7, k = Math.floor((al() * 68) / 0.62) * 0.62 - 34 + 0.08 + al() * 0.22, u = FUITE + k * 150 * v;
    if (u < 0 || u > L) continue;
    x.fillStyle = al() < 0.5 ? '#fff2d84a' : '#2a102038'; x.beginPath(); x.ellipse(u, v * H, 0.6 + 3.4 * v, 0.5 + 2.2 * v, 0, 0, 7); x.fill();
  }
  // Le canal et ses deux berges : le ciel dedans.
  coin(-2.9, 1.3, '#2b4133');
  const eau = x.createLinearGradient(0, 0, 0, H); eau.addColorStop(0, '#ffe2ae'); eau.addColorStop(0.35, '#f0ab92'); eau.addColorStop(1, '#6f6f9e');
  coin(-2.45, 0.85, eau);
  for (let i = 0; i < 130; i++) { const v = 0.08 + al() * 0.92, a = FUITE + (-2.3 + al() * 2.4) * 150 * v; x.fillStyle = al() < 0.5 ? '#ffe9c270' : '#4b4c7a60'; x.fillRect(a, v * H, 90 * v * al(), 0.8 + 2 * v); }
  // La brume mange le lointain et les bords.
  const b = x.createLinearGradient(0, 0, 0, H * 0.4); b.addColorStop(0, '#ffd9b4c0'); b.addColorStop(0.4, '#f3c6b450'); b.addColorStop(1, '#f3c6b400');
  x.fillStyle = b; x.fillRect(0, 0, L, H * 0.4);
  x.globalCompositeOperation = 'destination-out';
  for (const [a, c] of [[0, 260], [L, L - 260]] as const) { const g = x.createLinearGradient(a, 0, c, 0); g.addColorStop(0, '#000'); g.addColorStop(1, '#0000'); x.fillStyle = g; x.fillRect(Math.min(a, c), 0, 260, H); }
  const haut = x.createLinearGradient(0, 0, 0, 30); haut.addColorStop(0, '#000'); haut.addColorStop(1, '#0000'); x.fillStyle = haut; x.fillRect(0, 0, L, 30);
});

/** Un moulin à galerie, sans ses ailes : socle de brique, corps de chaume à pans, calotte. Le moyeu est à (256, 190). */
const MOYEU = 190;
const moulin = (chaume: string, clair: string): CanvasTexture => toile(512, 768, (x: Pinceau) => {
  const al = des(1740), forme = (c: string | CanvasGradient, ...p: number[]) => { x.fillStyle = c; x.beginPath(); x.moveTo(p[0]!, p[1]!); for (let i = 2; i < p.length; i += 2) x.lineTo(p[i]!, p[i + 1]!); x.fill(); };
  x.clearRect(0, 0, 512, 768);
  const g = x.createLinearGradient(130, 0, 390, 0); g.addColorStop(0, '#2a2433'); g.addColorStop(0.55, chaume); g.addColorStop(1, clair);
  // La queue : les perches qui tournent la calotte face au vent.
  x.strokeStyle = '#3a2f38'; x.lineWidth = 7;
  for (const [a, b] of [[330, 470], [300, 470]] as const) { x.beginPath(); x.moveTo(a, 200); x.lineTo(b, 590); x.stroke(); }
  // Le socle de brique et ses fenêtres.
  const r = x.createLinearGradient(130, 0, 390, 0); r.addColorStop(0, '#3a2230'); r.addColorStop(0.6, '#8d4a3c'); r.addColorStop(1, '#d08a62');
  forme(r, 146, 768, 158, 575, 354, 575, 366, 768);
  for (let i = 0; i < 90; i++) { x.fillStyle = '#2a162030'; x.fillRect(152 + al() * 200, 582 + Math.floor(al() * 18) * 10, 14, 2); }
  forme('#1d1a26', 226, 768, 226, 700, 256, 678, 286, 700, 286, 768);
  for (const u of [180, 310]) { x.fillStyle = '#efe4d0'; x.fillRect(u - 3, 632, 32, 42); x.fillStyle = '#ffd488'; x.fillRect(u, 635, 26, 36); x.fillStyle = '#efe4d0'; x.fillRect(u + 11.5, 635, 3, 36); x.fillRect(u, 651, 26, 3); }
  // Le corps de chaume, à pans.
  forme(g, 172, 575, 212, 225, 300, 225, 340, 575);
  forme('#ffffff12', 256, 575, 256, 225, 300, 225, 340, 575);
  x.strokeStyle = '#1c182660'; x.lineWidth = 3; for (const [a, b] of [[224, 212], [288, 300]] as const) { x.beginPath(); x.moveTo(236 + (a - 224) * 0.6, 225); x.lineTo(b, 575); x.stroke(); }
  for (let i = 0; i < 260; i++) { const v = al(), l = 44 + 40 * v; x.fillStyle = al() < 0.5 ? '#1a162226' : '#ffe0b01c'; x.fillRect(256 - l + al() * 2 * l, 228 + v * 340, 2, 14); }
  for (const v of [320, 440]) { x.fillStyle = '#efe4d0'; x.fillRect(243, v, 26, 34); x.fillStyle = '#ffcf80'; x.fillRect(246, v + 3, 20, 28); }
  // La galerie, ses jambes et sa rampe.
  x.fillStyle = '#e6d8c2'; x.fillRect(108, 566, 296, 10); x.fillRect(108, 536, 296, 4);
  for (let u = 110; u <= 402; u += 20) x.fillRect(u, 536, 3, 32);
  x.strokeStyle = '#c9b8a4'; x.lineWidth = 5; for (const s of [-1, 1]) for (const k of [0, 46]) { x.beginPath(); x.moveTo(256 + s * (140 - k), 574); x.lineTo(256 + s * (100 - k * 0.1), 650); x.stroke(); }
  // La calotte, en barque renversée.
  x.fillStyle = g; x.beginPath(); x.moveTo(200, 232); x.quadraticCurveTo(196, 160, 250, 146); x.quadraticCurveTo(318, 144, 326, 232); x.fill();
  x.fillStyle = '#e6d8c2'; x.fillRect(200, 226, 126, 7);
  x.fillStyle = '#2f7a5c'; x.beginPath(); x.moveTo(226, MOYEU + 16); x.lineTo(256, MOYEU - 30); x.lineTo(286, MOYEU + 16); x.fill();
});
/** Les quatre ailes : la vergue, le treillis d'un seul côté, la toile à moitié roulée. */
const ailes = (): CanvasTexture => toile(512, 512, (x) => {
  x.clearRect(0, 0, 512, 512); x.translate(256, 256);
  for (let i = 0; i < 4; i++) {
    x.rotate(Math.PI / 2);
    x.fillStyle = '#ead9bf8c'; x.fillRect(4, 56, 34, 190);
    x.fillStyle = '#c9563f'; x.fillRect(4, 206, 34, 40);
    x.fillStyle = '#4a3a3c'; for (let v = 56; v <= 246; v += 19) x.fillRect(-10, v, 50, 3);
    for (const u of [16, 27, 38]) x.fillRect(u, 56, 2.5, 192);
    x.fillStyle = '#5c4238'; x.fillRect(-5, 0, 10, 252);
  }
  x.fillStyle = '#e8c06a'; x.beginPath(); x.arc(0, 0, 13, 0, 7); x.fill();
});
/** Une nappe de brume, fondue de partout. */
const brume = (): CanvasTexture => toile(512, 128, (x) => {
  const al = des(5);
  x.clearRect(0, 0, 512, 128);
  for (let i = 0; i < 46; i++) {
    const a = 60 + al() * 110, u = a + al() * (512 - 2 * a), v = 64 + (al() - 0.5) * 34;
    x.save(); x.translate(u, v); x.scale(a, 12 + al() * 14);
    const g = x.createRadialGradient(0, 0, 0, 0, 0, 1); g.addColorStop(0, '#ffe3cc2c'); g.addColorStop(1, '#ffe3cc00');
    x.fillStyle = g; x.fillRect(-1, -1, 2, 2); x.restore();
  }
});

const rang = (c: Couche, r: number): Couche => { c.objet.renderOrder = r; return c; };
const hausser = (c: Couche, y: number): Couche => { c.objet.position.y += y; return c; };
/** Un moulin debout : `x`, `pied`, `z` : où il pose, `haut` sa taille, `pas` la vitesse de ses ailes, en tours par minute. */
const tournant = (x: number, z: number, pied: number, haut: number, pas: number, chaume: string, clair: string, r: number): Couche[] => {
  const y = pied + haut / 2, large = (haut * 512) / 768, axe = pied + haut * (1 - MOYEU / 768), croix = haut * 0.86;
  const corps = rang(monument(moulin(chaume, clair), { large, haut, x, y, z, force: 0.62 }), r);
  // Les ailes passent devant le corps, un peu plus près de nous.
  const k = 1 - 0.3 / Math.hypot(x, z - 12), aile = rang(monument(ailes(), { large: croix, haut: croix, x: x * k, y: axe, z: 12 + (z - 12) * k, force: 0.7 }), r + 0.05);
  return [corps, { ...aile, eclairer: (f, t) => { aile.eclairer(f, t); aile.objet.rotation.z = -x * 0.13 - (t * pas * Math.PI) / 30; } }];
};
/** La brume glisse, à peine. */
const voile = (x: number, y: number, z: number, large: number, haut: number, force: number, k: number): Couche => {
  const c = rang(monument(brume(), { large, haut, x, y, z, force }), -1.4);
  return { ...c, eclairer: (f, t) => { c.eclairer(f, t); c.objet.position.x = x + 1.6 * Math.sin(t * 0.05 + k); } };
};

export function polder(ambiance: Partition['ambiance']): Decor {
  const LARGE = 58, HAUT = 3.8;
  return reunir([
    rang(horizon(aurore(), 0.56, 21), -4),
    rang(hausser(horizon(plaine(), 0.5, 13), 0.95), -3),
    rang(lueur({ taille: 26, x: 4.4, y: 4.3, z: -31, couleur: 0xff9a5c, force: 0.42 }), -2.9),
    rang(lueur({ taille: 7, x: 4.4, y: 4, z: -30.8, couleur: 0xffd9a0, force: 0.95 }), -2.85),
    rang(monument(champ(), { large: LARGE, haut: HAUT, x: 0, y: HAUT / 2 - 0.5, z: -29, force: 0.66 }), -2.6),
    ...tournant(11.6, -28.6, 1.6, 6.6, 3.1, '#5c5160', '#a98a84', -2.4),
    ...tournant(17.4, -28.8, 2.2, 4.6, 3.6, '#6a6072', '#a98f92', -2.5),
    ...tournant(-8.8, -26, 0, 14, 2.3, '#5a4238', '#b98a62', -2.2),
    voile(5, 2.9, -25.6, 32, 2.2, 0.42, 0), voile(-10, 2.3, -25, 26, 1.8, 0.4, 2),
    lueur({ taille: 3, x: -8.8, y: 2, z: -25.6, couleur: ambiance.ville, force: 0.3, vit: 0.2 }),
  ]);
}
