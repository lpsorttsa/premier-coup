import { createHash } from 'node:crypto';

/** Le lien d'essai a sa propre identité : sinon le navigateur le prend pour l'app normale déjà installée. */
export function nommerEssai(manifeste: string, nom: string): string {
  return JSON.stringify({ ...JSON.parse(manifeste), id: `./${nom}`, name: 'Premier coup (essai)', short_name: 'PC essai' }, null, 2);
}

/**
 * Écrit le service worker : l'app en cache dès la première visite, une version par contenu.
 * Les musiques des films pèsent plus que tout le reste : elles arrivent après, une à la fois, et une coupure ne fait rien perdre.
 * `nom` : deux copies de l'app sur le même site (le lien normal et un lien d'essai) ont chacune le leur,
 * sinon l'une efface la copie hors ligne de l'autre. Il ne doit pas commencer par « premier-coup- ».
 */
export function ecrireSw(fichiers: Record<string, string | Uint8Array>, nom = 'premier-coup'): string {
  const noms = Object.keys(fichiers).filter((n) => n !== 'sw.js' && !n.endsWith('.map')).sort();
  const h = createHash('sha256');
  for (const n of noms) h.update(n).update(fichiers[n]!);
  const tard = noms.filter((n) => n.endsWith('.m4a') && !n.startsWith('assets/london'));
  const liste = ['./', ...noms.filter((n) => n !== 'index.html' && !tard.includes(n)).map((n) => `./${n}`)];
  const page = Buffer.from(fichiers['index.html'] ?? '').toString('utf8');
  const entrees = noms.filter((n) => n !== 'index.html' && n.startsWith('assets/') && page.includes(n));
  return `const CACHE = '${nom}-${h.digest('hex').slice(0, 12)}';
const FICHIERS = ${JSON.stringify(liste)};
const TARD = ${JSON.stringify(tard.map((n) => `./${n}`))};
const ENTREES = ${JSON.stringify(entrees)};

let encours = null, complet = false;
/** Va chercher les musiques qui manquent. Coupé en route, il reprend à la prochaine demande de l'app. */
const completer = () => complet ? Promise.resolve() : (encours ??= (async () => {
  const c = await caches.open(CACHE);
  for (const f of TARD) if (!(await c.match(f))) {
    const r = await fetch(f, { priority: 'low' });
    if (!r.ok) throw new Error(f);
    await c.put(f, r);
  }
  complet = true;
})().catch(() => {}).finally(() => { encours = null; }));

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then(async (c) => {
    // Un fichier de « assets » porte l'empreinte de son contenu : même nom, même fichier. On le reprend de la version d'avant.
    const neufs = [];
    for (const f of [...FICHIERS, ...TARD]) {
      const deja = f.startsWith('./assets/') && await caches.match(f);
      if (deja) await c.put(f, deja); else if (!TARD.includes(f)) neufs.push(f);
    }
    // « reload » : on ne veut pas d'une vieille copie gardée par le navigateur.
    await c.addAll(neufs.map((f) => new Request(f, { cache: 'reload' })));
    // L'hébergeur peut servir une page d'une autre version pendant quelques minutes : on réessaiera plus tard.
    const page = await (await c.match('./')).text();
    if (!ENTREES.every((f) => page.includes(f))) { await caches.delete(CACHE); throw new Error("page d’une autre version"); }
  }));
});
// Une nouvelle version attend que l'app soit fermée : jamais de changement en plein exercice.
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys()
    .then((noms) => Promise.all(noms.filter((n) => n.startsWith('${nom}-') && n !== CACHE).map((n) => caches.delete(n))))
    .then(() => self.clients.claim())
    .then(() => { void completer(); }));
});
self.addEventListener('fetch', (e) => {
  const r = e.request;
  if (r.method !== 'GET' || new URL(r.url).origin !== location.origin) return;
  e.waitUntil(completer());
  e.respondWith(caches.open(CACHE).then(async (c) =>
    (await c.match(r.mode === 'navigate' ? './' : r, { ignoreSearch: true })) ?? fetch(r)));
});
`;
}
