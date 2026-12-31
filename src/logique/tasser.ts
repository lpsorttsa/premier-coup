import type { Progression } from './progression.ts';

/** Le service en ligne limite la taille d'une sauvegarde, et la liste des positions réussies en prend presque toute la place.
 *  Elle voyage donc en paquets : « london-bases-01 » à « london-bases-08 », puis « …-10 », deviennent « +bases:01-08,10 ».
 *  Sur l'appareil, rien ne change. Une app plus ancienne garde un paquet sans le comprendre, et le rend tel quel. */
const deux = (n: number) => String(n).padStart(2, '0');

function emballer(opening: string, reussies: readonly string[]): string[] {
  const groupes = new Map<string, Set<number>>(), autres = new Set<string>();
  for (const id of reussies) {
    const m = id.startsWith(`${opening}-`) ? /^([a-z0-9-]+)-(\d\d)$/.exec(id.slice(opening.length + 1)) : null;
    if (!m) { autres.add(id); continue; }
    groupes.set(m[1]!, (groupes.get(m[1]!) ?? new Set()).add(Number(m[2])));
  }
  const paquets = [...groupes].map(([groupe, ns]) => {
    const suites: [number, number][] = [];
    for (const n of [...ns].sort((a, b) => a - b)) {
      const s = suites.at(-1);
      if (s && s[1] === n - 1) s[1] = n; else suites.push([n, n]);
    }
    return `+${groupe}:${suites.map(([a, b]) => (a === b ? deux(a) : `${deux(a)}-${deux(b)}`)).join()}`;
  });
  return [...paquets, ...autres];
}

function deballer(opening: string, id: string): string[] {
  const m = /^\+([a-z0-9-]+):(\d\d(?:-\d\d)?(?:,\d\d(?:-\d\d)?)*)$/.exec(id);
  if (!m) return [id];
  const suites = m[2]!.split(',').map((s) => s.split('-').map(Number));
  if (suites.some(([a, b = a]) => b! < a!)) return [id];
  return suites.flatMap(([a, b = a]) => Array.from({ length: b! - a! + 1 }, (_, i) => `${opening}-${m[1]}-${deux(a! + i)}`));
}

const changer = (p: Progression, f: (opening: string, reussies: string[]) => string[]): Progression =>
  ({ ...p, openings: Object.fromEntries(Object.entries(p.openings).map(([id, e]) => [id, { ...e, reussies: f(id, e.reussies) }])) });

export const tasser = (p: Progression): Progression => changer(p, emballer);
/** Sans paquet, la liste ressort telle quelle. */
export const detasser = (p: Progression): Progression =>
  changer(p, (o, r) => (r.some((id) => id.startsWith('+')) ? [...new Set(r.flatMap((id) => deballer(o, id)))] : r));
