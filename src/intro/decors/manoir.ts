import { AdditiveBlending, BackSide, CylinderGeometry, Mesh, MeshBasicMaterial, RepeatWrapping, type CanvasTexture } from 'three';
import { des, toile } from '../modeles.ts';
import type { Partition } from '../partition.ts';
import { horizon, lueur, monument, reunir, type Couche, type Decor } from './commun.ts';

/** Le jardin d'un manoir anglais, un soir de pluie fine. Ses buis sont taillés en pion, en cavalier et en fou : les trois qui visent d5. */
type Dessin = CanvasRenderingContext2D;
const TOUR = Math.PI * 2;

/** Le parc : un ciel de pluie encore clair au ras du sol, deux rangs de grands arbres, une haie. */
const parc = (): CanvasTexture => toile(1024, 256, (x) => {
  const al = des(37);
  x.clearRect(0, 0, 1024, 256);
  const ciel = x.createLinearGradient(0, 0, 0, 256);
  ciel.addColorStop(0, '#2c443c00'); ciel.addColorStop(0.35, '#3a564c80'); ciel.addColorStop(0.7, '#7d9a86'); ciel.addColorStop(1, '#a9b896');
  x.fillStyle = ciel; x.fillRect(0, 0, 1024, 256);
  for (const [teinte, base, haut, n] of [['#4d6a5a', 206, 58, 26], ['#22382d', 226, 50, 20]] as const) {
    x.fillStyle = teinte;
    x.fillRect(0, base, 1024, 256 - base);
    for (let i = 0; i < n; i++) {
      // Une couronne ronde, faite de plusieurs boules ; dessinée aussi de l'autre côté du bord.
      const u = ((i + al() * 0.7) / n) * 1024, h = haut * (0.55 + al() * 0.6), r = h * 0.42;
      const boules = Array.from({ length: 9 }, () => [(al() - 0.5) * r * 1.7, -h * (0.35 + al() * 0.6), r * (0.35 + al() * 0.35)] as const);
      for (const d of [-1024, 0, 1024]) for (const [a, b, c] of boules) { x.beginPath(); x.arc(u + d + a, base + b + 6, c, 0, TOUR); x.fill(); }
    }
    const brume = x.createLinearGradient(0, base - 30, 0, 256);
    brume.addColorStop(0, '#a9c0a800'); brume.addColorStop(1, '#a9c0a838');
    x.fillStyle = brume; x.fillRect(0, base - 30, 1024, 286 - base);
  }
  x.fillStyle = '#15251d'; x.fillRect(0, 238, 1024, 18);
});

