import { RepeatWrapping, type CanvasTexture } from 'three';
import { des, toile } from '../modeles.ts';
import type { Partition } from '../partition.ts';
import { horizon, lueur, monument, reunir, type Couche, type Decor } from './commun.ts';

/** Prague sous la neige : le château sur sa colline, des toits blancs, le pont Charles et ses réverbères, de la neige qui tombe. */
const NEIGE = '#c3c9d8';
type Dessin = CanvasRenderingContext2D;

/** Un bulbe de cuivre, sa lanterne et sa pointe ; `v` : son pied, `r` : sa demi-largeur. */
const bulbe = (x: Dessin, u: number, v: number, r: number, cuivre: string, blanc: string) => {
  const galbe = () => { x.beginPath(); x.moveTo(u - r * 0.62, v); x.bezierCurveTo(u - r * 1.5, v - r * 0.75, u - r * 0.8, v - r * 1.5, u - r * 0.2, v - r * 1.85); x.lineTo(u + r * 0.2, v - r * 1.85); x.bezierCurveTo(u + r * 0.8, v - r * 1.5, u + r * 1.5, v - r * 0.75, u + r * 0.62, v); x.closePath(); };
  x.fillStyle = cuivre; galbe(); x.fill();
  x.save(); galbe(); x.clip();
  // La neige tient sur l'épaule, du côté du vent.
  x.fillStyle = blanc; x.beginPath(); x.ellipse(u - r * 0.42, v - r * 1.28, r * 0.62, r * 0.42, -0.75, 0, 7); x.fill();
  x.restore();
  x.fillStyle = cuivre; x.fillRect(u - r * 0.16, v - r * 2.3, r * 0.32, r * 0.5);
  x.beginPath(); x.ellipse(u, v - r * 2.42, r * 0.26, r * 0.3, 0, 0, 7); x.fill();
  x.fillRect(u - r * 0.04, v - r * 3.3, r * 0.08, r * 0.8);
};

const toits = (): CanvasTexture => toile(1024, 256, (x) => {
  const al = des(83);
  x.clearRect(0, 0, 1024, 256);
  // La colline et le château : un long palais bas, la cathédrale au milieu.
  const crete = (u: number) => 188 - 34 * Math.sin((Math.PI * u) / 1024) ** 2 - 5 * Math.sin((u / 1024) * Math.PI * 6);
  x.fillStyle = '#353443'; x.beginPath(); x.moveTo(0, 256); for (let u = 0; u <= 1024; u += 8) x.lineTo(u, crete(u)); x.lineTo(1024, 256); x.fill();
  x.fillStyle = '#4a495a'; x.fillRect(330, 132, 370, 28);
  x.fillStyle = '#8d92a6'; x.beginPath(); x.moveTo(326, 133); x.lineTo(336, 125); x.lineTo(694, 125); x.lineTo(704, 133); x.fill();
  x.fillStyle = '#d9a86a'; for (let u = 340; u < 694; u += 12) if (al() < 0.55) x.fillRect(u, 140, 3, 5);
  x.fillStyle = '#434253'; x.fillRect(486, 96, 92, 40);
  for (const [u, l, h] of [[494, 15, 66], [514, 15, 66], [566, 19, 78]] as const) { x.fillRect(u - l / 2, 132 - h * 0.6, l, h * 0.6); x.beginPath(); x.moveTo(u - l / 2, 133 - h * 0.6); x.lineTo(u, 126 - h * 1.35); x.lineTo(u + l / 2, 133 - h * 0.6); x.fill(); }
  // Deux rangées de maisons serrées, un toit raide couvert de neige chacune.
  for (const [mur, blanc, base, var_, allume] of [['#3a3440', '#8c91a5', 44, 24, 0.18], ['#211d28', NEIGE, 20, 20, 0.42]] as const) for (let u = 0; u < 1024;) {
    const l = Math.min(1024 - u, 26 + al() * 30), h = base + al() * var_, v = 256 - h, t = 13 + al() * 12;
    x.fillStyle = mur; x.fillRect(u, v, l + 1, h);
    if (al() < 0.62) {
      // Le long pan du toit, blanc en haut, plus sombre vers la gouttière.
      const g = x.createLinearGradient(0, v - t, 0, v + 2); g.addColorStop(0, blanc); g.addColorStop(1, blanc + '70');
      x.fillStyle = mur; x.beginPath(); x.moveTo(u, v + 1); x.lineTo(u + 5, v - t); x.lineTo(u + l - 5, v - t); x.lineTo(u + l, v + 1); x.fill();
      x.fillStyle = g; x.fill();
      if (l > 34) { x.fillStyle = mur; x.fillRect(u + l * 0.4, v - t * 0.6, 7, t * 0.5); x.fillStyle = blanc; x.fillRect(u + l * 0.4 - 1, v - t * 0.6 - 2, 9, 3); }
    } else {
      // Un pignon : le mur monte en pointe, un filet de neige sur l'arête.
      x.beginPath(); x.moveTo(u, v + 1); x.lineTo(u + l * 0.5, v - t); x.lineTo(u + l, v + 1); x.fill();
      x.strokeStyle = blanc + '90'; x.lineWidth = 2.2; x.beginPath(); x.moveTo(u, v); x.lineTo(u + l * 0.5, v - t); x.lineTo(u + l, v); x.stroke();
    }
    if (al() < 0.6) { const c = u + l * 0.7; x.fillStyle = mur; x.fillRect(c, v - t - 3, 6, 13); x.fillStyle = blanc; x.fillRect(c - 1, v - t - 5, 8, 3); }
    if (l > 34 && al() < 0.14) { x.fillStyle = mur; x.fillRect(u + l * 0.5 - 7, v - t - 14, 14, 24); bulbe(x, u + l * 0.5, v - t - 13, 10, '#4c6460', blanc); }
    x.fillStyle = '#ffc677'; for (let i = u + 6; i < u + l - 6; i += 9) for (let j = v + 6; j < 248; j += 12) if (al() < allume) x.fillRect(i, j, 3.4, 5.4);
    u += l;
  }
});

