import { readFileSync, statSync } from 'node:fs';
import { Chess } from 'chess.js';
import { describe, expect, test } from 'vitest';
import { ciblesDe, deroulement, doux, etatA, HAUTEUR, lieu3, lieuDe } from '../src/intro/deroulement.ts';
import { FILMS, PARTITIONS } from '../src/intro/films/index.ts';
import { lirePieces } from '../src/intro/modeles.ts';
import { OPENINGS } from '../src/contenu/openings.ts';
import { DOUCHES } from '../src/intro/partition.ts';
import { sonner } from '../src/intro/son.ts';

const NOMS = Object.keys(FILMS);
test('les films annoncés dans l’app sont ceux qui existent', () => {
  expect(OPENINGS.map((o) => o.id).sort()).toEqual([...NOMS].sort());
  for (const nom of NOMS) expect(OPENINGS.map((o) => o.id)).toContain(nom);
});

describe.each(NOMS)('film %s', (nom) => {
  const P = FILMS[nom]!, d = deroulement(P), images = Array.from({ length: Math.ceil(P.duree * 30) }, (_, i) => i / 30);
  const partie = () => { const c = new Chess(); for (const x of P.coups) c.move(x.san); return c; };

  test('tous les coups sont légaux, et le roi ne tombe que sur un vrai mat', () => {
    const c = partie(), mat = c.isCheckmate() ? P.coups.at(-1)!.t : Infinity;
    expect(!!P.chute).toBe(c.isCheckmate());
    if (P.chute) {
      expect(c.get(P.chute.case as 'h8')).toEqual({ type: 'k', color: c.turn() });
      expect(c.turn()).not.toBe(P.camp);
      expect(P.chute.t - P.chute.d).toBeGreaterThanOrEqual(mat);
    }
    for (const x of P.textes) if (/\bmat\b/i.test(x.texte)) expect(x.t).toBeGreaterThanOrEqual(mat);
  });
  test('dure environ une minute, dans l’ordre, et tout tient dedans', () => {
    expect(P.duree).toBeGreaterThanOrEqual(55);
    expect(P.duree).toBeLessThanOrEqual(70);
    const t = P.coups.map((c) => c.t);
    expect([...t].sort((a, b) => a - b)).toEqual(t);
    for (const x of [...P.textes, ...P.lumieres, ...P.ralentis, P.lieu]) { expect(x.fin).toBeGreaterThan(x.t); expect(x.fin).toBeLessThanOrEqual(P.duree); }
    if (P.chute) expect(P.chute.t).toBeLessThan(P.final);
    expect(P.duree - P.final).toBeGreaterThanOrEqual(3);
  });
  test('on a le temps de suivre : jamais deux coups à moins d’une demi-seconde', () => {
    P.coups.forEach((x, i) => { if (i) expect(x.t - P.coups[i - 1]!.t, x.san).toBeGreaterThan(0.5); });
  });
  test('les plans se suivent sans trou, et visent des pièces qui existent', () => {
    expect(P.plans[0]!.t).toBe(0);
    P.plans.forEach((q, i) => {
      if (i) expect(q.t).toBeGreaterThan(P.plans[i - 1]!.t);
      for (const v of [q.vise, q.viseA, q.net, q.netA]) if (v) for (const n of lieuDe(d, v, q.t)) expect(n).not.toBeNaN();
      for (const [x, y, z] of [q.de, q.a ?? q.de]) if (Math.abs(x) < 4.5 && Math.abs(z) < 4.5) expect(y).toBeGreaterThan(0.1);
    });
  });
  test('un texte à la fois, et le temps de le lire', () => {
    P.textes.forEach((x, i) => {
      if (i) expect(x.t).toBeGreaterThanOrEqual(P.textes[i - 1]!.fin);
      // Environ 15 lettres par seconde, au plus.
      expect(x.fin - x.t, x.texte).toBeGreaterThanOrEqual(Math.max(x.grand ? 1 : 1.5, x.texte.replaceAll('*', '').length / 15));
      expect(x.texte.split('*').length % 2).toBe(1);
    });
  });
  test('jamais plus de douches de lumière que la scène n’en a', () => {
    for (const t of images) expect(P.lumieres.filter((x) => t >= x.t && t <= x.fin).flatMap((x) => x.cases).length).toBeLessThanOrEqual(DOUCHES);
  });
  test('chaque coup et chaque coupe d’image tombent sur un quart de temps', () => {
    // Un demi-temps de la musique : 0,25 s à 120 à la minute.
    const brut = PARTITIONS[nom]!;
    for (const x of [...brut.coups, ...brut.plans]) { const n = x.t / (30 / (brut.tempo ?? 120)); expect(Math.abs(n - Math.round(n)), String(x.t)).toBeLessThan(0.02); }
  });
  test('chaque rayon dit vrai : la pièce est là et garde la case tout le temps qu’il brille', () => {
    for (const r of P.rayons) {
      expect(r.fin - r.t).toBeGreaterThanOrEqual(0.9);
      for (const f of d.fens.filter((x, i) => x.t < r.fin && (d.fens[i + 1]?.t ?? Infinity) > r.t)) {
        const c = new Chess(f.fen), piece = c.get(r.de as 'e5');
        expect(piece, `${r.de} vide à ${r.t}`).toBeTruthy();
        for (const a of ciblesDe(r)) {
          if (!r.avance) { expect(c.attackers(a as 'e5', piece!.color), `${r.de} ne garde pas ${a} à ${r.t}`).toContain(r.de); continue; }
          const [pos, , ...reste] = f.fen.split(' '), v = new Chess([pos, piece!.color, reste[0], '-', '0', '1'].join(' '));
          expect(v.moves({ square: r.de as 'e5', verbose: true }).map((m) => m.to)).toContain(a);
        }
      }
    }
  });
  test('l’idée se voit au moins trois fois', () => {
    const vues = new Map<string, number>();
    for (const r of P.rayons) for (const x of [r.de, ...ciblesDe(r)]) vues.set(x, (vues.get(x) ?? 0) + 1);
    expect(Math.max(...vues.values())).toBeGreaterThanOrEqual(3);
  });

  test('32 pièces au départ, et la position finale est celle de la partie', () => {
    expect(etatA(d, 0).filter((p) => p.visible)).toHaveLength(32);
    const attendu = partie().board().flat().filter((x) => x !== null).filter((x) => x.square !== P.chute?.case).map((x) => `${x.color}${x.type}${x.square}`).sort();
    const vu = etatA(d, P.duree).filter((p) => p.visible && Math.abs(p.angle) < 0.5).map((p) => `${p.type}${'abcdefgh'[Math.round(p.x + 3.5)]}${Math.round(4.5 - p.z)}`).sort();
    expect(vu).toEqual(attendu);
  });
  test('à la fin de chaque geste, la pièce est posée au milieu de sa case', () => {
    for (const p of d.pistes) for (const [i, j] of p.trajets.entries()) {
      if ((p.trajets[i + 1]?.debut ?? Infinity) < j.fin + 1 || (p.vol?.t ?? Infinity) < j.fin + 1) continue;
      const e = etatA(d, j.fin + 0.95)[d.pistes.indexOf(p)]!;
      if (e.angle) continue;
      expect([e.x, e.y, e.z]).toEqual([j.vers[0], 0, j.vers[1]]);
    }
  });
  test('aucune pièce ne saute d’une image à l’autre ni ne passe sous le bois', () => {
    let avant = etatA(d, 0);
    for (const t of images.slice(1)) {
      const ici = etatA(d, t);
      ici.forEach((e, i) => {
        const a = avant[i]!;
        if (!e.visible) return;
        for (const n of [e.x, e.y, e.z, e.angle]) expect(n).not.toBeNaN();
        // Une pièce prise pivote sur son milieu : son pied bouge vite, c'est normal.
        if (!d.pistes[i]!.vol || t < d.pistes[i]!.vol!.t) { expect(Math.hypot(e.x - a.x, e.y - a.y, e.z - a.z), `${e.type} à ${t}`).toBeLessThan(1); expect(e.y).toBeGreaterThanOrEqual(0); }
      });
      avant = ici;
    }
  });
  test('le roque déplace aussi la tour', () => {
    const i = P.coups.findIndex((x) => x.san === 'O-O');
    if (i < 0) return;
    const camp = i % 2 ? 'b' : 'w', [x, z] = lieu3(i % 2 ? 'f8' : 'f1');
    expect(etatA(d, P.coups[i]!.t + 1).some((p) => p.type === `${camp}r` && Math.abs(p.x - x) < 0.01 && Math.abs(p.z - z) < 0.01)).toBe(true);
  });
  test('une pièce prise s’envole, puis disparaît au plan suivant', () => {
    for (const p of d.pistes) if (p.vol) {
      const i = d.pistes.indexOf(p);
      expect(etatA(d, p.vol.t - 0.01)[i]!.visible).toBe(true);
      expect(etatA(d, Math.min(P.duree, p.vol.fin) + 0.01)[i]!.visible).toBe(false);
      expect(P.plans.some((q) => q.t === p.vol!.fin)).toBe(true);
    }
  });
  test('une pièce prise se couche sur la table, à côté du plateau', () => {
    for (const p of d.pistes) if (p.vol) {
      const e = etatA(d, p.vol.fin - 0.02)[d.pistes.indexOf(p)]!, u = d.monde(p.vol.fin) - d.monde(p.vol.t);
      expect(e.y, `${p.type} de ${p.case}`).toBeGreaterThan(-0.4);
      if (u > p.vol.chute + 0.4) expect(Math.max(Math.abs(e.x), Math.abs(e.z)), `${p.type} de ${p.case}`).toBeGreaterThan(4.55);
    }
  });
  test('le roi mat se couche sur l’échiquier, sans entrer dans une autre pièce', () => {
    if (!P.chute) return;
    const es = etatA(d, P.chute.t + 2), k = es[d.pistes.findIndex((p) => p.chute)]!, [vx, vz] = P.chute.vers;
    expect(Math.hypot(vx, vz)).toBeCloseTo(1, 1);
    for (const h of [0, 0.5, 1, 1.5, 2.1]) {
      const x = k.x + vx * h, z = k.z + vz * h;
      expect(Math.max(Math.abs(x), Math.abs(z))).toBeLessThan(4.6);
      for (const e of es) if (e !== k && e.visible) expect(Math.hypot(e.x - x, e.z - z), `${e.type} à ${h}`).toBeGreaterThan(0.43);
    }
  });
  test('chaque coup s’entend, au moment où il touche', () => {
    for (const x of P.coups) {
      const e = d.evenements.filter((q) => q.t === x.t && (q.quoi === 'pose' || q.quoi === 'prise'));
      expect(e.length, x.san).toBeGreaterThan(0);
      expect(e[0]!.quoi).toBe(x.san.includes('x') ? 'prise' : 'pose');
    }
    for (const e of d.evenements) expect(sonner(e)[0]![1]).toBe(0);
  });
  test('le temps des ralentis avance toujours', () => {
    for (let i = 1; i < images.length; i++) expect(d.monde(images[i]!)).toBeGreaterThan(d.monde(images[i - 1]!));
  });
});

