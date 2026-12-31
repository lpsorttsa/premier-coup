import { AdditiveBlending, type CanvasTexture, type MeshBasicMaterial } from 'three';
import { des, toile } from '../modeles.ts';
import type { Partition } from '../partition.ts';
import { horizon, lueur, monument, reunir, type Couche, type Decor } from './commun.ts';

/** La Sicile la nuit : la côte et ses villages, la mer au pied, un temple grec, et l'Etna qui crache. */
const cote = (): CanvasTexture => toile(1024, 256, (x) => {
  const al = des(77), tour = (Math.PI * 2) / 1024;
  x.clearRect(0, 0, 1024, 256);
  const ciel = x.createLinearGradient(0, 0, 0, 256);
  ciel.addColorStop(0, '#3a162400'); ciel.addColorStop(0.55, '#4a1c2890'); ciel.addColorStop(0.85, '#8a3a34');
  x.fillStyle = ciel; x.fillRect(0, 0, 1024, 256);
  for (const [i, [teinte, base, creux]] of ([['#2b1722', 60, 20], ['#190d14', 34, 13]] as const).entries()) {
    const crete = (u: number) => 256 - base - creux * (Math.sin(u * tour * (3 + i) + i * 2) * 0.6 + Math.sin(u * tour * (7 + i) + 1) * 0.35);
    x.fillStyle = teinte;
    x.beginPath(); x.moveTo(0, 256); for (let u = 0; u <= 1024; u += 8) x.lineTo(u, crete(u)); x.lineTo(1024, 256); x.fill();
    // Des maisons serrées, leurs fenêtres.
    for (let k = 0; k < 34; k++) {
      const u = 14 + al() * 980, l = 9 + al() * 12, h = 8 + al() * 11, v = crete(u + l / 2) + 4;
      x.fillStyle = teinte; x.fillRect(u, v - h, l, h + 4);
      if (al() < 0.75) { x.fillStyle = al() < 0.7 ? '#ffb45e' : '#ffd9a0'; x.fillRect(u + 3 + al() * (l - 8), v - h + 4, 2.6, 3.6); }
    }
  }
});

