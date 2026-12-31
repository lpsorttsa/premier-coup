setTimeout(() => { console.log('TROP LONG'); process.exit(1); }, 60000).unref();
import { appareil, attendre, finir, lancer, ok, pause, P, S } from './commun.mjs';
lancer('service/local.ts', '5191', 'http://localhost:5197'); lancer(P + 'outils/connexion/servir.mjs', S + '/b1', '5197');
const B = 'http://localhost:5197/'; await attendre(async () => (await fetch(B)).ok && (await fetch('http://127.0.0.1:5191/')).status === 403, 'serveurs');
const [a, b] = await Promise.all([appareil(B), appareil(B)]);
await a.avancer(['depart', 'pyramide'], { 'london-c5-01': { boite: 0, le: '2026-12-31' } });
await a.nom('Papa'); await a.voir('À jour'); ok(true, 'A crée « Papa »');
await b.avancer(['c5']); await b.nom('papa'); await b.voir('Ce nom existe'); ok((await b.texte()).includes('2 leçons finies'), 'B voit ce que le nom contient');
await b.clic('Oui'); await b.voir('déjà une progression'); await b.clic('Réunir'); await b.voir('À jour'); await b.voir('Papa');
ok(await b.lecons() === 'c5,depart,pyramide', 'B a tout, le sien compris'); ok(!!(await b.etat()).revisions['london-c5-01'], 'la révision de A est chez B');
// À jour : plus aucun appel, et le clavier reprend sur le nom.
ok(await b.p.evaluate(() => document.activeElement?.classList.contains('identite')), 'le focus suit sur le nom');
await pause(2600); let appels = 0; b.p.on('request', (r) => { if (r.url().includes(':5191')) appels++; }); await pause(6000); ok(appels === 0, 'à jour : aucun appel de plus en 6 s');
// B joue au clavier de l'app : une vraie écriture par l'app, sans recharger.
await b.aller('/'); await b.clic('Réglages').catch(() => b.p.click('[aria-label="Réglages"]')); await b.clic('Sons'); ok((await b.etat()).son === false, 'son coupé chez B');
await b.avancer(['g6'], {}); await b.voir('Papa');
await a.p.reload(); await pause(400); await attendre(async () => await a.lecons() === 'c5,depart,g6,pyramide', 'A reçoit B'); ok(true, 'A reçoit ce que B a fait'); ok(!Object.keys((await a.etat()).revisions).length, 'position maîtrisée chez B : partie chez A aussi'); ok((await a.etat()).son === true, 'le son de A n’a pas bougé');
// Deux onglets du même appareil.
const o = await a.nav.newPage(); await o.goto(B); await pause(400); await o.evaluate(() => { location.hash = '/compte'; }); await attendre(() => o.evaluate(() => document.body.innerText.includes('À jour')), 'deuxième onglet à jour'); ok(true, 'un deuxième onglet est connecté aussi'); await o.close(); await a.p.bringToFront();
// Remise à zéro chez A, question chez B.
await a.aller('/reglages'); await a.voir('sous le nom « Papa »'); const m = await a.p.$('.maintenir'); await m.scrollIntoView(); const r = await m.boundingBox(); await a.p.mouse.move(r.x + 30, r.y + 20); await a.p.mouse.down(); await a.voir('C’est effacé', 4000); await a.p.mouse.up();
ok(await a.lecons() === '', 'A est à zéro'); await a.aller('/compte'); await a.voir('À jour');
await b.p.reload(); await pause(400); await b.voir('remis à zéro sur un autre appareil'); ok(await b.lecons() === 'c5,depart,g6,pyramide', 'B n’a rien perdu en attendant');
await b.clic('Voir'); await b.clic('Garder celle d’ici'); await b.voir('À jour'); await a.p.reload(); await pause(400); await attendre(async () => await a.lecons() === 'c5,depart,g6,pyramide', 'A retrouve tout'); ok(true, '« Garder celle d’ici » remet tout partout');
// Appareil prêté.
await a.aller('/compte'); await a.clic('Se déconnecter'); await a.nom('LP'); await a.voir('servait à Papa'); await a.clic('Prendre seulement'); await a.voir('À jour'); ok(await a.lecons() === '', 'LP commence à neuf sur l’appareil de Papa');
await a.clic('Se déconnecter'); await a.nom('papa'); await a.clic('Oui'); await a.voir('À jour'); ok(await a.lecons() === 'c5,depart,g6,pyramide', 'Papa retrouve la sienne');
await finir(a, b);
