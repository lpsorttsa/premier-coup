import { createRequire } from 'node:module'; import { spawn } from 'node:child_process';
export const S = process.env.TRAVAIL, P = new URL('../..', import.meta.url).pathname;
const m = createRequire(S + '/o/node_modules/')('puppeteer-core'), puppeteer = m.default ?? m;
export const pause = (t) => new Promise((r) => setTimeout(r, t));
const enfants = []; process.on('exit', () => enfants.forEach((e) => e.kill()));
export const lancer = (...a) => { const e = spawn('node', a, { cwd: P, env: { ...process.env, BASE: a[0].includes('local.ts') ? `${S}/base-${a[1]}.db` : '' }, stdio: ['ignore', 'ignore', 'inherit'] }); enfants.push(e); return e; };
export const attendre = async (f, quoi, ms = 8000) => { for (const fin = Date.now() + ms; Date.now() < fin; await pause(60)) { try { if (await f()) return; } catch {} } throw new Error('jamais : ' + quoi); };
let n = 0; export const ok = (c, t) => { console.log(c ? '  ok ' : 'RATÉ ', t); if (!c) process.exitCode = 1; n++; };
/** Un navigateur séparé, avec son propre dossier : un autre appareil. */
export async function appareil(adresse) {
  const nav = await puppeteer.launch({ executablePath: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', headless: true, args: ['--mute-audio'], defaultViewport: { width: 375, height: 812 } });
  const p = await nav.newPage(); p.on('pageerror', (e) => ok(false, 'erreur dans la page : ' + e.message));
  await p.goto(adresse); await pause(400);
  const texte = () => p.evaluate(() => document.body.innerText);
  return { nav, p, texte,
    voir: (t, ms) => attendre(async () => (await texte()).includes(t), t, ms),
    clic: async (t) => { await attendre(() => p.evaluate((x) => { const b = [...document.querySelectorAll('button')].find((q) => q.textContent.includes(x)); b?.click(); return !!b; }, t), 'bouton ' + t); await pause(120); },
    nom: async (x) => { await p.evaluate(() => { location.hash = '/compte'; }); await p.waitForSelector('#nom', { timeout: 6000 }); await p.type('#nom', x); await p.keyboard.press('Enter'); },
    aller: (h) => p.evaluate((x) => { location.hash = x; }, h),
    etat: () => p.evaluate(() => JSON.parse(localStorage.getItem('premier-coup') ?? 'null')),
    /** Avancer comme le ferait un autre onglet (ou la version 1), puis recharger. */
    avancer: async (chap, rev) => { await p.evaluate((c, r) => { const x = JSON.parse(localStorage.getItem('premier-coup') ?? '{"v":1,"son":true,"revisions":{},"openings":{}}'); const e = x.openings.london ??= { faites: ['intro'], reussies: [] }; e.chapitres = [...new Set([...(e.chapitres ?? []), ...c])]; if (r) x.revisions = r; localStorage.setItem('premier-coup', JSON.stringify(x)); }, chap, rev); await p.reload(); await pause(400); },
    lecons: async function () { return ((await this.etat())?.openings.london?.chapitres ?? []).slice().sort().join(); } };
}
export const finir = async (...a) => { await Promise.all(a.map((x) => x.nav.close())); console.log(n, 'vérifications'); process.exit(); };
