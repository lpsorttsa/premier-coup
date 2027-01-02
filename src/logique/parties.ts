import { NIVEAUX, type Choix, type Niveau } from './adversaire.ts';
import { rejouer, type CoupJoue } from './partie.ts';

/** Les parties restent sur l'appareil, à part de la progression : ni les vieilles versions ni le service ne les voient. */
export const CLE_PARTIES = 'premier-coup:parties';
export interface EnCours { opening: string; niveau: Niveau; coups: CoupJoue[]; surprise: number | null; repris: number; /** Le niveau ne se dit pas avant le bilan. */ cache?: boolean; /** La leçon de la partie d'avant : elle attend son tour. */ derniere?: string; /** La leçon que l'élève a choisi de jouer. */ vise?: string }
export interface Parties {
  niveau: Choix;
  /** Par ouverture, combien de fois chaque cas est sorti (`cas …`), et chaque réponse de l'adversaire (position et coup). */
  vues: Record<string, Record<string, number>>;
  /** Par ouverture, la leçon où la partie est passée en dernier. */
  derniere: Record<string, string>;
  /** Une partie en pause par ouverture. */
  enCours: Record<string, EnCours>;
}
const objet = (x: unknown): x is Record<string, unknown> => typeof x === 'object' && x !== null && !Array.isArray(x);
const niveau = (x: unknown): Niveau => NIVEAUX.find((n) => n === x) ?? 'facile';

function lireEnCours(x: unknown): EnCours | undefined {
  if (!objet(x) || typeof x.opening !== 'string' || !Array.isArray(x.coups)) return undefined;
  const coups = x.coups as CoupJoue[];
  // Une partie abîmée est oubliée, jamais reprise à moitié.
  try { const h = rejouer(coups).history(); if (coups.some((c, i) => c.san !== h[i])) return undefined; } catch { return undefined; }
  return { opening: x.opening, niveau: niveau(x.niveau), coups, surprise: Number.isInteger(x.surprise) ? x.surprise as number : null, repris: Number.isInteger(x.repris) ? x.repris as number : 0, ...(x.cache === true && { cache: true }), ...(typeof x.derniere === 'string' && { derniere: x.derniere }), ...(typeof x.vise === 'string' && { vise: x.vise }) };
}
export function chargerParties(s: Storage | null): Parties {
  try {
    const x: unknown = JSON.parse(s?.getItem(CLE_PARTIES) ?? 'null');
    if (!objet(x)) return { niveau: 'facile', vues: {}, derniere: {}, enCours: {} };
    const enCours = Object.fromEntries(Object.entries(objet(x.enCours) ? x.enCours : {}).flatMap(([id, e]) => { const l = lireEnCours(e); return l?.opening === id ? [[id, l]] : []; }));
    const vues = Object.fromEntries(Object.entries(objet(x.vues) ? x.vues : {}).filter(([, v]) => objet(v) && Object.values(v).every(Number.isInteger))) as Parties['vues'];
    const derniere = Object.fromEntries(Object.entries(objet(x.derniere) ? x.derniere : {}).filter((e): e is [string, string] => typeof e[1] === 'string'));
    return { niveau: x.niveau === 'cache' ? 'cache' : niveau(x.niveau), vues, derniere, enCours };
  } catch { return { niveau: 'facile', vues: {}, derniere: {}, enCours: {} }; }
}
export function garderParties(s: Storage | null, p: Parties): void {
  try { s?.setItem(CLE_PARTIES, JSON.stringify(p)); } catch { /* la partie continue, sans pouvoir être reprise */ }
}
export function noterVue(p: Parties, opening: string, cle: string): Parties {
  const o = p.vues[opening] ?? {};
  return { ...p, vues: { ...p.vues, [opening]: { ...o, [cle]: (o[cle] ?? 0) + 1 } } };
}