/** Le manoir : brique et pierre, des pignons pointus, de hautes cheminées, et des fenêtres à petits carreaux, presque toutes allumées. */
const manoir = (): CanvasTexture => toile(1536, 960, (x) => {
  const al = des(12), SOL = 930, PIERRE = '#9a8c70', TOIT = '#2b3230';
  x.clearRect(0, 0, 1536, 960);
  const brique = (u: number, v: number, l: number, h: number) => {
    const g = x.createLinearGradient(0, v, 0, v + h);
    g.addColorStop(0, '#4b3a31'); g.addColorStop(1, '#6d4f3d');
    x.fillStyle = g; x.fillRect(u, v, l, h);
  };
  const cheminee = (u: number, v: number, n: number) => {
    for (let i = 0; i < n; i++) { brique(u + i * 26, v, 20, 210); x.fillStyle = PIERRE; x.fillRect(u + i * 26 - 3, v - 4, 26, 9); x.fillRect(u + i * 26 + 4, v - 20, 12, 17); }
    x.fillStyle = PIERRE; x.fillRect(u - 5, v + 74, n * 26 + 4, 9);
  };
  const fenetre = (u: number, v: number, c: number, r: number, l = 23, h = 34) => {
    x.fillStyle = PIERRE; x.fillRect(u - 7, v - 7, c * l + 14, r * h + 14);
    const allumee = al() > 0.16;
    for (let i = 0; i < c; i++) for (let j = 0; j < r; j++) {
      x.fillStyle = allumee ? `hsl(${34 + al() * 8} 92% ${58 + al() * 15 - j * 3}%)` : '#26383a';
      x.fillRect(u + i * l + 2, v + j * h + 2, l - 4, h - 4);
      x.fillStyle = '#3a2a1a80'; x.fillRect(u + i * l + l / 2 - 1, v + j * h + 2, 1.6, h - 4); x.fillRect(u + i * l + 2, v + j * h + h / 2, l - 4, 1.6);
    }
  };
  const pignon = (u: number, l: number, v: number, h: number) => {
    x.fillStyle = '#5a4336'; x.beginPath(); x.moveTo(u, v); x.lineTo(u + l / 2, v - h); x.lineTo(u + l, v); x.fill();
    x.strokeStyle = PIERRE; x.lineWidth = 11; x.lineJoin = 'miter'; x.beginPath(); x.moveTo(u - 7, v + 4); x.lineTo(u + l / 2, v - h - 3); x.lineTo(u + l + 7, v + 4); x.stroke();
    x.fillStyle = PIERRE; x.fillRect(u + l / 2 - 5, v - h - 42, 10, 42); x.beginPath(); x.arc(u + l / 2, v - h - 46, 10, 0, TOUR); x.fill();
  };
  // Le corps du milieu, puis les deux ailes qui avancent.
  cheminee(330, 176, 3); cheminee(560, 140, 2); cheminee(926, 140, 2); cheminee(1130, 176, 3);
  x.fillStyle = TOIT; x.beginPath(); x.moveTo(250, 460); x.lineTo(310, 330); x.lineTo(1226, 330); x.lineTo(1286, 460); x.fill();
  brique(250, 456, 1036, SOL - 456);
  for (const u of [430, 660, 890]) { pignon(u, 216, 458, 140); fenetre(u + 74, 388, 3, 1, 23, 42); }
  for (const u of [446, 906]) { fenetre(u + 22, 516, 6, 2); fenetre(u + 22, 700, 6, 3); }
  fenetre(676, 516, 8, 2);
  for (const u of [90, 1146]) {
    brique(u, 420, 300, SOL - 420); pignon(u, 300, 422, 205);
    fenetre(u + 104, 316, 4, 2); fenetre(u + 58, 480, 8, 3); fenetre(u + 58, 694, 8, 4);
    x.fillStyle = PIERRE; x.fillRect(u - 6, 632, 312, 10); for (const s of [u - 8, u + 288]) for (let v = 430; v < SOL; v += 40) x.fillRect(s, v, 20, 19);
  }
  x.fillStyle = PIERRE; x.fillRect(390, 644, 756, 9); x.fillRect(390, 452, 756, 9);
  // Le porche, deux colonnes et la porte ouverte.
  x.fillStyle = PIERRE; x.fillRect(668, 672, 200, SOL - 672); x.beginPath(); x.moveTo(654, 674); x.lineTo(768, 610); x.lineTo(882, 674); x.fill();
  const hall = x.createRadialGradient(768, 830, 8, 768, 830, 130);
  hall.addColorStop(0, '#fff0c4'); hall.addColorStop(0.5, '#ffc46a'); hall.addColorStop(1, '#b4632a');
  x.fillStyle = hall; x.beginPath(); x.moveTo(714, SOL); x.lineTo(714, 770); x.arc(768, 770, 54, Math.PI, 0); x.lineTo(822, SOL); x.fill();
  // Du lierre sur l'aile gauche, puis la brume au pied des murs.
  for (let i = 0; i < 900; i++) { const v = al(), u = 84 + al() ** 1.6 * 230 * (0.35 + v * 0.65); x.fillStyle = `hsl(${120 + al() * 30} 26% ${12 + al() * 13}%)`; x.beginPath(); x.ellipse(u, 440 + v * 490, 5 + al() * 6, 4 + al() * 4, al() * 3, 0, TOUR); x.fill(); }
  x.globalCompositeOperation = 'source-atop';
  const b = x.createLinearGradient(0, 560, 0, 960);
  b.addColorStop(0, '#9db39c00'); b.addColorStop(1, '#9db39c70');
  x.fillStyle = b; x.fillRect(0, 560, 1536, 400);
});

