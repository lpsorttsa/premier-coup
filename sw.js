const CACHE = 'premier-coup-1b500ae1b840';
const FICHIERS = ["./","./assets/Intro-BiXsQdpS.js","./assets/Intro-CTTJ0mc1.css","./assets/alien-gambit-BP0a2Q5w.webp","./assets/caro-kann-BjxPgKlh.webp","./assets/dutch-BgHD-3OO.webp","./assets/english-0q4-S7He.webp","./assets/french-N_p7eRSD.webp","./assets/index-BdYNTqF1.js","./assets/index-KT4Heg6x.css","./assets/instrument-sans-latin-wght-normal-C3if3YWj.woff2","./assets/italian-D8Fiko_5.webp","./assets/kings-gambit-CzFaprHD.webp","./assets/kings-indian-B8Fx7z2d.webp","./assets/london-BiLT3tsY.webp","./assets/london-Bs5PyRek.m4a","./assets/nimzo-indian-CjyI7eWl.webp","./assets/pieces-Cgs2cpnD.bin","./assets/queens-gambit-DgUCgX1k.webp","./assets/ruy-lopez-wZBotMPH.webp","./assets/scandinavian-K0F4fHiI.webp","./assets/scene-CFvtV9sO.js","./assets/scene-D-GVttyE.webp","./assets/scotch-Dvxz_Ki5.webp","./assets/sicilian-B0zafFtj.webp","./assets/slav-D8DEDX0H.webp","./assets/verdicts-BIPfP039.js","./assets/verdicts-BROBnH6J.js","./assets/verdicts-Bg3MoBto.js","./assets/verdicts-BsSG8D_S.js","./assets/verdicts-C1H19cAk.js","./assets/verdicts-CAH1lUd9.js","./assets/verdicts-CNNUnHnh.js","./assets/verdicts-CVQ4-8gD.js","./assets/verdicts-CaoIcYub.js","./assets/verdicts-Cd3LSarc.js","./assets/verdicts-ClM2hHqB.js","./assets/verdicts-CtVIYSTB.js","./assets/verdicts-Cu9vA5aI.js","./assets/verdicts-DbMJThkz.js","./assets/verdicts-DyUAd2bV.js","./assets/verdicts-hwa-J1MQ.js","./assets/verdicts-p2XQ8Hqk.js","./assets/vienna-BcXj7u_2.webp","./icones/apple-180.png","./icones/favicon-48.png","./icones/icone-192.png","./icones/icone-512.png","./icones/masque-512.png","./licences.txt","./manifest.webmanifest","./moteur/licence-gpl.txt","./moteur/stockfish.wasm","./moteur/stockfish.wasm.js"];
const TARD = ["./assets/alien-gambit-DK1AhwWO.m4a","./assets/caro-kann-B3si03o1.m4a","./assets/dutch-X11uwTwI.m4a","./assets/english-EpPyAqp9.m4a","./assets/french-BxUdfNyB.m4a","./assets/italian-D5u5m9KH.m4a","./assets/kings-gambit-DTDVPx9c.m4a","./assets/kings-indian-B6NCVnyi.m4a","./assets/nimzo-indian-DEnOa4Ao.m4a","./assets/queens-gambit-DrRHI63B.m4a","./assets/ruy-lopez-D6o88d6Z.m4a","./assets/scandinavian-D5Man0KW.m4a","./assets/scotch-KOpL0F_-.m4a","./assets/sicilian-BPzpHgHZ.m4a","./assets/slav-PIFzGtw-.m4a","./assets/vienna-Doif6lDb.m4a"];
const ENTREES = ["assets/index-BdYNTqF1.js","assets/index-KT4Heg6x.css"];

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
    .then((noms) => Promise.all(noms.filter((n) => n.startsWith('premier-coup-') && n !== CACHE).map((n) => caches.delete(n))))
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
