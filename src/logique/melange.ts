import type { Situation } from '../contenu/types.ts';

const MINIMUMS = { c5: 1, qb6: 1, bf5: 1, bd6: 1, g6: 1, attaque: 2 } as const;

export function melanger<T>(liste: readonly T[], hasard: () => number): T[] {
  const l = [...liste];
  for (let i = l.length - 1; i > 0; i--) {
    const j = Math.floor(hasard() * (i + 1));
    [l[i], l[j]] = [l[j]!, l[i]!];
  }
  return l;
}

/** Tire n situations sans répétition : chaque réponse de l'adversaire et deux attaques y sont toujours. */
export function tirer(situations: readonly Situation[], n: number, hasard: () => number = Math.random): Situation[] {
  const paquet = melanger(situations, hasard);
  const choisies = new Set<Situation>();
  for (const [station, combien] of Object.entries(MINIMUMS))
    for (const s of paquet.filter((x) => x.station === station).slice(0, combien)) choisies.add(s);
  for (const s of paquet) {
    if (choisies.size >= n) break;
    choisies.add(s);
  }
  return melanger([...choisies], hasard);
}