/** Un buis taillé, feuille par feuille. `forme` trace le contour dans 400 × 640 ; la lampe l'éclaire du côté `lampe` (0 à gauche, 1 à droite). */
const buis = (graine: number, lampe: number, forme: (x: Dessin) => void, creux?: (x: Dessin) => void): CanvasTexture => toile(400, 640, (x) => {
  const al = des(graine), contour = new Path2D();
  x.clearRect(0, 0, 400, 640);
  // Le socle carré, une haie basse.
  contour.rect(58, 548, 284, 90);
  x.beginPath(); forme(x);
  const dedans = (u: number, v: number) => x.isPointInPath(u, v) || x.isPointInPath(contour, u, v);
  const feuilles: [number, number][] = [];
  while (feuilles.length < 6500) { const u = al() * 400, v = al() * 640; if (dedans(u, v)) feuilles.push([u, v]); }
  x.fillStyle = '#12241a'; x.fill(); x.fill(contour);
  for (const [u, v] of feuilles) {
    const cote = 1 - Math.abs(u / 400 - lampe), clair = 11 + 36 * cote ** 2.2 + al() * 11 - (v / 640) * 6;
    x.fillStyle = `hsl(${88 + al() * 34} ${11 + al() * 9}% ${clair}%)`;
    x.beginPath(); x.ellipse(u, v, 3 + al() * 3.4, 2 + al() * 2, al() * 3, 0, TOUR); x.fill();
  }
  if (creux) { x.globalCompositeOperation = 'destination-out'; x.lineCap = 'round'; creux(x); }
});
const pion = (x: Dessin) => {
  x.moveTo(96, 552); x.quadraticCurveTo(150, 470, 158, 330); x.lineTo(118, 318); x.lineTo(118, 288); x.lineTo(282, 288); x.lineTo(282, 318); x.lineTo(242, 330); x.quadraticCurveTo(250, 470, 304, 552); x.closePath();
  x.moveTo(292, 206); x.arc(200, 206, 92, 0, TOUR);
};
const cavalier = (x: Dessin) => {
  x.moveTo(92, 552); x.bezierCurveTo(120, 460, 62, 380, 80, 270); x.bezierCurveTo(94, 180, 140, 112, 204, 88); x.lineTo(214, 36); x.lineTo(250, 86);
  x.bezierCurveTo(304, 116, 330, 180, 372, 240); x.bezierCurveTo(388, 270, 372, 304, 344, 306); x.bezierCurveTo(316, 306, 300, 284, 262, 292); x.bezierCurveTo(238, 298, 226, 312, 224, 330);
  x.bezierCurveTo(262, 390, 300, 440, 308, 552); x.closePath();
};
const fou = (x: Dessin) => {
  x.moveTo(98, 552); x.quadraticCurveTo(156, 480, 164, 344); x.lineTo(122, 332); x.lineTo(122, 302); x.lineTo(278, 302); x.lineTo(278, 332); x.lineTo(236, 344); x.quadraticCurveTo(244, 480, 302, 552); x.closePath();
  x.moveTo(200, 300); x.bezierCurveTo(96, 290, 104, 170, 200, 72); x.bezierCurveTo(296, 170, 304, 290, 200, 300);
  x.moveTo(224, 54); x.arc(200, 54, 24, 0, TOUR);
};
const fente = (x: Dessin) => { x.lineWidth = 15; x.beginPath(); x.moveTo(214, 214); x.lineTo(270, 138); x.stroke(); };

