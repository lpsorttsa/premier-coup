import { CHAPITRES } from './types.ts';

/** L'ordre des leçons de chaque opening prêt. La dernière est toujours la partie complète ; toutes les autres ouvrent le Mélange.
 *  Ces noms sont écrits dans les sauvegardes : on en ajoute, on n'en renomme jamais. */
export const LECONS: Record<string, readonly string[]> = {
  london: CHAPITRES,
  'caro-kann': ['depart', 'porte', 'roque', 'attaque', 'e5', 'exd5', 'c4', 'f3', 'cf3', 'partie'],
  'alien-gambit': ['depart', 'sacrifice', 'fg4', 'attaque', 'ff5', 'defense', 'refus', 'classique', 'partie'],
  sicilian: ['depart', 'maison', 'roque', 'attaque', 'd4', 'fc4', 'c3', 'cc3', 'morra', 'partie'],
  french: ['depart', 'chaine', 'fou', 'attaque', 'exd5', 'cc3', 'cd2', 'fd3', 'cf3', 'partie'],
  italian: ['depart', 'centre', 'roque', 'attaque', 'cf6', 'fc5', 'h6', 'd6', 'cd4', 'partie'],
  scotch: ['depart', 'pieces', 'echange', 'attaque', 'fc5', 'cf6', 'dh4', 'cxd4', 'fb4', 'partie'],
  'queens-gambit': ['depart', 'pieces', 'roque', 'attaque', 'dxc4', 'b5', 'c6', 'cf6', 'e5', 'partie'],
  'kings-indian': ['depart', 'roque', 'tempete', 'attaque', 'cf3', 'f3', 'f4', 'fg5', 'sansc4', 'partie'],
  vienna: ['depart', 'chasse', 'colonne', 'attaque', 'exf4', 'd5', 'cc6', 'fc5', 'd6', 'partie'],
  'ruy-lopez': ['depart', 'roque', 'centre', 'attaque', 'a6', 'cf6', 'd6', 'fc5', 'cd4', 'partie'],
  scandinavian: ['depart', 'fou', 'roque', 'attaque', 'fd2', 'cf3', 'd4', 'e5', 'cc3', 'partie'],
  slav: ['depart', 'fou', 'roque', 'attaque', 'echange', 'e3', 'ce5', 'dame', 'cc3', 'partie'],
  'kings-gambit': ['depart', 'roque', 'colonne', 'attaque', 'g5', 'd6', 'fc5', 'cc6', 'd5', 'partie'],
  english: ['depart', 'echange', 'saut', 'attaque', 'fc5', 'c5', 'e6', 'g6', 'd5', 'partie'],
  'nimzo-indian': ['depart', 'e4', 'roque', 'attaque', 'fd2', 'dc2', 'a3', 'cf3', 'sansc4', 'partie'],
  dutch: ['depart', 'fous', 'roque', 'attaque', 'c4', 'g3', 'fg5', 'cc3', 'gambit', 'partie'],
};
export const leconsDe = (opening: string): readonly string[] => (Object.hasOwn(LECONS, opening) ? LECONS[opening]! : []);
