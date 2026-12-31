import type { Partition } from '../partition.ts';
import { barcelone } from './barcelone.ts';
import { berlin } from './berlin.ts';
import { camp } from './camp.ts';
import type { Decor } from './commun.ts';
import { copenhague } from './copenhague.ts';
import { ecosse } from './ecosse.ts';
import { espace } from './espace.ts';
import { fjord } from './fjord.ts';
import { inde } from './inde.ts';
import { londres } from './londres.ts';
import { manoirAnglais } from './manoir.ts';
import { palais } from './palais.ts';
import { paris } from './paris.ts';
import { pise } from './pise.ts';
import { polder } from './polder.ts';
import { prague } from './prague.ts';
import { sicile } from './sicile.ts';
import { vienne } from './vienne.ts';

/** Un décor par film. */
export const DECORS = { londres, barcelone, pise, ecosse, palais, vienne, sicile, paris, berlin, fjord, inde, prague, camp, copenhague, manoir: manoirAnglais, polder, espace } satisfies Record<string, (ambiance: Partition['ambiance']) => Decor>;
export type NomDecor = keyof typeof DECORS;
