import { Chess, type Square } from 'chess.js';
import { describe, expect, test } from 'vitest';
import { OPENINGS } from '../src/contenu/openings.ts';
import { CHAPITRES_LONDON } from '../src/contenu/london/chapitres.ts';
import { SITUATIONS } from '../src/contenu/london/situations.ts';
import verdictsJson from '../src/contenu/london/verdicts.json';
import { CHAPITRES, type Verdicts, type Vue } from '../src/contenu/types.ts';
import { trame, trameEpilogue, type Pli } from '../src/logique/lecon.ts';
import jugesJson from './chapitres-juges.json';

const verdicts = verdictsJson as unknown as Verdicts;
const juges = jugesJson as Record<string, number>;
const REPONSES = ['c5', 'qb6', 'bf5', 'bd6', 'g6'] as const;
const rejouer = (suite: string) => {
  const c = new Chess();
  for (const san of suite.split(' ').filter(Boolean)) c.move(san);
  return c;
};
const CASE = /^[a-h][1-8]$/, FLECHE = /^[a-h][1-8][a-h][1-8]$/;

describe('situations', () => {
  test('60 situations ou plus, au moins 8 par groupe, ids uniques et rangés', () => {
    expect(SITUATIONS.length).toBeGreaterThanOrEqual(60);
    expect(new Set(SITUATIONS.map((s) => s.id)).size).toBe(SITUATIONS.length);
    for (const g of ['bases', ...REPONSES, 'attaque'])
      expect(SITUATIONS.filter((s) => s.station === g).length, g).toBeGreaterThanOrEqual(8);
    for (const s of SITUATIONS) expect(s.id.startsWith(`london-${s.station}-`), s.id).toBe(true);
  });
  test('aucune position en double', () => {
    const fens = SITUATIONS.map((s) => rejouer(s.avant).fen());
    expect(new Set(fens).size).toBe(fens.length);
  });
  test.each(SITUATIONS)('$id : jouable, aux Blancs, jugée au complet', (s) => {
    const c = rejouer(s.avant);
    expect(c.turn()).toBe('w');
    const legaux = c.moves({ verbose: true });
    const v = verdicts[s.id];
    expect(v).toBeDefined();
    expect(Object.keys(v!.coups).sort()).toEqual(legaux.map((m) => m.lan).sort());
    expect(s.idee.length).toBeGreaterThan(0);
    for (const san of s.idee) {
      const m = legaux.find((x) => x.san === san);
      expect(m, san).toBeDefined();
      const j = v!.coups[m!.lan]!;
      expect(j.v).toBe('idee');
      expect(v!.meilleur - j.cp).toBeLessThanOrEqual(40);
    }
    for (const san of Object.keys(s.erreurs ?? {})) {
      const m = legaux.find((x) => x.san === san);
      expect(m, san).toBeDefined();
      expect(['moyen', 'erreur']).toContain(v!.coups[m!.lan]!.v);
    }
    for (const t of [s.contexte, s.pourquoi, ...Object.values(s.erreurs ?? {})]) expect(t.trim().length).toBeGreaterThan(8);
    for (const f of s.fleches ?? []) expect(f).toMatch(FLECHE);
  });
});

describe('leçons', () => {
  const plis = (t: { plis: Pli[] }) => t.plis;
  test('dix leçons, dans l’ordre, 3 ou 4 coups chacune, et une partie complète', () => {
    expect(CHAPITRES_LONDON.map((c) => c.id)).toEqual([...CHAPITRES]);
    for (const c of CHAPITRES_LONDON) c.id === 'partie' ? expect(c.coups.length).toBeGreaterThan(10) : expect([3, 4], c.id).toContain(c.coups.length);
  });
  test('chaque situation va avec une seule leçon', () => {
    expect(CHAPITRES_LONDON.flatMap((c) => c.exercices).sort()).toEqual(SITUATIONS.map((s) => s.id).sort());
  });
  test('l’attaque et la partie finissent par un mat', () => {
    for (const id of ['attaque', 'partie']) expect(new Chess(trame(CHAPITRES_LONDON.find((c) => c.id === id)!).plis.at(-1)!.fen).isCheckmate(), id).toBe(true);
  });
  test.each(CHAPITRES_LONDON)('$id : l’élève joue tous les coups blancs, jugés bons, et ce qu’on montre existe', (c) => {
    const t = trame(c), vus: string[] = [];
    let avant = t.depart;
    const montre = (fen: string, v: Vue & { menace?: string[] }, blanche = true) => {
      const e = new Chess(fen);
      for (const x of v.cases ?? []) expect(x).toMatch(CASE);
      for (const f of v.fleches ?? []) { expect(f).toMatch(FLECHE); expect(blanche ? e.get(f.slice(0, 2) as Square) : true, `${c.id} ${f}`).toBeTruthy(); }
    };
    for (const p of plis(t)) {
      expect(new Chess(avant).turn(), p.san).toBe(p.coup ? 'w' : 'b');
      if (p.coup) {
        vus.push(p.san);
        expect(juges[`${avant} ${p.san}`], `${c.id} ${p.san} : npm run verifier`).toBeLessThanOrEqual(40);
        montre(p.fen, p.coup);
        for (const f of p.coup.menace ?? []) expect(new Chess(avant).get(f.slice(0, 2) as Square)?.color, `${c.id} menace ${f}`).toBe('b');
      }
      avant = p.fen;
    }
    expect(vus).toEqual(c.coups.map((k) => k.san));
    montre(avant, c.but);
    const e = trameEpilogue(c);
    if (e) {
      avant = e.depart;
      for (const p of e.plis) {
        const perte = juges[`${avant} ${p.san}`];
        if (avant.includes(' w ')) c.epilogue!.piege ? expect(perte, `${c.id} piège`).toBeGreaterThanOrEqual(60) : expect(perte, `${c.id} ${p.san}`).toBeLessThanOrEqual(40);
        avant = p.fen;
      }
      montre(avant, c.epilogue!);
    }
    expect(!!e).toBe(!['depart', 'pyramide', 'saut', 'partie'].includes(c.id));
  });
  test('une phrase courte : deux lignes sur un téléphone', () => {
    for (const t of phrases) { expect(t.length, t).toBeLessThanOrEqual(72); expect(t.split(/\s+/).filter((m) => /\w/.test(m)).length, t).toBeLessThanOrEqual(15); }
  });
});

const phrases = CHAPITRES_LONDON.flatMap((c) => [c.but.dit, ...c.coups.map((k) => k.dit), ...(c.epilogue ? [c.epilogue.dit] : []), c.retenir]);

describe('texte', () => {
  const textes = [
    ...SITUATIONS.flatMap((s) => [s.contexte, s.pourquoi, ...Object.values(s.erreurs ?? {})]),
    ...CHAPITRES_LONDON.flatMap((c) => [c.nom, c.detail]), ...phrases,
  ];
  test('notation française partout : pas de N, B, Q ou K suivi d’une case', () => {
    for (const t of textes) expect(t, t).not.toMatch(/\b[NBQK]x?[a-h][1-8]\b/);
  });
  test('apostrophes courbes', () => { for (const t of textes) expect(t, t).not.toContain("'"); });
});

test('onze openings, seul le London est prêt, et leurs coups se jouent', () => {
  expect(OPENINGS).toHaveLength(11);
  expect(OPENINGS.filter((o) => o.pret).map((o) => o.id)).toEqual(['london']);
  for (const o of OPENINGS) expect(() => rejouer(o.coups)).not.toThrow();
});
