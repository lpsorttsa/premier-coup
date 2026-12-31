// node planche.mjs sortie.png l h colonnes t1 t2 ... (qualité: Q=0)
import { createRequire } from 'node:module';
const puppeteer = (() => { const m = createRequire(process.env.OUTILS + '/')('puppeteer-core'); return m.default ?? m; })(); import { writeFileSync, mkdtempSync, rmSync } from 'node:fs'; import { tmpdir } from 'node:os'; import { execFileSync } from 'node:child_process';
const [sortie, l, h, col, ...ts] = process.argv.slice(2), dos = mkdtempSync(tmpdir() + '/film-');
const nav = await puppeteer.launch({ executablePath: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', headless: true, args: ['--use-angle=metal', '--enable-gpu', '--ignore-gpu-blocklist'], defaultViewport: { width: +l, height: +h, deviceScaleFactor: 1 } });
const p = await nav.newPage(), dits = new Set(); p.on('console', (m) => { const x = m.text().slice(0, 700); if (['error', 'warn'].includes(m.type()) && !dits.has(x) && dits.size < 4) { dits.add(x); console.log(x); } }); p.on('pageerror', (e) => console.log('ERREUR', e.message));
await p.goto('http://localhost:5188/'); 
await p.evaluate(async (film, q) => {
  document.body.innerHTML = '<canvas id=k style="position:fixed;inset:0;width:100%;height:100%"></canvas>';
  const { creerScene } = await import('/src/intro/scene.ts'), { FILMS } = await import('/src/intro/films/index.ts');
  window.s = await creerScene(document.getElementById('k'), FILMS[film], () => console.error('contexte perdu'), q);
}, process.env.FILM ?? 'london', +(process.env.Q ?? 0));
let i = 0;
for (const t of ts) { const u = await p.evaluate((t) => { window.s.dessiner(t); return document.getElementById('k').toDataURL('image/jpeg', .92); }, +t); writeFileSync(`${dos}/${String(i++).padStart(3, '0')}.jpg`, Buffer.from(u.split(',')[1], 'base64')); }
await Promise.race([nav.close(), new Promise((r) => setTimeout(r, 2000))]);
execFileSync('ffmpeg', ['-v', 'error', '-y', '-framerate', '1', '-i', `${dos}/%03d.jpg`, '-vf', `tile=${col}x${Math.ceil(ts.length / col)}:padding=4`, '-frames:v', '1', sortie]);
rmSync(dos, { recursive: true, force: true });
process.exit(0);
