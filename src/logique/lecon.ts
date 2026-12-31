import type { Chapitre, Coup } from '../contenu/types.ts';
import { position } from './juger.ts';

/** Un demi-coup d'une leçon. `fen` : la position une fois joué. `coup` : présent quand c'est à l'élève. */
export interface Pli { fen: string; uci: string; san: string; coup?: Coup }
/** `camp` : celui de l'élève. */
export interface Trame { depart: string; plis: Pli[]; camp: 'w' | 'b' }

function derouler(avant: string, coups: { san: string; coup?: Coup }[]): Omit<Trame, 'camp'> {
  const c = position(avant);
  const depart = c.fen();
  return { depart, plis: coups.map((x) => { const m = c.move(x.san); return { ...x, uci: m.lan, fen: c.fen() }; }) };
}

export function trame(ch: Chapitre): Trame {
  const t = derouler(ch.avant, [
    ...(ch.reponse ? [{ san: ch.reponse }] : []),
    ...ch.coups.flatMap((coup) => [{ san: coup.san, coup }, ...(coup.reponse ? [{ san: coup.reponse }] : [])]),
  ]);
  return { ...t, camp: t.depart.includes(' w ') === !ch.reponse ? 'w' : 'b' };
}

export const trameEpilogue = ({ epilogue: e }: Chapitre): Omit<Trame, 'camp'> | undefined => e && derouler(e.avant, e.coups.map((san) => ({ san })));
