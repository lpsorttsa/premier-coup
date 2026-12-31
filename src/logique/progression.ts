import { leconsDe } from '../contenu/lecons.ts';
import { STATIONS, type Station } from '../contenu/types.ts';
import { plusJours } from './revisions.ts';

export interface EtatOpening {
  faites: Station[];
  /** Situations déjà réussies dans la station en cours. */
  reussies: string[];
  /** Étape de leçon où reprendre. */
  etapes?: Partial<Record<Station, number>>;
  melangeLe?: string;
  /** Leçons finies (version 3). La version 1 ignore ces deux champs et les garde. */
  chapitres?: string[];
  /** Leçons refaites sans les flèches. */
  seuls?: string[];
}
export interface Progression {
  v: 1;
  openings: Record<string, EtatOpening>;
  revisions: Record<string, { boite: 0 | 1 | 2; le: string }>;
  son: boolean;
}

const ATTENTE_MAITRISE = 7;
const POIDS: Record<Station, number> = { intro: 5, bases: 15, c5: 10, qb6: 10, bf5: 10, bd6: 10, g6: 10, melange: 15, maitrise: 15 };

export const nouvelle = (): Progression => ({ v: 1, openings: {}, revisions: {}, son: true });

export const lire = (p: Progression, opening: string): EtatOpening => p.openings[opening] ?? { faites: [], reussies: [] };
export const ecrire = (p: Progression, opening: string, e: EtatOpening): Progression => ({ ...p, openings: { ...p.openings, [opening]: e } });

export type EtatStation = 'faite' | 'ouverte' | 'fermee' | 'attente';

/** Ce qui doit être fini avant. Le London suit les étapes de la version 1 ; ailleurs, seulement le film, les leçons, puis les deux examens. */
function prete(e: EtatOpening, opening: string, station: Station): boolean {
  if (opening === 'london') { const avant = STATIONS[STATIONS.indexOf(station) - 1]; return !avant || e.faites.includes(avant); }
  if (station === 'melange') { const l = leconsDe(opening).slice(0, -1); return l.length > 0 && l.every((c) => e.chapitres?.includes(c)); }
  return station === 'intro' || (station === 'maitrise' && e.faites.includes('melange'));
}

export function etat(p: Progression, opening: string, station: Station, auj: string): EtatStation {
  const e = lire(p, opening);
  if (e.faites.includes(station)) return 'faite';
  if (!prete(e, opening, station)) return 'fermee';
  if (station === 'maitrise' && e.melangeLe && auj < ouvertureMaitrise(e.melangeLe)) return 'attente';
  return 'ouverte';
}

export const ouvertureMaitrise = (melangeLe: string): string => plusJours(melangeLe, ATTENTE_MAITRISE);

export function terminer(p: Progression, opening: string, station: Station, auj: string): Progression {
  if (etat(p, opening, station, auj) !== 'ouverte') return p;
  const e = lire(p, opening);
  const { [station]: _, ...etapes } = e.etapes ?? {};
  const suivant: EtatOpening = {
    ...e,
    faites: [...e.faites, station],
    reussies: e.reussies.filter((id) => !id.startsWith(`${opening}-${station}-`)),
  };
  delete suivant.etapes;
  if (Object.keys(etapes).length) suivant.etapes = etapes;
  if (station === 'melange') suivant.melangeLe = auj;
  return ecrire(p, opening, suivant);
}

/** Le London seulement : le pourcentage de la version 1. */
export const pourcent = (p: Progression, opening: string): number =>
  lire(p, opening).faites.reduce((total, s) => total + POIDS[s], 0);

export function reussir(p: Progression, opening: string, id: string): Progression {
  const e = lire(p, opening);
  return e.reussies.includes(id) ? p : ecrire(p, opening, { ...e, reussies: [...e.reussies, id] });
}

/** L'horloge a pu reculer : un mélange « réussi dans le futur » compte à partir d'aujourd'hui. */
export function recaler(p: Progression, auj: string): Progression {
  let q = p;
  for (const [id, e] of Object.entries(p.openings))
    if (e.melangeLe && e.melangeLe > auj) q = ecrire(q, id, { ...e, melangeLe: auj });
  return q;
}
