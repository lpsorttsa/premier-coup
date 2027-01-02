import type { Ligne } from './moteur.ts';
import { MAT } from './moteur.ts';

export const NIVEAUX = ['facile', 'moyen', 'difficile'] as const;
export type Niveau = (typeof NIVEAUX)[number];
/** `cache` : un niveau tiré au hasard, révélé au bilan seulement. */
export type Choix = Niveau | 'cache';
export const tirerNiveau = (choix: Choix, hasard: () => number): Niveau => (choix === 'cache' ? auHasard(NIVEAUX, hasard) : choix);
interface Force {
  nom: string; detail: string;
  profondeur: number; lignes: number;
  /** Chance de choisir exprès une faute, et sa taille en centipions. */
  faute: number; taille: [number, number];
  /** Sinon : au hasard parmi les coups presque aussi bons que le meilleur. */
  marge: number;
  /** Chance de ne pas voir un mat tout de suite. */
  oublieMat: number;
}
export const FORCES: Record<Niveau, Force> = {
  facile: { nom: 'Facile', detail: 'Il fait de vraies fautes', profondeur: 4, lignes: 60, faute: 0.6, taille: [150, 600], marge: 130, oublieMat: 0.5 },
  moyen: { nom: 'Moyen', detail: 'Il se trompe parfois', profondeur: 6, lignes: 40, faute: 0.28, taille: [100, 400], marge: 70, oublieMat: 0.2 },
  difficile: { nom: 'Difficile', detail: 'Il se trompe rarement', profondeur: 8, lignes: 30, faute: 0.12, taille: [80, 350], marge: 35, oublieMat: 0 },
};

const auHasard = <T>(l: readonly T[], hasard: () => number): T => l[Math.min(l.length - 1, Math.floor(hasard() * l.length))]!;

/** Le coup du moteur, affaibli selon le niveau. `lignes` : du meilleur au moins bon. */
export function choisirCoup(lignes: readonly Ligne[], niveau: Niveau, hasard: () => number): string {
  const f = FORCES[niveau], sansMat = lignes.filter((l) => l.cp < MAT - 2);
  if (sansMat.length && sansMat.length < lignes.length) {
    if (hasard() >= f.oublieMat) return lignes[0]!.uci;
    lignes = sansMat;
  }
  const haut = lignes[0]!.cp;
  // Se faire mater tout de suite n'apprend rien à l'élève : on l'évite tant qu'il y a autre chose.
  const vivants = lignes.filter((l) => l.cp > -MAT + 6), jouables = vivants.length ? vivants : lignes;
  if (hasard() < f.faute) {
    const fautes = jouables.filter((l) => haut - l.cp >= f.taille[0] && haut - l.cp <= f.taille[1]);
    if (fautes.length) return auHasard(fautes, hasard).uci;
  }
  return auHasard(jouables.filter((l) => haut - l.cp <= f.marge), hasard)?.uci ?? lignes[0]!.uci;
}

/** Un coup raisonnable qui n'est pas dans les leçons, s'il y en a un. */
export function choisirSurprise(lignes: readonly Ligne[], connus: ReadonlySet<string>, hasard: () => number): string | null {
  const l = lignes.filter((x) => lignes[0]!.cp - x.cp <= 90 && !connus.has(x.uci));
  return l.length ? auHasard(l, hasard).uci : null;
}

/** La plupart des parties pratiquent les cas des leçons. Une sur cinq en sort. */
export const PART_SURPRISE = 1 / 5;
/** À quel coup de l'adversaire (compté après ceux de l'ouverture) la surprise arrive, ou `null`. */
export const tirerSurprise = (hasard: () => number): number | null => (hasard() < PART_SURPRISE ? 1 + Math.floor(hasard() * 4) : null);
