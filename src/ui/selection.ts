import type { Move } from 'chess.js';

export interface Selection { choisie: string | null; coup?: string }
export const AU_REPOS: Selection = { choisie: null };

const trouver = (legaux: Move[], de: string, vers: string): string | undefined => {
  const coups = legaux.filter((m) => m.from === de && m.to === vers);
  return (coups.find((m) => m.promotion === 'q') ?? coups[0])?.lan;
};

/** Toucher une case, ou Entrée au clavier. */
export function toucher(s: Selection, cible: string, legaux: Move[], bloque: boolean): Selection {
  if (bloque) return AU_REPOS;
  if (s.choisie) {
    const coup = trouver(legaux, s.choisie, cible);
    if (coup) return { choisie: null, coup };
    if (s.choisie === cible) return AU_REPOS;
  }
  return legaux.some((m) => m.from === cible) ? { choisie: cible } : AU_REPOS;
}

/** Glisser une pièce et la lâcher. */
export function deplacer(de: string, vers: string, legaux: Move[], bloque: boolean): Selection {
  if (bloque) return AU_REPOS;
  const coup = trouver(legaux, de, vers);
  return coup ? { choisie: null, coup } : { choisie: de };
}
