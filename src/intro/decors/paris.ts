import type { CanvasTexture } from 'three';
import { des, toile } from '../modeles.ts';
import type { Partition } from '../partition.ts';
import { horizon, lueur, monument, reunir, type Couche, type Decor } from './commun.ts';

/** Paris à l'heure bleue : des toits de zinc à la Mansart, des cheminées, quelques mansardes allumées. */
const toits = (): CanvasTexture => toile(1024, 256, (x) => {
  const al = des(75);
  x.clearRect(0, 0, 1024, 256);
  for (const [teinte, zinc, base, var_, allume] of [['#16275a', '#1d3270', 50, 22, 0], ['#0b1536', '#122049', 26, 18, 0.3]] as const) {
    for (let u = 0; u < 1024;) {
      const l = Math.min(1024 - u, 58 + al() * 60), h = base + al() * var_, v = 256 - h;
      x.fillStyle = teinte; x.fillRect(u, v, l + 1, h);
      // Le toit brisé : une pente raide, puis un dessus presque plat.
      x.fillStyle = zinc;
      x.beginPath(); x.moveTo(u, v + 1); x.lineTo(u + 6, v - 15); x.lineTo(u + l * 0.3, v - 20); x.lineTo(u + l * 0.7, v - 20); x.lineTo(u + l - 6, v - 15); x.lineTo(u + l, v + 1); x.fill();
      for (const c of [0.16, 0.8]) if (al() > 0.25) { x.fillRect(u + l * c, v - 31, 11, 17); for (let i = 0; i < 3; i++) x.fillRect(u + l * c + 0.5 + i * 4, v - 36, 2.4, 6); }
      if (allume) {
        x.fillStyle = '#ffc977';
        for (let i = u + 10; i < u + l - 10; i += 12) { if (al() < allume) x.fillRect(i, v - 11, 4, 7); for (let j = v + 7; j < 246; j += 13) if (al() < allume * 0.7) x.fillRect(i, j, 3.5, 7); }
      }
      u += l;
    }
  }
});

