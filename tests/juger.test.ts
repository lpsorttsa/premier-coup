import { Chess } from 'chess.js';
import { describe, expect, test } from 'vitest';
import { SITUATIONS } from '../src/contenu/london/situations.ts';
import verdictsJson from '../src/contenu/london/verdicts.json';
import type { Situation, Verdicts } from '../src/contenu/types.ts';
import { juger } from '../src/logique/juger.ts';
import { tirer } from '../src/logique/melange.ts';
import { enFrancais } from '../src/logique/notation.ts';

const V = verdictsJson as unknown as Verdicts;
const sit = (id: string) => SITUATIONS.find((s) => s.id === id)!;
const uci = (s: Situation, san: string) => {
  const c = new Chess();
  for (const x of s.avant.split(' ').filter(Boolean)) c.move(x);
  return c.move(san).lan;
};
const jouer = (id: string, san: string) => juger(sit(id), V, uci(sit(id), san));

describe('notation française', () => {
  test.each([['Nxe5', 'Cxe5'], ['Bf4', 'Ff4'], ['Qxf7+', 'Dxf7+'], ['Rxh5', 'Txh5'], ['Kh8', 'Rh8'], ['O-O', 'O-O'],
    ['O-O-O', 'O-O-O'], ['e8=Q', 'e8=D'], ['bxa8=N+', 'bxa8=C+'], ['Ngf3', 'Cgf3'], ['b4', 'b4'], ['Ng6#', 'Cg6#']])('%s → %s', (a, b) => expect(enFrancais(a)).toBe(b));
});

describe('juger', () => {
  test('le coup du plan est réussi et donne le pourquoi', () => {
    const r = jouer('london-bases-02', 'Bf4');
    expect(r).toMatchObject({ v: 'idee', reussi: true, texte: sit('london-bases-02').pourquoi });
  });
  test('un autre bon coup est réussi et montre quand même le plan', () => {
    const r = jouer('london-bases-01', 'e4');
    expect(r).toMatchObject({ v: 'bon', reussi: true, titre: 'Bon coup aussi' });
    expect(r.texte).toContain('d4');
  });
  test('un coup moyen est raté', () => {
    expect(jouer('london-bases-08', 'dxc5')).toMatchObject({ v: 'moyen', reussi: false });
  });
  test('l’explication écrite à la main passe avant le texte automatique', () => {
    const r = jouer('london-c5-11', 'b4');
    expect(r).toMatchObject({ v: 'erreur', reussi: false, texte: sit('london-c5-11').erreurs!.b4 });
    expect(r.suite.length).toBeGreaterThan(0);
  });
  test('le texte automatique nomme la pièce perdue, en français', () => {
    // 1.d4 d5 2.Fh6 : le cavalier ou le pion g prend le fou.
    const r = jouer('london-bases-02', 'Bh6');
    expect(r.v).toBe('erreur');
    expect(r.texte).toMatch(/xh6/);
    expect(r.texte).toMatch(/ton fou/);
  });
  test('ne pas reprendre une pièce échangée est nommé comme tel', () => {
    expect(jouer('london-bd6-02', 'Qd3').texte).toBe('Tu n’as pas repris en g3 : il te manque un fou.');
    expect(jouer('london-qb6-05', 'Nh3').texte).toBe('Tu n’as pas repris en b3 : il te manque ta dame.');
  });
  test('ne parle pas d’un avantage quand il n’y en avait pas', () => {
    expect(jouer('london-bases-03', 'Bc1').texte).toBe('Les Noirs répondent c5 et sont tout à fait à l’aise.');
  });
  test('un texte non vide et sans notation anglaise pour tous les coups de toutes les situations', () => {
    for (const s of SITUATIONS) for (const u of Object.keys(V[s.id]!.coups)) {
      const r = juger(s, V, u);
      expect(r.texte.length, `${s.id} ${u}`).toBeGreaterThan(10);
      expect(r.texte, `${s.id} ${u}`).not.toMatch(/\b[NBQK]x?[a-h][1-8]|undefined/);
      expect(r.reussi).toBe(r.v === 'idee' || r.v === 'bon');
    }
  });
});

describe('tirer', () => {
  const alea = (graine: number) => () => ((graine = (graine * 16807) % 2147483647) - 1) / 2147483646;
  test('12 situations, aucune répétée, une de chaque réponse et deux d’attaque, à tous les coups', () => {
    for (let g = 1; g <= 200; g++) {
      const t = tirer(SITUATIONS, 12, alea(g * 7919));
      expect(t).toHaveLength(12);
      expect(new Set(t).size).toBe(12);
      for (const r of ['c5', 'qb6', 'bf5', 'bd6', 'g6']) expect(t.some((s) => s.station === r)).toBe(true);
      expect(t.filter((s) => s.station === 'attaque').length).toBeGreaterThanOrEqual(2);
    }
  });
  test('l’ordre change d’un tirage à l’autre', () => {
    const ids = (g: number) => tirer(SITUATIONS, 12, alea(g)).map((s) => s.id).join();
    expect(ids(11)).not.toBe(ids(987654));
  });
});
