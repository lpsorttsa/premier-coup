import type { CanvasTexture } from 'three';
import { des, toile } from '../modeles.ts';
import type { Partition } from '../partition.ts';
import { horizon, lueur, monument, reunir, type Decor } from './commun.ts';

/** L'Écosse au couchant : la partie d'Édimbourg contre Londres, en 1824, a donné son nom à l'ouverture. */
const collines = (): CanvasTexture => toile(1024, 256, (x) => {
  x.clearRect(0, 0, 1024, 256);
  // Trois rangs de collines couvertes de bruyère, un voile de brume entre chacun. Des sinus entiers : les bords se rejoignent.
  const tour = (Math.PI * 2) / 1024;
  for (const [i, [teinte, base, creux]] of ([['#5d3a5c', 92, 26], ['#40284a', 62, 20], ['#241630', 32, 12]] as const).entries()) {
    x.fillStyle = teinte;
    x.beginPath(); x.moveTo(0, 256);
    for (let u = 0; u <= 1024; u += 8) x.lineTo(u, 256 - base - creux * (Math.sin(u * tour * (2 + i) + i * 2) * 0.6 + Math.sin(u * tour * (5 + 2 * i) + i) * 0.3 + Math.sin(u * tour * 13) * 0.08));
    x.lineTo(1024, 256); x.fill();
    const g = x.createLinearGradient(0, 256 - base, 0, 256);
    g.addColorStop(0, '#d79ab000'); g.addColorStop(1, '#d79ab048');
    x.fillStyle = g; x.fillRect(0, 256 - base, 1024, base);
  }
});
/** Le château sur son rocher, noir devant le ciel en feu. */
const chateau = (): CanvasTexture => toile(1024, 768, (x) => {
  const al = des(18);
  // Le ciel derrière : il s'efface avant les bords.
  x.save(); x.scale(1, 0.75);
  const g = x.createRadialGradient(512, 560, 20, 512, 560, 505);
  g.addColorStop(0, '#ffb070'); g.addColorStop(0.3, '#e0705cc0'); g.addColorStop(0.65, '#8a406860'); g.addColorStop(1, '#5a2a5000');
  x.fillStyle = g; x.fillRect(0, 0, 1024, 1024); x.restore();
  // Le rocher : des falaises droites, un dos en pente.
  const noir = '#1b1022';
  x.fillStyle = noir;
  x.beginPath(); x.moveTo(90, 768);
  for (const [u, v] of [[150, 690], [205, 660], [235, 560], [262, 520], [280, 440], [330, 418], [700, 410], [742, 470], [760, 540], [800, 580], [850, 660], [960, 768]] as const) x.lineTo(u, v);
  x.fill();
  // Un mur ou une tour à créneaux.
  const mur = (u: number, haut: number, l: number, dent = 14) => {
    x.fillRect(u, haut, l, 440 - haut);
    const n = Math.max(2, Math.round(l / dent / 2)), pas = l / (2 * n - 1);
    for (let i = 0; i < n; i++) x.fillRect(u + 2 * i * pas, haut - dent, pas, dent + 1);
  };
  const toit = (u: number, haut: number, l: number, h: number) => { x.beginPath(); x.moveTo(u - 5, haut); x.lineTo(u + l / 2, haut - h); x.lineTo(u + l + 5, haut); x.fill(); };
  mur(290, 352, 420); mur(278, 300, 74, 16); mur(640, 290, 82, 16);
  mur(400, 214, 116, 18); mur(384, 190, 34, 12); mur(500, 176, 36, 12);
  x.fillRect(548, 286, 84, 140); toit(548, 286, 84, 54); x.fillRect(360, 300, 40, 120); toit(360, 300, 40, 46);
  // Le drapeau, sur la plus haute tour.
  x.fillRect(516, 84, 5, 90); x.beginPath(); x.moveTo(520, 86); x.lineTo(584, 96); x.lineTo(572, 112); x.lineTo(584, 128); x.lineTo(520, 124); x.fill();
  // Le feu aux fenêtres.
  x.fillStyle = '#ffc074';
  for (const [u, v] of [[428, 262], [470, 262], [448, 318], [310, 336], [676, 328], [580, 326], [606, 372], [350, 386], [520, 384], [660, 386]] as const) x.fillRect(u, v, 11, 20 + al() * 5);
  // La brume monte au pied du rocher.
  const b = x.createLinearGradient(0, 520, 0, 768);
  b.addColorStop(0, '#c98aa400'); b.addColorStop(1, '#c98aa480');
  x.globalCompositeOperation = 'source-atop'; x.fillStyle = b; x.fillRect(0, 520, 1024, 248);
});

export function ecosse(ambiance: Partition['ambiance']): Decor {
  return reunir([
    horizon(collines(), 0.8),
    monument(chateau(), { large: 29, haut: 24, x: -6.5, y: 9.8, z: -28, force: 1.1 }),
    // Deux feux au pied du rocher.
    ...[-12.4, 1].map((x) => lueur({ taille: 5, x, y: 1.6, z: -26.6, couleur: ambiance.ville, force: 0.55, vit: 1 })),
  ]);
}