const L = 640, H = 1408, C = L / 2, SOL = 1396, TETE = 74;
/** Les jambes de la tour, de haut (0) en bas (1) : bord du dehors et bord du dedans, en points depuis l'axe. */
const dehors = (k: number): number => 5 + 27 * k + 232 * k ** 3.1;
const dedans = (k: number): number => (k < 0.62 ? 0 : dehors(k) * (0.32 + 0.24 * doux((k - 0.62) / 0.38)));
const doux = (k: number): number => { const b = Math.min(1, Math.max(0, k)); return b * b * (3 - 2 * b); };
const haut = (k: number): number => TETE + (SOL - TETE) * k;
/** La tour Eiffel, éclairée de l'intérieur : du fer en dentelle, trois étages, une grande arche. */
const tour = (): CanvasTexture => toile(L, H, (x) => {
  const g = x.createLinearGradient(0, TETE, 0, SOL);
  g.addColorStop(0, '#ffe6a6'); g.addColorStop(0.55, '#ffbf5c'); g.addColorStop(1, '#e88a2e');
  // Le fond des jambes, puis leurs croisillons, puis leurs bords.
  const jambe = (c: -1 | 1): void => {
    x.beginPath();
    for (let k = 0; k <= 1.0001; k += 0.02) x.lineTo(C + c * dehors(k), haut(k));
    for (let k = 1; k >= -0.0001; k -= 0.02) x.lineTo(C + c * dedans(k), haut(k));
    x.closePath();
  };
  for (const c of [-1, 1] as const) {
    x.globalAlpha = 0.42; x.fillStyle = g; jambe(c); x.fill();
    x.globalAlpha = 1; x.strokeStyle = g; x.lineWidth = 7; jambe(c); x.stroke();
    x.lineWidth = 3.6;
    for (let k = 0.05; k < 0.985;) {
      const pas = Math.max(0.016, (dehors(k) - dedans(k)) / 1150), n = Math.min(1, k + pas);
      x.beginPath();
      x.moveTo(C + c * dedans(k), haut(k)); x.lineTo(C + c * dehors(n), haut(n));
      x.moveTo(C + c * dehors(k), haut(k)); x.lineTo(C + c * dedans(n), haut(n));
      x.moveTo(C + c * dedans(n), haut(n)); x.lineTo(C + c * dehors(n), haut(n));
      x.stroke();
      k = n;
    }
  }
  // La grande arche, sous le premier étage.
  x.strokeStyle = g; x.lineWidth = 13;
  const r = dedans(1) - 4;
  x.beginPath(); x.ellipse(C, SOL, r, SOL - haut(0.845), 0, Math.PI, 0); x.stroke();
  x.lineWidth = 4; x.beginPath(); x.ellipse(C, SOL, r - 17, SOL - haut(0.845) - 17, 0, Math.PI, 0); x.stroke();
  // Les étages.
  for (const [k, e, d] of [[0.81, 30, 16], [0.62, 22, 11], [0.075, 14, 8]] as const) {
    const w = dehors(k) + d, v = haut(k);
    x.fillStyle = '#fff0c2'; x.fillRect(C - w, v - e / 2, 2 * w, e);
    x.fillStyle = '#7a4315'; for (let u = C - w + 5; u < C + w - 6; u += 11) x.fillRect(u, v - e / 2 + 6, 5, e - 11);
  }
  // Le sommet, son phare et son antenne ; les socles de pierre.
  x.fillStyle = '#ffeab4'; x.fillRect(C - 9, TETE - 22, 18, 26); x.beginPath(); x.arc(C, TETE - 22, 9, Math.PI, 0); x.fill(); x.fillRect(C - 2, 4, 4, 48);
  x.fillStyle = '#5a3a26'; for (const c of [-1, 1]) x.fillRect(C + c * (dehors(1) + dedans(1)) / 2 - 62, SOL - 16, 124, 28);
});
/** Les ampoules qui scintillent : un semis de points, éclairé par à-coups. */
const ampoules = (graine: number): CanvasTexture => toile(L, H, (x) => {
  const al = des(graine);
  x.clearRect(0, 0, L, H); x.fillStyle = '#fffbe8';
  for (let i = 0; i < 120; i++) { const k = 0.08 + 0.9 * al() ** 0.8, c = al() > 0.5 ? 1 : -1, w = dedans(k) + (dehors(k) - dedans(k)) * al(); x.beginPath(); x.arc(C + c * w, haut(k), 3 + al() * 2.5, 0, 7); x.fill(); }
});
/** Un pont de pierre sur la Seine, bas et large, avec ses réverbères. */
const pont = (): CanvasTexture => toile(1024, 160, (x) => {
  x.fillStyle = '#0a1230'; x.fillRect(0, 62, 1024, 98);
  x.fillStyle = '#16235a'; x.fillRect(0, 54, 1024, 9);
  x.globalCompositeOperation = 'destination-out';
  for (let i = 0; i < 5; i++) { x.beginPath(); x.ellipse(102 + i * 205, 166, 84, 80, 0, Math.PI, 0); x.fill(); }
  x.globalCompositeOperation = 'source-over';
  for (let i = 0; i < 11; i++) { const u = 1 + i * 102.2; x.fillStyle = '#16235a'; x.fillRect(u - 2, 18, 4, 38); x.fillStyle = '#ffdc9a'; x.beginPath(); x.arc(u, 14, 7, 0, 7); x.fill(); }
});
const scintiller = (c: Couche, phase: number): Couche => ({ ...c, eclairer: (f, t) => { c.eclairer(f * Math.max(0, Math.sin(t * 3.7 + phase)) ** 3, t); } });
/** Le phare du sommet : un pinceau de lumière très plat, qui balaie le ciel lentement. */
const balayer = (c: Couche): Couche => ({ ...c, eclairer: (f, t) => {
  const a = Math.cos(t * 0.42 + 0.5);
  c.eclairer(f * (0.45 + 0.55 * Math.abs(a)), t);
  c.objet.scale.set(0.12 + 0.88 * Math.abs(a), 0.022, 1);
} });

export function paris(ambiance: Partition['ambiance']): Decor {
  const X = -5.6, haute = 23.5, large = (haute * L) / H, y = haute / 2 + 0.7;
  const halo = lueur({ taille: 30, x: X, y: 8, z: -29, couleur: 0xc06a24, force: 0.5 });
  halo.objet.renderOrder = -2.5;
  const devant = monument(pont(), { large: 21, haut: 3.3, x: X + 1.5, y: 1.1, z: -25.5, force: 1 });
  devant.objet.renderOrder = -1.5;
  const dore = (g: number, phase: number): Couche => { const c = scintiller(monument(ampoules(g), { large, haut: haute, x: X, y, z: -26.9, force: 1.4 }), phase); c.objet.renderOrder = -1.8; return c; };
  return reunir([
    horizon(toits(), 1),
    halo,
    monument(tour(), { large, haut: haute, x: X, y, z: -27, force: 1.05 }),
    dore(11, 0), dore(29, 2.1),
    devant,
    balayer(lueur({ taille: 44, x: X, y: y + haute / 2 - 1.1, z: -26.8, couleur: 0xfff0cc, force: 0.55 })),
    lueur({ taille: 5, x: X, y: y + haute / 2 - 1.1, z: -26.7, couleur: 0xfff0cc, force: 0.7 }),
    lueur({ taille: 10, x: X, y: 2.6, z: -26.6, couleur: ambiance.ville, force: 0.45 }),
  ]);
}
