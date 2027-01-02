import { CONTENUS, type Examen } from '../contenu/index.ts';
import { OPENINGS } from '../contenu/openings.ts';
import { leconsDe } from '../contenu/lecons.ts';
import type { IdChapitre } from '../contenu/types.ts';
import { estFait, faits } from '../logique/chapitres.ts';
import { etat, type Progression } from '../logique/progression.ts';
import { aPratiquer } from '../logique/suite.ts';

export type Route =
  | { ecran: 'accueil' | 'reglages' | 'compte' | 'revoir' }
  | { ecran: 'opening' | 'pratiquer' | 'revoir' | 'intro'; opening: string }
  | { ecran: 'partie'; opening: string; chapitre?: IdChapitre | undefined }
  | { ecran: 'lecon' | 'exercer'; opening: string; chapitre: IdChapitre }
  | { ecran: 'examen'; opening: string; station: Examen };

/** De l'adresse à l'écran. Une adresse inconnue ou encore fermée mène à l'écran juste au-dessus. */
export function lireRoute(hash: string, p: Progression, auj: string): Route {
  const [, un = '', deux = '', trois = ''] = hash.split('/');
  if (un === 'reglages' || un === 'compte' || un === 'revoir') return { ecran: un };
  if (!OPENINGS.some((o) => o.id === un)) return { ecran: 'accueil' };
  if (deux === 'intro') return { ecran: 'intro', opening: un };
  if (deux === 'revoir') return { ecran: deux, opening: un };
  if (deux === 'pratiquer' && aPratiquer(p, un, CONTENUS[un]!).length) return { ecran: 'pratiquer', opening: un };
  const chapitre = leconsDe(un).find((c) => c === trois);
  if (deux === 'partie' && faits(p, un).length) return { ecran: 'partie', opening: un, ...(chapitre && estFait(p, un, chapitre) && { chapitre }) };
  if (chapitre && (deux === 'lecon' || (deux === 'exercer' && estFait(p, un, chapitre)))) return { ecran: deux, opening: un, chapitre };
  if ((deux === 'melange' || deux === 'maitrise') && ['ouverte', 'faite'].includes(etat(p, un, deux, auj))) return { ecran: 'examen', opening: un, station: deux };
  return { ecran: 'opening', opening: un };
}
