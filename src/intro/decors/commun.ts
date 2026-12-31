import { AdditiveBlending, BackSide, CylinderGeometry, Mesh, MeshBasicMaterial, PlaneGeometry, RepeatWrapping, type CanvasTexture } from 'three';
import { toile } from '../modeles.ts';

/**
 * Ce qu'on devine au loin, derrière le camp d'en face (vers -z ; pour un film des Noirs, la scène tourne tout d'un demi-tour).
 * `eclairer` suit la lumière du film : `force` de 0 à 1, `t` en secondes, pour ce qui bouge un peu.
 */
export interface Decor { objets: Mesh[]; eclairer: (force: number, t: number) => void; dispose: () => void }
export interface Couche { objet: Mesh; eclairer: Decor['eclairer']; dispose: () => void }

const couche = (geo: PlaneGeometry | CylinderGeometry, m: MeshBasicMaterial, rang: number, eclairer: Decor['eclairer'], jeter: CanvasTexture): Couche => {
  m.transparent = true; m.depthWrite = false; m.fog = false;
  const objet = new Mesh(geo, m);
  objet.renderOrder = rang;
  return { objet, eclairer, dispose: () => jeter.dispose() };
};

/** Un dessin (1024 × 256, bas transparent en haut) qui fait le tour de l'horizon, trois fois. Ses bords gauche et droit se rejoignent. */
export function horizon(t: CanvasTexture, force: number, haut = 11): Couche {
  t.wrapS = RepeatWrapping;
  t.repeat.set(3, 1);
  const m = new MeshBasicMaterial({ map: t, side: BackSide });
  const c = couche(new CylinderGeometry(34, 34, haut, 64, 1, true), m, -3, (f) => { m.color.setScalar(f * force); }, t);
  c.objet.position.y = haut / 2 - 1.1;
  return c;
}
/** Une silhouette debout, tournée vers le plateau. `y` : son milieu. */
export function monument(t: CanvasTexture, o: { large: number; haut: number; x: number; y: number; z: number; force: number }): Couche {
  const m = new MeshBasicMaterial({ map: t });
  const c = couche(new PlaneGeometry(o.large, o.haut), m, -2, (f) => { m.color.setScalar(f * o.force); }, t);
  c.objet.position.set(o.x, o.y, o.z);
  c.objet.lookAt(0, o.y, 12);
  return c;
}
/** Un halo de lumière. `vit` : il respire (0 = fixe, 1 = une flamme). */
export function lueur(o: { taille: number; x: number; y: number; z: number; couleur: number; force: number; vit?: number }): Couche {
  const t = toile(128, 128, (x) => {
    const g = x.createRadialGradient(64, 64, 0, 64, 64, 64);
    g.addColorStop(0, '#fff'); g.addColorStop(0.18, '#ffffff70'); g.addColorStop(0.5, '#ffffff1c'); g.addColorStop(1, '#fff0');
    x.fillStyle = g; x.fillRect(0, 0, 128, 128);
  });
  const m = new MeshBasicMaterial({ map: t, blending: AdditiveBlending }), vit = o.vit ?? 0;
  const c = couche(new PlaneGeometry(o.taille, o.taille), m, -1, (f, s) => { m.color.set(o.couleur).multiplyScalar(f * o.force * (1 + vit * 0.35 * (Math.sin(s * 5.1) * 0.6 + Math.sin(s * 8.3 + 1) * 0.4))); }, t);
  c.objet.position.set(o.x, o.y, o.z);
  return c;
}
export const reunir = (couches: Couche[]): Decor => ({
  objets: couches.map((c) => c.objet),
  eclairer: (f, t) => { for (const c of couches) c.eclairer(f, t); },
  dispose: () => { for (const c of couches) c.dispose(); },
});
