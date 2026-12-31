import { AdditiveBlending, type CanvasTexture, type MeshBasicMaterial } from 'three';
import { des, toile } from '../modeles.ts';
import type { Partition } from '../partition.ts';
import { horizon, lueur, monument, reunir, type Couche, type Decor } from './commun.ts';

/** Un fjord de Norvège la nuit : montagnes enneigées, un village au bord de l'eau, un bateau, une aurore qui respire. */
const montagnes = (): CanvasTexture => toile(1024, 256, (x) => {
  const al = des(63);
  x.clearRect(0, 0, 1024, 256);
  // Des sommets pointus : des dents de scie de plusieurs tailles, qui se rejoignent aux bords.
  const dent = (u: number, n: number, k: number) => { const p = ((u / 1024) * n + k) % 1; return 1 - Math.abs(2 * p - 1); };
  for (const [i, [teinte, neige, base, creux]] of ([['#1d3a50', '#9fc6d8', 66, 104], ['#10222f', '#54788c', 40, 52]] as const).entries()) {
    const crete = (u: number) => 256 - base - creux * (dent(u, 3 + i, 0.2 + i * 0.3) ** 1.3 * 0.62 + dent(u, 8 + i * 3, 0.45) * 0.24 + dent(u, 21, 0.1) * 0.1);
    x.save();
    x.beginPath(); x.moveTo(0, 256); for (let u = 0; u <= 1024; u += 3) x.lineTo(u, crete(u)); x.lineTo(1024, 256); x.closePath();
    x.fillStyle = teinte; x.fill(); x.clip();
    // La neige tient en haut, coupée en langues par les ravins ; un versant reste dans l'ombre.
    for (let u = 0; u < 1024; u += 5) {
      const v = crete(u), haut = 256 - base - v, pente = crete(u + 6) - crete(u - 6), l = Math.max(0, haut - creux * 0.28) * (0.45 + al() * 0.55);
      if (l < 3) continue;
      const g = x.createLinearGradient(0, v, 0, v + l);
      g.addColorStop(0, neige + (pente > 0 ? 'd0' : '58')); g.addColorStop(1, neige + '00');
      x.fillStyle = g; x.beginPath(); x.moveTo(u - 3, v - 2); x.lineTo(u + 6, v - 2); x.lineTo(u + 4 + al() * 5, v + l); x.lineTo(u, v + l * 0.8); x.fill();
    }
    x.restore();
  }
  // L'eau, et le reflet froid du ciel : des traits couchés, plus serrés au loin.
  x.fillStyle = '#0a1a26'; x.fillRect(0, 222, 1024, 34);
  for (let i = 0; i < 80; i++) { const v = 223 + al() ** 1.6 * 32; x.fillStyle = `rgba(130,200,210,${0.05 + al() * 0.14})`; const l = 14 + al() * 50; x.fillRect(al() * (1024 - l), v, l, 1.2); }
  // Le village : des maisons de bois sur pilotis, leurs fenêtres et leur traînée dans l'eau.
  for (const [debut, n] of [[150, 7], [640, 9]] as const) for (let k = 0, u = debut; k < n; k++) {
    const l = 13 + al() * 8, h = 9 + al() * 5, v = 222 - (k % 3 === 1 ? 5 : 0);
    x.fillStyle = al() < 0.7 ? '#5a2420' : '#6d5a3a'; x.fillRect(u, v - h, l, h);
    x.fillStyle = '#16242e'; x.beginPath(); x.moveTo(u - 2, v - h); x.lineTo(u + l / 2, v - h - 8); x.lineTo(u + l + 2, v - h); x.fill();
    if (al() < 0.8) { x.fillStyle = '#ffcb80'; x.fillRect(u + l * 0.3, v - h * 0.7, 3.2, 3.6); x.fillStyle = '#ffb45e38'; x.fillRect(u + l * 0.3, 223, 3.2, 14); }
    u += l + 3 + al() * 10;
  }
});
/** Un bateau viking à l'ancre : la proue relevée, la voile rayée, les boucliers sur le bord. */
const bateau = (): CanvasTexture => toile(1024, 768, (x) => {
  x.clearRect(0, 0, 1024, 768);
  const bois = x.createLinearGradient(0, 520, 0, 690);
  bois.addColorStop(0, '#7a5638'); bois.addColorStop(1, '#22180f');
  // Le mât, la vergue, les cordages.
  x.strokeStyle = '#4a3a2c'; x.lineWidth = 3;
  for (const u of [170, 860]) { x.beginPath(); x.moveTo(512, 96); x.lineTo(u, 560); x.stroke(); }
  x.fillStyle = '#5a4230'; x.fillRect(505, 84, 14, 480); x.fillRect(282, 150, 460, 11);
  // La voile, gonflée, rayée de rouge et de crème.
  const voile = () => { x.beginPath(); x.moveTo(296, 160); x.lineTo(728, 160); x.quadraticCurveTo(776, 310, 738, 460); x.quadraticCurveTo(512, 500, 286, 460); x.quadraticCurveTo(326, 310, 296, 160); x.closePath(); };
  x.save(); voile(); x.clip();
  x.fillStyle = '#b9ab90'; x.fillRect(260, 150, 540, 360);
  x.fillStyle = '#7e2a24'; for (let i = 0; i < 5; i++) x.fillRect(282 + i * 100, 150, 50, 360);
  const om = x.createLinearGradient(280, 0, 780, 0);
  om.addColorStop(0, '#06101ab0'); om.addColorStop(0.45, '#06101a30'); om.addColorStop(1, '#06101a90');
  x.fillStyle = om; x.fillRect(260, 150, 540, 360); x.restore();
  // La coque : deux bouts qui remontent, une tête de dragon à la proue.
  x.fillStyle = bois;
  x.beginPath(); x.moveTo(150, 372); x.quadraticCurveTo(150, 540, 300, 566); x.quadraticCurveTo(512, 592, 740, 566); x.quadraticCurveTo(880, 540, 884, 340);
  x.lineTo(908, 340); x.quadraticCurveTo(920, 620, 742, 676); x.lineTo(286, 676); x.quadraticCurveTo(118, 620, 128, 372); x.fill();
  x.beginPath(); x.moveTo(882, 352); x.quadraticCurveTo(872, 300, 910, 288); x.lineTo(966, 306); x.lineTo(960, 320); x.lineTo(926, 322); x.lineTo(952, 336); x.lineTo(908, 348); x.fill();
  x.beginPath(); x.arc(150, 366, 22, 0, 7); x.fill();
  x.strokeStyle = '#140d08a0'; x.lineWidth = 3;
  for (const v of [606, 634]) { x.beginPath(); x.moveTo(190, v - 24); x.quadraticCurveTo(512, v + 26, 846, v - 24); x.stroke(); }
  // Les boucliers.
  for (let i = 0; i < 9; i++) {
    const u = 288 + i * 56, v = 572 + 9 * Math.sin((Math.PI * i) / 8);
    x.fillStyle = i % 2 ? '#8e3128' : '#b59a58'; x.beginPath(); x.arc(u, v, 24, 0, 7); x.fill();
    x.fillStyle = '#d8c28c'; x.beginPath(); x.arc(u, v, 6, 0, 7); x.fill();
  }
  // Son reflet dans l'eau.
  const r = x.createLinearGradient(0, 676, 0, 768);
  r.addColorStop(0, '#1c2c34d0'); r.addColorStop(1, '#1c2c3400');
  x.fillStyle = r; x.beginPath(); x.moveTo(230, 676); x.lineTo(800, 676); x.lineTo(740, 768); x.lineTo(300, 768); x.fill();
});
/** L'aurore : des rideaux verts, un peu de violet en haut, sur du noir (la couche s'ajoute au ciel). */
const aurore = (graine: number): CanvasTexture => toile(1024, 512, (x) => {
  const al = des(graine);
  x.fillStyle = '#000'; x.fillRect(0, 0, 1024, 512); x.globalCompositeOperation = 'lighter';
  const f = [al() * 6, al() * 6, al() * 6];
  for (let u = 0; u < 1024; u += 4) {
    const k = u / 1024, bord = Math.sin(Math.PI * k) ** 1.4;
    const bas = 390 - 90 * Math.sin(k * 5 + f[0]!) - 34 * Math.sin(k * 13 + f[1]!), h = 150 + 110 * (0.5 + 0.5 * Math.sin(k * 21 + f[2]!)) + al() * 40;
    const a = bord * (0.5 + 0.35 * Math.sin(k * 34 + f[1]!) + 0.15 * al()), g = x.createLinearGradient(0, bas - h, 0, bas + 26);
    g.addColorStop(0, 'rgba(70,40,120,0)'); g.addColorStop(0.35, `rgba(62,66,140,${0.3 * a})`); g.addColorStop(0.78, `rgba(50,190,140,${0.62 * a})`); g.addColorStop(0.92, `rgba(130,240,190,${0.7 * a})`); g.addColorStop(1, 'rgba(40,160,120,0)');
    x.fillStyle = g; x.fillRect(u, bas - h, 5, h + 26);
  }
});

