import type { CanvasTexture } from 'three';
import { des, toile } from '../modeles.ts';
import type { Partition } from '../partition.ts';
import { horizon, lueur, monument, reunir, type Decor } from './commun.ts';

/** Berlin la nuit : c'est là que Caro et Kann ont publié leur défense, en 1886. */
const allee = (): CanvasTexture => toile(1024, 256, (x) => {
  const al = des(41);
  x.clearRect(0, 0, 1024, 256);
  // Les tilleuls, puis des façades longues et basses.
  for (const [teinte, base, var_] of [['#17302f', 46, 30], ['#0e201f', 24, 26]] as const) {
    x.fillStyle = teinte;
    for (let u = 0; u < 1024;) {
      const l = Math.min(1024 - u, 46 + al() * 70), h = base + al() * var_;
      x.fillRect(u, 256 - h, l + 1, h);
      x.fillRect(u, 256 - h - 4, l + 1, 2);
      if (al() > 0.55) { x.beginPath(); x.arc(u + l / 2, 256 - h, 9 + al() * 7, Math.PI, 0); x.fill(); }
      u += l;
    }
    for (let i = 0; i < 26; i++) { const r = 9 + al() * 12; x.beginPath(); x.arc(r + al() * (1024 - 2 * r), 256 - r * 1.1, r, 0, 7); x.fill(); }
  }
});
/** La porte de Brandebourg : six colonnes, et le char au-dessus. Une porte ouverte, comme celle du fou. */
const porte = (): CanvasTexture => toile(1024, 640, (x) => {
  const g = x.createLinearGradient(0, 180, 0, 640);
  g.addColorStop(0, '#2c4a48'); g.addColorStop(1, '#7a6a48');
  x.fillStyle = g;
  x.fillRect(96, 268, 832, 58); x.fillRect(80, 256, 864, 14); x.fillRect(150, 196, 724, 60); x.fillRect(330, 168, 364, 30);
  for (let i = 0; i < 6; i++) { const u = 116 + i * 151; x.fillRect(u, 326, 37, 300); x.fillRect(u - 7, 326, 51, 12); x.fillRect(u - 8, 612, 53, 28); }
  // Le char : quatre chevaux et la Victoire.
  x.fillStyle = '#1c3432';
  for (let i = 0; i < 4; i++) { const u = 430 + i * 38; x.beginPath(); x.ellipse(u + 14, 138, 20, 11, 0, 0, 7); x.fill(); x.beginPath(); x.moveTo(u - 6, 134); x.lineTo(u - 14, 100); x.lineTo(u + 4, 104); x.lineTo(u + 10, 132); x.fill(); x.fillRect(u, 144, 4, 26); x.fillRect(u + 24, 144, 4, 26); }
  x.fillRect(588, 92, 16, 78); x.beginPath(); x.arc(596, 82, 10, 0, 7); x.fill(); x.fillRect(612, 40, 5, 130);
  x.beginPath(); x.moveTo(596, 100); x.lineTo(650, 62); x.lineTo(628, 128); x.fill();
  x.fillStyle = '#0a1413'; for (let i = 0; i < 9; i++) x.fillRect(172 + i * 78, 210, 50, 34);
});

export function berlin(ambiance: Partition['ambiance']): Decor {
  return reunir([
    horizon(allee(), 1),
    monument(porte(), { large: 17, haut: 10.6, x: -7.2, y: 4.6, z: -27, force: 1.15 }),
    ...[-12.6, -7.2, -1.8].map((x) => lueur({ taille: 7, x, y: 1.5, z: -26.6, couleur: ambiance.ville, force: 0.5 })),
  ]);
}
