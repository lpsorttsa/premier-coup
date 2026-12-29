import type { Lecon, Situation, Station, Verdicts } from './types.ts';
import { LECONS, SITUATIONS } from './london/situations.ts';
import verdictsLondon from './london/verdicts.json';

/** Tout ce que l'app sait d'un opening prêt. */
export interface Contenu { lecons: Lecon[]; situations: Situation[]; verdicts: Verdicts }
export const CONTENUS: Record<string, Contenu> = {
  london: { lecons: LECONS, situations: SITUATIONS, verdicts: verdictsLondon as unknown as Verdicts },
};

export interface InfoStation { nom: string; detail: string; coup?: string }
export const INFOS: Record<Station, InfoStation> = {
  intro: { nom: 'L’intro', detail: 'Le London en 40 secondes' },
  bases: { nom: 'Les bases', detail: 'La pyramide et le saut en e5' },
  c5: { nom: 'Il joue c5', detail: 'Il attaque ton centre', coup: 'c5' },
  qb6: { nom: 'Il joue Db6', detail: 'Il vise ton pion b2', coup: 'Db6' },
  bf5: { nom: 'Il joue Ff5', detail: 'Il copie ton idée', coup: 'Ff5' },
  bd6: { nom: 'Il joue Fd6', detail: 'Il veut échanger ton fou', coup: 'Fd6' },
  g6: { nom: 'Il joue g6', detail: 'Il cache son fou', coup: 'g6' },
  melange: { nom: 'Mélange', detail: 'Tout dans le désordre : 10 sur 12' },
  maitrise: { nom: 'Maîtrisé', detail: 'Encore bon une semaine plus tard' },
};
