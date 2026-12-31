import { Chess, type Square } from 'chess.js';
import { describe, expect, test } from 'vitest';
import { CONTENUS } from '../src/contenu/index.ts';
import { LECONS } from '../src/contenu/lecons.ts';
import { OPENINGS } from '../src/contenu/openings.ts';
import type { Vue } from '../src/contenu/types.ts';
import { trame, trameEpilogue } from '../src/logique/lecon.ts';
import { TOUT } from './tout.ts';

const rejouer = (suite: string) => {
  const c = new Chess();
  for (const san of suite.split(' ').filter(Boolean)) c.move(san);
  return c;
};
const CASE = /^[a-h][1-8]$/, FLECHE = /^[a-h][1-8][a-h][1-8]$/;

describe.each(TOUT)('$id', ({ id, chapitres, situations, verdicts, juges }) => {
  const camp = trame(chapitres[0]!).camp, eux = camp === 'w' ? 'b' : 'w';
  const phrases = chapitres.flatMap((c) => [c.but.dit, ...c.coups.map((k) => k.dit), ...(c.epilogue ? [c.epilogue.dit] : []), c.retenir]);

  describe('situations', () => {
    test('au moins 8 par groupe, ids uniques et rangés, une partie de chaque leçon', () => {
      expect(new Set(situations.map((s) => s.id)).size).toBe(situations.length);
      const groupes = new Set(situations.map((s) => s.station));
      expect(groupes.has('bases') && groupes.has('attaque')).toBe(true);
      for (const g of groupes) expect(situations.filter((s) => s.station === g).length, g).toBeGreaterThanOrEqual(8);
      for (const s of situations) expect(s.id.startsWith(`${id}-${s.station}-`), s.id).toBe(true);
    });
    test('aucune position en double', () => {
      const fens = situations.map((s) => rejouer(s.avant).fen());
      expect(new Set(fens).size).toBe(fens.length);
    });
    test.each(situations)('$id : jouable, à l’élève, jugée au complet', (s) => {
      const c = rejouer(s.avant);
      expect(c.turn()).toBe(camp);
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
        if (!s.risque || san !== s.idee[0]) expect(v!.meilleur - j.cp).toBeLessThanOrEqual(s.signature && san === s.idee[0] ? 100 : 40);
      }
      for (const san of Object.keys(s.erreurs ?? {})) {
        const m = legaux.find((x) => x.san === san);
        expect(m, san).toBeDefined();
        expect(['moyen', 'erreur']).toContain(v!.coups[m!.lan]!.v);
      }
      for (const san of Object.keys(s.aussi ?? {})) expect(s.idee.slice(1)).toContain(san);
      for (const t of [s.contexte, s.pourquoi, ...Object.values(s.erreurs ?? {})]) expect(t.trim().length).toBeGreaterThan(8);
      for (const f of s.fleches ?? []) expect(f).toMatch(FLECHE);
    });
  });

  describe('leçons', () => {
    test('dans l’ordre, 3 ou 4 coups chacune, et une partie complète', () => {
      if (LECONS[id]) expect(chapitres.map((c) => c.id)).toEqual([...LECONS[id]!]);
      expect(chapitres[0]!.id).toBe('depart');
      expect(chapitres.at(-1)!.id).toBe('partie');
      for (const c of chapitres) c.id === 'partie' ? expect(c.coups.length).toBeGreaterThan(5) : expect([3, 4], c.id).toContain(c.coups.length);
    });
    test('chaque situation va avec une seule leçon', () => {
      expect(chapitres.flatMap((c) => c.exercices).sort()).toEqual(situations.map((s) => s.id).sort());
    });
    test('la partie finit par un mat', () => expect(new Chess(trame(chapitres.at(-1)!).plis.at(-1)!.fen).isCheckmate()).toBe(true));
    test.each(chapitres)('$id : l’élève joue tous ses coups, jugés bons, et ce qu’on montre existe', (c) => {
      const t = trame(c), vus: string[] = [];
      let avant = t.depart;
      expect(t.camp).toBe(camp);
      const montre = (fen: string, v: Vue) => {
        const e = new Chess(fen);
        for (const x of v.cases ?? []) expect(x).toMatch(CASE);
        for (const f of v.fleches ?? []) { expect(f).toMatch(FLECHE); expect(e.get(f.slice(0, 2) as Square), `${c.id} ${f}`).toBeTruthy(); }
      };
      for (const p of t.plis) {
        expect(new Chess(avant).turn(), p.san).toBe(p.coup ? camp : eux);
        if (p.coup) {
          vus.push(p.san);
          expect(juges[`${avant} ${p.san}`], `${c.id} ${p.san} : npm run verifier`).toBeLessThanOrEqual(p.coup.risque ? Infinity : p.coup.signature ? 100 : 40);
          montre(p.fen, p.coup);
          for (const f of p.coup.menace ?? []) expect(new Chess(avant).get(f.slice(0, 2) as Square)?.color, `${c.id} menace ${f}`).toBe(eux);
        }
        avant = p.fen;
      }
      expect(vus).toEqual(c.coups.map((k) => k.san));
      montre(avant, c.but);
      const e = trameEpilogue(c);
      if (!e) return;
      avant = e.depart;
      for (const p of e.plis) {
        const perte = juges[`${avant} ${p.san}`];
        if (new Chess(avant).turn() === camp) c.epilogue!.piege ? expect(perte, `${c.id} piège`).toBeGreaterThanOrEqual(60) : expect(perte, `${c.id} ${p.san}`).toBeLessThanOrEqual(40);
        avant = p.fen;
      }
      montre(avant, c.epilogue!);
    });
    test('une phrase courte : deux lignes sur un téléphone', () => {
      for (const t of phrases) { expect(t.length, t).toBeLessThanOrEqual(72); expect(t.split(/\s+/).filter((m) => /\w/.test(m)).length, t).toBeLessThanOrEqual(15); }
    });
  });

  describe('texte', () => {
    const textes = [
      ...situations.flatMap((s) => [s.contexte, s.pourquoi, ...Object.values(s.aussi ?? {}), ...Object.values(s.erreurs ?? {})]),
      ...chapitres.flatMap((c) => [c.nom, c.detail]), ...phrases,
    ];
    test('notation française partout : pas de N, B, Q ou K suivi d’une case', () => {
      for (const t of textes) expect(t, t).not.toMatch(/\b[NBQK][a-h]?x?[a-h][1-8]\b/);
    });
    test('apostrophes courbes', () => { for (const t of textes) expect(t, t).not.toContain("'"); });
  });
});

