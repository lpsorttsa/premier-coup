import type { CanvasTexture } from 'three';
import { des, toile } from '../modeles.ts';
import type { Partition } from '../partition.ts';
import { horizon, lueur, monument, reunir, type Couche, type Decor } from './commun.ts';

/** Le vieux port de Copenhague à l'heure bleue : des façades hautes et colorées serrées au bord du canal, des voiliers à quai, des reflets qui tremblent. */
type Dessin = CanvasRenderingContext2D;
const CREPI = ['#b8862f', '#8f3b2a', '#5d7894', '#b9a98a', '#b5583a', '#5f7d6c', '#c49a4c', '#7c2f33', '#8a93a0', '#a8703a'];
const FEU = ['#ffca7a', '#ffb65c', '#ffe0a6'];

/** Une maison : `u` son bord gauche, `l` sa largeur, `sol` le quai, `e` ses étages, `k` l'échelle. */
const maison = (x: Dessin, al: () => number, u: number, l: number, sol: number, e: number, k: number, mur: string) => {
  const pas = 33 * k, h = (e * 33 + 40) * k, haut = sol - h, toit = (26 + al() * 16) * k, n = Math.max(2, Math.round(l / (21 * k)));
  // Le toit de tuiles, très raide, ses lucarnes et sa cheminée.
  x.fillStyle = '#2a2030'; x.fillRect(u + l * 0.72, haut - toit - 13 * k, 10 * k, 24 * k);
  x.fillStyle = al() < 0.6 ? '#5a2c2a' : '#333443';
  x.beginPath(); x.moveTo(u, haut + 1); x.lineTo(u + 7 * k, haut - toit); x.lineTo(u + l - 7 * k, haut - toit); x.lineTo(u + l, haut + 1); x.fill();
  const lucarne = (c: number, g: number, feu: boolean) => {
    x.fillStyle = mur; x.fillRect(c - g, haut - g * 1.7, g * 2, g * 1.7 + 2); x.beginPath(); x.moveTo(c - g * 1.25, haut - g * 1.65); x.lineTo(c, haut - g * 2.75); x.lineTo(c + g * 1.25, haut - g * 1.65); x.fill();
    x.fillStyle = feu ? FEU[0]! : '#141b2c'; x.fillRect(c - g * 0.45, haut - g * 1.4, g * 0.9, g * 1.05);
  };
  if (al() < 0.4) lucarne(u + l / 2, l * 0.2, al() < 0.6); else for (let i = 0; i < 2; i++) lucarne(u + l * (0.3 + 0.4 * i), 8.5 * k, al() < 0.4);
  // Le mur, plus sombre vers le haut : la lumière vient du quai.
  x.fillStyle = mur; x.fillRect(u, haut, l + 0.5, h);
  const g = x.createLinearGradient(0, haut, 0, sol); g.addColorStop(0, '#101c3a96'); g.addColorStop(0.6, '#101c3a48'); g.addColorStop(1, '#ffb05a24');
  x.fillStyle = g; x.fillRect(u, haut, l + 0.5, h);
  x.fillStyle = '#e8dcc060'; x.fillRect(u, haut, l, 3.5 * k); x.fillStyle = '#0a102058'; x.fillRect(u, haut, 1.6 * k, h);
  // Les fenêtres à petits carreaux, cadre blanc.
  const m = l / n, fl = 11 * k, fh = 19 * k;
  for (let j = 0; j < e; j++) for (let i = 0; i < n; i++) {
    const a = u + m * (i + 0.5) - fl / 2, b = haut + 10 * k + j * pas, feu = al() < 0.42;
    x.fillStyle = '#d9d3c4a8'; x.fillRect(a - 1.8 * k, b - 1.8 * k, fl + 3.6 * k, fh + 3.6 * k);
    x.fillStyle = feu ? FEU[Math.floor(al() * 3)]! : '#17233d'; x.fillRect(a, b, fl, fh);
    x.fillStyle = '#d9d3c490'; x.fillRect(a + fl / 2 - 0.6 * k, b, 1.2 * k, fh); x.fillRect(a, b + fh * 0.36, fl, 1.2 * k);
  }
  // Le rez-de-chaussée : une vitrine allumée sous un auvent, une porte.
  const r = sol - 27 * k;
  x.fillStyle = FEU[1]!; x.fillRect(u + 6 * k, r, l - 24 * k, 21 * k); x.fillStyle = '#1b1622'; x.fillRect(u + l - 15 * k, r - 2 * k, 10 * k, 29 * k);
  x.fillStyle = ['#7a2d2a', '#2d4660', '#d0c2a0', '#35553f'][Math.floor(al() * 4)]!;
  x.beginPath(); x.moveTo(u + 5 * k, r - 5 * k); x.lineTo(u + l - 17 * k, r - 5 * k); x.lineTo(u + l - 14 * k, r + 4 * k); x.lineTo(u + 2 * k, r + 4 * k); x.fill();
};

