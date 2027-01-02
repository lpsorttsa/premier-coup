import { describe, expect, test, vi } from 'vitest';
import { CONTENUS } from '../src/contenu/index.ts';
import { choisirCoup, choisirSurprise, NIVEAUX, tirerNiveau, tirerSurprise } from '../src/logique/adversaire.ts';
import { position } from '../src/logique/juger.ts';
import { faireLivre } from '../src/logique/livre.ts';
import { creerMoteur, lireInfo, MAT, type Ligne, type Moteur, type Ouvrier } from '../src/logique/moteur.ts';
import { attendu, bilan, chances, finDe, noter, peser, rejouer, type CoupJoue } from '../src/logique/partie.ts';
import { chargerParties, CLE_PARTIES, garderParties, noterVue } from '../src/logique/parties.ts';

const suite = (...v: number[]) => { let i = 0; return () => v[i++ % v.length]!; };
const l = (uci: string, cp: number): Ligne => ({ uci, cp, suite: [uci] });
const coups = (sans: string): CoupJoue[] => position(sans).history({ verbose: true }).map((m) => ({ uci: m.lan, san: m.san }));

describe('le moteur', () => {
  test('lit un score, un mat pour et contre', () => {
    expect(lireInfo('info depth 9 multipv 2 score cp -31 nodes 5 pv e7e5 g1f3')).toEqual({ rang: 2, ligne: { uci: 'e7e5', cp: -31, suite: ['e7e5', 'g1f3'] } });
    expect(lireInfo('info depth 9 score mate 2 pv d1h5')!.ligne.cp).toBe(MAT - 2);
    expect(lireInfo('info depth 9 score mate -3 pv d1h5')!.ligne.cp).toBe(-MAT + 3);
    expect(lireInfo('info depth 9 score cp 12 lowerbound pv e2e4')).toBeNull();
    expect(lireInfo('info depth 0 score mate 0')).toBeNull();
  });
  const faux = (repondre: (m: string, dire: (d: string) => void) => void) => {
    const o: Ouvrier = { onmessage: null, onerror: null, terminate: vi.fn(), postMessage: (m) => repondre(m, (data) => queueMicrotask(() => o.onmessage?.({ data }))) };
    return o;
  };
  test('une demande à la fois, dans l’ordre', async () => {
    const vus: string[] = [];
    const m = creerMoteur(() => faux((x, dire) => { vus.push(x); if (x === 'uci') dire('uciok'); if (x.startsWith('go')) { dire('info depth 1 score cp 5 pv e2e4'); dire('bestmove e2e4'); } }));
    const [a, b] = await Promise.all([m.analyser('A', 3), m.analyser('B', 4)]);
    expect([a[0]!.uci, b[0]!.uci]).toEqual(['e2e4', 'e2e4']);
    expect(vus.filter((x) => /^(position|go)/.test(x))).toEqual(['position fen A', 'go depth 3 movetime 1500', 'position fen B', 'go depth 4 movetime 1500']);
  });
  test('muet : un moteur neuf, puis une erreur, et la suite marche', async () => {
    let n = 0;
    const m = creerMoteur(() => { const k = ++n; return faux((x, dire) => { if (k < 3) return; if (x === 'uci') dire('uciok'); if (x.startsWith('go')) { dire('info score cp 1 pv a2a3'); dire('bestmove a2a3'); } }); }, 10);
    await expect(m.analyser('A', 1)).rejects.toThrow();
    expect(n).toBe(2);
    expect((await m.analyser('B', 1))[0]!.uci).toBe('a2a3');
  });
});

describe('l’adversaire', () => {
  const lignes = [l('a', 50), l('b', 0), l('c', -100), l('d', -400), l('e', -MAT + 2)];
  test('sans faute : un des meilleurs coups', () => { expect(choisirCoup(lignes, 'difficile', suite(0.9, 0.99))).toBe('a'); expect(choisirCoup(lignes, 'facile', suite(0.9, 0.99))).toBe('b'); });
  test('avec faute : une vraie, jamais un mat immédiat', () => { expect(['c', 'd']).toContain(choisirCoup(lignes, 'facile', suite(0, 0.99))); });
  test('tous les coups perdent : il en joue un quand même', () => { expect(choisirCoup([l('x', -MAT + 1)], 'facile', suite(0))).toBe('x'); });
  test('un mat : Difficile le joue toujours, Facile le manque une fois sur deux', () => {
    const m = [l('m', MAT - 1), l('b', 30), l('c', -300)];
    expect(choisirCoup(m, 'difficile', suite(0))).toBe('m'); expect(choisirCoup(m, 'facile', suite(0.6))).toBe('m'); expect(choisirCoup(m, 'facile', suite(0.1, 0.9, 0))).toBe('b');
  });
  test('le niveau caché est un des trois', () => { expect([0, 0.5, 0.99].map((x) => tirerNiveau('cache', () => x))).toEqual([...NIVEAUX]); expect(tirerNiveau('moyen', () => 0)).toBe('moyen'); });
  test('la surprise n’est pas dans les leçons, et reste raisonnable', () => {
    expect(choisirSurprise(lignes, new Set(['a']), suite(0.99))).toBe('b');
    expect(choisirSurprise(lignes, new Set(['a', 'b']), suite(0))).toBeNull();
  });
  test('une partie sur cinq sort des leçons', () => { expect(tirerSurprise(suite(0.3))).toBeNull(); expect(tirerSurprise(suite(0.1, 0.99))).toBe(4); });
});

