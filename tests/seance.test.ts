import { describe, expect, test } from 'vitest';
import { avancer, creer, duPremierCoup } from '../src/logique/seance.ts';

describe('série d’exercices', () => {
  test('une situation ratée revient à la fin, jusqu’à ce qu’elle soit réussie', () => {
    let s = creer(['a', 'b', 'c'], true);
    s = avancer(s, false);
    expect(s.file).toEqual(['b', 'c', 'a']);
    s = avancer(avancer(s, true), true);
    expect(s.file).toEqual(['a']);
    s = avancer(s, false);
    expect(s.file).toEqual(['a']);
    s = avancer(s, true);
    expect(s.file).toEqual([]);
    expect(duPremierCoup(s)).toBe(2);
    expect(s.total).toBe(3);
  });
  test('au mélange, une situation ratée ne revient pas', () => {
    let s = creer(['a', 'b'], false);
    s = avancer(avancer(s, false), true);
    expect(s.file).toEqual([]);
    expect(duPremierCoup(s)).toBe(1);
    expect(s.ratees).toEqual(['a']);
  });
});