/** Le ciel juste après le coucher du soleil : une bande tiède au ras des toits, puis le bleu. Il s'efface en montant. */
const soir = (): CanvasTexture => toile(1024, 256, (x) => {
  const g = x.createLinearGradient(0, 0, 0, 256);
  g.addColorStop(0, '#2b4a8400'); g.addColorStop(0.35, '#2f528ea0'); g.addColorStop(0.62, '#4f74a8'); g.addColorStop(0.8, '#a98f98'); g.addColorStop(1, '#c98f6a');
  x.clearRect(0, 0, 1024, 256); x.fillStyle = g; x.fillRect(0, 0, 1024, 256);
});
/** Au loin, tout autour : des toits, deux flèches de cuivre, une forêt de mâts fins. */
const ville = (): CanvasTexture => toile(1024, 256, (x) => {
  const al = des(47);
  x.clearRect(0, 0, 1024, 256);
  x.fillStyle = '#26304c';
  for (const [u, h] of [[268, 118], [806, 96]] as const) { x.fillRect(u - 7, 256 - h * 0.62, 14, h); x.beginPath(); x.moveTo(u - 8, 257 - h * 0.62); x.quadraticCurveTo(u - 1.5, 240 - h * 0.8, u, 256 - h * 1.25); x.quadraticCurveTo(u + 1.5, 240 - h * 0.8, u + 8, 257 - h * 0.62); x.fill(); }
  for (let u = 0; u < 1024;) { const l = Math.min(1024 - u, 17 + al() * 15); maison(x, al, u, l, 238, 2 + Math.floor(al() * 2.2), 0.44, CREPI[Math.floor(al() * CREPI.length)]!); u += l; }
  x.fillStyle = '#0c1730'; x.fillRect(0, 238, 1024, 18);
  for (let i = 0; i < 90; i++) { x.fillStyle = al() < 0.7 ? '#ffbe6c70' : '#7ea2d650'; x.fillRect(al() * 1000, 240 + al() * 15, 3 + al() * 16, 1.2); }
  x.fillStyle = '#141a2c'; for (let i = 0; i < 26; i++) { const u = 8 + al() * 1008, h = 62 + al() * 60; x.fillRect(u, 240 - h, 1.3, h); x.fillRect(u - 6, 240 - h * 0.72, 12, 1); }
});
/** Le quai d'en face, de près : une seule rangée de maisons, et leur image dans l'eau. */
const L = 2048, H = 560, QUAI = 446;
const quai = (): CanvasTexture => toile(L, H, (x) => {
  const al = des(1886);
  x.clearRect(0, 0, L, H);
  for (let u = 0, i = 3; u < L;) { const l = Math.min(L - u, 74 + al() * 46); if (L - u - l < 60) { maison(x, al, u, L - u, QUAI, 5, 1.5, CREPI[i % 10]!); break; } maison(x, al, u, l, QUAI, 3 + Math.floor(al() * 3), 1.5, CREPI[i % 10]!); u += l; i += 1 + Math.floor(al() * 3); }
  // Le reflet : la rangée renversée, tirée en longueur, puis hachée par les rides.
  x.save(); x.translate(0, QUAI + 14); x.scale(1, -0.62); x.globalAlpha = 0.62; x.drawImage(x.canvas, 0, QUAI - 160, L, 160, 0, 0, L, 160); x.restore();
  x.fillStyle = '#0b1830b8'; x.fillRect(0, QUAI + 12, L, H);
  for (let i = 0; i < 420; i++) { const v = QUAI + 16 + al() ** 0.8 * (H - QUAI - 18); x.fillStyle = al() < 0.55 ? '#0a1630b0' : al() < 0.6 ? '#ffc27a48' : '#86a8dc3c'; x.fillRect(al() * L, v, 14 + al() * 60, 1.5 + ((v - QUAI) / 114) * 2.2); }
  // La pierre du quai.
  const g = x.createLinearGradient(0, QUAI - 2, 0, QUAI + 16); g.addColorStop(0, '#7d6c5e'); g.addColorStop(1, '#241f2a');
  x.fillStyle = g; x.fillRect(0, QUAI - 2, L, 18);
});
/** Un vieux voilier à quai : la coque de bois peinte, les voiles roulées sur leur vergue, les haubans. `deux` : un second mât. */
const voilier = (coque: string, filet: string, deux: boolean): CanvasTexture => toile(768, 1024, (x) => {
  x.clearRect(0, 0, 768, 1024);
  const mats = deux ? [[292, 70], [520, 190]] as const : [[350, 60]] as const, pont = 842;
  x.strokeStyle = '#0e1220'; x.lineWidth = 4;
  const trait = (...p: number[]) => { x.beginPath(); x.moveTo(p[0]!, p[1]!); for (let i = 2; i < p.length; i += 2) x.lineTo(p[i]!, p[i + 1]!); x.stroke(); };
  for (const [u, v] of mats) {
    for (const k of [-86, -58, 58, 86]) trait(u, v + 150, u + k, pont);
    for (let j = 1; j < 9; j++) { const w = 86 * (0.32 + j * 0.075), y = v + 150 + (pont - v - 150) * (0.32 + j * 0.075); trait(u - w, y, u - w * 0.67, y); trait(u + w * 0.67, y, u + w, y); }
  }
  trait(26, 742, mats[0][0], mats[0][1] + 40); trait(60, 760, mats[0][0], mats[0][1] + 210); trait(mats.at(-1)![0], mats.at(-1)![1] + 30, 716, 800);
  for (const [u, v] of mats) {
    const b = x.createLinearGradient(u - 8, 0, u + 8, 0); b.addColorStop(0, '#1d1618'); b.addColorStop(0.6, '#94683f'); b.addColorStop(1, '#2c2022');
    x.fillStyle = b; x.fillRect(u - 9, v + 90, 18, pont - v - 90); x.fillRect(u - 5, v, 10, 100);
    // La grand-voile, roulée au-dessus de sa bôme.
    x.fillStyle = '#6b4a34'; x.fillRect(u, pont - 96, 196, 9); x.fillStyle = '#b7a88c'; x.beginPath(); x.moveTo(u + 8, pont - 98); x.quadraticCurveTo(u + 80, pont - 140, u + 190, pont - 100); x.lineTo(u + 8, pont - 94); x.fill();
    x.fillStyle = '#5a4030'; x.fillRect(u - 74, v + 200, 148, 7); x.fillStyle = '#a3967e'; x.beginPath(); x.ellipse(u, v + 212, 68, 9, 0, 0, 7); x.fill();
  }
  x.fillStyle = '#c23a30'; x.beginPath(); x.moveTo(mats[0][0], mats[0][1]); x.lineTo(mats[0][0] + 52, mats[0][1] + 9); x.lineTo(mats[0][0], mats[0][1] + 20); x.fill();
  // Le beaupré, la coque, le rouf éclairé.
  x.fillStyle = '#7a5638'; x.beginPath(); x.moveTo(22, 738); x.lineTo(150, 806); x.lineTo(150, 822); x.lineTo(22, 745); x.fill();
  x.fillStyle = '#5b4334'; x.fillRect(404, 804, 150, 44); x.fillStyle = FEU[0]!; for (const u of [420, 462, 504]) x.fillRect(u, 815, 26, 17);
  const c = x.createLinearGradient(0, 830, 0, 965); c.addColorStop(0, coque); c.addColorStop(1, '#0d1120');
  x.fillStyle = c; x.beginPath(); x.moveTo(112, 806); x.quadraticCurveTo(380, 872, 708, 806); x.quadraticCurveTo(700, 930, 640, 966); x.lineTo(222, 966); x.quadraticCurveTo(140, 926, 112, 806); x.fill();
  x.strokeStyle = filet; x.lineWidth = 8; x.beginPath(); x.moveTo(116, 816); x.quadraticCurveTo(380, 884, 706, 816); x.stroke();
  x.fillStyle = '#ffd28a'; for (const u of [250, 360, 470, 580]) { x.beginPath(); x.arc(u, 896, 7, 0, 7); x.fill(); }
  const r = x.createLinearGradient(0, 966, 0, 1024); r.addColorStop(0, '#0a1226d0'); r.addColorStop(1, '#0a122600');
  x.fillStyle = r; x.beginPath(); x.ellipse(431, 962, 236, 50, 0, 0, Math.PI); x.fill();
});

