import type { Chapitre, Coup } from '../contenu/types.ts';
import { position } from './juger.ts';

/** Un demi-coup d'une leçon. `fen` : la position une fois joué. `coup` : présent quand c'est à l'élève. */
export interface Pli { fen: string; uci: string; san: string; coup?: Coup }
export interface Trame { depart: string; plis: Pli[] }

function derouler(avant: string, coups: { san: string; coup?: Coup }[]): Trame {
  const c = position(avant);
  const depart = c.fen();
  return { depart, plis: coups.map((x) => { const m = c.move(x.san); return { ...x, uci: m.lan, fen: c.fen() }; }) };
}

export const trame = (ch: Chapitre): Trame => derouler(ch.avant, [
  ...(ch.noir ? [{ san: ch.noir }] : []),
  ...ch.coups.flatMap((coup) => [{ san: coup.san, coup }, ...(coup.noir ? [{ san: coup.noir }] : [])]),
]);

export const trameEpilogue = ({ epilogue: e }: Chapitre): Trame | undefined => e && derouler(e.avant, e.coups.map((san) => ({ san })));
