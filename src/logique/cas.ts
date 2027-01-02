import { Chess } from 'chess.js';
import type { Chapitre, Situation } from '../contenu/types.ts';
import { position } from './juger.ts';
import { trame } from './lecon.ts';
import { cle, type Livre } from './livre.ts';

/** Un cas à pratiquer : une position des leçons où c'est à l'élève de jouer. */
export interface Cas { id: string; lecon: string | null; /** Les leçons qui finissent ici : y arriver, c'est les avoir toutes rejouées. */ fins?: string[] }
export interface Plan {
  /** Le cas posé sur cette position. */
  ici: ReadonlyMap<string, Cas>;
  /** Où mène chaque coup des leçons, par position. */
  coups: ReadonlyMap<string, ReadonlyMap<string, string>>;
  /** Tous les cas qu'une partie peut montrer. */
  tous: readonly Cas[];
  /** À l'élève de jouer, mais aucune leçon ne dit quoi : seul un exercice passe par là. */
  flou: ReadonlySet<string>;
  camp: 'w' | 'b';
}

/** La carte des cas d'une ouverture : elle dit à l'adversaire quels coups mènent à quoi, si l'élève joue ses leçons. */
export function faireCas({ chapitres, situations }: { chapitres: readonly Chapitre[]; situations: readonly Situation[] }, livre: Livre, camp: 'w' | 'b'): Plan {
  const ici = new Map<string, Cas>(), poser = (fen: string, c: Cas) => { if (!ici.has(cle(fen))) ici.set(cle(fen), c); };
  for (const s of situations) poser(position(s.avant).fen(), { id: s.id, lecon: chapitres.find((c) => c.exercices.includes(s.id))?.id ?? null });
  for (const ch of chapitres) { const fin = trame(ch).plis.filter((p) => p.fen.split(' ')[1] === camp).at(-1); if (fin) { const deja = ici.get(cle(fin.fen)); ici.set(cle(fin.fen), { id: deja?.id ?? `lecon-${ch.id}`, lecon: ch.id, fins: [...deja?.fins ?? [], ch.id] }); } }
  const coups = new Map<string, Map<string, string>>(), flou = new Set<string>();
  for (const [k, p] of livre) {
    const c = new Chess(`${k} 0 1`);
    if (c.turn() === camp && !p.eleve.size) flou.add(k);
    coups.set(k, new Map([...c.turn() !== camp ? p.adverse.keys() : p.eleve.size ? p.eleve.keys() : p.vus].map((san) => { c.move(san); const f = cle(c.fen()); c.undo(); return [san, f]; })));
  }
  const tous: Cas[] = [], faits = new Set<string>(), pile = [cle(new Chess().fen())];
  while (pile.length) { const k = pile.pop()!; if (faits.has(k)) continue; faits.add(k); const x = ici.get(k); if (x) tous.push(x); pile.push(...coups.get(k)?.values() ?? []); }
  return { ici, coups, tous, flou, camp };
}

const montre = (cas: Cas | undefined, lecon: string | undefined): boolean => !!cas && !!lecon && (cas.lecon === lecon || !!cas.fins?.includes(lecon));
/** La chance d'arriver à une leçon depuis une position, si l'élève suit ses leçons. */
function porteeVers(plan: Plan, lecon: string | undefined): (k: string) => number {
  const memoire = new Map<string, number>();
  const portee = (k: string): number => {
    const deja = memoire.get(k); if (deja !== undefined) return deja;
    memoire.set(k, 0);
    const suites = [...plan.coups.get(k)?.values() ?? []].map(portee);
    const p = montre(plan.ici.get(k), lecon) ? 1 : !suites.length ? 0 : k.split(' ')[1] === plan.camp ? suites.reduce((a, b) => a + b, 0) / suites.length * (plan.flou.has(k) ? 0.1 : 1) : Math.max(...suites);
    memoire.set(k, p);
    return p;
  };
  return portee;
}
/** Le dernier coup de l'élève ferme-t-il la route vers la leçon qu'il a choisie ? `fens` : toutes les positions de la partie. */
export function eloigne(plan: Plan, lecon: string, fens: readonly string[]): boolean {
  const ks = fens.map(cle), portee = porteeVers(plan, lecon);
  return ks.length > 1 && !ks.some((k) => montre(plan.ici.get(k), lecon)) && portee(ks.at(-2)!) > 0 && !portee(ks.at(-1)!);
}

/** Parmi les coups des leçons, celui qui mène le mieux à la leçon choisie. Une fois arrivé, ou sans route : le premier. `fens` : toutes les positions de la partie. */
export function versLaLecon(plan: Plan, lecon: string, fens: readonly string[], sans: readonly string[]): string | undefined {
  const ks = fens.map(cle), suites = plan.coups.get(ks.at(-1)!), portee = porteeVers(plan, lecon), de = (san: string) => (suites?.has(san) ? portee(suites.get(san)!) : 0);
  return ks.some((k) => montre(plan.ici.get(k), lecon)) ? sans[0] : sans.reduce<string | undefined>((a, b) => (a === undefined || de(b) > de(a) ? b : a), undefined);
}

/** Ce que vaut la fin d'une leçon, comparée à un exercice. Mesuré : à 16, une London montre presque ses dix leçons en dix parties ; à 1, il en manque une. */
const POIDS = 16;

/**
 * La prochaine réponse de l'adversaire : celle qui peut encore montrer le plus de cas peu vus.
 * À force d'être jouée, une réponse laisse sa place : si l'élève évite un cas, on ne s'entête pas.
 * Les leçons elles-mêmes comptent plus que leurs exercices, et celle de la dernière partie attend son tour.
 * `cible` : la leçon que l'élève a choisie. On garde seulement les réponses qui y mènent.
 * `vu` : combien de fois un cas est sorti. `joue` : combien de fois cette réponse a été jouée ici.
 */
export function viser(fen: string, plan: Plan, vu: (cas: string) => number, joue: (san: string) => number, faite: (lecon: string) => boolean, derniere: string | undefined, hasard: () => number, cible?: string): string {
  const memoire = new Map<string, number>();
  const valeur = (k: string): number => {
    const deja = memoire.get(k); if (deja !== undefined) return deja;
    memoire.set(k, 0); // une position qui revient ne compte pas deux fois
    const cas = plan.ici.get(k), suites = [...plan.coups.get(k)?.values() ?? []].map(valeur);
    // Les leçons finies passent d'abord ; les autres arrivent quand leurs cas sont déjà sortis.
    const propre = cas ? (cas.lecon === null || faite(cas.lecon) ? 1 : 0.05) * (cas.fins ? POIDS : 1) * (cas.lecon !== null && cas.lecon === derniere && derniere !== cible ? 0.2 : 1) * 0.25 ** vu(cas.id) : 0;
    const apres = !suites.length ? 0 : k.split(' ')[1] === plan.camp ? suites.reduce((a, b) => a + b, 0) / suites.length * (plan.flou.has(k) ? 0.1 : 1) : Math.max(...suites);
    memoire.set(k, propre + apres);
    return propre + apres;
  };
  const portee = porteeVers(plan, cible);
  const reponses = [...plan.coups.get(cle(fen))!], loin = cible ? Math.max(...reponses.map(([, k]) => portee(k))) : 0;
  const notes = reponses.filter(([, k]) => !loin || portee(k) >= loin / 2).map(([san, k]) => ({ san, note: (valeur(k) + 0.01) / (1 + joue(san)) * (0.8 + 0.4 * hasard()) }));
  return notes.reduce((a, b) => (b.note > a.note ? b : a)).san;
}
