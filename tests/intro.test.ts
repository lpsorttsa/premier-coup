import { Chess } from 'chess.js';
import { describe, expect, test } from 'vitest';
import { LONDON } from '../src/intro/partition.ts';
import { deroulement, etatA } from '../src/intro/deroulement.ts';

describe('partition de l’intro', () => {
  test('la partie se rejoue et finit par un mat', () => {
    const c = new Chess();
    for (const x of LONDON.coups) c.move(x.san);
    expect(c.isCheckmate()).toBe(true);
    expect(c.turn()).toBe('b');
  });
  test('dure de 35 à 42 secondes, dans l’ordre, et tout tient dedans', () => {
    expect(LONDON.duree).toBeGreaterThanOrEqual(35);
    expect(LONDON.duree).toBeLessThanOrEqual(42);
    const t = LONDON.coups.map((c) => c.t);
    expect([...t].sort((a, b) => a - b)).toEqual(t);
    for (const x of [...LONDON.textes, ...LONDON.lumieres]) { expect(x.fin).toBeGreaterThan(x.t); expect(x.fin).toBeLessThanOrEqual(LONDON.duree); }
  });
  test('les plans de caméra se suivent sans trou jusqu’à la fin', () => {
    expect(LONDON.plans[0]!.t).toBe(0);
    for (let i = 1; i < LONDON.plans.length; i++) expect(LONDON.plans[i]!.t).toBeGreaterThan(LONDON.plans[i - 1]!.t);
  });
  test('un texte à la fois', () => {
    for (let i = 1; i < LONDON.textes.length; i++) expect(LONDON.textes[i]!.t).toBeGreaterThanOrEqual(LONDON.textes[i - 1]!.fin);
  });
});

describe('déroulement', () => {
  const d = deroulement(LONDON);
  test('32 pièces au départ, et la position finale est celle de la partie', () => {
    expect(etatA(d, 0).filter((p) => p.visible)).toHaveLength(32);
    const c = new Chess();
    for (const x of LONDON.coups) c.move(x.san);
    const attendu = c.board().flat().filter((x) => x !== null).map((x) => `${x.color}${x.type}${x.square}`).sort();
    const vu = etatA(d, LONDON.duree).filter((p) => p.visible)
      .map((p) => `${p.type}${'abcdefgh'[Math.round(p.x + 3.5)]}${Math.round(4.5 - p.z)}`).sort();
    expect(vu).toEqual(attendu);
  });
  test('le roque déplace aussi la tour', () => {
    const i = LONDON.coups.findIndex((x) => x.san === 'O-O');
    const t = LONDON.coups[i + 1]!.t;
    const tour = etatA(d, t).find((p) => p.visible && p.type === 'br' && Math.round(p.x + 3.5) === 5);
    expect(tour).toBeDefined();
  });
});
