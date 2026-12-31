import { CHAPITRES_LONDON } from './london/chapitres.ts';
import { SITUATIONS } from './london/situations.ts';
import verdictsLondon from './london/verdicts.json';
import type { Chapitre, IdChapitre, Situation, Verdicts } from './types.ts';

/** Tout ce que l'app sait d'un opening prêt. */
export interface Contenu { chapitres: Chapitre[]; situations: Situation[]; verdicts: Verdicts }
export const CONTENUS: Record<string, Contenu> = {
  london: { chapitres: CHAPITRES_LONDON, situations: SITUATIONS, verdicts: verdictsLondon as unknown as Verdicts },
};
export const chapitre = (opening: string, id: IdChapitre): Chapitre => CONTENUS[opening]!.chapitres.find((c) => c.id === id)!;

/** Les deux séries qui prouvent que c'est acquis. */
export const EXAMENS = {
  melange: { nom: 'Mélange', detail: 'Tout dans le désordre : 10 sur 12' },
  maitrise: { nom: 'Maîtrisé', detail: 'Encore bon une semaine plus tard' },
} as const;
export type Examen = keyof typeof EXAMENS;
