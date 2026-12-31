import {
  BufferAttribute, BufferGeometry, CanvasTexture, DataTexture, EquirectangularReflectionMapping, FloatType, LinearFilter, RGBAFormat, RepeatWrapping, SRGBColorSpace,
} from 'three';

const ECHELLE = 14000, FEUTRE = 0.022, TOURS = 40;
export const PIED: Record<string, number> = { p: 0.31, r: 0.37, n: 0.39, b: 0.35, q: 0.39, k: 0.4 };

/** Lit `pieces.bin` (cuit par outils/pieces/) et ajoute le feutre sous chaque pied. L'attribut `ombre` : 1 = en pleine lumière. */
export function lirePieces(b: ArrayBuffer): Record<string, BufferGeometry> {
  const tete = new Uint32Array(b, 0, 1)[0]!, table = new Uint32Array(b, 4, tete * 3), r: Record<string, BufferGeometry> = {};
  let o = 4 + tete * 12;
  for (let i = 0; i < tete; i++) {
    const nom = String.fromCharCode(table[i * 3]!), s = table[i * 3 + 1]!, n = table[i * 3 + 2]!;
    const p = new Int16Array(b, o, s * 4); o += s * 8;
    const v = new Int8Array(b, o, s * 4); o += s * 4;
    const idx = new Uint16Array(b, o, n); o += n * 2 + (n % 2) * 2;
    const S = s + TOURS * 2, pos = new Float32Array(S * 3), nor = new Float32Array(S * 3), omb = new Float32Array(S), I = new Uint16Array(n + TOURS * 6), R = PIED[nom]!;
    for (let k = 0; k < s; k++) {
      for (let a = 0; a < 3; a++) { pos[k * 3 + a] = p[k * 4 + a]! / ECHELLE + (a === 1 ? FEUTRE : 0); nor[k * 3 + a] = v[k * 4 + a]! / 127; }
      omb[k] = v[k * 4 + 3]! / 127;
    }
    I.set(idx);
    for (let k = 0; k < TOURS; k++) {
      const a = (k / TOURS) * Math.PI * 2, c = Math.cos(a), d = Math.sin(a), h = s + k * 2, h2 = s + ((k + 1) % TOURS) * 2;
      for (const e of [0, 1]) { pos.set([c * R, e ? FEUTRE - 1e-4 : 0, d * R], (h + e) * 3); nor.set([c, 0, d], (h + e) * 3); omb[h + e] = 0.6; }
      I.set([h, h + 1, h2, h2, h + 1, h2 + 1], n + k * 6);
    }
    const g = new BufferGeometry();
    g.setAttribute('position', new BufferAttribute(pos, 3));
    g.setAttribute('normal', new BufferAttribute(nor, 3));
    g.setAttribute('ombre', new BufferAttribute(omb, 1));
    g.setIndex(new BufferAttribute(I, 1));
    r[nom] = g;
  }
  return r;
}

export const toile = (l: number, h: number, dessin: (x: CanvasRenderingContext2D) => void): CanvasTexture => {
  const c = document.createElement('canvas');
  c.width = l; c.height = h;
  dessin(c.getContext('2d')!);
  const t = new CanvasTexture(c);
  t.colorSpace = SRGBColorSpace;
  t.anisotropy = 8;
  return t;
};
/** Une suite de nombres toujours pareille : le film est le même à chaque fois. */
export const des = (graine: number) => { let s = graine; return () => (s = (s * 16807) % 2147483647) / 2147483647; };

/** Le plateau : érable et noyer, le même bois que sur les photos. */
export const plateau = (): CanvasTexture => toile(1536, 1536, (x) => {
  const L = 192, al = des(7);
  for (let i = 0; i < 64; i++) {
    const cx = (i % 8) * L, cy = (i >> 3) * L, fonce = ((i % 8) + (i >> 3)) % 2;
    x.save();
    x.beginPath(); x.rect(cx, cy, L, L); x.clip();
    const nuance = al() * 10 - 5;
    x.fillStyle = fonce ? `hsl(${21 + nuance / 4} 40% ${24 + nuance / 3}%)` : `hsl(${38 + nuance / 4} 45% ${73 + nuance / 2}%)`;
    x.fillRect(cx, cy, L, L);
    x.strokeStyle = fonce ? '#33190d' : '#a98650';
    for (let k = 0; k < 46; k++) {
      const u = cx + al() * L, d = al() * 14 - 7;
      x.globalAlpha = 0.05 + al() * 0.16; x.lineWidth = 0.6 + al() * 3.4;
      x.beginPath(); x.moveTo(u, cy); x.bezierCurveTo(u + d, cy + L * 0.33, u - d, cy + L * 0.66, u + d / 2, cy + L); x.stroke();
    }
    x.globalAlpha = 0.5; x.strokeStyle = '#1a0d07'; x.lineWidth = 2; x.strokeRect(cx, cy, L, L);
    x.restore();
  }
});

/** Ce que les pièces reflètent : un grand diffuseur, deux bandes étroites, un plafond pâle. */
export function studio(): DataTexture {
  const W = 256, H = 128, a = new Float32Array(W * H * 4);
  const s = (t: number) => { const k = Math.min(1, Math.max(0, t)); return k * k * (3 - 2 * k); };
  // [azimut, hauteur, demi-largeur, demi-hauteur, force, couleur]
  const lampes: [number, number, number, number, number, [number, number, number]][] = [
    [-120, 40, 26, 22, 7, [1, 0.8, 0.58]], [28, 26, 7, 32, 8, [0.6, 0.78, 1]], [100, 24, 7, 28, 6, [0.62, 0.8, 1]], [-20, 74, 50, 10, 0.9, [0.8, 0.88, 1]],
  ];
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    const az = ((x + 0.5) / W) * 360 - 180, el = 90 - ((y + 0.5) / H) * 180, f = 0.09 * (0.5 + 0.5 * Math.sin((Math.max(0, el) * Math.PI) / 180));
    const v = [f * 0.7, f * 0.85, f * 1.25];
    for (const [A, E, l, h, force, c] of lampes) {
      const k = force * s((l - Math.abs(((az - A + 540) % 360) - 180)) / 7) * s((h - Math.abs(el - E)) / 7);
      for (let i = 0; i < 3; i++) v[i]! += k * c[i]!;
    }
    a.set([v[0]!, v[1]!, v[2]!, 1], ((H - 1 - y) * W + x) * 4);
  }
  const t = new DataTexture(a, W, H, RGBAFormat, FloatType);
  t.mapping = EquirectangularReflectionMapping;
  t.minFilter = t.magFilter = LinearFilter;
  t.wrapS = RepeatWrapping;
  t.needsUpdate = true;
  return t;
}
