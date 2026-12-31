import { PlaneGeometry, type CanvasTexture } from 'three';
import { des, toile } from '../modeles.ts';
import type { Partition } from '../partition.ts';
import { horizon, lueur, monument, reunir, type Couche, type Decor } from './commun.ts';

/** La veille d'une bataille : un camp au crépuscule, la grande tente du roi, des bannières au vent, et une tour de siège, parce qu'ici c'est la tour qui attaque. */
type Dessin = CanvasRenderingContext2D;
const ROUGE = '#8c2028', SOMBRE = '#74161f', OR = '#e6b65c', BOIS = '#4a3222';

/** Une tente ronde : `u` son milieu, `v` son pied, `l` sa largeur. Elle est éclairée du dedans. */
const tente = (x: Dessin, u: number, v: number, l: number, a: string, b: string, bandes: number, or = false) => {
  const mur = l * 0.42, toit = l * 0.62, haut = v - mur, r = l / 2;
  // Les pans, serrés vers les bords : on la sent ronde.
  const bord = (i: number) => -Math.cos((Math.PI * i) / bandes);
  for (let i = 0; i < bandes; i++) {
    const g = bord(i), d = bord(i + 1);
    x.fillStyle = i % 2 ? a : b;
    x.beginPath(); x.moveTo(u + g * r * 0.88, v); x.lineTo(u + g * r * 0.88, haut); x.lineTo(u + d * r * 0.88, haut); x.lineTo(u + d * r * 0.88, v); x.fill();
    x.beginPath(); x.moveTo(u, haut - toit); x.quadraticCurveTo(u + g * r * 0.36, haut - toit * 0.34, u + g * r, haut); x.lineTo(u + d * r, haut); x.quadraticCurveTo(u + d * r * 0.36, haut - toit * 0.34, u, haut - toit); x.fill();
    // La frise découpée.
    x.beginPath(); x.moveTo(u + g * r, haut - 1); x.lineTo(u + d * r, haut - 1); x.lineTo(u + d * r, haut + l * 0.045); x.lineTo(u + ((g + d) / 2) * r, haut + l * 0.085); x.lineTo(u + g * r, haut + l * 0.045); x.fill();
  }
  if (or) {
    // Des galons d'or : le long du toit, et deux rangs autour du mur.
    x.strokeStyle = OR; x.lineWidth = l * 0.012;
    for (let i = 1; i < bandes; i += 2) { const g = bord(i); x.beginPath(); x.moveTo(u, haut - toit); x.quadraticCurveTo(u + g * r * 0.36, haut - toit * 0.34, u + g * r, haut); x.stroke(); }
    x.fillStyle = OR; x.fillRect(u - r, haut - l * 0.022, l, l * 0.022); x.fillRect(u - r * 0.88, v - l * 0.05, l * 0.88, l * 0.018);
  }
  const ombre = x.createLinearGradient(u - r, 0, u + r, 0);
  ombre.addColorStop(0, '#0a070cd0'); ombre.addColorStop(0.42, '#0a070c10'); ombre.addColorStop(0.7, '#0a070c50'); ombre.addColorStop(1, '#0a070ce0');
  x.save(); x.globalCompositeOperation = 'source-atop'; x.fillStyle = ombre; x.fillRect(u - r, haut - toit, l, toit + mur + 2); x.restore();
  // L'entrée, ses rideaux ouverts, la lampe derrière.
  const feu = x.createRadialGradient(u, v - mur * 0.4, 2, u, v - mur * 0.4, mur);
  feu.addColorStop(0, '#fff0bf'); feu.addColorStop(0.4, '#ffb858'); feu.addColorStop(1, '#a04a1e');
  x.fillStyle = feu; x.beginPath(); x.moveTo(u - l * 0.13, v); x.quadraticCurveTo(u - l * 0.09, haut + mur * 0.5, u, haut + mur * 0.16); x.quadraticCurveTo(u + l * 0.09, haut + mur * 0.5, u + l * 0.13, v); x.fill();
  x.fillStyle = OR; x.fillRect(u - l * 0.008, haut - toit - l * 0.09, l * 0.016, l * 0.1); x.beginPath(); x.arc(u, haut - toit - l * 0.09, l * 0.02, 0, 7); x.fill();
};

