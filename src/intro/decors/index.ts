import type { Partition } from '../partition.ts';
import { barcelone } from './barcelone.ts';
import { berlin } from './berlin.ts';
import type { Decor } from './commun.ts';
import { ecosse } from './ecosse.ts';
import { espace } from './espace.ts';
import { inde } from './inde.ts';
import { londres } from './londres.ts';
import { palais } from './palais.ts';
import { paris } from './paris.ts';
import { pise } from './pise.ts';
import { sicile } from './sicile.ts';
import { vienne } from './vienne.ts';

/** Un décor par film. */
export const DECORS = { londres, barcelone, pise, ecosse, palais, vienne, sicile, paris, berlin, inde, espace } satisfies Record<string, (ambiance: Partition['ambiance']) => Decor>;
export type NomDecor = keyof typeof DECORS;
