import type { CanvasTexture } from 'three';
import { des, toile } from '../modeles.ts';
import type { Partition } from '../partition.ts';
import { horizon, lueur, monument, reunir, type Decor } from './commun.ts';

/** La Toscane au soleil couchant : le ciel, deux rangs de collines, des cyprès, des toits. */
const collines = (): CanvasTexture => toile(1024, 256, (x) => {
  const al = des(23), TOUR = (Math.PI * 2) / 1024;
  x.clearRect(0, 0, 1024, 256);
  const ciel = x.createLinearGradient(0, 0, 0, 256);
  ciel.addColorStop(0, '#5a241800'); ciel.addColorStop(0.45, '#7a3018b0'); ciel.addColorStop(0.72, '#c9622a'); ciel.addColorStop(0.86, '#f0a04c');
  x.fillStyle = ciel; x.fillRect(0, 0, 1024, 256);
  for (const [teinte, haut, a, b, n] of [['#7c3a24', 58, 13, 3, 0], ['#3a1b14', 36, 9, 2, 13]] as const) {
    const crete = (u: number) => 256 - haut - a * Math.sin(u * TOUR * b) - a * 0.5 * Math.sin(u * TOUR * (b + 3) + 2);
    x.fillStyle = teinte;
    x.beginPath(); x.moveTo(0, 256);
    for (let u = 0; u <= 1024; u += 8) x.lineTo(u, crete(u));
    x.lineTo(1024, 256); x.fill();
    for (let i = 0; i < n; i++) {
      const u = 24 + ((i + al() * 0.7) * 976) / n, y = crete(u) + 4;
      if (i % 4 === 1) { x.fillRect(u, y - 15, 34, 18); x.beginPath(); x.moveTo(u - 4, y - 14); x.lineTo(u + 17, y - 25); x.lineTo(u + 38, y - 14); x.fill(); continue; }
      for (let k = 0; k < 1 + (i % 3); k++) { const h = 30 + al() * 20; x.beginPath(); x.ellipse(u + k * 13, y - h / 2, 4.6, h / 2 + 3, 0, 0, 7); x.fill(); }
    }
  }
});
/** La tour de Pise : huit étages d'arcades, et elle penche. On la reconnaît même floue. */
const tour = (): CanvasTexture => toile(640, 1024, (x) => {
  x.translate(250, 1024); x.rotate(0.105);
  // Le soleil vient de la droite.
  const g = x.createLinearGradient(-120, 0, 120, 0);
  g.addColorStop(0, '#6b3a2a'); g.addColorStop(0.45, '#c98a58'); g.addColorStop(0.85, '#ffdca4'); g.addColorStop(1, '#e8b478');
  const etage = (bas: number, h: number, r: number, arcs: number) => {
    x.fillStyle = g; x.fillRect(-r, -bas - h, 2 * r, h + 1);
    x.fillRect(-r - 9, -bas - h, 2 * r + 18, 11);
    // Les arcades : serrées vers les bords, comme autour d'un cylindre.
    x.fillStyle = '#4a2118';
    for (let i = 0; i < arcs; i++) {
      const a = (((i + 0.5) / arcs) * 2 - 1) * 1.4, u = Math.sin(a) * r * 0.96, l = Math.max(3, Math.cos(a) * r * 0.2), s = -bas - h + 30;
      x.beginPath(); x.arc(u, s, l / 2, Math.PI, 0); x.lineTo(u + l / 2, -bas - 8); x.lineTo(u - l / 2, -bas - 8); x.fill();
    }
  };
  etage(-30, 200, 112, 7);
  for (let i = 0; i < 6; i++) etage(170 + i * 104, 104, 102, 9);
  etage(794, 104, 74, 5);
  x.fillStyle = g; x.fillRect(-60, -912, 120, 16);
  x.fillRect(-2, -960, 4, 50);
});

export function pise(ambiance: Partition['ambiance']): Decor {
  return reunir([
    horizon(collines(), 0.62),
    lueur({ taille: 26, x: 9, y: 2.6, z: -30, couleur: ambiance.ville, force: 0.75 }),
    monument(tour(), { large: 11.9, haut: 19, x: -6.4, y: 7.6, z: -27, force: 0.75 }),
  ]);
}
