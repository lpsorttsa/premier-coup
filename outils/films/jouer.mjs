// W H DSF CPU REDUIT CAPTURES(prefix ou -) URL
import { createRequire } from 'node:module';
const puppeteer = (() => { const m = createRequire(process.env.OUTILS + '/')('puppeteer-core'); return m.default ?? m; })();
const [W, H, D, cpu, reduit, cap, url = 'http://localhost:5188/'] = process.argv.slice(2);
const nav = await puppeteer.launch({ executablePath: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', headless: true, args: ['--use-angle=metal', '--enable-gpu', '--ignore-gpu-blocklist', '--mute-audio'], defaultViewport: { width: +W, height: +H, deviceScaleFactor: +D, isMobile: +W < 700, hasTouch: +W < 700 } });
const p = await nav.newPage(); p.on('console', (m) => ['error', 'warn'].includes(m.type()) && console.log('CONSOLE', m.text().slice(0, 600))); p.on('pageerror', (e) => console.log('ERREUR', e.message)); p.on('requestfailed', (r) => console.log('RATÉ', r.url()));
if (reduit === '1') await p.emulateMediaFeatures([{ name: 'prefers-reduced-motion', value: 'reduce' }]);
await p.goto(url + '#/' + (process.env.FILM ?? 'london')); await new Promise((r) => setTimeout(r, 1200));
if (+cpu > 1) await p.emulateCPUThrottling(+cpu);
await p.evaluate(() => { window.E = []; let a = 0; const f = (m) => { const c = document.querySelector('canvas.pret, .m2d .plat'); if (c) { if (a) { E.push(m - a); if (m - a > 25) (window.H ??= []).push([((m - window.debut) / 1000).toFixed(2), Math.round(m - a), c.width]); }; a = m; window.debut ??= m; } requestAnimationFrame(f); }; requestAnimationFrame(f); });
const b = await p.evaluateHandle(() => [...document.querySelectorAll('button')].find((x) => x.textContent.includes('film')));
const t0 = Date.now(); await b.click(); await p.waitForSelector('canvas.pret, .m2d .plat', { timeout: 60000 }); console.log('préparation', Date.now() - t0, 'ms');
const d0 = Date.now();
if (cap !== '-') { for (const t of (process.env.T ?? '1 2.2 4.8 6.6 9.6 14.6 18.5 23 25.5 27 29.1 32.1 33.6 34.8 38 42').split(' ')) { const w = d0 + t * 1000 - Date.now(); if (w > 0) await new Promise((r) => setTimeout(r, w)); await p.screenshot({ path: `${cap}-${t.padStart(4, '0')}.jpg`, type: 'jpeg', quality: 88 }); } }
else { await p.waitForSelector('.fin', { timeout: 90000 }); await new Promise((r) => setTimeout(r, 4000)); }
console.log(await p.evaluate(() => { const e = E.slice(5), s = [...e].sort((a, b) => a - b), q = (k) => s[Math.floor(k * s.length)].toFixed(1); const c = document.querySelector('canvas'); return JSON.stringify({ accrocs: window.H, images: e.length, moyenne: (e.reduce((a, b) => a + b, 0) / e.length).toFixed(1), median: q(.5), p95: q(.95), p99: q(.99), pire: s.at(-1).toFixed(0), plus25ms: e.filter((x) => x > 25).length, plus50: e.filter((x) => x > 50).length, toile: c && [c.width, c.height], bouton: document.querySelector('.fin')?.innerText }); }));
const fin = await p.evaluate(() => { document.querySelector('.fin .gros, .passer')?.click(); return new Promise((r) => setTimeout(() => r(location.hash + ' ' + (localStorage.getItem('premier-coup') ?? 'rien d’écrit').slice(0, 200)), 800)); }); console.log('après le bouton :', fin);
await Promise.race([nav.close(), new Promise((r) => setTimeout(r, 2000))]); process.exit(0);
