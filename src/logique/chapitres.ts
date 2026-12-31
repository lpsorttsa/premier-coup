import { leconsDe } from '../contenu/lecons.ts';
import { STATIONS, type IdChapitre, type IdLondon, type Station } from '../contenu/types.ts';
import { ecrire, etat, lire, terminer, type Progression } from './progression.ts';

/** Le London seulement : les étapes des versions 1 et 2, et les leçons qui les remplacent. L'attaque et la partie n'existaient pas. */
const ETAPES: Partial<Record<Station, IdLondon[]>> = { bases: ['depart', 'pyramide', 'saut'], c5: ['c5'], qb6: ['qb6'], bf5: ['bf5'], bd6: ['bd6'], g6: ['g6'] };
/** Dans une étape commencée en version 2 : à partir d'où la matière de chaque leçon avait été vue au complet. */
const VUES: Partial<Record<Station, number[]>> = { bases: [3, 6, 11] };
const TOUTE = [4];

export function estFait(p: Progression, opening: string, id: IdChapitre): boolean {
  const e = lire(p, opening);
  if (e.chapitres?.includes(id)) return true;
  if (opening !== 'london') return false;
  for (const [etape, lecons] of Object.entries(ETAPES) as [Station, IdLondon[]][]) {
    const i = lecons.indexOf(id as IdLondon);
    if (i >= 0) return e.faites.includes(etape) || (e.etapes?.[etape] ?? 0) >= (VUES[etape] ?? TOUTE)[i]!;
  }
  return false;
}
export const faits = (p: Progression, opening: string): IdChapitre[] => leconsDe(opening).filter((c) => estFait(p, opening, c));
/** La leçon à faire maintenant : la première qui reste. */
export const prochain = (p: Progression, opening: string): IdChapitre | undefined => leconsDe(opening).find((c) => !estFait(p, opening, c));

/** Finir une leçon. */
export function finir(p: Progression, opening: string, id: IdChapitre, auj: string): Progression {
  const e = lire(p, opening);
  return e.chapitres?.includes(id) ? p : rattraper(ecrire(p, opening, { ...e, chapitres: [...(e.chapitres ?? []), id] }), opening, auj);
}

/** Les anciennes étapes dont toutes les leçons sont finies avancent : la version 1 s'y retrouve, et le Mélange s'ouvre.
 *  À refaire aussi au chargement : la dernière étape a pu être finie avec l'ancienne version.
 *  Les autres openings n'ont pas d'étapes : `etat` regarde leurs leçons directement. */
export function rattraper(p: Progression, opening: string, auj: string): Progression {
  if (opening !== 'london') return p;
  let q = p;
  for (const s of STATIONS) {
    if (s === 'melange') break;
    if (etat(q, opening, s, auj) === 'faite') continue;
    const lecons = s === 'intro' ? ETAPES.bases! : ETAPES[s]!;
    if (!lecons.every((c) => estFait(q, opening, c))) break;
    q = terminer(q, opening, s, auj);
  }
  // `terminer` oublie les positions réussies de l'étape : ici, elles servent encore aux exercices.
  return q === p ? p : ecrire(q, opening, { ...lire(q, opening), reussies: lire(p, opening).reussies });
}

export function finirSeul(p: Progression, opening: string, id: IdChapitre): Progression {
  const e = lire(p, opening);
  return e.seuls?.includes(id) ? p : ecrire(p, opening, { ...e, seuls: [...(e.seuls ?? []), id] });
}
