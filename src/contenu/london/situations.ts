import type { Lecon, Situation } from '../types.ts';
import * as attaque from './attaque.ts';
import * as bases from './bases.ts';
import * as bd6 from './bd6.ts';
import * as bf5 from './bf5.ts';
import * as c5 from './c5.ts';
import * as g6 from './g6.ts';
import * as qb6 from './qb6.ts';

const parties = [bases, c5, qb6, bf5, bd6, g6];
export const LECONS: Lecon[] = parties.map((p) => p.lecon);
export const SITUATIONS: Situation[] = [...parties, attaque].flatMap((p) => p.situations);
