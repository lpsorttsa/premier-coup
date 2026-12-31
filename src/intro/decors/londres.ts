import type { CanvasTexture } from 'three';
import { des, toile } from '../modeles.ts';
import { horizon, lueur, monument, reunir, type Decor } from './commun.ts';
import type { Partition } from '../partition.ts';

/** Londres dans la brume. Dessinée petite, elle s'étire et reste floue. */
const ville = (): CanvasTexture => toile(1024, 256, (x) => {
  const al = des(19);
  x.clearRect(0, 0, 1024, 256);
  for (const [teinte, base, var_] of [['#1a2a40', 60, 46], ['#111d2e', 34, 40]] as const) {
    x.fillStyle = teinte;
    for (let u = -10; u < 1034;) {
      const l = 22 + al() * 40, h = base + al() * var_;
      x.fillRect(u, 256 - h, l + 1, h);
      if (al() > 0.4) { x.beginPath(); x.moveTo(u, 256 - h); x.lineTo(u + l / 2, 256 - h - 10 - al() * 14); x.lineTo(u + l, 256 - h); x.fill(); }
      if (al() > 0.5) x.fillRect(u + l * 0.2, 256 - h - 16, 5, 18);
      u += l;
    }
  }
});
/** La tour de l'horloge, à part : elle monte dans l'image du titre. Le cadran est au milieu, à 30 % du haut. */
const tour = (): CanvasTexture => toile(256, 1024, (x) => {
  x.fillStyle = '#16243a';
  x.fillRect(66, 330, 124, 694);
  x.fillRect(50, 214, 156, 170);
  x.beginPath(); x.moveTo(50, 214); x.lineTo(92, 120); x.lineTo(108, 118); x.lineTo(128, 6); x.lineTo(148, 118); x.lineTo(164, 120); x.lineTo(206, 214); x.fill();
  x.fillStyle = '#ffffff10';
  for (let i = 0; i < 6; i++) x.fillRect(74 + i * 20, 400, 5, 624);
  const c = 128, d = 300, g = x.createRadialGradient(c, d, 6, c, d, 60);
  g.addColorStop(0, '#fff3d2'); g.addColorStop(1, '#ffcf83');
  x.fillStyle = g; x.beginPath(); x.arc(c, d, 58, 0, 7); x.fill();
  x.strokeStyle = '#3a2a16'; x.lineWidth = 5; x.beginPath(); x.arc(c, d, 58, 0, 7); x.stroke();
  x.lineWidth = 2; x.beginPath(); x.arc(c, d, 44, 0, 7); x.stroke();
  for (let i = 0; i < 12; i++) { const a = (i * Math.PI) / 6; x.lineWidth = 4; x.beginPath(); x.moveTo(c + Math.sin(a) * 46, d - Math.cos(a) * 46); x.lineTo(c + Math.sin(a) * 55, d - Math.cos(a) * 55); x.stroke(); }
  x.lineCap = 'round';
  // Minuit moins cinq.
  for (const [a, l, e] of [[-Math.PI / 6, 42, 5], [-Math.PI / 72, 27, 7]] as const) { x.lineWidth = e; x.beginPath(); x.moveTo(c, d); x.lineTo(c + Math.sin(a) * l, d - Math.cos(a) * l); x.stroke(); }
});

export function londres(ambiance: Partition['ambiance']): Decor {
  return reunir([
    horizon(ville(), 0.9),
    monument(tour(), { large: 6, haut: 24, x: -6.6, y: 8, z: -27, force: 1.5 }),
    lueur({ taille: 15, x: -6.5, y: 12.9, z: -26.8, couleur: ambiance.ville, force: 0.6 }),
  ]);
}