describe('la partie', () => {
  const livre = faireLivre(CONTENUS.london!, 'w');
  test('les coups qui définissent l’ouverture sont attendus', () => {
    expect(attendu('d4 d5 Bf4', [])).toBe('d4');
    expect(attendu('d4 d5 Bf4', coups('d4 d5'))).toBe('Bf4');
    expect(attendu('d4 d5 Bf4', coups('d4 d5 Bf4'))).toBeUndefined();
    expect(attendu('d4 d5 Bf4', coups('d4 Nf6'))).toBeUndefined();
  });
  test('la note d’un coup', () => { expect([0, 3, 7, 12, 13].map(noter)).toEqual(['excellent', 'excellent', 'bon', 'moyen', 'mauvais']); });
  test('les fins', () => {
    const mat = position('f3 e5 g4 Qh4#');
    expect(finDe(mat, 'w')!.issue).toBe('perdu'); expect(finDe(mat, 'b')!.issue).toBe('gagne');
    expect(finDe(position('d4 d5'), 'w')).toBeNull();
    expect(finDe(position('Nf3 Nf6 Ng1 Ng8 Nf3 Nf6 Ng1 Ng8'), 'w')!.issue).toBe('nulle');
  });
  test('la perte : bornée, et nulle pour le meilleur coup', async () => {
    const m: Moteur = { analyser: async (fen) => [l('a7a6', fen.includes('4P3') ? -30 : 300)], fermer() {} };
    const c = position('');
    expect((await peser(m, c, 'e2e4', l('e2e4', 30))).perte).toBe(0);
    const a = await peser(m, c, 'g2g4', l('e2e4', 30));
    expect(a.perte).toBeCloseTo(chances(30) - chances(-300)); expect(a.mieux.uci).toBe('e2e4');
  });
  test('un coup qui mate n’est jamais pesé par le moteur', async () => {
    const m: Moteur = { analyser: async (fen) => { if (position('f3 e5 g4 Qh4#').fen() === fen) throw new Error('partie finie'); return [l('a2a3', 0)]; }, fermer() {} };
    expect((await peser(m, position('f3 e5 g4'), 'd8h4', l('d8h4', MAT - 1))).perte).toBe(0);
  });
  test('le bilan : qui sort des leçons, et les trois plus grosses fautes', () => {
    const j = coups('d4 d5 Bf4 h5 a3 a6 a4 a5 h3 b6 h4 b5');
    [[0, 0], [2, 0], [4, 20], [6, 50], [8, 16], [10, 30]].forEach(([i, p]) => { j[i!] = { ...j[i!]!, perte: p!, mieux: 'e2e3' }; });
    const b = bilan(j, livre, 'w');
    expect(b.sortie).toEqual({ numero: 2, san: 'h5', par: 'lui' });
    expect(b.erreurs.map((e) => e.i)).toEqual([4, 6, 10]); expect(b.notes).toEqual({ excellent: 2, bon: 0, moyen: 0, mauvais: 4 }); expect(b.incomplet).toBe(false);
    delete j[2]!.perte; expect(bilan(j, livre, 'w').incomplet).toBe(true);
  });
});

describe('la mémoire des parties', () => {
  const boite = (v?: string) => { const m = new Map(v ? [[CLE_PARTIES, v]] : []); return { getItem: (k: string) => m.get(k) ?? null, setItem: (k: string, x: string) => { m.set(k, x); } } as unknown as Storage; };
  test('aller-retour', () => {
    const s = boite(), p = noterVue({ niveau: 'moyen', vues: {}, derniere: { london: 'c5' }, enCours: { london: { opening: 'london', niveau: 'moyen', coups: coups('d4 d5'), surprise: 2, repris: 1, cache: true, derniere: 'g6' }, slav: { opening: 'slav', niveau: 'facile', coups: coups('d4'), surprise: null, repris: 0 } } }, 'london', 'k c5');
    garderParties(s, p); expect(chargerParties(s)).toEqual(p);
  });
  test.each(['', '{', '[]', '{"niveau":"x","vues":{"london":3}}', '{"enCours":{"london":{"opening":"london","coups":[{"uci":"e2e5","san":"e5"}]}}}'])('abîmée : %s', (v) => {
    expect(chargerParties(boite(v))).toEqual({ niveau: 'facile', vues: {}, derniere: {}, enCours: {} });
  });
  test('rejouer refait la même partie', () => { expect(rejouer(coups('e4 e5 Nf3')).fen()).toBe(position('e4 e5 Nf3').fen()); });
});
