import type { CanvasTexture } from 'three';
import { toile } from '../modeles.ts';
import type { Partition } from '../partition.ts';
import { horizon, lueur, monument, reunir, type Decor } from './commun.ts';

/** Une salle de palais, la nuit : colonnes dorées, hautes fenêtres sur le ciel bleu, rideaux rouges. */
const salle = (): CanvasTexture => toile(2048, 512, (x) => {
  x.clearRect(0, 0, 2048, 512);
  const mur = x.createLinearGradient(0, 0, 0, 512);
  mur.addColorStop(0, '#1c123000'); mur.addColorStop(0.16, '#1c1230'); mur.addColorStop(1, '#3a2130');
  x.fillStyle = mur; x.fillRect(0, 0, 2048, 512);
  const or = (u: number, l: number) => { const g = x.createLinearGradient(u, 0, u + l, 0); g.addColorStop(0, '#4a2f22'); g.addColorStop(0.35, '#d9a658'); g.addColorStop(0.6, '#a87438'); g.addColorStop(1, '#3a2420'); return g; };
  for (let i = 0; i < 8; i++) {
    const m = i * 256 + 128;
    // La fenêtre : une arche, le clair de lune, les carreaux.
    const arche = (r: number, haut: number) => { x.beginPath(); x.moveTo(m - r, 440); x.lineTo(m - r, haut + r); x.arc(m, haut + r, r, Math.PI, 0); x.lineTo(m + r, 440); x.closePath(); x.fill(); };
    x.fillStyle = '#b98544'; arche(66, 92);
    const nuit = x.createLinearGradient(0, 100, 0, 440);
    nuit.addColorStop(0, '#1b2f78'); nuit.addColorStop(0.6, '#4a72c8'); nuit.addColorStop(1, '#8fb0ea');
    x.fillStyle = nuit; arche(58, 100);
    x.fillStyle = '#2a1c30';
    x.fillRect(m - 3, 100, 6, 340); for (const y of [158, 228, 298, 368]) x.fillRect(m - 58, y, 116, 5);
    // Les rideaux, retenus de chaque côté.
    for (const s of [-1, 1]) {
      const g = x.createLinearGradient(m + s * 72, 0, m + s * 26, 0); g.addColorStop(0, '#6d1526'); g.addColorStop(1, '#b32a3c');
      x.fillStyle = g; x.beginPath(); x.moveTo(m + s * 74, 96); x.lineTo(m + s * 8, 96); x.quadraticCurveTo(m + s * 22, 250, m + s * 58, 300); x.lineTo(m + s * 46, 440); x.lineTo(m + s * 74, 440); x.fill();
    }
    // La colonne, à cheval sur les deux bords du dessin.
    for (const u of i ? [i * 256] : [0, 2048]) {
      x.fillStyle = or(u - 20, 40); x.fillRect(u - 20, 92, 40, 370);
      x.fillStyle = or(u - 32, 64); x.fillRect(u - 32, 74, 64, 20); x.fillRect(u - 28, 440, 56, 40);
    }
  }
  x.fillStyle = '#c08c48'; x.fillRect(0, 60, 2048, 12); x.fillRect(0, 474, 2048, 6);
  x.fillStyle = '#6e4a2c'; x.fillRect(0, 40, 2048, 8);
});

