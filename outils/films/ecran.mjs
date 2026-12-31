// node ecran.mjs sortie.jpg l h colonnes t... : le vrai écran du film (textes, boutons), arrêté à chaque instant
import { createRequire } from 'node:module'; import { writeFileSync, mkdtempSync, rmSync } from 'node:fs'; import { tmpdir } from 'node:os'; import { execFileSync } from 'node:child_process';
const m = createRequire(process.env.OUTILS + '/')('puppeteer-core'), puppeteer = m.default ?? m;
const [sortie, l, h, col, ...ts] = process.argv.slice(2), dos = mkdtempSync(tmpdir() + '/film-'), larg = +(process.env.LARG ?? 480);
const nav = await puppeteer.launch({ executablePath: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', headless: true, args: ['--use-angle=metal', '--enable-gpu', '--ignore-gpu-blocklist', '--mute-audio'], defaultViewport: { width: +l, height: +h, deviceScaleFactor: 1 } });
const p = await nav.newPage(); p.on('pageerror', (e) => console.log('ERREUR', e.message));
// Le film saute d'un instant à l'autre : l'horloge des images est à nous.
await p.evaluateOnNewDocument(() => { const vrai = requestAnimationFrame.bind(window); window.faux = 0; window.saute = 0; const tic = () => { if (window.saute > 0) { const k = Math.min(.1, window.saute); window.saute -= k; window.faux += k * 1000; } vrai(tic); }; vrai(tic); window.requestAnimationFrame = (f) => vrai(() => f(window.faux)); });
await p.goto('http://localhost:5188/#/' + (process.env.FILM ?? 'london')); await new Promise((r) => setTimeout(r, 1200));
await p.evaluate(() => { window.AudioContext = undefined; });
await (await p.evaluateHandle(() => [...document.querySelectorAll('button')].find((x) => x.textContent.includes('film')))).click();
await p.waitForSelector('canvas.pret, .m2d .plat', { timeout: 60000 });
let t0 = 0, i = 0;
for (const t of ts) { await p.evaluate((d) => new Promise((r) => { window.saute = d; const v = () => (window.saute <= 1e-6 ? setTimeout(r, 750) : setTimeout(v, 30)); v(); }), +t - t0); t0 = +t; await p.screenshot({ path: `${dos}/${String(i++).padStart(3, '0')}.jpg`, type: 'jpeg', quality: 90 }); }
await Promise.race([nav.close(), new Promise((r) => setTimeout(r, 2000))]);
execFileSync('ffmpeg', ['-v', 'error', '-y', '-framerate', '1', '-i', `${dos}/%03d.jpg`, '-vf', `scale=${larg}:-1,tile=${col}x${Math.ceil(ts.length / col)}:padding=4`, '-frames:v', '1', sortie]);
rmSync(dos, { recursive: true, force: true }); process.exit(0);
