import { horloge } from '../lent.ts';
import type { CanvasTexture } from 'three';
import { des, toile } from '../modeles.ts';
import type { Partition } from '../partition.ts';
import { horizon, lueur, monument, reunir, type Couche, type Decor } from './commun.ts';

/** L'espace : on joue sur une lune. Le ciel étoilé, une bande de poussière d'étoiles, des crêtes et des cratères en bas. */
const ciel = (): CanvasTexture => toile(2048, 1024, (x) => {
  const al = des(77), tour = (Math.PI * 2) / 2048;
  x.clearRect(0, 0, 2048, 1024);
  // La poussière d'étoiles suit une vague douce ; ses bords se rejoignent.
  const bande = (u: number) => 380 + 150 * Math.sin(u * tour + 0.8);
  for (let i = 0; i < 260; i++) {
    const u = al() * 2048, r = 50 + al() * 90, v = bande(u) + (al() - 0.5) * 170;
    for (const d of [-2048, 0, 2048]) {
      const g = x.createRadialGradient(u + d, v, 0, u + d, v, r);
      g.addColorStop(0, i % 3 ? '#7a5cd014' : '#4fb09a12'); g.addColorStop(1, '#0000');
      x.fillStyle = g; x.fillRect(u + d - r, v - r, 2 * r, 2 * r);
    }
  }
  for (let i = 0; i < 900; i++) {
    const u = al() * 2048, pres = al() < 0.5, v = pres ? bande(u) + (al() - 0.5) * 240 : al() * 900, r = al() < 0.06 ? 2.6 : 0.7 + al() * 0.9;
    x.fillStyle = ['#ffffff', '#cfd6ff', '#ffe9c8', '#c9ffe6'][Math.floor(al() * 4)]!;
    x.globalAlpha = 0.35 + 0.65 * al();
    x.beginPath(); x.arc(u, v, r, 0, 7); x.fill();
  }
  x.globalAlpha = 1;
  // Trois rangs de crêtes lunaires.
  for (const [i, [teinte, base, creux]] of ([['#3a3560', 118, 26], ['#272347', 84, 22], ['#15132b', 48, 14]] as const).entries()) {
    x.fillStyle = teinte;
    x.beginPath(); x.moveTo(0, 1024);
    for (let u = 0; u <= 2048; u += 8) x.lineTo(u, 1024 - base - creux * (Math.abs(Math.sin(u * tour * (3 + 2 * i) + i * 2)) * 1.1 + Math.sin(u * tour * (11 + 3 * i) + i) * 0.35 + Math.sin(u * tour * 29) * 0.12));
    x.lineTo(2048, 1024); x.fill();
  }
});
/** La planète aux anneaux. */
const planete = (): CanvasTexture => toile(1024, 640, (x) => {
  const anneau = (haut: boolean) => {
    x.save(); x.translate(512, 320); x.rotate(-0.32);
    x.beginPath(); x.rect(-512, haut ? -300 : 0, 1024, 300); x.clip();
    for (const [r, l, c] of [[455, 26, '#e8c9ffb0'], [410, 40, '#b48cf0a0'], [352, 22, '#8fe8c890']] as const) { x.strokeStyle = c; x.lineWidth = l; x.beginPath(); x.ellipse(0, 0, r, r * 0.2, 0, 0, 7); x.stroke(); }
    x.restore();
  };
  anneau(true);
  x.save();
  x.beginPath(); x.arc(512, 320, 218, 0, 7); x.clip();
  const g = x.createLinearGradient(340, 130, 690, 520);
  g.addColorStop(0, '#ffd9b8'); g.addColorStop(0.35, '#d987a8'); g.addColorStop(0.7, '#5b3a86'); g.addColorStop(1, '#1a1338');
  x.fillStyle = g; x.fillRect(290, 100, 450, 450);
  x.translate(512, 320); x.rotate(-0.32);
  for (const [v, h, c] of [[-150, 26, '#ffffff1c'], [-84, 40, '#3a1f5a2e'], [-14, 22, '#ffffff1a'], [40, 46, '#3a1f5a34'], [122, 30, '#ffffff12']] as const) { x.fillStyle = c; x.beginPath(); x.ellipse(0, v, 260, h / 2, 0, 0, 7); x.fill(); }
  x.restore();
  anneau(false);
});
/** La soucoupe, vue d'un peu plus bas : une coupole de verre, un disque de métal, des hublots allumés. */
const soucoupe = (): CanvasTexture => toile(1024, 1024, (x) => {
  // Son rayon, qui s'efface vers le bas.
  const g = x.createLinearGradient(0, 330, 0, 1024);
  g.addColorStop(0, '#d8ffe0b0'); g.addColorStop(0.5, '#a8ffc850'); g.addColorStop(1, '#8dffb400');
  x.fillStyle = g;
  x.beginPath(); x.moveTo(430, 330); x.lineTo(594, 330); x.lineTo(770, 1024); x.lineTo(254, 1024); x.fill();
  // La coupole, et le pilote qu'on devine.
  const v = x.createLinearGradient(400, 90, 640, 260);
  v.addColorStop(0, '#eafff4'); v.addColorStop(0.4, '#7fd8b4'); v.addColorStop(1, '#275c5a');
  x.fillStyle = v; x.beginPath(); x.ellipse(512, 236, 150, 146, 0, Math.PI, 0); x.fill();
  x.fillStyle = '#12302f'; x.beginPath(); x.ellipse(512, 176, 40, 48, 0, 0, 7); x.fill(); x.fillRect(496, 210, 32, 40);
  x.fillStyle = '#d8ffe0'; for (const s of [-1, 1]) { x.beginPath(); x.ellipse(512 + s * 17, 178, 8, 14, s * 0.5, 0, 7); x.fill(); }
  // Le disque.
  const m = x.createLinearGradient(0, 200, 0, 372);
  m.addColorStop(0, '#f2f0ff'); m.addColorStop(0.4, '#a79fd0'); m.addColorStop(0.62, '#5a5190'); m.addColorStop(1, '#241d49');
  x.fillStyle = m; x.beginPath(); x.ellipse(512, 278, 430, 78, 0, 0, 7); x.fill();
  x.strokeStyle = '#ffffffa0'; x.lineWidth = 4; x.beginPath(); x.ellipse(512, 274, 426, 72, 0, Math.PI * 1.03, Math.PI * 1.97); x.stroke();
  x.fillStyle = '#1b1640'; x.beginPath(); x.ellipse(512, 330, 170, 26, 0, 0, 7); x.fill();
  x.fillStyle = '#c8ffda'; x.beginPath(); x.ellipse(512, 334, 104, 14, 0, 0, 7); x.fill();
  for (let i = 0; i < 9; i++) {
    const a = Math.PI * (0.1 + 0.1 * i), u = 512 - Math.cos(a) * 372, w = 278 + Math.sin(a) * 34;
    const h = x.createRadialGradient(u, w, 0, u, w, 30);
    h.addColorStop(0, '#fff6c8'); h.addColorStop(0.4, '#ffd070c0'); h.addColorStop(1, '#ffb04000');
    x.fillStyle = h; x.fillRect(u - 30, w - 30, 60, 60);
  }
});
/** Le moment où elle vient au-dessus de l'échiquier : le plan du don, dans `films/alien-gambit.ts`. */
const h = horloge('alien-gambit'), ARRIVE = h(16), PART = h(17.25);
const proche = (t: number) => t >= ARRIVE && t < PART;
/** Elle flotte : un petit va-et-vient, sans à-coup. */
const flotter = (c: Couche, dy: number, dx: number): Couche => {
  const { x, y } = c.objet.position;
  return { ...c, eclairer: (f, t) => { c.eclairer(f, t); c.objet.visible = !proche(t); c.objet.position.set(x + dx * Math.sin(t * 0.5), y + dy * Math.sin(t * 0.9), c.objet.position.z); } };
};
/** Pendant le don du cavalier, elle vient juste au-dessus de f7 : son rayon tombe sur la case, puis la douche de lumière prend la suite. */
const dessus = (): Couche => {
  const c = monument(soucoupe(), { large: 6.4, haut: 6.4, x: 1.5, y: 4, z: -2.5, force: 1.1 });
  return { ...c, eclairer: (f, t) => {
    const k = Math.min(1, Math.max(0, (t - ARRIVE) / 0.8)), arrive = 1 - (1 - k) ** 3;
    c.objet.visible = proche(t);
    c.eclairer(Math.max(0.75, f), t);
    c.objet.position.set(1.5 + 5 * (1 - arrive), 2.9 + 3 * (1 - arrive) + 0.06 * Math.sin(t * 3), -2.5);
  } };
};

export function espace(ambiance: Partition['ambiance']): Decor {
  return reunir([
    horizon(ciel(), 1, 32),
    monument(planete(), { large: 17, haut: 10.6, x: 14.5, y: 11, z: -29, force: 0.95 }),
    flotter(lueur({ taille: 20, x: -4.5, y: 15, z: -28, couleur: ambiance.ville, force: 0.3 }), 0.35, 0.5),
    flotter(monument(soucoupe(), { large: 15, haut: 15, x: -4.5, y: 11.4, z: -27, force: 1.15 }), 0.35, 0.5),
    dessus(),
  ]);
}
