import { ralentir } from '../lent.ts';
import type { Partition } from '../partition.ts';
import { ALIEN_GAMBIT } from './alien-gambit.ts';
import { CARO_KANN } from './caro-kann.ts';
import { DUTCH } from './dutch.ts';
import { ENGLISH } from './english.ts';
import { FRENCH } from './french.ts';
import { ITALIAN } from './italian.ts';
import { KINGS_GAMBIT } from './kings-gambit.ts';
import { KINGS_INDIAN } from './kings-indian.ts';
import { LONDON } from './london.ts';
import { NIMZO_INDIAN } from './nimzo-indian.ts';
import { QUEENS_GAMBIT } from './queens-gambit.ts';
import { RUY_LOPEZ } from './ruy-lopez.ts';
import { SCANDINAVIAN } from './scandinavian.ts';
import { SCOTCH } from './scotch.ts';
import { SICILIAN } from './sicilian.ts';
import { SLAV } from './slav.ts';
import { VIENNA } from './vienna.ts';

/** Les partitions telles qu'écrites, au rythme de la musique d'origine. */
export const PARTITIONS: Record<string, Partition> = { london: LONDON, 'ruy-lopez': RUY_LOPEZ, italian: ITALIAN, scotch: SCOTCH, vienna: VIENNA, 'queens-gambit': QUEENS_GAMBIT, 'kings-gambit': KINGS_GAMBIT, english: ENGLISH, sicilian: SICILIAN, french: FRENCH, 'caro-kann': CARO_KANN, scandinavian: SCANDINAVIAN, 'kings-indian': KINGS_INDIAN, slav: SLAV, 'nimzo-indian': NIMZO_INDIAN, dutch: DUTCH, 'alien-gambit': ALIEN_GAMBIT };
/** Chaque opening a son film (testé), au rythme où on le regarde. */
export const FILMS: Record<string, Partition> = Object.fromEntries(Object.entries(PARTITIONS).map(([id, p]) => [id, ralentir(id, p)]));
