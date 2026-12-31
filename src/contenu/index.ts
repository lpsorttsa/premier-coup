import { CHAPITRES_ALIEN_GAMBIT } from './alien-gambit/chapitres.ts';
import { SITUATIONS as alienGambit } from './alien-gambit/situations.ts';
import { CHAPITRES_CARO_KANN } from './caro-kann/chapitres.ts';
import { SITUATIONS as caroKann } from './caro-kann/situations.ts';
import { CHAPITRES_LONDON } from './london/chapitres.ts';
import { SITUATIONS as london } from './london/situations.ts';
import { CHAPITRES_SICILIAN } from './sicilian/chapitres.ts';
import { SITUATIONS as sicilian } from './sicilian/situations.ts';
import { CHAPITRES_FRENCH } from './french/chapitres.ts';
import { SITUATIONS as french } from './french/situations.ts';
import { CHAPITRES_ITALIAN } from './italian/chapitres.ts';
import { SITUATIONS as italian } from './italian/situations.ts';
import { CHAPITRES_SCOTCH } from './scotch/chapitres.ts';
import { SITUATIONS as scotch } from './scotch/situations.ts';
import { CHAPITRES_QUEENS_GAMBIT } from './queens-gambit/chapitres.ts';
import { SITUATIONS as queensGambit } from './queens-gambit/situations.ts';
import { CHAPITRES_KINGS_INDIAN } from './kings-indian/chapitres.ts';
import { SITUATIONS as kingsIndian } from './kings-indian/situations.ts';
import { CHAPITRES_VIENNA } from './vienna/chapitres.ts';
import { SITUATIONS as vienna } from './vienna/situations.ts';
import { CHAPITRES_RUY_LOPEZ } from './ruy-lopez/chapitres.ts';
import { SITUATIONS as ruyLopez } from './ruy-lopez/situations.ts';
import { CHAPITRES_SCANDINAVIAN } from './scandinavian/chapitres.ts';
import { SITUATIONS as scandinavian } from './scandinavian/situations.ts';
import { CHAPITRES_SLAV } from './slav/chapitres.ts';
import { SITUATIONS as slav } from './slav/situations.ts';
import { CHAPITRES_KINGS_GAMBIT } from './kings-gambit/chapitres.ts';
import { SITUATIONS as kingsGambit } from './kings-gambit/situations.ts';
import { CHAPITRES_ENGLISH } from './english/chapitres.ts';
import { SITUATIONS as english } from './english/situations.ts';
import { CHAPITRES_NIMZO_INDIAN } from './nimzo-indian/chapitres.ts';
import { SITUATIONS as nimzoIndian } from './nimzo-indian/situations.ts';
import { CHAPITRES_DUTCH } from './dutch/chapitres.ts';
import { SITUATIONS as dutch } from './dutch/situations.ts';
import type { Chapitre, IdChapitre, Situation, Verdicts } from './types.ts';

/** Tout ce que l'app sait d'un opening prêt. Les verdicts pèsent lourd : ils arrivent à part, quand on s'exerce. */
export interface Contenu { chapitres: Chapitre[]; situations: Situation[]; verdicts: () => Promise<Verdicts> }
const lire = (m: Promise<{ default: unknown }>) => m.then((x) => x.default as Verdicts);
export const CONTENUS: Record<string, Contenu> = {
  london: { chapitres: CHAPITRES_LONDON, situations: london, verdicts: () => lire(import('./london/verdicts.json')) },
  'caro-kann': { chapitres: CHAPITRES_CARO_KANN, situations: caroKann, verdicts: () => lire(import('./caro-kann/verdicts.json')) },
  'alien-gambit': { chapitres: CHAPITRES_ALIEN_GAMBIT, situations: alienGambit, verdicts: () => lire(import('./alien-gambit/verdicts.json')) },
  sicilian: { chapitres: CHAPITRES_SICILIAN, situations: sicilian, verdicts: () => lire(import('./sicilian/verdicts.json')) },
  french: { chapitres: CHAPITRES_FRENCH, situations: french, verdicts: () => lire(import('./french/verdicts.json')) },
  italian: { chapitres: CHAPITRES_ITALIAN, situations: italian, verdicts: () => lire(import('./italian/verdicts.json')) },
  scotch: { chapitres: CHAPITRES_SCOTCH, situations: scotch, verdicts: () => lire(import('./scotch/verdicts.json')) },
  'queens-gambit': { chapitres: CHAPITRES_QUEENS_GAMBIT, situations: queensGambit, verdicts: () => lire(import('./queens-gambit/verdicts.json')) },
  'kings-indian': { chapitres: CHAPITRES_KINGS_INDIAN, situations: kingsIndian, verdicts: () => lire(import('./kings-indian/verdicts.json')) },
  vienna: { chapitres: CHAPITRES_VIENNA, situations: vienna, verdicts: () => lire(import('./vienna/verdicts.json')) },
  'ruy-lopez': { chapitres: CHAPITRES_RUY_LOPEZ, situations: ruyLopez, verdicts: () => lire(import('./ruy-lopez/verdicts.json')) },
  scandinavian: { chapitres: CHAPITRES_SCANDINAVIAN, situations: scandinavian, verdicts: () => lire(import('./scandinavian/verdicts.json')) },
  slav: { chapitres: CHAPITRES_SLAV, situations: slav, verdicts: () => lire(import('./slav/verdicts.json')) },
  'kings-gambit': { chapitres: CHAPITRES_KINGS_GAMBIT, situations: kingsGambit, verdicts: () => lire(import('./kings-gambit/verdicts.json')) },
  english: { chapitres: CHAPITRES_ENGLISH, situations: english, verdicts: () => lire(import('./english/verdicts.json')) },
  'nimzo-indian': { chapitres: CHAPITRES_NIMZO_INDIAN, situations: nimzoIndian, verdicts: () => lire(import('./nimzo-indian/verdicts.json')) },
  dutch: { chapitres: CHAPITRES_DUTCH, situations: dutch, verdicts: () => lire(import('./dutch/verdicts.json')) },
};
export const chapitre = (opening: string, id: IdChapitre): Chapitre => CONTENUS[opening]!.chapitres.find((c) => c.id === id)!;

/** Les verdicts de ces positions, même si elles viennent de plusieurs openings. */
export async function verdictsDe(situations: readonly Situation[]): Promise<Verdicts> {
  const ids = Object.keys(CONTENUS).filter((o) => situations.some((s) => s.id.startsWith(`${o}-`)));
  return Object.assign({}, ...await Promise.all(ids.map((o) => CONTENUS[o]!.verdicts())));
}

/** Les deux séries qui prouvent que c'est acquis. */
export const EXAMENS = {
  melange: { nom: 'Mélange', detail: 'Tout dans le désordre : 10 sur 12' },
  maitrise: { nom: 'Maîtrisé', detail: 'Encore bon une semaine plus tard' },
} as const;
export type Examen = keyof typeof EXAMENS;
