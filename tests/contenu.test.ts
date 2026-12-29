import { Chess } from 'chess.js';
import { describe, expect, test } from 'vitest';
import { OPENINGS } from '../src/contenu/openings.ts';
import { LECONS, SITUATIONS } from '../src/contenu/london/situations.ts';
import verdictsJson from '../src/contenu/london/verdicts.json';
import type { Verdicts } from '../src/contenu/types.ts';

const verdicts = verdictsJson as unknown as Verdicts;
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
  test('bases : 10 à 14 étapes ; chaque réponse : 3 ou 4', () => {
    const n = (s: string) => LECONS.find((l) => l.station === s)?.etapes.length ?? 0;
    expect(n('bases')).toBeGreaterThanOrEqual(10);
    expect(n('bases')).toBeLessThanOrEqual(14);
    for (const r of REPONSES) expect([3, 4], r).toContain(n(r));
  });
  test('chaque étape se rejoue et a du texte', () => {
    for (const l of LECONS) for (const e of l.etapes) {
      const c = rejouer(e.avant);
      if (e.coup) expect(() => c.move(e.coup!), `${l.station} ${e.coup}`).not.toThrow();
      if (e.aTrouver) expect(e.coup).toBeDefined();
      expect(e.titre && e.texte).toBeTruthy();
      for (const x of e.cases ?? []) expect(x).toMatch(CASE);
      for (const f of e.fleches ?? []) expect(f).toMatch(FLECHE);
    }
  });
});

describe('texte', () => {
  const textes = [
    ...SITUATIONS.flatMap((s) => [s.contexte, s.pourquoi, ...Object.values(s.erreurs ?? {})]),
    ...LECONS.flatMap((l) => l.etapes.flatMap((e) => [e.titre, e.texte])),
  ];
  test('notation française partout : pas de N, B, Q ou K suivi d’une case', () => {
    for (const t of textes) expect(t, t).not.toMatch(/\b[NBQK]x?[a-h][1-8]\b/);
  });
  test('apostrophes courbes', () => { for (const t of textes) expect(t, t).not.toContain("'"); });
});

test('dix destinations, seul le London est prêt, et leurs coups se jouent', () => {
  expect(OPENINGS).toHaveLength(10);
  expect(OPENINGS.filter((o) => o.pret).map((o) => o.id)).toEqual(['london']);
  for (const o of OPENINGS) expect(() => rejouer(o.coups)).not.toThrow();
});
