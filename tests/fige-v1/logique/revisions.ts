import type { Progression } from './progression.ts';

/** Jours d'attente avant de revoir une situation, selon sa boîte. */
const DELAIS = [1, 3, 7] as const;
const PLUS_LONG = 7;

const deux = (n: number) => String(n).padStart(2, '0');
export const jour = (d: Date): string => `${d.getFullYear()}-${deux(d.getMonth() + 1)}-${deux(d.getDate())}`;

export function plusJours(depuis: string, n: number): string {
  const [a, m, j] = depuis.split('-').map(Number) as [number, number, number];
  // Midi : un changement d'heure ne peut pas faire sauter une journée.
  return jour(new Date(a, m - 1, j + n, 12));
}

/** Due aujourd'hui, ou datée si loin que l'horloge de l'appareil a forcément reculé. */
const due = (le: string, auj: string) => le <= auj || le > plusJours(auj, PLUS_LONG);

export function noter(p: Progression, id: string, reussi: boolean, auj: string): Progression {
  const actuelle = p.revisions[id];
  if (!reussi) return { ...p, revisions: { ...p.revisions, [id]: { boite: 0, le: plusJours(auj, DELAIS[0]) } } };
  if (!actuelle || !due(actuelle.le, auj)) return p;
  const { [id]: _, ...autres } = p.revisions;
  if (actuelle.boite === 2) return { ...p, revisions: autres };
  const boite = actuelle.boite === 0 ? 1 : 2;
  return { ...p, revisions: { ...autres, [id]: { boite, le: plusJours(auj, DELAIS[boite]) } } };
}

export function aRevoir(p: Progression, auj: string): string[] {
  return Object.entries(p.revisions)
    .filter(([, r]) => due(r.le, auj))
    .sort(([, a], [, b]) => a.le.localeCompare(b.le))
    .map(([id]) => id);
}
