import { Chess, type PieceSymbol } from 'chess.js';
import { MAT } from './moteur.ts';
import { enFrancais, NOMS, taPiece, unePiece } from './notation.ts';
import { jouerUci } from './partie.ts';

/** Un coup de la suite, prêt à montrer. */
export interface Etape { uci: string; nom: string; fen: string; texte: string }
export interface Suite { etapes: Etape[]; conclusion: string }

const VALEUR: Record<PieceSymbol, number> = { p: 1, n: 3, b: 3, r: 5, q: 9, k: 0 };
/** Au plus dix coups après le sien : plus loin, on ne voit plus le lien avec son coup. */
const LONGUEUR = 10;
const le = (p: PieceSymbol) => (p === 'r' || p === 'q' ? `la ${NOMS[p]}` : `le ${NOMS[p]}`);

/** Ce qui manque à la fin, une fois les échanges égaux retirés : « ton fou contre un pion ». */
function compte(perdues: PieceSymbol[], prises: PieceSymbol[]): { perdu: PieceSymbol[]; pris: PieceSymbol[] } {
  const pris = [...prises], perdu: PieceSymbol[] = [];
  for (const p of perdues) { const i = pris.findIndex((x) => VALEUR[x] === VALEUR[p]); if (i < 0) perdu.push(p); else pris.splice(i, 1); }
  const tri = (l: PieceSymbol[]) => l.sort((a, b) => VALEUR[b] - VALEUR[a]);
  return { perdu: tri(perdu), pris: tri(pris) };
}
const liste = (l: PieceSymbol[], dire: (p: PieceSymbol) => string): string => {
  const pions = l.filter((p) => p === 'p').length, mots = l.filter((p) => p !== 'p').map(dire);
  if (pions) mots.push(pions === 1 ? dire('p') : `${pions} pions`);
  return mots.length > 1 ? `${mots.slice(0, -1).join(', ')} et ${mots.at(-1)}` : mots[0]!;
};

/**
 * Joue `uci`, puis la suite prévue par le moteur, et raconte chaque coup.
 * On s'arrête là où la perte (ou le gain) se voit sur l'échiquier.
 * `cp` : la valeur après `uci`, du côté de l'élève. `meilleur` : celle du meilleur coup.
 */
export function derouler(avant: Chess, uci: string, suite: readonly string[], cp: number, meilleur: number): Suite {
  const c = new Chess(avant.fen()), moi = c.turn(), eux = moi === 'w' ? 'Les Noirs' : 'Les Blancs';
  const perdues: PieceSymbol[] = [], prises: PieceSymbol[] = [], pas: { e: Etape; solde: number; stable: boolean; perdues: PieceSymbol[]; prises: PieceSymbol[] }[] = [];
  let derniere: string | null = null;
  for (const u of [uci, ...suite.slice(0, LONGUEUR)]) {
    const m = jouerUci(c, u), toi = m.color === moi, nom = enFrancais(m.san);
    const fin = c.isCheckmate() ? ' Échec et mat.' : c.isCheck() ? ' Échec.' : '';
    let texte: string;
    if (m.captured) {
      (toi ? prises : perdues).push(m.captured);
      const reprend = derniere === m.to;
      texte = toi ? `${reprend ? 'Tu reprends' : 'Tu prends'} ${le(m.captured)} en ${m.to}.`
        : `${eux} ${reprend ? 'reprennent' : 'prennent'} ${taPiece(m.captured)} en ${m.to}.`;
      if (!toi && !fin && VALEUR[m.captured] >= 3 && !c.moves({ verbose: true }).some((r) => r.to === m.to)) texte += ' Tu ne peux pas reprendre.';
    } else texte = `${toi ? 'Tu joues' : `${eux} jouent`} ${nom}.`;
    derniere = m.captured ? m.to : null;
    const valeur = (l: PieceSymbol[]) => l.reduce((s, p) => s + VALEUR[p], 0);
    const avantDernier = pas.at(-1);
    // Une prise reprise tout de suite sur la même case n'est pas encore un résultat.
    if (avantDernier && m.captured && avantDernier.e.uci.slice(2, 4) === m.to) avantDernier.stable = false;
    pas.push({ e: { uci: m.lan, nom, fen: c.fen(), texte: texte + fin }, solde: valeur(prises) - valeur(perdues), stable: true, perdues: [...perdues], prises: [...prises] });
    if (c.isGameOver()) break;
  }
  const mat = c.isCheckmate(), stables = pas.filter((p) => p.stable), fin = stables.at(-1)!;
  // Si du matériel change de camp pour de bon, on s'arrête dès que ça se voit.
  const visible = fin.solde <= -1 ? stables.findIndex((p) => p.solde <= fin.solde) : fin.solde >= 1 ? stables.findIndex((p) => p.solde >= fin.solde) : -1;
  const but = mat ? pas.at(-1)! : visible >= 0 ? stables[visible]! : pas[Math.min(4, pas.length - 1)]!;
  const garde = pas.slice(0, pas.indexOf(but) + 1), { perdu, pris } = compte(but.perdues, but.prises);
  let conclusion: string;
  if (mat) conclusion = c.turn() === moi ? 'Ton roi est mat.' : 'Tu fais échec et mat.';
  else if (cp <= -MAT + 100) conclusion = 'Ton roi va se faire mater.';
  else if (cp >= MAT - 100) conclusion = 'Le mat arrive bientôt.';
  else if (but.solde <= -1) conclusion = `Tu perds ${liste(perdu, taPiece)}${pris.length ? ` contre ${liste(pris, unePiece)}` : ''}.`;
  else if (but.solde >= 1 && cp > -60) conclusion = `Tu gagnes ${liste(pris, unePiece)}${perdu.length ? ` contre ${liste(perdu, taPiece)}` : ''}.`;
  else if (cp <= -60) conclusion = `${eux} ont la meilleure position.`;
  else conclusion = cp >= 60 ? 'Tu as la meilleure position.' : 'La position est égale.';
  if (meilleur >= 150 && meilleur - cp >= 80 && cp > -60 && but.solde > -1 && !mat) conclusion += ' Mais tu pouvais gagner beaucoup plus.';
  return { etapes: garde.map((p) => p.e), conclusion };
}
