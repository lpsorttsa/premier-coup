import type { CanvasTexture } from 'three';
import { des, toile } from '../modeles.ts';
import type { Partition } from '../partition.ts';
import { horizon, lueur, monument, reunir, type Decor } from './commun.ts';

/** Barcelone au coucher du soleil. Des toits bas, des palmiers, et une colline derrière. */
const toits = (): CanvasTexture => toile(1024, 256, (x) => {
  const al = des(23);
  x.clearRect(0, 0, 1024, 256);
  x.fillStyle = '#4a2030';
  x.beginPath(); x.moveTo(0, 256);
  for (let u = 0; u <= 1024; u += 16) x.lineTo(u, 256 - 62 - 24 * Math.sin((u / 1024) * Math.PI * 4 + 1) - 9 * Math.sin((u / 1024) * Math.PI * 10));
  x.lineTo(1024, 256); x.fill();
  x.fillStyle = '#2a1119';
  for (let u = 0; u < 1024;) {
    const l = Math.min(1024 - u, 34 + al() * 54), h = 28 + al() * 24;
    x.fillRect(u, 256 - h, l + 1, h);
    x.fillRect(u - 2, 256 - h - 3, l + 4, 4);
    u += l;
  }
  x.strokeStyle = '#1d0b12'; x.lineCap = 'round';
  for (let i = 0; i < 9; i++) {
    const u = 50 + i * 108 + al() * 40, h = 74 + al() * 34;
    x.lineWidth = 5; x.beginPath(); x.moveTo(u, 256); x.quadraticCurveTo(u + 5, 256 - h / 2, u, 256 - h); x.stroke();
    x.lineWidth = 4;
    for (let k = 0; k < 9; k++) { const a = Math.PI * (k / 8), c = Math.cos(a) * 25; x.beginPath(); x.moveTo(u, 256 - h); x.quadraticCurveTo(u + c * 0.7, 256 - h - Math.sin(a) * 18 - 8, u + c, 256 - h + 13 - Math.sin(a) * 22); x.stroke(); }
  }
});
/** La Sagrada Família : des clochers en fuseau, serrés, ajourés, et la grande croix au milieu. */
const basilique = (): CanvasTexture => toile(1024, 1024, (x) => {
  const g = x.createLinearGradient(0, 60, 0, 1024);
  g.addColorStop(0, '#260d18'); g.addColorStop(1, '#4a1d1f');
  const clocher = (u: number, haut: number, r: number, teinte: string | CanvasGradient, trous: boolean) => {
    const y = (k: number) => 1024 - haut * k, l = (k: number) => r * Math.pow(Math.max(0, 1 - Math.pow(k, 2.3)), 0.75) + 3;
    x.fillStyle = teinte;
    x.beginPath(); x.moveTo(u - l(0), 1024);
    for (let k = 0; k <= 1.0001; k += 0.04) x.lineTo(u - l(k), y(k));
    for (let k = 1; k >= -0.0001; k -= 0.04) x.lineTo(u + l(k), y(k));
    x.fill();
    // Le pinacle : une tige, une boule, une petite croix.
    x.fillRect(u - 4, y(1) - 34, 8, 40); x.beginPath(); x.arc(u, y(1) - 8, 11, 0, 7); x.fill(); x.fillRect(u - 14, y(1) - 34, 28, 7);
    if (!trous) return;
    x.fillStyle = '#c8683a';
    for (let k = 0.45; k < 0.88; k += 0.05) for (const c of [-0.4, 0.4]) x.fillRect(u + c * l(k) - 3, y(k), 6, haut * 0.024);
  };
  // La tour du milieu et sa croix, puis les clochers de derrière, puis la façade.
  clocher(512, 870, 80, '#3a1523', false);
  x.fillStyle = '#ffcf8a'; x.fillRect(503, 64, 18, 92); x.fillRect(476, 92, 72, 18);
  for (const u of [330, 694]) clocher(u, 640, 62, '#3a1523', false);
  for (const [u, h] of [[236, 700], [392, 815], [632, 815], [788, 700]] as const) clocher(u, h, 60, g, true);
  // Trois porches pointus.
  x.fillStyle = g;
  for (const [u, h, r] of [[314, 300, 120], [710, 300, 120], [512, 400, 130]] as const) { x.beginPath(); x.moveTo(u - r, 1024); x.quadraticCurveTo(u - r * 0.5, 1024 - h * 0.6, u, 1024 - h); x.quadraticCurveTo(u + r * 0.5, 1024 - h * 0.6, u + r, 1024); x.fill(); }
  x.fillStyle = '#ffb35c';
  for (const [u, h] of [[314, 130], [710, 130], [512, 190]] as const) { x.beginPath(); x.moveTo(u - 34, 1024); x.quadraticCurveTo(u - 30, 1024 - h * 0.7, u, 1024 - h); x.quadraticCurveTo(u + 30, 1024 - h * 0.7, u + 34, 1024); x.fill(); }
});

export function barcelone(ambiance: Partition['ambiance']): Decor {
  // Le soleil se couche derrière tout le reste : on lit les clochers en ombre.
  const soleil = [lueur({ taille: 46, x: -5, y: 6, z: -32, couleur: 0xd8492a, force: 0.95 }), lueur({ taille: 24, x: -3, y: 5, z: -31.5, couleur: ambiance.ville, force: 1.1 })];
  for (const s of soleil) s.objet.renderOrder = -4;
  return reunir([
    ...soleil,
    horizon(toits(), 1),
    monument(basilique(), { large: 17, haut: 17, x: -6.8, y: 7.2, z: -27, force: 1.1 }),
  ]);
}
