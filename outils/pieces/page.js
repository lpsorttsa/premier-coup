// Cuit les pièces des photos (maquette/formes.js) pour les films : coupes, allègement, ombre propre par sommet.
// Lancé par cuire.mjs dans un vrai navigateur (le cavalier se dessine dans une toile).
import * as T from 'three';
import { Brush, Evaluator, SUBTRACTION } from 'three-bvh-csg';
import { MeshBVH } from 'three-mesh-bvh';
import { MeshoptSimplifier } from 'meshoptimizer';
import { mergeGeometries, mergeVertices } from 'three/addons/utils/BufferGeometryUtils.js';
import { PROFILS, CROIX, CHEVAL, points } from '../../maquette/formes.js';

const nu = (g) => { const y = g.index ? g.toNonIndexed() : g; for (const k of Object.keys(y.attributes)) if (!['position', 'normal'].includes(k)) y.deleteAttribute(k); return y; };
const unir = (...g) => mergeGeometries(g.map(nu));
const tour = (k) => new T.LatheGeometry(points(PROFILS[k]).map(([r, h]) => new T.Vector2(Math.max(r, 1e-4), h)), 128);

function cheval() {
  const W = 400, H = 500, S = 4, P = 14; // pixels ; marge en unités du dessin
  const toile = (f) => {
    const c = new OffscreenCanvas(W, H), x = c.getContext('2d', { willReadFrequently: true });
    x.fillStyle = '#000'; x.fillRect(0, 0, W, H); x.fillStyle = x.strokeStyle = '#fff'; x.lineCap = 'round';
    x.setTransform(S * .93, 0, 0, S * .93, 6, 14); f(x);
    const d = x.getImageData(0, 0, W, H).data, a = new Float32Array(W * H);
    for (let i = 0; i < a.length; i++) a[i] = d[i * 4] / 255;
    return a;
  };
  const flou = (a, r) => {
    const k = []; let s = 0; const n = Math.ceil(r * 3);
    for (let i = -n; i <= n; i++) { const v = Math.exp(-i * i / (2 * r * r)); k.push(v); s += v; }
    const passe = (src, dx, dy) => { const o = new Float32Array(W * H); for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { let v = 0; for (let i = -n; i <= n; i++) v += k[i + n] * src[Math.min(H - 1, Math.max(0, y + i * dy)) * W + Math.min(W - 1, Math.max(0, x + i * dx))]; o[y * W + x] = v / s; } return o; };
    return passe(passe(a, 1, 0), 0, 1);
  };
  // Distance au bord (balayage 1D deux fois, exact).
  const edt = (m) => {
    const INF = 1e9, f = new Float64Array(W * H); for (let i = 0; i < f.length; i++) f[i] = m[i] > .5 ? INF : 0;
    const l = (n, get, set) => { const v = new Int32Array(n), z = new Float64Array(n + 1), g = new Float64Array(n); for (let i = 0; i < n; i++) g[i] = get(i); let k = 0; v[0] = 0; z[0] = -INF; z[1] = INF; for (let q = 1; q < n; q++) { let s; do { s = ((g[q] + q * q) - (g[v[k]] + v[k] * v[k])) / (2 * q - 2 * v[k]); } while (s <= z[k] && --k >= 0); k++; v[k] = q; z[k] = s; z[k + 1] = INF; } k = 0; for (let q = 0; q < n; q++) { while (z[k + 1] < q) k++; set(q, (q - v[k]) ** 2 + g[v[k]]); } };
    for (let x = 0; x < W; x++) l(H, (i) => f[i * W + x], (i, v) => { f[i * W + x] = v; });
    for (let y = 0; y < H; y++) l(W, (i) => f[y * W + i], (i, v) => { f[y * W + i] = v; });
    return f.map(Math.sqrt);
  };
  const masque = toile((x) => x.fill(new Path2D(CHEVAL.tete + ' M83 121 L83 128 L22 128 L22 121 Z')));
  const dedans = edt(masque), dehors = edt(masque.map((v) => 1 - v));
  let d = new Float32Array(W * H); for (let i = 0; i < d.length; i++) d[i] = dedans[i] - dehors[i];
  { const a = flou(d, 3.2), b = flou(d, 13); for (let i = 0; i < d.length; i++) { const t = Math.min(1, Math.max(0, (d[i] - 22) / 38)), k = t * t * (3 - 2 * t); d[i] = a[i] * (1 - k) + b[i] * k; } }
  const trait = (l, p) => toile((x) => { x.lineWidth = l; for (const q of [].concat(p)) x.stroke(new Path2D(q)); });
  const criniere = flou(trait(1.7, CHEVAL.criniere), 1.6), bouche = flou(trait(1.5, CHEVAL.bouche), 1.4);
  const joue = flou(toile((x) => x.fill(new Path2D(CHEVAL.joue))), 6);
  const rond = ([a, b, r], f) => flou(toile((x) => { x.beginPath(); x.arc(a, b, r, 0, 7); x.fill(); }), f);
  const oeil = rond(CHEVAL.oeil, 1.6), orbite = rond([CHEVAL.oeil[0], CHEVAL.oeil[1], 6], 4), naseau = rond(CHEVAL.naseau, 1.6);
  const px = CHEVAL.echelle / (S * .93), R = .2;
  const NZ = 96, zMax = .36, pz = 2 * zMax / NZ, pas = 1;
  const val = (x, y, k) => {
    const i = y * W + x, z = Math.abs((k + .5 - NZ / 2) * pz), v = y / H;
    const w = .135 + .13 * Math.max(0, (v - .35) / .65) ** 1.2; // museau fin, encolure large
    const relief = -.034 * criniere[i] + .028 * joue[i] - .03 * orbite[i] + .04 * oeil[i] - .045 * naseau[i] - .03 * bouche[i];
    const t = z / (w + relief), b = t < 1 ? R * (1 - Math.sqrt(1 - t * t)) : R + 2.4 * (z - w - relief) ;
    return d[i] * px - b;
  };
  // Surface nets : un sommet lisse par cube traversé.
  const champ = new Float32Array(W * H * NZ);
  for (let k = 0; k < NZ; k++) for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) champ[(k * H + y) * W + x] = k === 0 || k === NZ - 1 || !x || !y || x === W - 1 || y === H - 1 ? -1 : val(x, y, k);
  const id = new Int32Array(W * H * NZ).fill(-1), pos = [], idx = [];
  const F = (x, y, k) => champ[(k * H + y) * W + x];
  for (let k = 0; k < NZ - 1; k++) for (let y = 0; y < H - 1; y++) for (let x = 0; x < W - 1; x++) {
    const c = []; for (let q = 0; q < 8; q++) c.push(F(x + (q & 1), y + ((q >> 1) & 1), k + (q >> 2)));
    if (c.every((v) => v > 0) || c.every((v) => v <= 0)) continue;
    let n = 0, sx = 0, sy = 0, sz = 0;
    for (let a = 0; a < 8; a++) for (const m of [1, 2, 4]) { const b = a | m; if (b === a || (c[a] > 0) === (c[b] > 0)) continue; const t = c[a] / (c[a] - c[b]); sx += (a & 1) + (m === 1 ? t : 0); sy += ((a >> 1) & 1) + (m === 2 ? t : 0); sz += (a >> 2) + (m === 4 ? t : 0); n++; }
    id[(k * H + y) * W + x] = pos.length / 3;
    pos.push(((x + sx / n - 6) / (S * .93) - 52) * CHEVAL.echelle, (121 - (y + sy / n - 14) / (S * .93)) * CHEVAL.echelle + CHEVAL.base, (k + sz / n + .5 - NZ / 2) * pz);
  }
  const I = (x, y, k) => id[(k * H + y) * W + x];
  const face = (a, b, c, e, s) => { if (a < 0 || b < 0 || c < 0 || e < 0) return; s ? idx.push(a, b, c, a, c, e) : idx.push(a, c, b, a, e, c); };
  for (let k = 1; k < NZ - 1; k++) for (let y = 1; y < H - 1; y++) for (let x = 1; x < W - 1; x++) {
    const o = F(x, y, k) > 0;
    if (o !== F(x + 1, y, k) > 0) face(I(x, y - 1, k - 1), I(x, y, k - 1), I(x, y, k), I(x, y - 1, k), !o);
    if (o !== F(x, y + 1, k) > 0) face(I(x - 1, y, k - 1), I(x, y, k - 1), I(x, y, k), I(x - 1, y, k), o);
    if (o !== F(x, y, k + 1) > 0) face(I(x - 1, y - 1, k), I(x, y - 1, k), I(x, y, k), I(x - 1, y, k), !o);
  }
  const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals();
  return g;
}

