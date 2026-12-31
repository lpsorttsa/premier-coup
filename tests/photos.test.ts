import { Chess } from 'chess.js';
import { readdirSync, statSync } from 'node:fs';
import { expect, test } from 'vitest';
import { OPENINGS } from '../src/contenu/openings.ts';

test('une photo par opening et celle de l’accueil, chacune légère', () => {
  const noms = readdirSync('src/photos').filter((n) => n.endsWith('.webp'));
  expect(noms.sort()).toEqual([...OPENINGS.map((o) => `${o.id}.webp`), 'scene.webp'].sort());
  for (const n of noms) expect(statSync(`src/photos/${n}`).size, n).toBeLessThan((n === 'scene.webp' ? 85 : 55) * 1024);
});
test.each(OPENINGS)('$nom : ses premiers coups se jouent, et son style est écrit', (o) => {
  const c = new Chess();
  for (const san of o.coups.split(' ')) c.move(san);
  expect(o.style.length).toBeGreaterThan(20);
});