/** Des collines, un rang de petites tentes, des lances plantées, des feux ; au-dessus, la dernière clarté. */
const plaine = (): CanvasTexture => toile(1024, 256, (x) => {
  const al = des(61);
  x.clearRect(0, 0, 1024, 256);
  const ciel = x.createLinearGradient(0, 0, 0, 256);
  ciel.addColorStop(0, '#24434f00'); ciel.addColorStop(0.4, '#2c4f5a90'); ciel.addColorStop(0.62, '#6d8078'); ciel.addColorStop(0.74, '#d6a45e'); ciel.addColorStop(1, '#8a4a2c');
  x.fillStyle = ciel; x.fillRect(0, 0, 1024, 256);
  // De longs nuages plats.
  for (let i = 0; i < 9; i++) { x.fillStyle = `rgba(28,38,46,${0.22 + al() * 0.25})`; x.beginPath(); x.ellipse(130 + al() * 764, 92 + al() * 72, 60 + al() * 62, 3 + al() * 5, 0, 0, 7); x.fill(); }
  for (const [c, y, a, n] of [['#3a3f42', 186, 13, 2], ['#22201f', 207, 8, 3]] as const) { x.fillStyle = c; x.beginPath(); x.moveTo(0, 256); for (let u = 0; u <= 1024; u += 8) x.lineTo(u, y - a * Math.sin((u / 1024) * Math.PI * 2 * n) - a * 0.4 * Math.cos((u / 1024) * Math.PI * 2 * (n + 3))); x.lineTo(1024, 256); x.fill(); }
  // Les lances, en faisceaux.
  x.strokeStyle = '#17120f'; x.lineWidth = 1.6;
  for (let k = 0; k < 9; k++) { const u = 40 + k * 112 + al() * 40; for (let i = -3; i <= 3; i++) { x.beginPath(); x.moveTo(u + i * 3, 232); x.lineTo(u - i * 4, 172 - al() * 8); x.stroke(); } }
  for (let k = 0; k < 13; k++) {
    const u = 38 + k * 77 + al() * 22, l = 32 + al() * 20, v = 236 + al() * 6;
    x.fillStyle = k % 3 ? '#4d3f35' : '#5a2a28'; x.beginPath(); x.moveTo(u - l / 2, v); x.lineTo(u, v - l * 0.85); x.lineTo(u + l / 2, v); x.fill();
    x.fillStyle = '#ffb45a'; x.beginPath(); x.moveTo(u - l * 0.09, v); x.lineTo(u, v - l * 0.4); x.lineTo(u + l * 0.09, v); x.fill();
  }
  x.fillStyle = '#17130f'; x.fillRect(0, 236, 1024, 20);
});