/** Le volcan : un cône large aux flancs creux. `L` × `H`, le cratère au milieu. */
const L = 1024, H = 512, CRATERE = 44, SOMMET = 400;
const flanc = (u: number) => {
  const d = Math.abs(u - L / 2);
  if (d < CRATERE) return H - SOMMET + 14 * (1 - (d / CRATERE) ** 2);
  return H - SOMMET * Math.max(0, 1 - (d - CRATERE) / (L / 2 - CRATERE)) ** 1.75 + 4 * Math.sin(u * 0.09) * Math.min(1, (d - CRATERE) / 90);
};
const cone = (x: CanvasRenderingContext2D) => { x.beginPath(); x.moveTo(0, H); for (let u = 0; u <= L; u += 4) x.lineTo(u, flanc(u)); x.lineTo(L, H); x.closePath(); };
const etna = (): CanvasTexture => toile(L, H, (x) => {
  const al = des(12), g = x.createLinearGradient(0, H - SOMMET, 0, H);
  g.addColorStop(0, '#9a4a38'); g.addColorStop(0.16, '#5c3440'); g.addColorStop(0.55, '#38243a'); g.addColorStop(1, '#1c1020');
  x.fillStyle = g; cone(x); x.fill(); x.clip();
  // Les ravins, qui descendent en s'écartant ; un reste de neige en haut.
  for (let i = 0; i < 70; i++) {
    const c = al() * 2 - 1, neige = i % 3 === 0, v0 = H - SOMMET + 16 + al() * (neige ? 26 : 120), v1 = v0 + 40 + al() * (neige ? 60 : 160);
    const ou = (v: number) => L / 2 + c * (CRATERE + (v - (H - SOMMET)) * 1.25);
    x.strokeStyle = neige ? '#e8c4bc66' : '#12080f70'; x.lineWidth = neige ? 3 + al() * 4 : 2 + al() * 5; x.lineCap = 'round';
    x.beginPath(); x.moveTo(ou(v0), v0); x.quadraticCurveTo(ou((v0 + v1) / 2) + al() * 10 - 5, (v0 + v1) / 2, ou(v1), v1); x.stroke();
  }
});
/** Les coulées, seules sur du noir : elles s'ajoutent au cône et palpitent. */
const lave = (): CanvasTexture => toile(L, H, (x) => {
  x.fillStyle = '#000'; x.fillRect(0, 0, L, H);
  cone(x); x.clip();
  x.lineCap = x.lineJoin = 'round';
  const coulee = (pts: [number, number][], l: number) => {
    for (const [large, teinte] of [[l * 6, '#5a0c0060'], [l * 2.4, '#b02606a0'], [l, '#ff5a10'], [l * 0.35, '#ffb040']] as const) {
      for (let i = 1; i < pts.length; i++) {
        x.strokeStyle = teinte; x.lineWidth = large * (1 - (0.6 * i) / pts.length);
        const [a, b] = pts[i - 1]!, [c, d] = pts[i]!, avant = pts[i - 2] ?? pts[i - 1]!;
        x.beginPath(); x.moveTo(a, b); x.quadraticCurveTo(a + (a - avant[0]) * 0.4, (b + d) / 2, c, d); x.stroke();
      }
    }
  };
  coulee([[506, 116], [488, 150], [498, 186], [462, 230], [470, 270], [420, 318], [408, 356], [350, 398]], 7.5);
  coulee([[470, 270], [496, 306], [488, 344], [512, 384]], 4.5);
  coulee([[526, 118], [548, 156], [540, 190], [580, 232], [592, 262]], 5);
});
/** La gerbe : des éclats qui montent et retombent. */
const gerbe = (): CanvasTexture => toile(512, 512, (x) => {
  const al = des(5);
  x.fillStyle = '#000'; x.fillRect(0, 0, 512, 512); x.globalCompositeOperation = 'lighter';
  const g = x.createRadialGradient(256, 500, 0, 256, 500, 210);
  g.addColorStop(0, '#ff8a30'); g.addColorStop(0.4, '#a0260c80'); g.addColorStop(1, '#40060000');
  x.fillStyle = g; x.fillRect(0, 0, 512, 512); x.lineCap = 'round';
  for (let i = 0; i < 90; i++) {
    const vx = (al() - 0.5) * 210, vy = 260 + al() * 520, fin = 0.35 + al() * 1.1;
    x.strokeStyle = al() < 0.35 ? '#ffd890' : '#ff6a1e'; x.lineWidth = 1.6 + al() * 2.6;
    x.beginPath();
    for (let k = 0; k <= 7; k++) { const s = fin * (0.55 + (0.45 * k) / 7); x.lineTo(256 + vx * s, 505 - vy * s + 330 * s * s); }
    x.stroke();
  }
});
/** Le panache : des volutes rougies par-dessous, que le vent couche vers la droite. */
const fumee = (): CanvasTexture => toile(1024, 512, (x) => {
  const al = des(31);
  x.clearRect(0, 0, 1024, 512);
  for (let i = 0; i < 150; i++) {
    const k = (i / 150) ** 0.8, u = 150 + k * 720 + (al() - 0.5) * 60, v = 470 - 330 * k ** 0.55 + (al() - 0.5) * (40 + 120 * k), r = 22 + 90 * k * (0.6 + al() * 0.6);
    const bas = Math.max(0, 1 - k * 1.7), a = 0.4 * (1 - k) ** 0.8, c = `${Math.round(96 + 140 * bas)},${Math.round(62 + 34 * bas)},${Math.round(74 - 8 * bas)}`;
    const g = x.createRadialGradient(u, v, 0, u, v, r);
    g.addColorStop(0, `rgba(${c},${a})`); g.addColorStop(1, `rgba(${c},0)`);
    x.fillStyle = g; x.fillRect(u - r, v - r, 2 * r, 2 * r);
  }
});
/** Un temple dorique sur sa butte, éclairé d'en bas, comme à Ségeste. */
const temple = (): CanvasTexture => toile(768, 512, (x) => {
  x.fillStyle = '#140a10'; x.beginPath(); x.moveTo(0, 512); x.quadraticCurveTo(110, 410, 210, 396); x.lineTo(590, 396); x.quadraticCurveTo(690, 420, 768, 512); x.fill();
  const g = x.createLinearGradient(0, 150, 0, 400);
  g.addColorStop(0, '#d08a58'); g.addColorStop(1, '#ffc880');
  x.fillStyle = '#3a1c1a'; x.fillRect(200, 222, 368, 160);
  x.fillStyle = g;
  for (const [u, v, l, h] of [[172, 384, 424, 12], [184, 372, 400, 13], [178, 196, 412, 14], [186, 210, 396, 14]] as const) x.fillRect(u, v, l, h);
  x.beginPath(); x.moveTo(170, 194); x.lineTo(384, 122); x.lineTo(598, 194); x.fill();
  x.fillStyle = '#4c2620'; x.beginPath(); x.moveTo(222, 186); x.lineTo(384, 134); x.lineTo(546, 186); x.fill();
  x.fillStyle = g;
  for (let i = 0; i < 6; i++) {
    const u = 206 + i * 71.2;
    x.beginPath(); x.moveTo(u - 13, 372); x.lineTo(u - 9, 238); x.lineTo(u + 9, 238); x.lineTo(u + 13, 372); x.fill(); x.fillRect(u - 16, 224, 32, 12);
  }
});