const couronne = (x: CanvasRenderingContext2D, u: number, y: number, l: number, teinte: string | CanvasGradient) => {
  const h = l * 0.62;
  x.fillStyle = teinte;
  x.beginPath(); x.moveTo(u - l * 0.42, y);
  for (let i = 0; i < 5; i++) { const c = u + (i - 2) * l * 0.25; x.lineTo(c - (i ? 0 : l * 0.04), y - h * (i === 2 ? 1 : 0.84)); if (i < 4) x.lineTo(c + l * 0.125, y - h * 0.42); }
  x.lineTo(u + l * 0.42, y); x.fill();
  for (let i = 0; i < 5; i++) { x.beginPath(); x.arc(u + (i - 2) * l * 0.25, y - h * (i === 2 ? 1.03 : 0.87), l * 0.05, 0, 7); x.fill(); }
  x.fillRect(u - l * 0.45, y - 2, l * 0.9, h * 0.2);
};
/** Le trône : trois marches, un haut dossier rouge, et une couronne géante qui tient le dais. */
const trone = (): CanvasTexture => toile(1024, 1024, (x) => {
  const or = x.createLinearGradient(200, 0, 824, 0);
  or.addColorStop(0, '#b9803c'); or.addColorStop(0.5, '#ffe09a'); or.addColorStop(1, '#b9803c');
  // Le fond du dais, puis ses deux pans.
  x.fillStyle = '#3c0c1c'; x.beginPath(); x.moveTo(512, 210); x.lineTo(800, 330); x.lineTo(800, 900); x.lineTo(224, 900); x.lineTo(224, 330); x.fill();
  for (const s of [-1, 1]) {
    const g = x.createLinearGradient(512 + s * 380, 0, 512 + s * 150, 0);
    g.addColorStop(0, '#7a1426'); g.addColorStop(0.35, '#d23a4c'); g.addColorStop(0.6, '#8c1a2c'); g.addColorStop(1, '#c42f42');
    x.fillStyle = g; x.beginPath(); x.moveTo(512, 190); x.quadraticCurveTo(512 + s * 270, 250, 512 + s * 330, 420); x.lineTo(512 + s * 390, 920); x.lineTo(512 + s * 262, 920); x.quadraticCurveTo(512 + s * 280, 560, 512 + s * 190, 440); x.quadraticCurveTo(512 + s * 110, 340, 512, 320); x.fill();
    x.strokeStyle = '#ffd27a'; x.lineWidth = 8; x.beginPath(); x.moveTo(512 + s * 262, 920); x.quadraticCurveTo(512 + s * 280, 560, 512 + s * 190, 440); x.quadraticCurveTo(512 + s * 110, 340, 512, 320); x.stroke();
  }
  couronne(x, 512, 196, 260, or);
  // Le trône.
  x.fillStyle = or;
  x.beginPath(); x.moveTo(400, 880); x.lineTo(392, 520); x.quadraticCurveTo(512, 410, 632, 520); x.lineTo(624, 880); x.fill();
  x.fillRect(352, 690, 60, 26); x.fillRect(612, 690, 60, 26); x.fillRect(362, 710, 28, 180); x.fillRect(634, 710, 28, 180);
  for (const u of [392, 632]) { x.beginPath(); x.arc(u, 508, 20, 0, 7); x.fill(); }
  couronne(x, 512, 452, 96, or);
  x.fillStyle = '#a81f34'; x.beginPath(); x.moveTo(430, 740); x.lineTo(422, 546); x.quadraticCurveTo(512, 466, 602, 546); x.lineTo(594, 740); x.fill();
  x.fillStyle = '#d8384c'; x.fillRect(400, 742, 224, 52);
  // Les marches, et le tapis.
  for (const [i, l] of [250, 330, 410].entries()) { x.fillStyle = ['#8d6a52', '#74543f', '#5a3f34'][i]!; x.fillRect(512 - l, 884 + i * 46, 2 * l, 47); x.fillStyle = '#d9a658'; x.fillRect(512 - l, 884 + i * 46, 2 * l, 6); }
  x.fillStyle = '#b3263a'; x.beginPath(); x.moveTo(430, 884); x.lineTo(594, 884); x.lineTo(640, 1024); x.lineTo(384, 1024); x.fill();
});
/** Un lustre : deux couronnes de bougies, des perles de cristal. */
const lustre = (): CanvasTexture => toile(1024, 1024, (x) => {
  x.strokeStyle = '#d9a658'; x.fillStyle = '#e9bd6c'; x.lineWidth = 9;
  x.fillRect(506, 0, 12, 420); x.beginPath(); x.ellipse(512, 420, 26, 54, 0, 0, 7); x.fill(); x.beginPath(); x.arc(512, 760, 34, 0, 7); x.fill(); x.fillRect(503, 420, 18, 340);
  for (const [r, y, n] of [[230, 430, 5], [420, 640, 9]] as const) {
    x.beginPath(); x.ellipse(512, y, r, r * 0.13, 0, 0, 7); x.stroke();
    for (let i = 0; i < n; i++) {
      const u = 512 + r * Math.sin(((i / (n - 1)) * 2 - 1) * 1.5);
      x.lineWidth = 6; x.beginPath(); x.moveTo(512, y + 100); x.quadraticCurveTo((512 + u) / 2, y + 120, u, y); x.stroke();
      x.fillStyle = '#fff3da'; x.fillRect(u - 7, y - 62, 14, 60);
      x.fillStyle = '#ffd98a'; x.beginPath(); x.ellipse(u, y - 84, 11, 25, 0, 0, 7); x.fill();
      x.fillStyle = '#cfe0ff'; for (let k = 0; k < 4; k++) { x.beginPath(); x.arc(u, y + 22 + k * 17, 6 - k, 0, 7); x.fill(); }
      x.fillStyle = '#e9bd6c';
    }
  }
});

export function palais(ambiance: Partition['ambiance']): Decor {
  return reunir([
    horizon(salle(), 0.62, 17.5),
    monument(trone(), { large: 16, haut: 16, x: -6.6, y: 6.8, z: -27, force: 1.05 }),
    monument(lustre(), { large: 9.5, haut: 9.5, x: 7.6, y: 11.6, z: -24, force: 1.25 }),
    lueur({ taille: 15, x: 7.6, y: 11, z: -23.6, couleur: ambiance.ville, force: 0.5, vit: 0.4 }),
    lueur({ taille: 13, x: -6.6, y: 5, z: -26.5, couleur: ambiance.ville, force: 0.28, vit: 0.3 }),
  ]);
}
