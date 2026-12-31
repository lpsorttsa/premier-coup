import { ralentir } from '../lent.ts';
import type { Partition } from '../partition.ts';
import { ALIEN_GAMBIT } from './alien-gambit.ts';
import { CARO_KANN } from './caro-kann.ts';
import { FRENCH } from './french.ts';
import { ITALIAN } from './italian.ts';
import { KINGS_INDIAN } from './kings-indian.ts';
import { LONDON } from './london.ts';
import { QUEENS_GAMBIT } from './queens-gambit.ts';
import { RUY_LOPEZ } from './ruy-lopez.ts';
import { SCOTCH } from './scotch.ts';
import { SICILIAN } from './sicilian.ts';
import { VIENNA } from './vienna.ts';

/** Les partitions telles qu'écrites, au rythme de la musique d'origine. */
export const PARTITIONS: Record<string, Partition> = { london: LONDON, 'ruy-lopez': RUY_LOPEZ, italian: ITALIAN, scotch: SCOTCH, vienna: VIENNA, 'queens-gambit': QUEENS_GAMBIT, sicilian: SICILIAN, french: FRENCH, 'caro-kann': CARO_KANN, 'kings-indian': KINGS_INDIAN, 'alien-gambit': ALIEN_GAMBIT };
/** Chaque opening a son film (testé), au rythme où on le regarde. */
export const FILMS: Record<string, Partition> = Object.fromEntries(Object.entries(PARTITIONS).map(([id, p]) => [id, ralentir(id, p)]));
