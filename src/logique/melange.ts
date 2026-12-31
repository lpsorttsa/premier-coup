import type { Situation } from '../contenu/types.ts';

/** Les bases reviennent assez dans le reste. */
const minimum = (station: string): number => (station === 'attaque' ? 2 : station === 'bases' ? 0 : 1);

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
  for (const station of new Set(situations.map((s) => s.station)))
    for (const s of paquet.filter((x) => x.station === station).slice(0, minimum(station))) choisies.add(s);
  for (const s of paquet) {
    if (choisies.size >= n) break;
    choisies.add(s);
  }
  return melanger([...choisies], hasard);
}
