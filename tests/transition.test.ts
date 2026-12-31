import { expect, test } from 'vitest';
import type { Route } from '../src/ui/routes.ts';
import { sorte } from '../src/ui/transition.ts';

const accueil: Route = { ecran: 'accueil' }, london: Route = { ecran: 'opening', opening: 'london' }, vienna: Route = { ecran: 'decouvrir', opening: 'vienna' };
const bf5: Route = { ecran: 'lecon', opening: 'london', chapitre: 'bf5' }, bd6: Route = { ...bf5, station: 'bd6' } as Route;
const intro: Route = { ecran: 'intro', opening: 'london' }, reglages: Route = { ecran: 'reglages' }, revoir: Route = { ecran: 'revoir' };

test.each<[Route, Route, string]>([
  [accueil, london, 'ouvrir'], [accueil, vienna, 'ouvrir'], [london, accueil, 'fermer'], [vienna, accueil, 'fermer'],
  [accueil, bf5, 'monter'], [accueil, revoir, 'monter'], [london, bf5, 'monter'], [london, intro, 'monter'],
  [bf5, london, 'descendre'], [revoir, accueil, 'descendre'],
  [bf5, bd6, 'aucune'], [intro, bf5, 'aucune'], [accueil, reglages, 'aucune'], [reglages, accueil, 'aucune'], [accueil, accueil, 'aucune'],
])('%o vers %o : %s', (de, vers, attendu) => expect(sorte(de, vers)).toBe(attendu));