/** Le pont : des arches de pierre, des statues sur le parapet, la neige dessus, le noir sous les voûtes. */
const LAMPES = [150, 520, 890, 1260, 1630, 1960];
const pont = (): CanvasTexture => toile(2048, 372, (x) => {
  const al = des(29), HAUT = 168, BAS = 372;
  x.clearRect(0, 0, 2048, 372);
  const g = x.createLinearGradient(0, HAUT, 0, BAS);
  g.addColorStop(0, '#6a5c56'); g.addColorStop(1, '#2a242a');
  x.fillStyle = g; x.fillRect(0, HAUT, 2048, BAS - HAUT);
  // Les pierres.
  for (let i = 0; i < 420; i++) { x.fillStyle = al() < 0.5 ? '#00000024' : '#ffe2c012'; x.fillRect(al() * 2048, HAUT + 14 + Math.floor(al() * 15) * 13, 20 + al() * 26, 11); }
  const nuit = x.createLinearGradient(0, 200, 0, BAS);
  nuit.addColorStop(0, '#08070c'); nuit.addColorStop(0.7, '#14121b'); nuit.addColorStop(1, '#3a3a4a');
  x.lineWidth = 9; x.strokeStyle = '#8a796c';
  for (let i = -1; i < 6; i++) { const u = 335 + i * 370; x.beginPath(); x.moveTo(u - 136, BAS + 2); x.lineTo(u - 136, 338); x.arc(u, 338, 136, Math.PI, 0); x.lineTo(u + 136, BAS + 2); x.stroke(); x.fillStyle = nuit; x.fill(); }
  // Les avant-becs des piles, et leur chapeau de neige.
  for (let i = -1; i < 6; i++) {
    const u = 150 + i * 370; x.fillStyle = '#4c423f'; x.beginPath(); x.moveTo(u - 40, BAS + 6); x.lineTo(u - 32, 268); x.lineTo(u, 236); x.lineTo(u + 32, 268); x.lineTo(u + 40, BAS + 6); x.fill();
    x.strokeStyle = NEIGE; x.lineWidth = 8; x.lineJoin = 'round'; x.beginPath(); x.moveTo(u - 34, 268); x.lineTo(u, 235); x.lineTo(u + 34, 268); x.stroke();
  }
  x.fillStyle = '#7b6c62'; x.fillRect(0, HAUT - 14, 2048, 16); x.fillStyle = NEIGE; x.fillRect(0, HAUT - 20, 2048, 8);
  // Les statues, par petits groupes, puis les réverbères.
  for (let i = 0; i < 6; i++) {
    const u = 335 + i * 370;
    x.fillStyle = '#4a4142'; x.fillRect(u - 24, HAUT - 50, 48, 34); x.fillStyle = '#39323a';
    for (const [k, h] of i % 2 ? [[0, 74]] as const : [[-13, 58], [11, 70]] as const) { x.beginPath(); x.moveTo(u + k - 14, HAUT - 49); x.quadraticCurveTo(u + k - 12, HAUT - 49 - h * 0.7, u + k, HAUT - 49 - h * 0.78); x.quadraticCurveTo(u + k + 12, HAUT - 49 - h * 0.7, u + k + 14, HAUT - 49); x.fill(); x.beginPath(); x.arc(u + k, HAUT - 49 - h * 0.86, 7.5, 0, 7); x.fill(); x.fillStyle = NEIGE; x.fillRect(u + k - 6, HAUT - 53 - h * 0.96, 12, 4); x.fillStyle = '#39323a'; }
  }
  for (const u of LAMPES) { x.fillStyle = '#1b171d'; x.fillRect(u - 3, 62, 6, 90); x.fillRect(u - 12, 146, 24, 8); x.fillStyle = '#ffdc9c'; x.beginPath(); x.moveTo(u - 9, 62); x.lineTo(u - 13, 36); x.lineTo(u + 13, 36); x.lineTo(u + 9, 62); x.fill(); x.fillStyle = NEIGE; x.beginPath(); x.moveTo(u - 16, 36); x.lineTo(u, 23); x.lineTo(u + 16, 36); x.fill(); }
});