/** Un réverbère de fonte et sa lanterne. */
const reverbere = (): CanvasTexture => toile(128, 1024, (x) => {
  x.clearRect(0, 0, 128, 1024);
  x.fillStyle = '#141c1a'; x.fillRect(58, 180, 12, 844); x.fillRect(50, 900, 28, 124); x.fillRect(40, 984, 48, 40); x.fillRect(46, 186, 36, 10); x.fillRect(24, 226, 80, 7);
  x.beginPath(); x.moveTo(38, 60); x.lineTo(64, 18); x.lineTo(90, 60); x.fill(); x.fillRect(61, 4, 6, 18);
  const g = x.createRadialGradient(64, 120, 4, 64, 120, 70);
  g.addColorStop(0, '#fff8df'); g.addColorStop(1, '#ffc066');
  x.fillStyle = g; x.beginPath(); x.moveTo(36, 62); x.lineTo(92, 62); x.lineTo(80, 180); x.lineTo(48, 180); x.fill();
  x.fillStyle = '#141c1a'; x.fillRect(62, 60, 3, 122); x.fillRect(32, 58, 64, 6);
});

/** Une pluie fine, tout autour et loin derrière le plateau : elle ne passe jamais devant l'échiquier. */
const pluie = (rayon: number, tuiles: number, vitesse: number, force: number, graine: number): Couche => {
  const t = toile(512, 512, (x) => {
    const al = des(graine);
    x.clearRect(0, 0, 512, 512);
    for (let i = 0; i < 60; i++) {
      const u = al() * 512, v = al() * 512, l = 50 + al() * 90;
      x.strokeStyle = `rgba(214,232,222,${0.2 + al() * 0.5})`; x.lineWidth = 0.8 + al() * 1.1;
      for (const a of [-512, 0, 512]) for (const b of [-512, 0, 512]) { x.beginPath(); x.moveTo(u + a, v + b); x.lineTo(u + a - l * 0.07, v + b + l); x.stroke(); }
    }
  });
  t.wrapS = t.wrapT = RepeatWrapping;
  t.repeat.set(tuiles, 2);
  const m = new MeshBasicMaterial({ map: t, side: BackSide, transparent: true, depthWrite: false, fog: false, blending: AdditiveBlending });
  const objet = new Mesh(new CylinderGeometry(rayon, rayon, 22, 48, 1, true), m);
  objet.position.y = 10; objet.renderOrder = -0.5;
  return { objet, eclairer: (f, s) => { m.color.setScalar(f * force); t.offset.y = (s * vitesse) % 1; }, dispose: () => t.dispose() };
};

export function manoirAnglais(ambiance: Partition['ambiance']): Decor {
  const halo = (x: number, y: number, z: number, taille: number, force: number) => lueur({ taille, x, y, z, couleur: ambiance.ville, force });
  const taille = (t: CanvasTexture, x: number, z: number, haut: number) => monument(t, { large: haut * 0.625, haut, x, y: haut / 2 - 0.9, z, force: 1.05 });
  return reunir([
    horizon(parc(), 0.62, 14),
    monument(manoir(), { large: 23, haut: 14.4, x: 0.2, y: 6.1, z: -29, force: 0.8 }),
    halo(0.2, 2.1, -28.6, 8, 0.5),
    taille(buis(71, 0.95, cavalier), -13.4, -24, 11.6),
    taille(buis(29, 0.05, fou, fente), 14, -24, 11.8),
    taille(buis(53, 0.1, pion), -5.6, -25.5, 6.4),
    ...[-9.7, 9.8].flatMap((x) => [monument(reverbere(), { large: 1.1, haut: 8.8, x, y: 3.5, z: -23, force: 1.1 }), halo(x, 6.9, -22.9, 7.5, 0.75)]),
    pluie(20, 9, 1.25, 0.34, 83), pluie(16.5, 6, 1.7, 0.26, 47),
  ]);
}