let formes;
function geos() {
  if (formes) return formes;
  const ev = new Evaluator(); ev.attributes = ['position', 'normal']; ev.useGroups = false;
  const moins = (g, ...outils) => { let b = new Brush(nu(g)); b.updateMatrixWorld(); for (const o of outils) { const c = new Brush(nu(o)); c.updateMatrixWorld(); b = ev.evaluate(b, c, SUBTRACTION); } return b.geometry; };
  const cren = [0, 1, 2].map((i) => { const b = new T.BoxGeometry(1, .2, .11); b.translate(0, 1.18, 0); b.rotateY(i * Math.PI / 3 + .26); return b; });
  const fente = new T.BoxGeometry(.5, .5, .045); fente.translate(.25, .25, 0); fente.rotateZ(-.62); fente.rotateY(0); fente.translate(.045, 1.2, 0);
  const fenteB = new T.BoxGeometry(.4, .035, .6); fenteB.rotateZ(-.95); fenteB.translate(.12, 1.4, 0);
  // Couronne de la dame : le bord est festonné.
  const q = tour('q'), pq = q.attributes.position;
  for (let i = 0; i < pq.count; i++) { const y = pq.getY(i), r = Math.hypot(pq.getX(i), pq.getZ(i)); if (y > 1.5 && r > .2) { const a = Math.atan2(pq.getZ(i), pq.getX(i)); const k = Math.min(1, (y - 1.5) / .13); pq.setY(i, y - k * .075 * (1 - Math.abs(Math.cos(a * 4.5))) ** .8); } }
  q.computeVertexNormals();
  const cx = new T.Shape(CROIX.map(([x, y]) => new T.Vector2(x, y)));
  const croix = new T.ExtrudeGeometry(cx, { depth: .05, bevelEnabled: true, bevelThickness: .014, bevelSize: .01, bevelSegments: 4 }); croix.translate(0, 0, -.025);
  return formes = { p: tour('p'), r: moins(tour('r'), ...cren), b: moins(tour('b'), fenteB), q, k: unir(tour('k'), croix), n: unir(tour('n'), cheval()) };
}