const rang = (c: Couche, r: number): Couche => { c.objet.renderOrder = r; return c; };
/** Il roule à peine sur l'eau du bassin. */
const rouler = (c: Couche, k: number): Couche => {
  const y = c.objet.position.y;
  return { ...c, eclairer: (f, t) => { c.eclairer(f, t); c.objet.rotation.z = 0.011 * Math.sin(t * 0.8 + k); c.objet.position.y = y + 0.04 * Math.sin(t * 0.65 + k * 2); } };
};
/** Une lampe du quai, et sa traînée dans l'eau, qui tremble. */
const reverbere = (x: number, y: number, z: number, couleur: number, k: number): Couche[] => {
  const bas = lueur({ taille: 1, x, y: 0.42, z: z + 0.6, couleur, force: 0.5, vit: 0.9 });
  return [lueur({ taille: 3, x, y, z, couleur, force: 0.7, vit: 0.15 }), { ...bas, eclairer: (f, t) => { bas.eclairer(f, t + k * 3); bas.objet.scale.set(0.75 + 0.12 * Math.sin(t * 1.7 + k), 2.6, 1); } }];
};

export function copenhague(ambiance: Partition['ambiance']): Decor {
  // Le bas de chaque dessin touche la table (y = -0,35) ; l'eau commence là.
  const LARGE = 46, HAUT = (LARGE * H) / L;
  return reunir([
    rang(horizon(soir(), 0.5, 20), -4),
    horizon(ville(), 0.72, 13),
    rang(monument(quai(), { large: LARGE, haut: HAUT, x: 0, y: HAUT / 2 - 0.5, z: -29, force: 0.85 }), -2.5),
    rouler(monument(voilier('#2f4d63', '#d8c9a4', true), { large: 13.2, haut: 17.6, x: -11.5, y: 7.7, z: -25, force: 0.95 }), 0),
    rouler(monument(voilier('#6e2a26', '#e0b660', false), { large: 11.4, haut: 15.2, x: 12.5, y: 6.6, z: -25.5, force: 0.9 }), 2),
    ...[-16.5, -4.6, 4.8, 17].flatMap((x, i) => reverbere(x, 3.3, -26.4, ambiance.ville, i)),
  ]);
}