describe('les pièces cuites', () => {
  const b = readFileSync('src/intro/pieces.bin'), g = lirePieces(b.buffer.slice(b.byteOffset, b.byteOffset + b.length) as ArrayBuffer);
  test('les six, à la bonne hauteur, posées sur le bois', () => {
    expect(Object.keys(g).sort()).toEqual(['b', 'k', 'n', 'p', 'q', 'r']);
    for (const k in g) {
      g[k]!.computeBoundingBox();
      const { min, max } = g[k]!.boundingBox!;
      expect(min.y).toBeCloseTo(0, 3);
      expect(Math.abs(max.y - 0.022 - HAUTEUR[k]!)).toBeLessThan(0.05);
      const n = g[k]!.attributes.position!.count;
      for (const i of g[k]!.index!.array) expect(i).toBeLessThan(n);
    }
  });
  test('légères : l’app garde tout hors ligne', () => {
    expect(b.length).toBeLessThan(500_000);
    for (const nom of NOMS) expect(statSync(`src/intro/films/${nom}.m4a`).size).toBeLessThan(800_000);
  });
});
test('un film peut finir sans mat : personne ne tombe', () => {
  const { chute: _, ...reste } = FILMS.london!, d = deroulement({ ...reste, rayons: [], coups: reste.coups.slice(0, 15) });
  expect(etatA(d, reste.duree).every((e) => !e.visible || Math.abs(e.angle) < 0.01)).toBe(true);
  expect(d.evenements.some((e) => e.quoi === 'roi')).toBe(false);
});
test('l’adoucissement reste entre 0 et 1', () => { expect(doux(-1)).toBe(0); expect(doux(2)).toBe(1); });

// Le style des films se charge au premier film et reste ensuite : sans « .intro » devant, il s'applique à toute l'app.
// Le 2026-12-31, « .fin » couvrait ainsi l'écran « Ton nom » et bloquait « Aller à mes leçons ».
test('le style des films ne touche que les films', () => {
  const css = readFileSync('src/intro/intro.css', 'utf8').replace(/\/\*[^]*?\*\//g, '').replace(/@keyframes[^{]*\{(?:[^{}]*\{[^}]*\})*\s*\}/g, '').replace(/@media[^{]*\{/g, '');
  const cibles = [...css.matchAll(/([^{}]+)\{/g)].flatMap((x) => x[1]!.split(',')).map((x) => x.trim()).filter(Boolean);
  expect(cibles.length).toBeGreaterThan(20);
  expect(cibles.filter((x) => !/^\.intro(?![\w-])/.test(x))).toEqual([]);
});