test('l’attaque du London finit par un mat, comme celle de la Caro-Kann', () => {
  for (const o of ['london', 'caro-kann']) expect(new Chess(trame(CONTENUS[o]!.chapitres.find((c) => c.id === 'attaque')!).plis.at(-1)!.fen).isCheckmate(), o).toBe(true);
});
test('un seul sacrifice assumé, Cg5 et Cxf7 dans l’Alien Gambit, et le texte dit le risque', () => {
  for (const { id, chapitres, situations } of TOUT) {
    const coups = [...chapitres.flatMap((c) => c.coups).filter((k) => k.risque).map((k) => k.san), ...situations.filter((s) => s.risque).map((s) => s.idee[0]!)];
    expect([...new Set(coups)], id).toEqual(id === 'alien-gambit' ? ['Nxf7', 'Ng5'] : []);
    for (const s of situations) if (s.risque) expect(s.pourquoi).toMatch(/pari|risqué/);
    for (const c of chapitres) if (c.id !== 'partie' && c.coups.some((k) => k.risque)) expect(`${c.but.dit} ${c.retenir}`).toMatch(/pari|risqué/);
  }
});
test('un coup « signature » est le dernier du nom de l’ouverture, à sa place, et nulle part ailleurs', () => {
  for (const { id, chapitres, situations } of TOUT) {
    const nom = OPENINGS.find((o) => o.id === id)?.coups;
    for (const s of situations) if (s.signature) expect(`${s.avant} ${s.idee[0]}`.trim(), s.id).toBe(nom);
    for (const c of chapitres) {
      const suite = [c.avant, c.reponse].filter(Boolean);
      for (const k of c.coups) { suite.push(k.san); if (k.signature) expect(suite.join(' '), c.id).toBe(nom); if (k.reponse) suite.push(k.reponse); }
    }
  }
});
test('tous les openings ont leurs ont leurs leçons, et leurs coups se jouent', () => {
  expect(OPENINGS.length).toBeGreaterThanOrEqual(11);
  expect(OPENINGS.map((o) => o.id).sort()).toEqual(Object.keys(CONTENUS).sort());
  expect(Object.keys(LECONS).sort()).toEqual(Object.keys(CONTENUS).sort());
  for (const o of OPENINGS) expect(trame(CONTENUS[o.id]!.chapitres[0]!).camp, o.id).toBe(o.camp === 'blancs' ? 'w' : 'b');
  for (const o of OPENINGS) expect(() => rejouer(o.coups)).not.toThrow();
});
