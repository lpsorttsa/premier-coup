import type { NomDecor } from './decors/index.ts';

/**
 * Une partition décrit un film au complet : coups, plans, lumières, textes, sons.
 * Un autre opening = une autre partition dans `films/` ; le moteur ne change pas.
 * Repère : a1 en bas à gauche, une case = 1, centre du plateau = 0, les Blancs du côté +z. Un roi mesure 2,1.
 */
export type V3 = [number, number, number];
/** Un endroit : des coordonnées, une case, ou une pièce qu'on suit (nommée par sa case de départ). `h` = hauteur. */
export type Point = V3 | { case: string; h?: number } | { piece: string; h?: number };

export interface Coup {
  /** Le moment où la pièce touche (ou frappe). `d` : durée du geste avant ce moment. */
  t: number; san: string; d?: number;
  /** Un coup fort : la pièce s'élance, frappe, et la caméra tremble. */
  impact?: boolean;
  /** Hauteur du saut, pour un cavalier surtout. */
  saut?: number;
}
export interface Plan {
  t: number;
  /** La caméra glisse de `de` à `a` jusqu'au plan suivant. */
  de: V3; a?: V3;
  vise: Point; viseA?: Point;
  /** Ce qui est net ; sinon, ce qu'on vise. */
  net?: Point; netA?: Point;
  /** Angle du carré central, en degrés : il reste visible sur un écran debout comme couché. */
  focale: number;
  /** 0 = tout est net, 1 = flou de photo, 2 = gros plan. */
  flou?: number;
  roulis?: number;
  allure?: 'egal' | 'doux' | 'freine' | 'elance';
}
/** Un trait de lumière au ras du bois : cette pièce garde cette case (`a` : une ou plusieurs). Pour un coup qu'elle pourrait jouer sans rien y garder (un pion qui avance), `avance`. */
export interface Rayon { t: number; fin: number; de: string; a: string | string[]; avance?: true }
export interface Partition {
  duree: number;
  /** Battements à la minute de la musique (120 par défaut) : coups et coupes tombent sur les demi-temps. */
  tempo?: number;
  /** Moment où le titre de la fin et le bouton arrivent. */
  final: number;
  /** Mot géant posé derrière les pièces, puis titre de la fin. */
  lieu: { texte: string; t: number; fin: number };
  titre: string;
  /** Le camp de l'élève : l'échiquier à plat se tourne de son côté. */
  camp: 'w' | 'b';
  decor: NomDecor;
  accroche: string;
  coups: Coup[];
  /** Seulement si la partie finit par un mat. `vers` : le sens de la chute, en x et z (longueur 1), là où rien ne le gêne ; `t` : il touche le bois. */
  chute?: { t: number; d: number; case: string; vers: [number, number] };
  /** `*e5*` : le mot prend la couleur des rayons. */
  textes: { t: number; fin: number; texte: string; grand?: boolean }[];
  /** L'outil principal pour montrer « contrôle ». Les tests vérifient que la pièce garde vraiment la case, du début à la fin. */
  rayons: Rayon[];
  /** Les coups de l'élève qu'on sait risqués (le film doit le dire) : `npm run verifier` les laisse passer. */
  risques?: string[];
  /** Le reste s'assombrit (`nuit`, de 0 à 1) et une douche de lumière tombe sur chaque case. Trois cases au plus. */
  lumieres: { t: number; fin: number; cases: string[]; nuit: number }[];
  /** Le temps des poussières et des pièces prises ralentit. */
  ralentis: { t: number; fin: number; vitesse: number }[];
  plans: Plan[];
  /** La lumière monte à partir d'ici. */
  aube: number;
  ambiance: { fond: number; cle: number; contre: number; ville: number };
  musique: string;
}
export const DOUCHES = 3;
