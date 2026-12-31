import { Chess } from 'chess.js';
import { readdirSync, statSync } from 'node:fs';
import { expect, test } from 'vitest';
import { OPENINGS } from '../src/contenu/openings.ts';

test('une photo par opening et celle de l’accueil, 500 Ko en tout', () => {
  const noms = readdirSync('src/photos').filter((n) => n.endsWith('.webp'));
  expect(noms.sort()).toEqual([...OPENINGS.map((o) => `${o.id}.webp`), 'scene.webp'].sort());
  expect(noms.reduce((t, n) => t + statSync(`src/photos/${n}`).size, 0)).toBeLessThan(500 * 1024);
});
test.each(OPENINGS)('$nom : ses premiers coups se jouent, et son style est écrit', (o) => {
  const c = new Chess();
  for (const san of o.coups.split(' ')) c.move(san);
  expect(o.style.length).toBeGreaterThan(20);
});
