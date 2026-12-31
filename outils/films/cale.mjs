// Écart image/musique (ms) tous les 0,25 s : normal, coupure de 4 s, horloge figée 1 s
import { createRequire } from 'node:module';
const puppeteer = (() => { const m = createRequire(process.env.OUTILS + '/')('puppeteer-core'); return m.default ?? m; })();
const url = process.argv[2] ?? 'http://localhost:5199/', dodo = (s) => new Promise((r) => setTimeout(r, s * 1000));
const espion = () => {
  window.J = { t: 0, m: null, l: [] };
  const st = AudioBufferSourceNode.prototype.start;
  AudioBufferSourceNode.prototype.start = function (w = 0, o = 0, ...r) { if (this.buffer?.duration > 30) J.m = { c: this.context, w, o }; return st.call(this, w, o, ...r); };
  const P = WebGL2RenderingContext.prototype, lieux = new WeakSet(), gu = P.getUniformLocation, u1 = P.uniform1f;
  P.getUniformLocation = function (p, n) { const l = gu.call(this, p, n); if (l && n === 't') lieux.add(l); return l; };
  P.uniform1f = function (l, v) { if (l && lieux.has(l)) { J.t = v; J.a = performance.now(); } return u1.call(this, l, v); };
  let d = 0; const suivre = () => { requestAnimationFrame(suivre); if (J.t <= 0 || !J.m || !document.querySelector('canvas.pret') || performance.now() - d < 250) return; d = performance.now(); const { c, w, o } = J.m, reel = Object.getOwnPropertyDescriptor(BaseAudioContext.prototype, 'currentTime').get.call(c); J.l.push([J.t, Math.round((J.t - (reel - w + o - Math.min(.4, c.outputLatency || c.baseLatency || 0))) * 1000)]); };
  requestAnimationFrame(suivre);
};
const cas = { normal: () => {}, coupure4s: () => { const c = J.m.c; c.suspend(); setTimeout(() => c.resume(), 4000); }, figee1s: () => { const c = J.m.c, v = c.currentTime; Object.defineProperty(c, 'currentTime', { configurable: true, get: () => v }); setTimeout(() => delete c.currentTime, 1000); } };
await Promise.all(Object.entries(cas).map(async ([k, f]) => {
  const n = await puppeteer.launch({ executablePath: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', headless: true, args: ['--use-angle=metal', '--enable-gpu', '--ignore-gpu-blocklist', '--mute-audio'], defaultViewport: { width: 800, height: 600 } }), p = await n.newPage();
  p.on('pageerror', (e) => console.log('ERREUR', e.message)); await p.evaluateOnNewDocument(espion); await p.goto(url + '#/london'); await dodo(1);
  await (await p.evaluateHandle(() => [...document.querySelectorAll('button')].find((x) => x.textContent.includes('Le film')))).click(); await p.waitForSelector('canvas.pret'); await dodo(3); await p.evaluate(f); await dodo(9);
  console.log(k, JSON.stringify(await p.evaluate(() => J.l.map(([t, e]) => t.toFixed(1) + ':' + e).join(' ')))); await n.close();
}));
process.exit(0);