/** La tour de siège : quatre étages de madriers sur des roues, des créneaux, et le pont qui va s'abattre. */
const siege = (): CanvasTexture => toile(512, 1024, (x) => {
  const al = des(43), bord = (v: number) => 96 + ((v - 190) / 740) * 56;
  x.clearRect(0, 0, 512, 1024);
  const M = 262;
  const g = x.createLinearGradient(M - 150, 0, M + 150, 0);
  g.addColorStop(0, '#2a1b14'); g.addColorStop(0.55, '#7a5434'); g.addColorStop(1, '#50351f');
  x.fillStyle = g; x.beginPath(); x.moveTo(M - bord(190), 190); x.lineTo(M + bord(190), 190); x.lineTo(M + bord(930), 930); x.lineTo(M - bord(930), 930); x.fill();
  // Les planches, une à une.
  x.save(); x.clip();
  for (let v = 194; v < 930; v += 23) { x.fillStyle = al() < 0.5 ? '#0000002c' : '#ffcf8f12'; x.fillRect(80, v, 370, 21); x.fillStyle = '#120b0890'; x.fillRect(80, v + 21, 370, 2.5); }
  x.restore();
  // Les étages : une poutre, des croix de bois, une meurtrière allumée.
  const etages = [190, 366, 548, 738, 930];
  x.lineCap = 'round';
  etages.forEach((v, i) => {
    const b = bord(v) + 12;
    x.fillStyle = '#8d6440'; x.fillRect(M - b, v - 9, 2 * b, 18); x.fillStyle = '#00000055'; x.fillRect(M - b, v + 5, 2 * b, 5);
    const w = etages[i + 1]; if (!w) return;
    x.strokeStyle = BOIS; x.lineWidth = 13;
    for (const s of [-1, 1]) { x.beginPath(); x.moveTo(M + s * (bord(v) - 6), v + 14); x.lineTo(M + s * 40, w - 14); x.stroke(); x.beginPath(); x.moveTo(M + s * 40, v + 14); x.lineTo(M + s * (bord(w) - 6), w - 14); x.stroke(); }
    if (i) { x.fillStyle = '#1b100b'; x.fillRect(M - 24, v + 52, 48, 84); x.fillStyle = '#ffb95e'; x.fillRect(M - 15, v + 60, 30, 72); }
  });
  // Le pont levé, tenu par ses cordes, et la salle du haut.
  x.fillStyle = '#ffb95e'; x.fillRect(M - 58, 224, 116, 120); x.fillStyle = '#6a4629'; x.beginPath(); x.moveTo(M - 58, 346); x.lineTo(M + 58, 346); x.lineTo(M + 72, 262); x.lineTo(M - 72, 262); x.fill();
  for (let k = -2; k <= 2; k++) { x.fillStyle = '#2a1a10'; x.fillRect(M + k * 25 - 1.5, 264, 3, 80); }
  // Les créneaux, comme sur la pièce.
  x.fillStyle = '#6d4a2d'; x.fillRect(M - 122, 150, 244, 40); for (let k = 0; k < 4; k++) x.fillRect(M - 122 + k * 65, 104, 49, 50);
  x.fillStyle = '#9a7048'; for (let k = 0; k < 4; k++) x.fillRect(M - 122 + k * 65, 104, 49, 7);
  for (const s of [-1, 1]) {
    const u = M + s * 108; x.fillStyle = '#1c120d'; x.beginPath(); x.arc(u, 946, 62, 0, 7); x.fill(); x.strokeStyle = '#7a5434'; x.lineWidth = 11; x.beginPath(); x.arc(u, 946, 54, 0, 7); x.stroke(); x.lineWidth = 8;
    for (let k = 0; k < 4; k++) { const a = (k * Math.PI) / 4 + 0.2; x.beginPath(); x.moveTo(u - 52 * Math.cos(a), 946 - 52 * Math.sin(a)); x.lineTo(u + 52 * Math.cos(a), 946 + 52 * Math.sin(a)); x.stroke(); }
    x.fillStyle = OR; x.beginPath(); x.arc(u, 946, 11, 0, 7); x.fill();
  }
});

const pavillon = (): CanvasTexture => toile(1024, 768, (x) => {
  x.clearRect(0, 0, 1024, 768);
  tente(x, 210, 764, 300, '#4f5d63', '#8f8a78', 9);
  tente(x, 850, 764, 270, '#4f5d63', '#8f8a78', 9);
  tente(x, 530, 764, 610, ROUGE, SOMBRE, 12, true);
});

