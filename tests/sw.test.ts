import { describe, expect, test } from 'vitest';
import { readFileSync } from 'node:fs';
import { ecrireSw, nommerEssai } from '../outils/sw.ts';

const f = { 'index.html': 'a', 'assets/x.js': 'b', 'assets/x.js.map': 'c', 'manifest.webmanifest': 'd' };
test('le lien d’essai n’a pas la même identité que l’app normale, mais ouvre bien sa propre page', () => {
  const normal = readFileSync('public/manifest.webmanifest', 'utf8'), essai = JSON.parse(nommerEssai(normal, 'essai-premier-coup'));
  expect(JSON.parse(normal).id).toBe('./');
  expect(essai).toMatchObject({ id: './essai-premier-coup', name: 'Premier coup (essai)', start_url: './', scope: './' });
});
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
  test('le lien d’essai et le lien normal n’effacent jamais la copie hors ligne de l’autre', async () => {
    const activer = async (sw: string, presents: string[]) => {
      const ecoute: Record<string, (e: unknown) => void> = {};
      const effaces: string[] = [];
      const caches = { keys: async () => presents, delete: async (n: string) => { effaces.push(n); return true; } };
      const soi = { addEventListener: (n: string, f: (e: unknown) => void) => { ecoute[n] = f; }, clients: { claim: async () => {} } };
      new Function('self', 'caches', sw)(soi, caches);
      let p: Promise<unknown> = Promise.resolve();
      ecoute.activate!({ waitUntil: (x: Promise<unknown>) => { p = x; } });
      await p;
      return effaces;
    };
    const vieux = 'premier-coup-aaaaaaaaaaaa', vieilEssai = 'essai-premier-coup-bbbbbbbbbbbb';
    expect(await activer(ecrireSw(f), [vieux, vieilEssai])).toEqual([vieux]);
    expect(await activer(ecrireSw(f, 'essai-premier-coup'), [vieux, vieilEssai])).toEqual([vieilEssai]);
  });
  test('les musiques des films arrivent après, une à la fois, et une coupure ne fait rien perdre', async () => {
    const films = { ...f, 'assets/london-A.m4a': 'l', 'assets/vienna-B.m4a': 'v', 'assets/french-C.m4a': 'w' };
    const garde = new Map<string, unknown>(), demandes: string[] = [], ecoute: Record<string, (e: unknown) => void> = {};
    const cle = (r: unknown) => (typeof r === 'string' ? r : (r as { url: string }).url);
    const c = { match: async (r: unknown) => garde.get(cle(r)), put: async (r: unknown, x: unknown) => { garde.set(cle(r), x); }, addAll: async (l: { url: string }[]) => { for (const r of l) garde.set(r.url, { text: async () => '' }); } };
    // La version d'avant avait déjà la French.
    const caches = { open: async () => c, keys: async () => [], delete: async () => true, match: async (u: string) => (u === './assets/french-C.m4a' ? { ancien: true } : undefined) };
    let reseau = false;
    const aller = async (u: string) => { demandes.push(u); if (!reseau) throw new Error('coupé'); return { ok: true }; };
    const Demande = class { url: string; constructor(u: string) { this.url = u; } };
    new Function('self', 'caches', 'Request', 'location', 'fetch', ecrireSw(films))(
      { addEventListener: (n: string, g: (e: unknown) => void) => { ecoute[n] = g; }, clients: { claim: async () => {} } }, caches, Demande, { origin: 'https://x' }, aller);
    const lancer = async (n: string, e: object = {}) => { const p: Promise<unknown>[] = []; ecoute[n]!({ ...e, waitUntil: (x: Promise<unknown>) => p.push(x), respondWith: (x: Promise<unknown>) => p.push(x.catch(() => {})) }); await Promise.all(p); await new Promise((r) => setTimeout(r)); };
    await lancer('install');
    expect([...garde.keys()].sort()).toEqual(['./', './assets/french-C.m4a', './assets/london-A.m4a', './assets/x.js', './manifest.webmanifest']);
    await lancer('activate');
    expect(demandes).toEqual(['./assets/vienna-B.m4a']);
    expect(garde.has('./assets/vienna-B.m4a')).toBe(false);
    reseau = true;
    await lancer('fetch', { request: { method: 'GET', url: 'https://x/', mode: 'navigate' } });
    expect(garde.has('./assets/vienna-B.m4a')).toBe(true);
    const avant = demandes.length;
    await lancer('fetch', { request: { method: 'GET', url: 'https://x/', mode: 'navigate' } });
    expect(demandes.length).toBe(avant);
  });
});
