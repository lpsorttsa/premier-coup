import { createHash } from 'node:crypto';

/** Écrit le service worker : toute l'app en cache dès la première visite, une version par contenu. */
export function ecrireSw(fichiers: Record<string, string | Uint8Array>): string {
  const noms = Object.keys(fichiers).filter((n) => n !== 'sw.js' && !n.endsWith('.map')).sort();
  const h = createHash('sha256');
  for (const n of noms) h.update(n).update(fichiers[n]!);
  const liste = ['./', ...noms.filter((n) => n !== 'index.html').map((n) => `./${n}`)];
  const page = Buffer.from(fichiers['index.html'] ?? '').toString('utf8');
  const entrees = noms.filter((n) => n !== 'index.html' && n.startsWith('assets/') && page.includes(n));
  return `const CACHE = 'premier-coup-${h.digest('hex').slice(0, 12)}';
const FICHIERS = ${JSON.stringify(liste)};
const ENTREES = ${JSON.stringify(entrees)};

self.addEventListener('install', (e) => {
  // « reload » : on ne veut pas d'une vieille copie gardée par le navigateur.
  e.waitUntil(caches.open(CACHE).then(async (c) => {
    await c.addAll(FICHIERS.map((f) => new Request(f, { cache: 'reload' })));
    // L'hébergeur peut servir une page d'une autre version pendant quelques minutes : on réessaiera plus tard.
    const page = await (await c.match('./')).text();
    if (!ENTREES.every((f) => page.includes(f))) { await caches.delete(CACHE); throw new Error("page d’une autre version"); }
  }));
});
// Une nouvelle version attend que l'app soit fermée : jamais de changement en plein exercice.
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys()
    .then((noms) => Promise.all(noms.filter((n) => n.startsWith('premier-coup-') && n !== CACHE).map((n) => caches.delete(n))))
    .then(() => self.clients.claim()));
});
self.addEventListener('fetch', (e) => {
  const r = e.request;
  if (r.method !== 'GET' || new URL(r.url).origin !== location.origin) return;
  e.respondWith(caches.open(CACHE).then(async (c) =>
    (await c.match(r.mode === 'navigate' ? './' : r, { ignoreSearch: true })) ?? fetch(r)));
});
`;
}
