import { Chess } from 'chess.js';
import { describe, expect, test } from 'vitest';
import { associer, caseEn, piecesDe, vue } from '../src/ui/pieces.ts';
import { AU_REPOS, deplacer, toucher } from '../src/ui/selection.ts';

const legaux = new Chess().moves({ verbose: true });

describe('choisir et jouer', () => {
  test('toucher une pièce la choisit, toucher une case permise joue', () => {
    const a = toucher(AU_REPOS, 'd2', legaux, false);
    expect(a).toEqual({ choisie: 'd2' });
    expect(toucher(a, 'd4', legaux, false)).toEqual({ choisie: null, coup: 'd2d4' });
  });
  test('toucher une autre pièce change le choix ; la même, ou une case interdite, annule', () => {
    expect(toucher({ choisie: 'd2' }, 'e2', legaux, false)).toEqual({ choisie: 'e2' });
    expect(toucher({ choisie: 'd2' }, 'd2', legaux, false)).toEqual({ choisie: null });
    expect(toucher({ choisie: 'd2' }, 'd6', legaux, false)).toEqual({ choisie: null });
  });
  test('glisser joue si c’est permis, sinon garde la pièce choisie', () => {
    expect(deplacer('g1', 'f3', legaux, false)).toEqual({ choisie: null, coup: 'g1f3' });
    expect(deplacer('g1', 'g4', legaux, false)).toEqual({ choisie: 'g1' });
  });
  test('bloqué : ni toucher ni glisser ne jouent un deuxième coup', () => {
    expect(toucher({ choisie: 'd2' }, 'd4', legaux, true)).toEqual({ choisie: null });
    expect(toucher(AU_REPOS, 'd2', legaux, true)).toEqual({ choisie: null });
    expect(deplacer('g1', 'f3', legaux, true)).toEqual({ choisie: null });
  });
  test('promotion : toujours une dame', () => {
    const c = new Chess('7k/P7/8/8/8/8/8/K7 w - - 0 1');
    expect(toucher({ choisie: 'a7' }, 'a8', c.moves({ verbose: true }), false).coup).toBe('a7a8q');
  });
});

describe('suivre les pièces d’une position à l’autre', () => {
  const suivre = (...sans: string[]) => {
    const c = new Chess();
    let p = associer([], piecesDe(c.fen()));
    for (const s of sans) { c.move(s); p = associer(p, piecesDe(c.fen())); }
    return p;
  };
  test('une pièce qui bouge garde son identité', () => {
    const avant = suivre();
    const apres = associer(avant, piecesDe(new Chess('rnbqkbnr/pppppppp/8/8/3P4/8/PPP1PPPP/RNBQKBNR b KQkq - 0 1').fen()));
    expect(apres.find((x) => x.case === 'd4')!.id).toBe(avant.find((x) => x.case === 'd2')!.id);
    expect(apres).toHaveLength(32);
  });
  test('capture et roque : les bonnes pièces restent, sans identité en double', () => {
    const depart = suivre();
    const p = suivre('e4', 'd5', 'exd5', 'Nf6', 'Nf3', 'Nxd5', 'Be2', 'e6', 'O-O');
    expect(p).toHaveLength(30);
    expect(new Set(p.map((x) => x.id)).size).toBe(30);
    expect(p.find((x) => x.case === 'f1')!.id).toBe(depart.find((x) => x.case === 'h1')!.id);
    expect(p.find((x) => x.case === 'g1')!.type).toBe('wk');
  });
});

describe('sens de l’échiquier', () => {
  test('les Blancs en bas, ou les Noirs en bas', () => {
    expect([vue('a8'), vue('h1'), vue('a8', true), vue('h1', true)]).toEqual([[0, 0], [7, 7], [7, 7], [0, 0]]);
  });
  test('chaque case se retrouve, dans les deux sens', () => {
    for (const sens of [false, true]) for (let x = 0; x < 8; x++) for (let y = 0; y < 8; y++) expect(vue(caseEn(x, y, sens), sens)).toEqual([x, y]);
  });
});
