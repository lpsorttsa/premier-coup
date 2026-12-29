import { describe, expect, test } from 'vitest';
import { ecrireSw } from '../outils/sw.ts';

const f = { 'index.html': 'a', 'assets/x.js': 'b', 'assets/x.js.map': 'c', 'manifest.webmanifest': 'd' };
describe('service worker', () => {
  test('met tous les fichiers de l’app en cache, en chemins relatifs, sans lui-même ni les cartes', () => {
    const liste = JSON.parse(ecrireSw({ ...f, 'sw.js': 'z' }).match(/const FICHIERS = (\[.*?\]);/)![1]!);
    expect(liste).toEqual(['./', './assets/x.js', './manifest.webmanifest']);
  });
  test('la version change dès qu’un contenu change, et pas autrement', () => {
    const v = (x: Record<string, string>) => ecrireSw(x).match(/premier-coup-([0-9a-f]+)/)![1];
    expect(v(f)).toBe(v({ ...f }));
    expect(v(f)).not.toBe(v({ ...f, 'assets/x.js': 'b2' }));
  });
  test('ne prend pas le contrôle d’une page ouverte avec une vieille version', () => {
    expect(ecrireSw(f)).not.toContain('skipWaiting');
  });
});
