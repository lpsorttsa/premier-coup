import type { CanvasTexture } from 'three';
import { des, toile } from '../modeles.ts';
import type { Partition } from '../partition.ts';
import { horizon, lueur, monument, reunir, type Decor } from './commun.ts';

type Pinceau = CanvasRenderingContext2D;
/** Un pavillon à coupole sur ses colonnes fines, comme sur les toits du Rajasthan. `y` : son pied, `l` : sa largeur. */
const pavillon = (x: Pinceau, u: number, y: number, l: number, pierre: string | CanvasGradient, lampe: string) => {
  const h = l * 0.62, r = l * 0.4, toit = y - h;
  x.fillStyle = lampe; x.fillRect(u - l * 0.36, toit, l * 0.72, h);
  x.fillStyle = pierre;
  x.fillRect(u - l * 0.46, y - l * 0.08, l * 0.92, l * 0.08);
  for (const k of [-0.4, -0.16, 0.08, 0.32]) x.fillRect(u + k * l, toit, l * 0.08, h);
  // Les petits arcs entre les colonnes, puis l'auvent qui déborde.
  for (const k of [-0.24, 0, 0.24]) { x.beginPath(); x.moveTo(u + (k - 0.12) * l, toit); x.lineTo(u + (k + 0.12) * l, toit); x.lineTo(u + (k + 0.12) * l, toit + l * 0.17); x.quadraticCurveTo(u + (k + 0.07) * l, toit + l * 0.07, u + k * l, toit + l * 0.05); x.quadraticCurveTo(u + (k - 0.07) * l, toit + l * 0.07, u + (k - 0.12) * l, toit + l * 0.17); x.fill(); }
  x.beginPath(); x.moveTo(u - l * 0.62, toit + l * 0.05); x.lineTo(u - l * 0.42, toit - l * 0.07); x.lineTo(u + l * 0.42, toit - l * 0.07); x.lineTo(u + l * 0.62, toit + l * 0.05); x.fill();
  const c = toit - l * 0.07;
  x.beginPath(); x.moveTo(u - r, c); x.bezierCurveTo(u - r * 1.12, c - r * 0.75, u - r * 0.5, c - r * 1.12, u, c - r * 1.32); x.bezierCurveTo(u + r * 0.5, c - r * 1.12, u + r * 1.12, c - r * 0.75, u + r, c); x.fill();
  x.fillRect(u - l * 0.018, c - r * 1.75, l * 0.036, r * 0.5);
  x.beginPath(); x.arc(u, c - r * 1.42, l * 0.045, 0, 7); x.fill();
};
/** Une fenêtre à encorbellement : un arc allumé sous un petit toit courbe. */
const fenetre = (x: Pinceau, u: number, y: number, l: number, h: number, pierre: string | CanvasGradient, ombre: string, lampe: string) => {
  x.fillStyle = ombre; x.fillRect(u - l * 0.44, y - h * 0.86, l * 0.88, h * 0.86);
  x.fillStyle = pierre;
  x.fillRect(u - l * 0.48, y - h * 0.24, l * 0.96, h * 0.2);
  x.beginPath(); x.moveTo(u - l * 0.54, y - h * 0.7); x.quadraticCurveTo(u - l * 0.3, y - h * 0.8, u, y - h * 1.06); x.quadraticCurveTo(u + l * 0.3, y - h * 0.8, u + l * 0.54, y - h * 0.7); x.fill();
  x.fillStyle = lampe;
  x.beginPath(); x.moveTo(u - l * 0.24, y - h * 0.26); x.lineTo(u - l * 0.24, y - h * 0.52); x.quadraticCurveTo(u - l * 0.2, y - h * 0.62, u, y - h * 0.69); x.quadraticCurveTo(u + l * 0.2, y - h * 0.62, u + l * 0.24, y - h * 0.52); x.lineTo(u + l * 0.24, y - h * 0.26); x.fill();
};

/** Des collines basses, une longue muraille et ses pavillons. */
const collines = (): CanvasTexture => toile(1024, 256, (x) => {
  const al = des(29);
  x.clearRect(0, 0, 1024, 256);
  for (const [teinte, base, amp, k] of [['#12323f', 78, 26, 3], ['#0c242f', 46, 16, 5]] as const) {
    x.fillStyle = teinte; x.beginPath(); x.moveTo(0, 256);
    for (let u = 0; u <= 1024; u += 8) { const a = (u / 1024) * Math.PI * 2; x.lineTo(u, 256 - base - amp * (0.6 * Math.sin(a * k + 1) + 0.4 * Math.sin(a * (k * 2 + 1)))); }
    x.lineTo(1024, 256); x.fill();
  }
  x.fillStyle = '#4b3446'; x.fillRect(0, 206, 1024, 34);
  for (let u = 4; u < 1024; u += 16) x.fillRect(u, 200, 9, 7);
  for (let i = 0; i < 8; i++) pavillon(x, 64 + i * 128, 206, i % 2 ? 30 : 42, '#6a4553', '#ffb35c');
  for (let i = 0; i < 40; i++) { x.fillStyle = al() > 0.3 ? '#ffc070' : '#7a4d4a'; x.fillRect(8 + al() * 1004, 214 + al() * 14, 4, 8); }
});