const rang = (c: Couche, r: number): Couche => { c.objet.renderOrder = r; return c; };
/** Un rideau s'ajoute au ciel, ondule et respire. */
const rideau = (c: Couche, k: number): Couche => {
  (c.objet.material as MeshBasicMaterial).blending = AdditiveBlending;
  const x0 = c.objet.position.x;
  return rang({ ...c, eclairer: (f, t) => { c.eclairer(f * (0.82 + 0.18 * Math.sin(t * 0.5 + k)), t); c.objet.position.x = x0 + 0.8 * Math.sin(t * 0.16 + k); c.objet.scale.y = 1 + 0.06 * Math.sin(t * 0.37 + k * 2); } }, -3.5 + k * 0.01);
};

export function fjord(ambiance: Partition['ambiance']): Decor {
  const roule = monument(bateau(), { large: 11, haut: 8.25, x: -8.6, y: 3.05, z: -26, force: 1 });
  return reunir([
    rideau(monument(aurore(9), { large: 46, haut: 17, x: 5, y: 12, z: -31, force: 0.5 }), 0),
    rideau(monument(aurore(24), { large: 34, haut: 13, x: -13, y: 13, z: -30, force: 0.36 }), 2),
    horizon(montagnes(), 0.95, 13),
    // Il se balance à peine.
    { ...roule, eclairer: (f, t) => { roule.eclairer(f, t); roule.objet.rotation.z = 0.014 * Math.sin(t * 0.9); roule.objet.position.y = 3.05 + 0.05 * Math.sin(t * 0.7 + 1); } },
    lueur({ taille: 3.6, x: -4.6, y: 2.3, z: -25.4, couleur: ambiance.ville, force: 0.6, vit: 0.8 }),
  ]);
}
