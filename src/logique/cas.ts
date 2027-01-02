import { Chess } from 'chess.js';
import type { Chapitre, Situation } from '../contenu/types.ts';
import { position } from './juger.ts';
import { trame } from './lecon.ts';
import { cle, type Livre } from './livre.ts';

/** Un cas à pratiquer : une position des leçons où c'est à l'élève de jouer. */
export interface Cas { id: string; lecon: string | null }
export interface Plan {
  /** Le cas posé sur cette position. */
  ici: ReadonlyMap<string, Cas>;
  /** Où mène chaque coup des leçons, par position. */
  coups: ReadonlyMap<string, ReadonlyMap<string, string>>;
  /** Tous les cas qu'une partie peut montrer. */
  tous: readonly Cas[];
  camp: 'w' | 'b';
}

/** La carte des cas d'une ouverture : elle dit à l'adversaire quels coups mènent à quoi, si l'élève joue ses leçons. */
export function faireCas({ chapitres, situations }: { chapitres: readonly Chapitre[]; situations: readonly Situation[] }, livre: Livre, camp: 'w' | 'b'): Plan {
  const ici = new Map<string, Cas>(), poser = (fen: string, c: Cas) => { if (!ici.has(cle(fen))) ici.set(cle(fen), c); };
  for (const s of situations) poser(position(s.avant).fen(), { id: s.id, lecon: chapitres.find((c) => c.exercices.includes(s.id))?.id ?? null });
  // La fin de chaque leçon : y arriver, c'est l'avoir toute rejouée.
  for (const ch of chapitres) { const fin = trame(ch).plis.filter((p) => p.fen.split(' ')[1] === camp).at(-1); if (fin) poser(fin.fen, { id: `lecon-${ch.id}`, lecon: ch.id }); }
  const coups = new Map<string, Map<string, string>>();
  for (const [k, p] of livre) {
    const c = new Chess(`${k} 0 1`);
    coups.set(k, new Map([...c.turn() !== camp ? p.adverse.keys() : p.eleve.size ? p.eleve.keys() : p.vus].map((san) => { c.move(san); const f = cle(c.fen()); c.undo(); return [san, f]; })));
  }
  const tous: Cas[] = [], faits = new Set<string>(), pile = [cle(new Chess().fen())];
  while (pile.length) { const k = pile.pop()!; if (faits.has(k)) continue; faits.add(k); const x = ici.get(k); if (x) tous.push(x); pile.push(...coups.get(k)?.values() ?? []); }
  return { ici, coups, tous, camp };
}

/**
 * La prochaine réponse de l'adversaire : celle qui peut encore montrer le plus de cas peu vus.
 * À force d'être jouée, une réponse laisse sa place : si l'élève évite un cas, on ne s'entête pas.
 * `vu` : combien de fois un cas est sorti. `joue` : combien de fois cette réponse a été jouée ici.
 */
export function viser(fen: string, plan: Plan, vu: (cas: string) => number, joue: (san: string) => number, faite: (lecon: string) => boolean, hasard: () => number): string {
  const memoire = new Map<string, number>();
  const valeur = (k: string): number => {
    const deja = memoire.get(k); if (deja !== undefined) return deja;
    memoire.set(k, 0); // une position qui revient ne compte pas deux fois
    const cas = plan.ici.get(k), suites = [...plan.coups.get(k)?.values() ?? []].map(valeur);
    // Les leçons finies passent d'abord ; les autres arrivent quand leurs cas sont déjà sortis.
    const propre = cas ? (cas.lecon === null || faite(cas.lecon) ? 1 : 0.3) * 0.25 ** vu(cas.id) : 0;
    const apres = !suites.length ? 0 : k.split(' ')[1] === plan.camp ? suites.reduce((a, b) => a + b, 0) / suites.length : Math.max(...suites);
    memoire.set(k, propre + apres);
    return propre + apres;
  };
  const notes = [...plan.coups.get(cle(fen))!].map(([san, k]) => ({ san, note: (valeur(k) + 0.01) / (1 + joue(san)) * (0.8 + 0.4 * hasard()) }));
  return notes.reduce((a, b) => (b.note > a.note ? b : a)).san;
}
