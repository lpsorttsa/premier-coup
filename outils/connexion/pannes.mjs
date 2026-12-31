setTimeout(() => { console.log('TROP LONG'); process.exit(1); }, 60000).unref();
import { appareil, attendre, finir, lancer, ok, pause, P, S } from './commun.mjs';
let sv = lancer('service/local.ts', '5192', 'http://localhost:5198'); const st = lancer(P + 'outils/connexion/servir.mjs', S + '/b2', '5198');
const B = 'http://localhost:5198/'; await attendre(async () => (await fetch(B)).ok && (await fetch('http://127.0.0.1:5192/')).status === 403, 'serveurs');
const [a, b] = await Promise.all([appareil(B), appareil(B)]);
await a.p.evaluate(() => navigator.serviceWorker.ready); await a.avancer(['depart']); await a.nom('lp'); await a.voir('À jour'); await b.nom('lp'); await b.clic('Oui'); await b.voir('À jour');
// Service en panne.
sv.kill(); await attendre(async () => { try { await fetch('http://127.0.0.1:5192/'); return false; } catch { return true; } }, 'service arrêté');
await a.avancer(['saut']); await a.voir('Le service ne répond pas'); ok((await a.lecons()) === 'depart,saut', 'panne : la leçon est gardée ici, et c’est dit');
await a.aller('/'); await a.voir('Continuer'); ok(!(await a.texte()).includes('ne répond pas'), 'panne : rien à l’accueil');
const c = await appareil(B); await c.nom('neuf'); await c.voir('Le service ne répond pas'); ok(await c.p.$eval('#nom', (x) => x.value) === 'neuf', 'panne en se connectant : le nom tapé reste');
sv = lancer('service/local.ts', '5192', 'http://localhost:5198'); await attendre(async () => (await fetch('http://127.0.0.1:5192/')).status === 403, 'service revenu');
await a.p.evaluate(() => dispatchEvent(new Event('online'))); await a.aller('/compte'); await a.voir('À jour'); await b.p.reload(); await attendre(async () => await b.lecons() === 'depart,saut', 'B reçoit'); ok(true, 'reprise : B reçoit la leçon faite pendant la panne');
await c.p.keyboard.press('Enter'); await c.voir('À jour'); ok(true, 'reprise : le nouveau nom passe');
// Réseau coupé : l'app et le service, ensemble. Le site aussi est arrêté.
st.kill(); await a.p.setOfflineMode(true); await a.p.reload(); await a.voir('Pas de réseau'); ok(true, 'hors ligne : l’app s’ouvre et le dit');
await a.aller('/london/lecon/depart'); await a.clic('Commencer'); await a.p.waitForSelector('.echiquier'); ok(!(await a.texte()).includes('Pas de réseau'), 'hors ligne : la leçon se joue, sans message');
await a.avancer(['g6']); await a.p.setOfflineMode(false); await a.p.evaluate(() => { location.hash = '/compte'; }); await a.voir('À jour', 12000); await b.p.evaluate(() => dispatchEvent(new Event('online'))); await attendre(async () => await b.lecons() === 'depart,g6,saut', 'B reçoit'); ok(true, 'retour du réseau : tout repart seul');
// En quittant tout de suite après un changement : l'envoi part quand même.
await a.aller('/'); await a.p.evaluate(() => document.querySelector('[aria-label="Réglages"]').click()); 
await a.p.evaluate(() => { const x = JSON.parse(localStorage.getItem('premier-coup')); x.openings.london.chapitres.push('c5'); localStorage.setItem('premier-coup', JSON.stringify(x)); dispatchEvent(new StorageEvent('storage', { key: 'premier-coup', newValue: 'x' })); });
await pause(100); await a.p.evaluate(() => { Object.defineProperty(document, 'hidden', { value: true }); document.dispatchEvent(new Event('visibilitychange')); }); await a.p.goto('about:blank');
await b.p.evaluate(() => dispatchEvent(new Event('online'))); await attendre(async () => (await b.lecons()).includes('c5'), 'dernier envoi'); ok(true, 'quitter aussitôt : la leçon est partie');
await finir(a, b, c);