/** Une bannière à deux pointes : `tour` ou couronne, cousue en or. */
const drap = (fond: string, tour: boolean): CanvasTexture => toile(512, 256, (x) => {
  x.clearRect(0, 0, 512, 256);
  x.beginPath(); x.moveTo(0, 6); x.lineTo(508, 26); x.lineTo(400, 128); x.lineTo(508, 230); x.lineTo(0, 250); x.closePath();
  x.fillStyle = fond; x.fill(); x.lineWidth = 12; x.strokeStyle = OR; x.stroke();
  x.fillStyle = OR;
  if (tour) { x.fillRect(136, 104, 112, 84); x.fillRect(104, 186, 176, 28); x.fillRect(108, 74, 168, 34); for (let k = 0; k < 3; k++) x.fillRect(108 + k * 64, 40, 40, 36); } else {
    x.beginPath(); x.moveTo(100, 190); x.lineTo(84, 76); x.lineTo(134, 128); x.lineTo(172, 56); x.lineTo(210, 128); x.lineTo(260, 76); x.lineTo(244, 190); x.fill();
  }
});
const mat = (): CanvasTexture => toile(32, 512, (x) => { x.clearRect(0, 0, 32, 512); x.fillStyle = '#5d4029'; x.fillRect(12, 20, 8, 492); x.fillStyle = OR; x.beginPath(); x.moveTo(16, 0); x.lineTo(25, 22); x.lineTo(7, 22); x.fill(); });

/** Le drap ondule : libre au bout, tenu à la hampe. */
const banniere = (o: { x: number; z: number; haut: number; large: number; fond: string; tour: boolean; phase: number }): Couche[] => {
  const h = o.large / 2, c = monument(drap(o.fond, o.tour), { large: o.large, haut: h, x: o.x, y: o.haut - h * 0.62, z: o.z, force: 0.9 });
  c.objet.geometry.dispose();
  const geo = new PlaneGeometry(o.large, h, 18, 1); geo.translate(o.large / 2, 0, 0);
  c.objet.geometry = geo; c.objet.renderOrder = -1.5;
  const p = geo.attributes.position!, x0 = Float32Array.from(p.array);
  return [
    monument(mat(), { large: o.haut / 16, haut: o.haut + 1, x: o.x, y: o.haut / 2 - 0.5, z: o.z, force: 0.8 }),
    { ...c, eclairer: (f, t) => {
      c.eclairer(f, t);
      for (let i = 0; i < p.count; i++) { const u = x0[i * 3]! / o.large; p.setXYZ(i, x0[i * 3]! * (1 - 0.05 * u), x0[i * 3 + 1]! + h * u * (0.17 * Math.sin(u * 7 - t * 3.1 + o.phase) - 0.12 * u), 0); }
      p.needsUpdate = true;
    } },
  ];
};

export function camp(ambiance: Partition['ambiance']): Decor {
  const feu = (x: number, y: number, z: number, taille: number, force = 0.8) => lueur({ taille, x, y, z, couleur: ambiance.ville, force, vit: 1 });
  return reunir([
    horizon(plaine(), 0.5, 15),
    monument(siege(), { large: 7.6, haut: 15.2, x: -9.6, y: 6.7, z: -27, force: 0.95 }),
    monument(pavillon(), { large: 13.5, haut: 10.1, x: 8.8, y: 4.4, z: -26.5, force: 0.8 }),
    ...banniere({ x: -15.8, z: -24, haut: 10.5, large: 5, fond: '#8f1f27', tour: false, phase: 0 }),
    ...banniere({ x: -4.4, z: -25, haut: 8.4, large: 4.4, fond: '#8f1f27', tour: true, phase: 2 }),
    ...banniere({ x: 15.6, z: -24, haut: 11, large: 5, fond: '#8f1f27', tour: false, phase: 4 }),
    feu(-13.6, 2.4, -25, 5), feu(-5.6, 2.2, -25, 4.4), feu(3.4, 1.9, -25, 4), feu(9, 1.8, -25.5, 6.5, 0.6), feu(14.4, 2.2, -25, 4.6),
  ]);
}
