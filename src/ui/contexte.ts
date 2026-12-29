import type { Station } from '../contenu/types.ts';
import type { Progression } from '../logique/progression.ts';

export interface Ctx {
  p: Progression;
  auj: string;
  maj: (f: (p: Progression) => Progression) => void;
  aller: (route: string) => void;
}
export const dateLisible = (jour: string): string => {
  const [a, m, j] = jour.split('-').map(Number) as [number, number, number];
  return new Intl.DateTimeFormat('fr-CA', { day: 'numeric', month: 'long' }).format(new Date(a, m - 1, j, 12)).replace(/^1 /, '1er ');
};
export const routeStation = (opening: string, s: Station): string => `#/${opening}/${s}`;