/** La tour du pont : gothique, un toit raide en coin, quatre clochetons. */
const tour = (): CanvasTexture => toile(512, 1024, (x) => {
  x.clearRect(0, 0, 512, 1024);
  const g = x.createLinearGradient(0, 380, 0, 1024);
  g.addColorStop(0, '#5d5050'); g.addColorStop(1, '#7b634c');
  const pointe = (u: number, v: number, l: number, h: number) => {
    x.fillStyle = '#2b2831'; x.beginPath(); x.moveTo(u - l, v); x.lineTo(u, v - h); x.lineTo(u + l, v); x.fill();
    x.fillStyle = NEIGE; x.beginPath(); x.moveTo(u - l, v); x.lineTo(u, v - h); x.lineTo(u - l * 0.15, v); x.fill();
    x.fillStyle = '#c9a25e'; x.beginPath(); x.arc(u, v - h - 3, 4.5, 0, 7); x.fill();
  };
  // Le grand toit : un comble tronqué, neige à gauche.
  x.fillStyle = '#2b2831'; x.beginPath(); x.moveTo(112, 392); x.lineTo(196, 116); x.lineTo(316, 116); x.lineTo(400, 392); x.fill();
  x.fillStyle = NEIGE; x.beginPath(); x.moveTo(112, 392); x.lineTo(196, 116); x.lineTo(222, 116); x.lineTo(196, 392); x.fill(); x.fillRect(190, 108, 132, 11);
  pointe(200, 112, 12, 74); pointe(312, 112, 12, 74);
  x.fillStyle = g; x.fillRect(96, 420, 320, 604); x.fillRect(80, 388, 352, 40);
  for (const u of [92, 420]) { x.fillStyle = '#5d5050'; x.fillRect(u - 26, 330, 52, 110); pointe(u, 332, 32, 150); }
  x.fillStyle = NEIGE; x.fillRect(118, 382, 276, 8); x.fillRect(96, 640, 320, 7);
  // Les fenêtres en ogive, et la porte.
  const ogive = (u: number, v: number, l: number, h: number, c: string) => { x.fillStyle = c; x.beginPath(); x.moveTo(u - l, v + h); x.lineTo(u - l, v + l); x.quadraticCurveTo(u - l, v + l * 0.2, u, v - l * 0.5); x.quadraticCurveTo(u + l, v + l * 0.2, u + l, v + l); x.lineTo(u + l, v + h); x.fill(); };
  for (const u of [190, 322]) { ogive(u, 484, 26, 110, '#2a2226'); ogive(u, 494, 17, 96, '#ffc979'); }
  for (const u of [176, 256, 336]) ogive(u, 684, 20, 84, '#332a2c');
  ogive(256, 830, 78, 194, '#1a1519'); ogive(256, 856, 56, 168, '#8a5c34');
});

