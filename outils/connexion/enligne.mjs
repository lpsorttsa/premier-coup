// Le build (`dist`) contre le VRAI service. La page prend l'adresse publique, mais ses fichiers viennent du disque : rien n'est publié.
import { readFileSync, existsSync } from 'node:fs'; import { extname } from 'node:path';
import { appareil, attendre, finir, ok, P } from './commun.mjs';
const SITE = 'https://lpsorttsa.github.io/premier-coup/', NOM = process.argv[2] ?? 'Essai Yy';
const T = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.woff2': 'font/woff2', '.m4a': 'audio/mp4', '.webmanifest': 'application/manifest+json' };
const reponses = [];
const ouvrir = async () => {
  const x = await appareil('about:blank');
  // Sans service worker : le sien viendrait du vrai site.
  await x.p.evaluateOnNewDocument(() => { delete Navigator.prototype.serviceWorker; });
  await x.p.setRequestInterception(true);
  x.p.on('request', (q) => {
    if (!q.url().startsWith('https://lpsorttsa.github.io/')) return q.continue();
    const f = P + 'dist/' + (new URL(q.url()).pathname.replace('/premier-coup/', '') || 'index.html');
    return existsSync(f) ? q.respond({ status: 200, contentType: T[extname(f)] ?? 'application/octet-stream', body: readFileSync(f) }) : q.respond({ status: 404 });
  });
  x.p.on('response', (r) => { if (r.url().includes('workers.dev')) reponses.push(r.status()); });
  await x.p.goto(SITE); return x;
};
const [a, b] = await Promise.all([ouvrir(), ouvrir()]);
await a.avancer(['depart', 'pyramide']); await a.nom(NOM); await a.voir('À jour'); ok(true, 'A crée le nom en ligne');
await b.avancer(['c5']); await b.nom(NOM.toLowerCase()); await b.voir('Ce nom existe'); ok((await b.texte()).includes('2 leçons finies'), 'B voit ce que le nom contient');
await b.clic('Oui'); await b.voir('déjà une progression'); await b.clic('Réunir'); await b.voir('À jour'); ok(await b.lecons() === 'c5,depart,pyramide', 'B a tout, le sien compris');
await a.p.evaluate(() => dispatchEvent(new Event('online'))); await attendre(async () => await a.lecons() === 'c5,depart,pyramide', 'A reçoit'); ok(true, 'A reçoit la leçon de B');
await b.avancer(['g6']); await attendre(async () => { await a.p.reload(); await new Promise((r) => setTimeout(r, 900)); return (await a.lecons()).includes('g6'); }, 'A reçoit g6'); ok(true, 'une nouvelle leçon suit');
console.log('réponses du service :', reponses.join(' ')); ok(reponses.length > 0 && reponses.every((s) => s === 200 || s === 409), 'aucune erreur du service');
await finir(a, b);
