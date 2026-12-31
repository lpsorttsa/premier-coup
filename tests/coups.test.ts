import { describe, expect, test } from 'vitest';
import { CONTACT, coup } from '../src/ui/coups.ts';

describe('le son des pièces', () => {
  for (const quoi of ['pose', 'prise'] as const) test(`${quoi} : s’entend, sans saturer, et finit en silence`, () => {
    for (const R of [44100, 48000]) for (const g of [1, 2, 3, 4]) {
      const d = coup(quoi, R, g), max = d.reduce((m, x) => Math.max(m, Math.abs(x)), 0);
      expect(max).toBeGreaterThan(0.2);
      expect(max).toBeLessThanOrEqual(1);
      expect(Math.abs(d.at(-1)!)).toBeLessThan(0.001);
      // Le contact tombe où le film l'attend : le plus fort arrive juste après, jamais avant.
      const debut = d.findIndex((x) => Math.abs(x) > max * 0.25) / R;
      expect(debut).toBeGreaterThanOrEqual(CONTACT * 0.9);
      expect(debut).toBeLessThan(CONTACT + 0.09);
    }
  });
  test('deux coups de suite ne sonnent pas pareil, et une prise n’est pas un déplacement', () => {
    expect(coup('pose', 44100, 1)).not.toEqual(coup('pose', 44100, 2));
    expect(coup('prise', 44100, 1)).not.toEqual(coup('pose', 44100, 1));
  });
});
