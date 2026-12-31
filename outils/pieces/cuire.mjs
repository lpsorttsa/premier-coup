// Écrit src/intro/pieces.bin. À relancer seulement si maquette/formes.js change :
//   dans un dossier temporaire : npm i three three-bvh-csg three-mesh-bvh meshoptimizer puppeteer-core esbuild
//   puis : OUTILS=<ce dossier>/node_modules node outils/pieces/cuire.mjs
import { writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
const ici = import.meta.dirname, modules = process.env.OUTILS, r = createRequire(modules + '/');
const { build } = r('esbuild'), puppeteer = r('puppeteer-core');
const lot = await build({ entryPoints: [ici + '/page.js'], bundle: true, write: false, format: 'iife', nodePaths: [modules], alias: { 'three/addons': modules + '/three/examples/jsm', three: modules + '/three' }, logLevel: 'error' });
const nav = await (puppeteer.default ?? puppeteer).launch({ executablePath: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', headless: true, protocolTimeout: 1800000 });
const p = await nav.newPage();
p.on('console', (m) => console.log(m.text()));
p.on('pageerror', (e) => console.log('ERREUR', e.message));
await p.addScriptTag({ content: lot.outputFiles[0].text });
await p.waitForFunction('window.pret');
const b64 = await p.evaluate((c) => window.cuire(c), { p: 3200, r: 5600, n: 9000, b: 5200, q: 6400, k: 6400 });
writeFileSync(ici + '/../../src/intro/pieces.bin', Buffer.from(b64, 'base64'));
await nav.close();
process.exit(0);
