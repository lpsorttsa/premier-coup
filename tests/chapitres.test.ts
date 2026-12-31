import { describe, expect, test } from 'vitest';
import { CHAPITRES, STATIONS, type IdChapitre, type Station } from '../src/contenu/types.ts';
import { estFait, faits, finir, finirSeul, prochain, rattraper } from '../src/logique/chapitres.ts';
import { etat, nouvelle, reussir, type EtatOpening, type Progression } from '../src/logique/progression.ts';
import { charger, enregistrer, exporterCode, lireCode } from '../src/logique/sauvegarde.ts';
import { action, vide } from '../src/logique/suite.ts';
import * as v1 from './fige-v1/logique/sauvegarde.ts';
import * as v1p from './fige-v1/logique/progression.ts';

const J = '2026-12-29', L = 'london';
const avec = (e: Partial<EtatOpening>): Progression => ({ ...nouvelle(), openings: { london: { faites: [], reussies: [], ...e } } });
const lecons = (...ids: IdChapitre[]) => ids.reduce((p, id) => finir(p, L, id, J), nouvelle());
const memoire = (brut: string) => {
  const m = new Map([['premier-coup', brut]]);
  return { getItem: (k: string) => m.get(k) ?? null, setItem: (k: string, v: string) => void m.set(k, v) } as unknown as Storage;
};

describe('une progression des versions 1 et 2 garde tout', () => {
  test.each<[Station[], IdChapitre[]]>([
    [['intro'], []],
    [['intro', 'bases'], ['depart', 'pyramide', 'saut']],
    [['intro', 'bases', 'c5', 'qb6'], ['depart', 'pyramide', 'saut', 'c5', 'qb6']],
    [['intro', 'bases', 'c5', 'qb6', 'bf5', 'bd6', 'g6', 'melange', 'maitrise'], ['depart', 'pyramide', 'saut', 'c5', 'qb6', 'bf5', 'bd6', 'g6']],
  ])('%j', (faites, attendu) => expect(faits(avec({ faites }), L)).toEqual(attendu));
  test.each<[Partial<Record<Station, number>>, IdChapitre[]]>([
    [{ bases: 2 }, []], [{ bases: 3 }, ['depart']], [{ bases: 6 }, ['depart', 'pyramide']], [{ bases: 13 }, ['depart', 'pyramide', 'saut']],
    [{ c5: 3 }, []], [{ c5: 4 }, ['c5']],
  ])('leçon commencée %j', (etapes, attendu) => expect(faits(avec({ faites: ['intro'], etapes }), L)).toEqual(attendu));
  test('la première leçon jamais vue est proposée', () => {
    expect(prochain(avec({ faites: ['intro', 'bases', 'c5'] }), L)).toBe('attaque');
    expect(prochain(lecons(...CHAPITRES), L)).toBeUndefined();
  });
});

describe('finir une leçon', () => {
  test('les anciennes étapes avancent quand toutes leurs leçons sont finies', () => {
    expect(lecons('depart', 'pyramide').openings.london).toEqual({ faites: [], reussies: [], chapitres: ['depart', 'pyramide'] });
    expect(lecons('depart', 'pyramide', 'saut').openings.london?.faites).toEqual(['intro', 'bases']);
  });
  test('dans le désordre, ça se rattrape', () => {
    expect(lecons('c5').openings.london?.faites).toEqual([]);
    expect(lecons('c5', 'depart', 'pyramide', 'saut').openings.london?.faites).toEqual(['intro', 'bases', 'c5']);
  });
  test('après les neuf premières, le Mélange est ouvert', () => {
    expect(etat(lecons(...CHAPITRES.slice(0, 8)), L, 'melange', J)).toBe('fermee');
    expect(etat(lecons(...CHAPITRES.slice(0, 9)), L, 'melange', J)).toBe('ouverte');
  });
  test('deux fois ne change rien, et les positions réussies restent', () => {
    let p = reussir(lecons('depart', 'pyramide'), L, 'london-bases-01');
    p = finir(p, L, 'saut', J);
    expect(p.openings.london?.reussies).toEqual(['london-bases-01']);
    expect(finir(p, L, 'saut', J)).toBe(p);
    const q = finirSeul(p, L, 'saut');
    expect(q.openings.london?.seuls).toEqual(['saut']);
    expect(finirSeul(q, L, 'saut')).toBe(q);
  });
  test('refaire une leçon d’une étape déjà finie ne perd rien', () => {
    const p = avec({ faites: ['intro', 'bases', 'c5'], etapes: { qb6: 2 }, reussies: ['london-qb6-01'] });
    expect(finir(p, L, 'depart', J).openings.london).toEqual({ ...p.openings.london, chapitres: ['depart'] });
  });
});

