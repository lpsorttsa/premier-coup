import { describe, expect, test } from 'vitest';
import { CONTENUS } from '../src/contenu/index.ts';
import { CHAPITRES } from '../src/contenu/types.ts';
import { finir } from '../src/logique/chapitres.ts';
import { tirer } from '../src/logique/melange.ts';
import { nouvelle, reussir, terminer, type Progression } from '../src/logique/progression.ts';
import { action, aPratiquer, POSITIONS, rang, serie } from '../src/logique/suite.ts';

const J = '2026-12-29', TARD = '2027-01-05', L = 'london', C = CONTENUS.london!;
const jusqua = (n: number) => CHAPITRES.slice(0, n).reduce<Progression>((p, c) => finir(p, L, c, J), nouvelle());
const melange = () => terminer(jusqua(10), L, 'melange', J);
const su = () => terminer(melange(), L, 'maitrise', TARD);

describe('la prochaine chose à faire', () => {
  test('nouveau joueur : commencer', () => {
    expect(action(nouvelle(), L, J, 0)).toEqual({ type: 'commencer' });
    expect(rang(nouvelle(), L)).toBe('neuf');
  });
  test('ensuite : leçon par leçon, jamais des exercices', () => {
    expect(action(terminer(nouvelle(), L, 'intro', J), L, J, 0)).toEqual({ type: 'lecon', chapitre: 'depart' });
    for (let n = 1; n < 10; n++) {
      expect(action(jusqua(n), L, J, 0)).toEqual({ type: 'lecon', chapitre: CHAPITRES[n] });
      expect(rang(jusqua(n), L)).toBe('cours');
    }
  });
  test('ce qui est à revoir passe avant tout le reste', () => {
    for (const n of [1, 5, 10]) expect(action(jusqua(n), L, J, 3)).toEqual({ type: 'revoir', n: 3 });
  });
  test('toutes les leçons finies : le Mélange, une semaine d’attente, puis Maîtrisé', () => {
    expect(action(jusqua(10), L, J, 0)).toEqual({ type: 'examen', station: 'melange' });
    expect(action(melange(), L, J, 0)).toEqual({ type: 'attendre', le: TARD });
    expect(action(melange(), L, TARD, 0)).toEqual({ type: 'examen', station: 'maitrise' });
    expect(action(su(), L, TARD, 0)).toEqual({ type: 'fini' });
    expect(rang(su(), L)).toBe('su');
  });
  test('maîtrisé avec la version 2 : on le garde, et la leçon d’attaque est proposée', () => {
    const p: Progression = { ...nouvelle(), openings: { london: { faites: ['intro', 'bases', 'c5', 'qb6', 'bf5', 'bd6', 'g6', 'melange', 'maitrise'], reussies: [], melangeLe: J } } };
    expect(rang(p, L)).toBe('su');
    expect(action(p, L, TARD, 0)).toEqual({ type: 'lecon', chapitre: 'attaque' });
    expect(aPratiquer(p, L, C)).toHaveLength(C.situations.length);
  });
});

describe('pratiquer', () => {
  test('seulement les positions des leçons finies', () => {
    expect(aPratiquer(nouvelle(), L, C)).toEqual([]);
    for (let n = 1; n <= 10; n++) {
      const attendu = new Set(C.chapitres.slice(0, n).flatMap((c) => c.exercices));
      expect(new Set(aPratiquer(jusqua(n), L, C).map((s) => s.id))).toEqual(attendu);
    }
  });
  test('le tirage ne répète rien', () => {
    for (let n = 1; n <= 10; n++) {
      const toutes = aPratiquer(jusqua(n), L, C), t = tirer(toutes, POSITIONS);
      expect(new Set(t.map((s) => s.id)).size).toBe(Math.min(POSITIONS, toutes.length));
    }
  });
  test('une série : cinq positions, les jamais réussies d’abord', () => {
    const ch = C.chapitres.find((c) => c.id === 'c5')!;
    const ids = (p: Progression) => serie(p, L, ch, C.situations).map((s) => s.id);
    expect(ids(nouvelle())).toEqual(ch.exercices.slice(0, 5));
    const p = ch.exercices.slice(0, 10).reduce((q, id) => reussir(q, L, id), nouvelle());
    expect(ids(p)[0]).toBe(ch.exercices[10]);
    expect(new Set(ids(p)).size).toBe(5);
    expect(new Set(ids(reussir(p, L, ch.exercices[10]!))).size).toBe(5);
  });
});
