const CACHE = 'premier-coup-3b883c6956d6';
const FICHIERS = ["./","./assets/Intro-BkcA-6VC.js","./assets/Intro-Bt-yB6dD.css","./assets/cabin-latin-wght-normal-rjh8AElO.woff2","./assets/hammersmith-one-latin-400-normal-D0MqyHvI.woff2","./assets/index-DXgKGVHz.css","./assets/index-Dc7w6lkc.js","./assets/scene-DvkVrHQf.js","./icones/apple-180.png","./icones/favicon-48.png","./icones/icone-192.png","./icones/icone-512.png","./icones/masque-512.png","./licences.txt","./manifest.webmanifest"];
const ENTREES = ["assets/index-DXgKGVHz.css","assets/index-Dc7w6lkc.js"];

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