const ajoute = (c: Couche, rang: number): Couche => { (c.objet.material as MeshBasicMaterial).blending = AdditiveBlending; c.objet.renderOrder = rang; return c; };
const rang = (c: Couche, r: number): Couche => { c.objet.renderOrder = r; return c; };
/** Ajoute un mouvement à une couche. */
const bouge = (c: Couche, f: (o: Couche['objet'], t: number) => void, force = (_: number) => 1): Couche => ({ ...c, eclairer: (k, t) => { c.eclairer(k * force(t), t); f(c.objet, t); } });

export function sicile(ambiance: Partition['ambiance']): Decor {
  const X = -4.5, Z = -29, LARGE = 44, HAUT = 22, Y = 8.6, bouche = Y - HAUT / 2 + (HAUT * SOMMET) / H;
  const flamme = (t: number) => 1 + 0.16 * Math.sin(t * 7.3) + 0.12 * Math.sin(t * 11.9 + 1) + 0.1 * Math.sin(t * 3.1);
  return reunir([
    horizon(cote(), 1),
    rang(lueur({ taille: 34, x: X, y: bouche + 1, z: Z - 0.6, couleur: 0xc23a14, force: 0.62, vit: 0.5 }), -2.8),
    bouge(rang(monument(fumee(), { large: 26, haut: 13, x: X + 9.2, y: bouche + 5.6, z: Z - 0.4, force: 1 }), -2.6), (o, t) => { o.scale.set(1 + 0.02 * Math.sin(t * 0.4), 1 + 0.04 * Math.sin(t * 0.33 + 1), 1); }),
    // Trois bouffées montent sans arrêt du cratère.
    ...[0, 1, 2].map((i) => bouge(rang(lueur({ taille: 5, x: X, y: bouche, z: Z - 0.3, couleur: 0x8a3020, force: 0.5 }), -2.5), (o, t) => {
      const k = (t / 6 + i / 3) % 1;
      o.position.set(X + 5.5 * k * k, bouche + 0.4 + 6 * k ** 0.8, Z - 0.3); o.scale.setScalar(0.7 + 1.6 * k);
    }, (t) => Math.sin(Math.PI * ((t / 6 + i / 3) % 1)))),
    bouge(ajoute(monument(gerbe(), { large: 9, haut: 9, x: X, y: bouche + 3.9, z: Z - 0.2, force: 1.5 }), -2.4), (o, t) => { const k = flamme(t); o.scale.set(0.9 + 0.1 * k, k, 1); o.position.y = bouche - 0.5 + 4.4 * k; }, flamme),
    rang(monument(etna(), { large: LARGE, haut: HAUT, x: X, y: Y, z: Z, force: 1 }), -2.2),
    bouge(ajoute(monument(lave(), { large: LARGE, haut: HAUT, x: X, y: Y, z: Z + 0.1, force: 1.5 }), -2.1), () => {}, (t) => 0.9 + 0.14 * Math.sin(t * 1.9) + 0.06 * Math.sin(t * 5.3)),
    rang(monument(temple(), { large: 13, haut: 8.67, x: 9.8, y: 3.1, z: -25, force: 0.85 }), -1.6),
    lueur({ taille: 9, x: 9.6, y: 1.6, z: -24.6, couleur: ambiance.ville, force: 0.45, vit: 0.6 }),
  ]);
}
