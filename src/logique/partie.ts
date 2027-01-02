import { Chess } from 'chess.js';
import { cle, type Livre, type Page } from './livre.ts';
import { MAT, type Moteur } from './moteur.ts';

/** Un coup de la partie. Les champs de jugement existent seulement pour les coups de l'élève. */
export interface CoupJoue {
  uci: string; san: string;
  /** Points de chances de gain perdus (0 à 100). */
  perte?: number;
  /** Le meilleur coup, quand ce n'était pas lui. */
  mieux?: string;
}
export const chances = (cp: number): number => 100 / (1 + Math.exp(-0.00368208 * cp));
export type Note = 'excellent' | 'bon' | 'moyen' | 'mauvais';
/** Limites en points de chances de gain, mesurées contre un Stockfish bien plus fort : à cette profondeur, 88 % des coups presque parfaits passent sans arrêt, et 96 % des grosses fautes sont « mauvais ». */
export const noter = (perte: number): Note => (perte <= 3 ? 'excellent' : perte <= 7 ? 'bon' : perte <= 12 ? 'moyen' : 'mauvais');
export const PROFONDEUR = 17;

export const jouerUci = (c: Chess, uci: string) => c.move({ from: uci.slice(0, 2), to: uci.slice(2, 4), promotion: uci[4] ?? 'q' });
export function rejouer(coups: readonly { uci: string }[]): Chess {
  const c = new Chess();
  for (const x of coups) jouerUci(c, x.uci);
  return c;
}

/** Le prochain coup qui définit l'ouverture, tant que la partie la suit exactement. */
export function attendu(ouverture: string, joues: readonly { san: string }[]): string | undefined {
  const l = ouverture.split(' ');
  return joues.length < l.length && joues.every((x, i) => x.san === l[i]) ? l[joues.length] : undefined;
}

export type Fin = { issue: 'gagne' | 'perdu' | 'nulle'; raison: string };
export function finDe(c: Chess, camp: 'w' | 'b'): Fin | null {
  if (c.isCheckmate()) return c.turn() === camp ? { issue: 'perdu', raison: 'Échec et mat : ton roi est pris.' } : { issue: 'gagne', raison: 'Échec et mat. Bravo !' };
  if (c.isStalemate()) return { issue: 'nulle', raison: c.turn() === camp ? 'Pat : tu n’as plus de coup, mais ton roi n’est pas en échec.' : 'Pat : l’autre n’a plus de coup, mais son roi n’est pas en échec.' };
  if (c.isInsufficientMaterial()) return { issue: 'nulle', raison: 'Il ne reste pas assez de pièces pour mater.' };
  if (c.isThreefoldRepetition()) return { issue: 'nulle', raison: 'La même position est revenue trois fois.' };
  if (c.isDrawByFiftyMoves()) return { issue: 'nulle', raison: 'Cinquante coups sans prise ni coup de pion.' };
  return null;
}

/** La valeur d'une position pour celui qui vient de jouer. */
interface Apres { cp: number; suite: string[] }
async function valeurApres(moteur: Moteur, c: Chess): Promise<Apres> {
  if (c.isCheckmate()) return { cp: MAT, suite: [] };
  if (c.isDraw()) return { cp: 0, suite: [] };
  const [l] = await moteur.analyser(c.fen(), PROFONDEUR - 1);
  return { cp: -l!.cp, suite: l!.suite };
}
/** Ce que vaut la position après ce coup. */
export async function voir(moteur: Moteur, avant: Chess, uci: string): Promise<Apres> { const c = new Chess(avant.fen()); jouerUci(c, uci); return valeurApres(moteur, c); }
/** Le meilleur coup d'une position, et ce qu'elle vaut après lui. */
export interface Meilleur extends Apres { uci: string }
export async function chercherMieux(moteur: Moteur, c: Chess): Promise<Meilleur> {
  const [l] = await moteur.analyser(c.fen(), PROFONDEUR);
  return { uci: l!.uci, ...await voir(moteur, c, l!.uci) };
}
export interface Avis extends Apres { perte: number; mieux: Meilleur }
/** Compare le coup joué au meilleur, tous deux regardés à la même profondeur : sinon un bon coup peut passer pour une faute. */
export async function peser(moteur: Moteur, avant: Chess, uci: string, mieux: Meilleur): Promise<Avis> {
  const b = uci === mieux.uci ? mieux : await voir(moteur, avant, uci);
  return { perte: Math.max(0, chances(mieux.cp) - chances(b.cp)), mieux, cp: b.cp, suite: b.suite };
}

export interface Bilan {
  /** Le premier coup absent des leçons : son numéro, et de qui. `null` : la partie s'est finie dans les leçons. */
  sortie: { numero: number; san: string; par: 'toi' | 'lui' } | null;
  /** Les plus grosses fautes, dans l'ordre de la partie. `i` : rang du coup dans la partie. */
  erreurs: { i: number; coup: CoupJoue }[];
  /** Combien de coups de chaque sorte. */
  notes: Record<Note, number>;
  /** Des coups de l'élève n'ont pas pu être regardés. */
  incomplet: boolean;
}

/** Le coup est dans les leçons, qu'il soit enseigné ou seulement vu en passant. */
export const connu = (p: Page | undefined, san: string): boolean => !!p && (p.eleve.has(san) || p.vus.has(san) || p.adverse.has(san));
export function bilan(joues: readonly CoupJoue[], livre: Livre, camp: 'w' | 'b'): Bilan {
  const c = new Chess();
  let sortie: Bilan['sortie'] = null, incomplet = false;
  const notes: Record<Note, number> = { excellent: 0, bon: 0, moyen: 0, mauvais: 0 };
  for (const [i, x] of joues.entries()) {
    const toi = c.turn() === camp;
    if (toi && x.perte === undefined) incomplet = true;
    else if (toi) notes[noter(x.perte!)]++;
    if (!sortie && !connu(livre.get(cle(c.fen())), x.san)) sortie = { numero: Math.floor(i / 2) + 1, san: x.san, par: toi ? 'toi' : 'lui' };
    jouerUci(c, x.uci);
  }
  const erreurs = joues.flatMap((coup, i) => (noter(coup.perte ?? 0) === 'mauvais' && coup.mieux ? [{ i, coup }] : []))
    .sort((a, b) => b.coup.perte! - a.coup.perte!).slice(0, 3).sort((a, b) => a.i - b.i);
  return { sortie, erreurs, notes, incomplet };
}
