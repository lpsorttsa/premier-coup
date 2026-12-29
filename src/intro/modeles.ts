import {
  BoxGeometry, CylinderGeometry, ExtrudeGeometry, LatheGeometry, Shape, SphereGeometry, TorusGeometry, Vector2, type BufferGeometry,
} from 'three';
import { mergeGeometries, mergeVertices, toCreasedNormals } from 'three/addons/utils/BufferGeometryUtils.js';

/** Pièces tournées : chaque profil est une suite [rayon, hauteur] du bas vers le haut. */
const tourner = (profil: [number, number][], segments = 40): BufferGeometry =>
  new LatheGeometry(profil.map(([r, h]) => new Vector2(r, h)), segments);

const pied = (r: number): [number, number][] => [[0, 0], [r, 0], [r, 0.07], [r * 0.93, 0.11], [r * 0.93, 0.14], [r * 0.72, 0.2], [r * 0.6, 0.26]];
const unir = (...g: BufferGeometry[]) => mergeGeometries(g.map((x) => { const y = x.index ? x.toNonIndexed() : x; if (y.hasAttribute('uv')) y.deleteAttribute('uv'); return y; }))!;

function cavalier(): BufferGeometry {
  // Tête de cheval de profil, tournée vers +x, puis extrudée.
  const s = new Shape();
  s.moveTo(-0.24, 0.18);
  s.bezierCurveTo(-0.34, 0.45, -0.32, 0.82, -0.08, 1.04);
  s.lineTo(-0.06, 1.2);
  s.lineTo(0.04, 1.08);
  s.bezierCurveTo(0.16, 1.02, 0.24, 0.9, 0.3, 0.8);
  s.lineTo(0.4, 0.68);
  s.bezierCurveTo(0.43, 0.6, 0.38, 0.55, 0.32, 0.56);
  s.lineTo(0.24, 0.6);
  s.bezierCurveTo(0.16, 0.62, 0.12, 0.62, 0.08, 0.6);
  s.bezierCurveTo(0.16, 0.48, 0.25, 0.36, 0.24, 0.18);
  s.closePath();
  const tete = new ExtrudeGeometry(s, { depth: 0.16, bevelEnabled: true, bevelThickness: 0.07, bevelSize: 0.045, bevelSegments: 4, curveSegments: 14 });
  tete.translate(0, 0, -0.08);
  tete.rotateY(Math.PI / 2);
  // Lisse les courbes de l'encolure, garde les vraies arêtes.
  tete.deleteAttribute('uv');
  tete.deleteAttribute('normal');
  const lisse = toCreasedNormals(mergeVertices(tete, 1e-3), 0.7);
  return unir(tourner([...pied(0.36), [0.26, 0.28], [0, 0.28]]), lisse);
}

export function geometries(): Record<string, BufferGeometry> {
  const creneaux = Array.from({ length: 6 }, (_, i) => {
    const b = new BoxGeometry(0.13, 0.13, 0.09);
    b.translate(0, 0.98, 0.215);
    b.rotateY((i * Math.PI) / 3);
    return b;
  });
  const perles = Array.from({ length: 8 }, (_, i) => {
    const b = new SphereGeometry(0.05, 12, 10);
    b.translate(0, 1.5, 0.2);
    b.rotateY((i * Math.PI) / 4);
    return b;
  });
  const boule = (r: number, h: number) => { const g = new SphereGeometry(r, 28, 20); g.translate(0, h, 0); return g; };
  const barre = (l: number, H: number, h: number) => { const g = new BoxGeometry(l, H, 0.07); g.translate(0, h, 0); return g; };
  return {
    p: unir(tourner([...pied(0.3), [0.13, 0.36], [0.1, 0.52], [0.19, 0.56], [0.19, 0.6], [0.08, 0.63], [0, 0.63]]), boule(0.17, 0.76)),
    r: unir(tourner([...pied(0.36), [0.22, 0.34], [0.19, 0.68], [0.27, 0.76], [0.28, 0.93], [0.17, 0.93], [0.17, 0.86], [0, 0.86]]), ...creneaux),
    n: cavalier(),
    b: unir(tourner([...pied(0.34), [0.16, 0.4], [0.11, 0.76], [0.22, 0.81], [0.22, 0.85], [0.1, 0.9], [0.17, 1], [0.185, 1.1], [0.13, 1.26], [0.04, 1.36], [0, 1.37]]), boule(0.055, 1.4)),
    q: unir(tourner([...pied(0.38), [0.19, 0.44], [0.12, 0.98], [0.25, 1.05], [0.25, 1.1], [0.13, 1.16], [0.17, 1.32], [0.24, 1.5], [0.17, 1.5], [0.1, 1.54], [0, 1.58]]), ...perles, boule(0.07, 1.62)),
    k: unir(tourner([...pied(0.39), [0.2, 0.46], [0.13, 1.06], [0.27, 1.14], [0.27, 1.19], [0.14, 1.25], [0.18, 1.42], [0.24, 1.6], [0.12, 1.68], [0, 1.7]]), barre(0.07, 0.3, 1.83), barre(0.22, 0.07, 1.86)),
  };
}

/** Lampadaire à lanterne, pied au sol. */
export function lampadaire(): { metal: BufferGeometry; verre: BufferGeometry } {
  const croix = new CylinderGeometry(0.035, 0.035, 0.9, 10);
  croix.rotateZ(Math.PI / 2);
  croix.translate(0, 4.4, 0);
  const chapeau = new CylinderGeometry(0.06, 0.42, 0.32, 6);
  chapeau.translate(0, 5.72, 0);
  const anneau = new TorusGeometry(0.24, 0.03, 8, 6);
  anneau.rotateX(Math.PI / 2);
  anneau.translate(0, 4.82, 0);
  const pointe = new SphereGeometry(0.07, 12, 10);
  pointe.translate(0, 5.93, 0);
  const verre = new CylinderGeometry(0.34, 0.2, 0.74, 6);
  verre.translate(0, 5.19, 0);
  return { metal: unir(tourner([[0, 0], [0.4, 0], [0.4, 0.2], [0.24, 0.32], [0.2, 0.9], [0.13, 1], [0.08, 1.2], [0.065, 4.6], [0.15, 4.7], [0.18, 4.8], [0, 4.82]], 20), croix, chapeau, anneau, pointe), verre };
}