/** Le palais : une façade rose à étages, cent fenêtres allumées, des pavillons sur les toits, et le bassin qui le double. */
const PIED = 890;
const facade = (): CanvasTexture => toile(1536, 1024, (x) => {
  const al = des(17), rose = x.createLinearGradient(0, 120, 0, PIED);
  rose.addColorStop(0, '#f2a48c'); rose.addColorStop(0.5, '#c96a68'); rose.addColorStop(1, '#8c4458');
  const ombre = '#6d3148', lampe = () => (al() > 0.16 ? '#ffd27c' : '#a8583e');
  // Les ailes, longues et basses, avec leurs arcades.
  x.fillStyle = '#9c5160'; x.fillRect(40, 700, 1456, PIED - 700);
  x.fillStyle = rose; x.fillRect(30, 690, 1476, 14); x.fillRect(30, 780, 1476, 8);
  for (let u = 74; u < 1480; u += 58) { fenetre(x, u, 776, 46, 72, rose, ombre, lampe()); }
  for (let u = 74; u < 1480; u += 58) {
    x.fillStyle = al() > 0.1 ? '#ffc268' : '#a8583e'; x.beginPath(); x.moveTo(u - 19, PIED); x.lineTo(u - 19, 836); x.quadraticCurveTo(u - 16, 814, u, 804); x.quadraticCurveTo(u + 16, 814, u + 19, 836); x.lineTo(u + 19, PIED); x.fill();
  }
  // Deux tours, coiffées d'un grand pavillon.
  for (const u of [170, 1366]) {
    x.fillStyle = '#b05c64'; x.fillRect(u - 74, 480, 148, PIED - 480);
    x.fillStyle = rose; x.fillRect(u - 88, 470, 176, 16); x.fillRect(u - 80, 640, 160, 10);
    for (const y of [630, 770]) for (const k of [-36, 36]) fenetre(x, u + k, y, 58, 112, rose, ombre, lampe());
    pavillon(x, u, 470, 168, rose, '#ffb860');
  }
  // Le milieu : cinq étages qui montent en gradins.
  const etages = [[380, 9], [380, 9], [300, 7], [214, 5], [130, 3]] as const;
  etages.forEach(([demi, n], i) => {
    const y = 700 - i * 104 + 86, pas = (2 * demi) / n;
    x.fillStyle = i % 2 ? '#b45f66' : '#a95663'; x.fillRect(768 - demi, y - 104, 2 * demi, 106);
    x.fillStyle = rose; x.fillRect(768 - demi - 10, y - 108, 2 * demi + 20, 11);
    for (let k = 0; k < n; k++) fenetre(x, 768 - demi + pas * (k + 0.5), y, pas * 0.9, 96, rose, ombre, lampe());
    if (i > 0) { const dehors = etages[i + 1]?.[0] ?? 0; if (dehors) for (const s of [-1, 1]) pavillon(x, 768 + s * (demi + dehors) / 2, y - 108, 74, rose, '#ffb860'); }
  });
  pavillon(x, 768, 262, 196, rose, '#ffc670');
  for (const s of [-1, 1]) pavillon(x, 768 + s * 100, 262, 56, rose, '#ffb860');
  // La grande porte.
  x.fillStyle = rose; x.fillRect(690, 742, 156, PIED - 742);
  x.fillStyle = '#ffd88a'; x.beginPath(); x.moveTo(716, PIED); x.lineTo(716, 812); x.quadraticCurveTo(724, 780, 768, 760); x.quadraticCurveTo(812, 780, 820, 812); x.lineTo(820, PIED); x.fill();
  // Le bassin : le palais à l'envers, tassé, coupé de vaguelettes.
  const copie = document.createElement('canvas'); copie.width = 1536; copie.height = 1024;
  copie.getContext('2d')!.drawImage(x.canvas, 0, 0);
  x.fillStyle = '#0b2b38'; x.fillRect(0, PIED, 1536, 1024 - PIED);
  x.save(); x.globalAlpha = 0.62; x.translate(0, PIED); x.scale(1, -0.32); x.drawImage(copie, 0, 430, 1536, PIED - 430, 0, -(PIED - 430), 1536, PIED - 430); x.restore();
  for (let i = 0; i < 90; i++) { const v = al(); x.fillStyle = al() > 0.45 ? '#06202bb0' : '#ffc87a38'; x.fillRect(al() * 1500, PIED + 6 + v * 124, 40 + al() * 170, 1.5 + v * 4); }
  x.fillStyle = '#e9a07e'; x.fillRect(20, PIED - 4, 1496, 7);
  // Les bords se perdent dans la nuit.
  x.globalCompositeOperation = 'destination-out';
  for (const [a, b] of [[0, 60], [1536, 1476]] as const) { const g = x.createLinearGradient(a, 0, b, 0); g.addColorStop(0, '#000'); g.addColorStop(1, '#0000'); x.fillStyle = g; x.fillRect(Math.min(a, b), 0, 60, 1024); }
});

/** L'Inde du Nord, la nuit : un palais inventé, à la manière de ceux du Rajasthan. */
export function inde(ambiance: Partition['ambiance']): Decor {
  return reunir([
    horizon(collines(), 0.9),
    lueur({ taille: 30, x: -5, y: 7, z: -30, couleur: 0xd8607a, force: 0.3 }),
    monument(facade(), { large: 23, haut: 15.33, x: -5, y: 7.2, z: -27, force: 0.9 }),
    ...[-13.2, -5, 3.2].map((x) => lueur({ taille: x === -5 ? 12 : 7, x, y: 2, z: -26.4, couleur: ambiance.ville, force: 0.34, vit: 0.4 })),
  ]);
}