const ECHELLE = 14000; // une case = 14000 pas ; la plus haute pièce (2,14) tient dans un Int16
/** Ombre propre : part du ciel vue par chaque sommet, plateau compris. */
function ombre(g, dense) {
  const bvh = new MeshBVH(dense), p = g.attributes.position, n = g.attributes.normal, N = 160, o = new Uint8Array(p.count);
  const r = new T.Ray(), v = new T.Vector3(), w = new T.Vector3();
  for (let i = 0; i < p.count; i++) {
    v.fromBufferAttribute(p, i); w.fromBufferAttribute(n, i);
    let vu = 0;
    for (let k = 0; k < N; k++) {
      const u = (k + .5) / N * 2 - 1, a = k * 2.39996323, s = Math.sqrt(1 - u * u);
      r.direction.set(s * Math.cos(a) + w.x, u + w.y, s * Math.sin(a) + w.z).normalize();
      r.origin.copy(v).addScaledVector(w, .006);
      const plateau = r.direction.y < 0 ? -r.origin.y / r.direction.y : Infinity;
      const h = bvh.raycastFirst(r, T.DoubleSide);
      vu += Math.min(1, Math.min(h ? h.distance : Infinity, plateau * 1.6) / .7);
    }
    o[i] = Math.round(255 * vu / N);
  }
  return o;
}
window.cuire = async (cibles) => {
  await MeshoptSimplifier.ready;
  const morceaux = [], entete = [], g0 = geos();
  for (const [k, triangles] of Object.entries(cibles)) {
    let g = nu(g0[k].clone()); g.rotateY(-Math.PI / 2); // regarde vers -z : le camp noir
    g = mergeVertices(g, 2e-4);
    const dense = g.clone(), idx = new Uint32Array(g.index.array), pos = new Float32Array(g.attributes.position.array), nor = new Float32Array(g.attributes.normal.array);
    const [net, erreur] = MeshoptSimplifier.simplifyWithAttributes(idx, pos, 3, nor, 3, [.35, .35, .35], null, triangles * 3, .02, ['LockBorder'].slice(1));
    g.setIndex(new T.BufferAttribute(net, 1));
    const refs = new Map(), I = new Uint16Array(net.length);
    net.forEach((v, i) => { if (!refs.has(v)) refs.set(v, refs.size); I[i] = refs.get(v); });
    const P = new Float32Array(refs.size * 3), M = new Float32Array(refs.size * 3);
    for (const [v, i] of refs) for (let a = 0; a < 3; a++) { P[i * 3 + a] = pos[v * 3 + a]; M[i * 3 + a] = nor[v * 3 + a]; }
    const leger = new T.BufferGeometry(); leger.setAttribute('position', new T.BufferAttribute(P, 3)); leger.setAttribute('normal', new T.BufferAttribute(M, 3));
    const o = ombre(leger, dense), s = refs.size;
    const A = new Int16Array(s * 4), B = new Int8Array(s * 4);
    for (let i = 0; i < s; i++) { const l = Math.hypot(M[i * 3], M[i * 3 + 1], M[i * 3 + 2]) || 1; for (let a = 0; a < 3; a++) { A[i * 4 + a] = Math.round(P[i * 3 + a] * ECHELLE); B[i * 4 + a] = Math.round(M[i * 3 + a] / l * 127); } B[i * 4 + 3] = Math.round(o[i] / 255 * 127); }
    entete.push(k.charCodeAt(0), s, I.length);
    morceaux.push(new Uint8Array(A.buffer), new Uint8Array(B.buffer), new Uint8Array(I.buffer));
    if (I.length % 2) morceaux.push(new Uint8Array(2));
    console.log(k, 'dense', idx.length / 3, '->', net.length / 3, 'triangles', s, 'sommets', 'erreur', erreur.toFixed(5), 'ombre', Math.min(...o), Math.max(...o));
  }
  const tete = new Uint8Array(new Uint32Array([entete.length / 3, ...entete]).buffer);
  const blob = new Blob([tete, ...morceaux]);
  return new Promise((r) => { const l = new FileReader(); l.onload = () => r(l.result.split(',')[1]); l.readAsDataURL(blob); });
};
window.pret = true;