/** Une église baroque, petite et loin : deux clochers à bulbe. */
const eglise = (): CanvasTexture => toile(512, 768, (x) => {
  x.clearRect(0, 0, 512, 768);
  x.fillStyle = '#575060'; x.fillRect(110, 520, 292, 248);
  x.fillStyle = '#9fa5b8'; x.beginPath(); x.moveTo(150, 522); x.quadraticCurveTo(256, 400, 362, 522); x.fill();
  x.fillStyle = '#575060'; x.beginPath(); x.moveTo(160, 528); x.quadraticCurveTo(256, 422, 352, 528); x.fill();
  for (const u of [118, 394]) {
    x.fillStyle = '#665d6a'; x.fillRect(u - 44, 330, 88, 438);
    x.fillStyle = '#9fa5b8'; x.fillRect(u - 52, 322, 104, 9); x.fillRect(u - 50, 500, 100, 7);
    bulbe(x, u, 324, 50, '#5f8078', NEIGE);
    x.fillStyle = '#ffc677'; x.beginPath(); x.arc(u, 392, 13, Math.PI, 0); x.lineTo(u + 13, 446); x.lineTo(u - 13, 446); x.fill();
  }
  x.fillStyle = '#ffc677'; x.beginPath(); x.arc(256, 590, 20, 0, 7); x.fill();
});

/** De gros flocons doux ; le dessin se répète sans couture. */
const flocons = (graine: number, n: number, gros: number): CanvasTexture => {
  const t = toile(512, 512, (x) => {
    const al = des(graine);
    x.clearRect(0, 0, 512, 512);
    for (let i = 0; i < n; i++) { const r = gros * (0.5 + al() * 0.7); x.fillStyle = `rgba(232,236,248,${0.35 + al() * 0.5})`; x.beginPath(); x.arc(r + al() * (512 - 2 * r), r + al() * (512 - 2 * r), r, 0, 7); x.fill(); }
  });
  t.wrapT = RepeatWrapping;
  return t;
};
/** La neige tombe tout autour, derrière l'échiquier, jamais devant. */
const chute = (graine: number, n: number, gros: number, rayon: number, vite: number, force: number): Couche => {
  const t = flocons(graine, n, gros), c = horizon(t, force, 22);
  t.repeat.set(7, 2);
  c.objet.scale.set(rayon / 34, 1, rayon / 34);
  c.objet.renderOrder = -0.5;
  return { ...c, eclairer: (f, s) => { c.eclairer(f, s); t.offset.set(0.012 * Math.sin(s * 0.5 + graine), (s * vite) % 1); } };
};

export function prague(ambiance: Partition['ambiance']): Decor {
  // Le pont part de la tour, à gauche, et sort du cadre à droite ; ses lampes suivent son angle.
  const X = 5.5, Z = -25.5, LARGE = 36, HAUT = (LARGE * 372) / 2048, Y = HAUT / 2 - 0.36, long = Math.hypot(X, 12 - Z);
  const lampe = (u: number) => { const k = (u / 2048 - 0.5) * LARGE; return { x: X + (k * (12 - Z)) / long, z: Z + (k * X) / long + 0.25 }; };
  return reunir([
    horizon(toits(), 0.8, 14),
    monument(eglise(), { large: 6, haut: 9, x: 11.5, y: 4.6, z: -29, force: 0.85 }),
    monument(pont(), { large: LARGE, haut: HAUT, x: X, y: Y, z: Z, force: 0.75 }),
    monument(tour(), { large: 6.4, haut: 12.8, x: -12.4, y: 5.6, z: -26.5, force: 0.95 }),
    ...LAMPES.map((u) => lueur({ taille: 3.4, ...lampe(u), y: Y + HAUT * (0.5 - 50 / 372), couleur: ambiance.ville, force: 0.75, vit: 0.25 })),
    chute(5, 42, 2.4, 24, 0.055, 0.6),
    chute(17, 20, 3.4, 15, 0.075, 0.75),
  ]);
}
