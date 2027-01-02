import type { IdChapitre } from '../contenu/types.ts';
import type { Progression } from '../logique/progression.ts';
import type { Connexion } from './connexion.ts';

export interface Ctx {
  p: Progression;
  auj: string;
  maj: (f: (p: Progression) => Progression) => void;
  aller: (route: string) => void;
  /** L'opening où tu jouais la dernière fois, sur cet appareil. */
  dernier?: string | null;
  connexion?: Connexion | undefined;
}
export const dateLisible = (jour: string): string => {
  const [a, m, j] = jour.split('-').map(Number) as [number, number, number];
  return new Intl.DateTimeFormat('fr-CA', { day: 'numeric', month: 'long' }).format(new Date(a, m - 1, j, 12)).replace(/^1 /, '1er ');
};
export const routeLecon = (opening: string, id: IdChapitre): string => `#/${opening}/lecon/${id}`;
/** Une partie. Avec une leçon : l'adversaire va vers elle. */
export const routePartie = (opening: string, id?: IdChapitre): string => `#/${opening}/partie${id ? `/${id}` : ''}`;
export const routeExercer = (opening: string, id: IdChapitre): string => `#/${opening}/exercer/${id}`;
