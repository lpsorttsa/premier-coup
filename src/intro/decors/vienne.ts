import { Quaternion, Vector3, type CanvasTexture } from 'three';
import { des, toile } from '../modeles.ts';
import type { Partition } from '../partition.ts';
import { horizon, lueur, monument, reunir, type Couche, type Decor } from './commun.ts';

/** Vienne la nuit : des palais bas, des coupoles, des fenêtres allumées. */
const palais = (): CanvasTexture => toile(1024, 256, (x) => {
  const al = des(61);
  x.clearRect(0, 0, 1024, 256);
  for (const [teinte, base, var_, allume] of [['#2b2656', 50, 30, 0], ['#15122f', 28, 24, 0.4]] as const) {
    for (let u = 0; u < 1024;) {
      const l = Math.min(1024 - u, 52 + al() * 66), h = base + al() * var_;
      x.fillStyle = teinte;
      x.fillRect(u, 256 - h, l + 1, h);
      // Un toit à pans coupés, ou une coupole et sa lanterne.
      if (al() > 0.72 && l > 60) {
        const c = u + l / 2;
        x.fillRect(c - 17, 256 - h - 12, 34, 13);
        x.beginPath(); x.ellipse(c, 256 - h - 11, 17, 21, 0, Math.PI, 0); x.fill();
        x.fillRect(c - 3, 256 - h - 42, 6, 14); x.fillRect(c - 1, 256 - h - 52, 2, 12);
      } else { x.beginPath(); x.moveTo(u, 256 - h + 1); x.lineTo(u + 8, 256 - h - 12); x.lineTo(u + l - 8, 256 - h - 12); x.lineTo(u + l, 256 - h + 1); x.fill(); }
      if (allume) {
        x.fillStyle = '#ffcf7a';
        for (let i = u + 9; i < u + l - 8; i += 11) for (let j = 256 - h + 8; j < 244; j += 13) if (al() < allume) x.fillRect(i, j, 3.5, 6);
      }
      u += l;
    }
  }
});
/** La cathédrale Saint-Étienne, petite et loin : une seule grande flèche, un toit très raide. */
const cathedrale = (): CanvasTexture => toile(512, 768, (x) => {
  x.fillStyle = '#352e68';
  x.beginPath(); x.moveTo(196, 470); x.lineTo(226, 330); x.lineTo(470, 330); x.lineTo(500, 470); x.fill();
  x.fillRect(196, 468, 304, 300);
  // Les chevrons du toit.
  x.save(); x.beginPath(); x.moveTo(196, 470); x.lineTo(226, 330); x.lineTo(470, 330); x.lineTo(500, 470); x.clip();
  x.strokeStyle = '#8f7a63'; x.lineWidth = 7;
  for (let v = 350; v < 520; v += 34) { x.beginPath(); for (let u = 190, i = 0; u <= 510; u += 26, i++) x.lineTo(u, v + (i % 2 ? 0 : -22)); x.stroke(); }
  x.restore();
  // La flèche, étage par étage.
  x.fillStyle = '#413a7a';
  x.fillRect(92, 420, 104, 348); x.fillRect(104, 300, 80, 122);
  x.beginPath(); x.moveTo(108, 302); x.lineTo(144, 24); x.lineTo(180, 302); x.fill();
  for (const [u, v, h] of [[92, 420, 70], [196, 420, 70], [104, 302, 62], [184, 302, 62], [144, 420, 40]] as const) { x.beginPath(); x.moveTo(u - 10, v + 8); x.lineTo(u, v - h); x.lineTo(u + 10, v + 8); x.fill(); }
  x.fillStyle = '#ffce80';
  for (const [u, v, l, h] of [[126, 330, 10, 56], [150, 330, 10, 56], [130, 470, 30, 90], [246, 540, 20, 110], [306, 540, 20, 110], [366, 540, 20, 110], [426, 540, 20, 110]] as const) { x.beginPath(); x.moveTo(u, v + h); x.lineTo(u, v + l); x.lineTo(u + l / 2, v); x.lineTo(u + l, v + l); x.lineTo(u + l, v + h); x.fill(); }
});
/** La grande roue du Prater (1897) : quinze cabines rouges, des rayons fins, un feston d'ampoules. */
const CABINES = 15;
const roue = (): CanvasTexture => toile(1024, 1024, (x) => {
  x.translate(512, 512);
  const rond = (r: number, l: number, c: string) => { x.strokeStyle = c; x.lineWidth = l; x.beginPath(); x.arc(0, 0, r, 0, 7); x.stroke(); };
  x.strokeStyle = '#a58a6c'; x.lineWidth = 2.5;
  for (let i = 0; i < CABINES * 2; i++) { const a = (i / CABINES) * Math.PI; x.beginPath(); x.moveTo(Math.cos(a + 0.5) * 34, Math.sin(a + 0.5) * 34); x.lineTo(Math.cos(a) * 424, Math.sin(a) * 424); x.stroke(); }
  rond(426, 11, '#d9b27a'); rond(388, 6, '#b08c62'); rond(210, 3, '#8d745c');
  // Les croisillons entre les deux cercles.
  x.strokeStyle = '#a58a6c'; x.lineWidth = 3; x.beginPath();
  for (let i = 0; i <= CABINES * 6; i++) { const a = (i / CABINES / 3) * Math.PI, r = i % 2 ? 388 : 426; x.lineTo(Math.cos(a) * r, Math.sin(a) * r); }
  x.stroke();
  x.fillStyle = '#d9b27a'; x.beginPath(); x.arc(0, 0, 38, 0, 7); x.fill();
  x.fillStyle = '#fff0c4';
  for (let i = 0; i < CABINES * 4; i++) { const a = (i / CABINES / 2) * Math.PI; x.beginPath(); x.arc(Math.cos(a) * 426, Math.sin(a) * 426, 5, 0, 7); x.fill(); }
  for (let i = 0; i < CABINES; i++) {
    x.save(); x.rotate(((i + 0.5) / CABINES) * 2 * Math.PI); x.translate(0, -462);
    x.fillStyle = '#b3352f'; x.fillRect(-35, -25, 70, 50); x.fillStyle = '#7d2023'; x.fillRect(-40, -31, 80, 9);
    x.fillStyle = '#ffd98c'; for (const u of [-27, -8, 11]) x.fillRect(u, -14, 16, 21);
    x.restore();
  }
});
/** Les pieds de la roue, en A, qui montent jusqu'au moyeu. */
const pieds = (): CanvasTexture => toile(512, 512, (x) => {
  x.lineCap = 'round';
  for (const [u, l, c] of [[150, 15, '#6d5b66'], [90, 21, '#c49f70']] as const) {
    x.strokeStyle = c; x.lineWidth = l; x.beginPath(); x.moveTo(256 - u, 512); x.lineTo(256, 22); x.lineTo(256 + u, 512); x.stroke();
  }
  x.lineWidth = 9; for (const v of [200, 350]) { const d = (90 * (v - 22)) / 490; x.beginPath(); x.moveTo(256 - d, v); x.lineTo(256 + d, v); x.stroke(); }
  // La salle d'embarquement.
  x.fillStyle = '#3a2a40'; x.fillRect(60, 446, 392, 66); x.fillStyle = '#ffcf7a'; for (let i = 0; i < 11; i++) x.fillRect(78 + i * 33, 466, 17, 30);
});
/** La roue tourne : un tour en cinq minutes environ. */
const tourner = (c: Couche): Couche => {
  const pose: Quaternion = c.objet.quaternion.clone(), axe = new Vector3(0, 0, 1), q = new Quaternion();
  return { ...c, eclairer: (f, t) => { c.eclairer(f, t); c.objet.quaternion.copy(pose).multiply(q.setFromAxisAngle(axe, -t * 0.02)); } };
};

export function vienne(ambiance: Partition['ambiance']): Decor {
  const X = -5.5, Y = 10.2, halo = lueur({ taille: 34, x: X, y: Y - 1, z: -29, couleur: 0xb06a3a, force: 0.4 });
  halo.objet.renderOrder = -2.5;
  const r = tourner(monument(roue(), { large: 21, haut: 21, x: X, y: Y, z: -27, force: 1.15 }));
  const p = monument(pieds(), { large: 12.4, haut: 12.4, x: X, y: Y - 5.5, z: -26.8, force: 1 });
  p.objet.renderOrder = -1.5;
  return reunir([
    horizon(palais(), 0.95),
    monument(cathedrale(), { large: 7, haut: 10.5, x: 10, y: 4.1, z: -30, force: 0.8 }),
    halo, r, p,
    lueur({ taille: 8, x: X, y: 0.6, z: -26.6, couleur: ambiance.ville, force: 0.5 }),
  ]);
}
