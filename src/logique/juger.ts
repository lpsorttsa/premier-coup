import { Chess, type Color, type PieceSymbol } from 'chess.js';
import type { Situation, Verdict, Verdicts } from '../contenu/types.ts';
import { enFrancais, taPiece, unePiece } from './notation.ts';

export interface Jugement {
  v: Verdict;
  reussi: boolean;
  titre: string;
  texte: string;
  /** Ce qui arrive après le coup (UCI), pour le montrer sur l'échiquier. */
  suite: string[];
  /** Le coup du plan (UCI et notation française). */
  plan: { uci: string; nom: string };
}

const VALEUR: Record<PieceSymbol, number> = { p: 1, n: 3, b: 3, r: 5, q: 9, k: 0 };
const TITRES: Record<Verdict, string> = { idee: 'C’est le plan !', bon: 'Bon coup aussi', moyen: 'Jouable, mais il y a mieux', erreur: 'Pas ici' };

export function position(avant: string): Chess {
  const c = new Chess();
  for (const san of avant.split(' ').filter(Boolean)) c.move(san);
  return c;
}

/** Raconte la réponse de l'adversaire, en nommant ce que tu perds vraiment. */
export function raconter(c: Chess, suite: string[], cp: number, meilleur: number, moi: Color): string {
  const eux = moi === 'w' ? 'Les Noirs' : 'Les Blancs';
  const [avantDernier, dernier] = c.history({ verbose: true }).slice(-2);
  if (avantDernier?.captured && dernier && dernier.to !== avantDernier.to && VALEUR[avantDernier.captured] >= 3 && meilleur - cp >= 200)
    return `Tu n’as pas repris en ${avantDernier.to} : il te manque ${avantDernier.captured === 'q' ? 'ta dame' : unePiece(avantDernier.captured)}.`;
  // Ce que ton coup vient de prendre compte aussi : un échange égal n'est pas une perte.
  const pris = dernier?.captured;
  let bilan = pris ? VALEUR[pris] : 0;
  let premier = '';
  let perdue: { piece: PieceSymbol; coup: string } | undefined;
  for (const [i, uci] of suite.entries()) {
    const m = c.move({ from: uci.slice(0, 2), to: uci.slice(2, 4), promotion: uci[4] ?? 'q' });
    const nom = enFrancais(m.san);
    if (i === 0) premier = nom;
    if (c.isCheckmate() && m.color !== moi) return `${eux} jouent ${premier}, et c’est mat.`;
    if (!m.captured) continue;
    if (m.color === moi) { bilan += VALEUR[m.captured]; continue; }
    bilan -= VALEUR[m.captured];
    if (!perdue || VALEUR[m.captured] > VALEUR[perdue.piece]) perdue = { piece: m.captured, coup: nom };
    // La suite s'arrête sur une prise de l'adversaire : si tu peux reprendre, ça compte.
    if (i === suite.length - 1 && c.moves({ verbose: true }).some((r) => r.to === m.to)) bilan += VALEUR[m.piece];
  }
  if (perdue && bilan <= -1 && cp < 100 && meilleur - cp >= (VALEUR[perdue.piece] >= 3 ? 150 : 80)) {
    const debut = perdue.coup === premier ? `${eux} jouent ${premier}` : `${eux} jouent ${premier}, puis ${perdue.coup}`;
    if (-bilan >= VALEUR[perdue.piece] - 1) return `${debut} : tu perds ${taPiece(perdue.piece)}.`;
    return `${debut} : tu perds ${taPiece(perdue.piece)}, et tu ne reçois pas assez en échange.`;
  }
  const reponse = premier ? `${eux} répondent ${premier}` : `${eux} s’en sortent`;
  if (cp >= 100) return `${reponse}. Tu restes mieux, mais tu pouvais gagner beaucoup plus.`;
  if (cp <= -60) return meilleur <= -60 ? `${reponse}, et leur avantage grandit.` : `${reponse} et prennent l’avantage.`;
  if (meilleur >= 150) return `${reponse}, et ta belle occasion est passée.`;
  if (meilleur >= 30) return `${reponse}, et ton avantage ${cp >= 30 ? 'diminue' : 'disparaît'}.`;
  return `${reponse} et sont tout à fait à l’aise.`;
}

export function juger(situation: Situation, verdicts: Verdicts, uci: string): Jugement {
  const verdict = verdicts[situation.id]!;
  const coup = verdict.coups[uci]!;
  const c = position(situation.avant);
  const modele = c.move(situation.idee[0]!);
  c.undo();
  const plan = { uci: modele.lan, nom: enFrancais(modele.san) };
  const bilanAvant = c.move({ from: uci.slice(0, 2), to: uci.slice(2, 4), promotion: uci[4] ?? 'q' });
  const reussi = coup.v === 'idee' || coup.v === 'bon';
  let texte: string;
  if (coup.v === 'idee') texte = situation.aussi?.[bilanAvant.san] ?? situation.pourquoi;
  else if (coup.v === 'bon') texte = `Le coup du plan est ${plan.nom}. ${situation.pourquoi}`;
  else texte = situation.erreurs?.[bilanAvant.san] ?? raconter(c, coup.suite, coup.cp, verdict.meilleur, bilanAvant.color);
  return { v: coup.v, reussi, titre: TITRES[coup.v], texte, suite: coup.suite, plan };
}
