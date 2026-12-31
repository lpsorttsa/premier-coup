import type { Chapitre, IdChapitre, Situation } from '../contenu/types.ts';
import { faits, prochain } from './chapitres.ts';
import { melanger } from './melange.ts';
import { etat, lire, ouvertureMaitrise, type Progression } from './progression.ts';

/** La prochaine chose à faire : c'est le gros bouton de l'accueil. */
export type Action =
  | { type: 'commencer' }
  | { type: 'lecon'; chapitre: IdChapitre }
  | { type: 'revoir'; n: number }
  | { type: 'examen'; station: 'melange' | 'maitrise' }
  | { type: 'attendre'; le: string }
  | { type: 'fini' };

export type Rang = 'neuf' | 'cours' | 'su';
export function rang(p: Progression, opening: string): Rang {
  const e = p.openings[opening];
  if (e?.faites.includes('maitrise')) return 'su';
  return e && (e.faites.length || e.reussies.length || e.etapes || e.chapitres?.length) ? 'cours' : 'neuf';
}

/** `dues` : positions à revoir aujourd'hui. Elles passent en premier, sinon on les oublie. */
export function action(p: Progression, opening: string, auj: string, dues: number): Action {
  if (dues > 0) return { type: 'revoir', n: dues };
  if (rang(p, opening) === 'neuf') return { type: 'commencer' };
  const chapitre = prochain(p, opening);
  if (chapitre) return { type: 'lecon', chapitre };
  for (const station of ['melange', 'maitrise'] as const) if (etat(p, opening, station, auj) === 'ouverte') return { type: 'examen', station };
  const melangeLe = lire(p, opening).melangeLe;
  return melangeLe && rang(p, opening) !== 'su' ? { type: 'attendre', le: ouvertureMaitrise(melangeLe) } : { type: 'fini' };
}

interface Matiere { chapitres: readonly Chapitre[]; situations: readonly Situation[] }

export const POSITIONS = 10;
/** Positions des leçons finies. Celles d'attaque étaient déjà ouvertes à qui a réussi le Mélange en version 2. */
export function aPratiquer(p: Progression, opening: string, { chapitres, situations }: Matiere): Situation[] {
  const finis = faits(p, opening);
  const ids = new Set(chapitres.filter((c) => finis.includes(c.id)).flatMap((c) => c.exercices));
  const melange = lire(p, opening).faites.includes('melange');
  return situations.filter((s) => ids.has(s.id) || (melange && s.station === 'attaque'));
}

export const SERIE = 5;
/** Les exercices d'une leçon, cinq à la fois : ceux qui n'ont jamais été réussis d'abord, dans l'ordre. */
export function serie(p: Progression, opening: string, chapitre: Chapitre, situations: readonly Situation[], hasard: () => number = Math.random): Situation[] {
  const siennes = chapitre.exercices.flatMap((id) => situations.find((s) => s.id === id) ?? []);
  const { reussies } = lire(p, opening);
  return [...siennes.filter((s) => !reussies.includes(s.id)), ...melanger(siennes.filter((s) => reussies.includes(s.id)), hasard)].slice(0, SERIE);
}

/** Rien à perdre : aucune leçon, aucune position à revoir. */
export const vide = (p: Progression): boolean => Object.keys(p.openings).every((o) => rang(p, o) === 'neuf') && !Object.keys(p.revisions).length;