describe('le vrai code de la version 1 relit une sauvegarde de la version 3', () => {
  const parcours = CHAPITRES.map((_, i) => finirSeul(reussir(lecons(...CHAPITRES.slice(0, i + 1)), L, 'london-attaque-01'), L, CHAPITRES[i]!));
  test.each(parcours.map((p, i) => [CHAPITRES[i]!, p] as const))('après « %s »', (_, p) => {
    const s = memoire('');
    enregistrer(s, p);
    const lu = v1.charger(s);
    expect(lu.abime).toBe(false);
    expect(lu.progression).toEqual(p);
    expect(v1.lireCode(exporterCode(p))).toEqual({ ok: true, progression: p });
    // Une étape finie avec la version 1 garde les champs de la version 3.
    const suivante = STATIONS.find((x) => v1p.etat(lu.progression, L, x, J) === 'ouverte')!;
    v1.enregistrer(s, v1p.terminer(lu.progression, L, suivante, J));
    const retour = charger(s);
    expect(retour.abime).toBe(false);
    expect(retour.progression.openings.london).toMatchObject({ chapitres: p.openings.london!.chapitres, seuls: p.openings.london!.seuls });
    for (const c of faits(p, L)) expect(estFait(retour.progression, L, c)).toBe(true);
  });
});

test('la dernière étape finie avec la version 1 ouvre quand même le Mélange', () => {
  const p = lecons(...CHAPITRES.filter((c) => c !== 'c5')), s = memoire('');
  expect(p.openings.london?.faites).toEqual(['intro', 'bases']);
  enregistrer(s, v1p.terminer(p, L, 'c5', J));
  const lu = charger(s).progression;
  expect([prochain(lu, L), etat(lu, L, 'melange', J)]).toEqual([undefined, 'fermee']);
  const q = rattraper(lu, L, J);
  expect(action(q, L, J, 0)).toEqual({ type: 'examen', station: 'melange' });
  expect(rattraper(q, L, J)).toBe(q);
  // Même chose quand la leçon a été lue là-bas, sans ses exercices.
  const lue = { ...p, openings: { london: { ...p.openings.london!, etapes: { c5: 4 } } } };
  expect(action(rattraper(lue, L, J), L, J, 0)).toEqual({ type: 'examen', station: 'melange' });
});
test('une seule leçon finie n’est pas une progression vide', () => {
  expect(vide(nouvelle())).toBe(true);
  expect(vide(lecons('attaque'))).toBe(false);
});

test('un champ neuf abîmé est retiré sans repartir à zéro ; un nom inconnu est gardé et ignoré', () => {
  const lire = (chapitres: unknown) => charger(memoire(JSON.stringify(avec({ faites: ['intro'], chapitres: chapitres as string[] }))));
  for (const x of ['x', [3], null, {}]) expect(lire(x)).toEqual({ abime: false, progression: avec({ faites: ['intro'] }) });
  const p = lire(['depart', 'futur']).progression;
  expect(p.openings.london?.chapitres).toEqual(['depart', 'futur']);
  expect(faits(p, L)).toEqual(['depart']);
  expect(lireCode(exporterCode(p))).toEqual({ ok: true, progression: p });
});
