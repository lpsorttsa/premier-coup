import { Chess } from 'chess.js';
import { describe, expect, test } from 'vitest';
import { CONTENUS } from '../src/contenu/index.ts';
import { OPENINGS } from '../src/contenu/openings.ts';
import { eloigne, faireCas, versLaLecon, viser } from '../src/logique/cas.ts';
import { cle, faireLivre } from '../src/logique/livre.ts';
import { attendu } from '../src/logique/partie.ts';
import { derouler } from '../src/logique/suites.ts';

/** Un hasard qui se répète d'un essai à l'autre. */
const des = (g = 7) => () => (g = (g * 16807) % 2147483647) / 2147483647;

describe('les cas', () => {
  test.each(OPENINGS)('$id : en jouant ses leçons, presque tous les cas passent, sans se répéter', (o) => {
    const camp = o.camp === 'blancs' ? 'w' : 'b', contenu = CONTENUS[o.id]!, livre = faireLivre(contenu, camp), plan = faireCas(contenu, livre, camp), hasard = des();
    const fois = new Map<string, number>(), vus = new Set<string>(), plus = (k: string) => fois.set(k, (fois.get(k) ?? 0) + 1);
    expect(plan.tous.length).toBeGreaterThan(50);
    let avant20 = 0, derniere: string | undefined, repetees = 0;
    const fins10 = new Set<string>();
    for (let partie = 0; partie < 120; partie++) {
      const c = new Chess();
      let lecon: string | undefined;
      for (;;) {
        const p = livre.get(cle(c.fen()));
        if (c.turn() === camp) {
          const cas = plan.ici.get(cle(c.fen())); if (cas) { vus.add(cas.id); plus(cas.id); lecon = cas.lecon ?? lecon; if (partie < 10) for (const f of cas.fins ?? []) fins10.add(f); }
          const du = attendu(o.coups, c.history().map((san) => ({ san }))), l = du ? [du] : [...p?.eleve.size ? p.eleve.keys() : p?.vus ?? []]; if (!l.length) break;
          c.move(l[hasard() < 0.75 ? 0 : Math.floor(hasard() * l.length)]!); // surtout le coup enseigné, parfois un autre bon coup
        } else {
          if (!p?.adverse.size) break;
          const k = cle(c.fen()), san = viser(c.fen(), plan, (x) => fois.get(x) ?? 0, (x) => fois.get(`${k} ${x}`) ?? 0, () => true, derniere, hasard);
          plus(`${k} ${san}`); c.move(san);
        }
      }
      if (lecon === derniere && partie < 20) repetees++;
      derniere = lecon ?? derniere;
      if (partie === 19) avant20 = vus.size;
    }
    // Les leçons principales arrivent vite, et jamais la même deux fois de suite, ou presque.
    expect(fins10.size).toBeGreaterThanOrEqual(contenu.chapitres.length / 2);
    expect(repetees).toBeLessThanOrEqual(2);
    expect(avant20).toBeGreaterThan(plan.tous.length * 0.4);
    expect(vus.size).toBeGreaterThan(plan.tous.length * 0.8);
  });
  test.each(OPENINGS)('$id : l’adversaire va vers la leçon choisie, même déjà très jouée', (o) => {
    const camp = o.camp === 'blancs' ? 'w' : 'b', contenu = CONTENUS[o.id]!, livre = faireLivre(contenu, camp), plan = faireCas(contenu, livre, camp);
    for (const ch of contenu.chapitres) for (const suit of [true, false]) {
      const hasard = des(), fois = new Map<string, number>(), plus = (k: string) => fois.set(k, (fois.get(k) ?? 0) + 1);
      let la = 0, perdue = 0;
      for (let partie = 0; partie < 12; partie++) {
        const c = new Chess(), fens = [c.fen()]; let vue = false, dit = false;
        for (;;) {
          const p = livre.get(cle(c.fen()));
          if (c.turn() === camp) {
            const cas = plan.ici.get(cle(c.fen())); if (cas) plus(cas.id); if (cas && (cas.lecon === ch.id || cas.fins?.includes(ch.id))) { vue = true; break; }
            const du = attendu(o.coups, c.history().map((san) => ({ san }))), l = du ? [du] : [...p?.eleve.size ? p.eleve.keys() : p?.vus ?? []]; if (!l.length) break;
            c.move(suit ? versLaLecon(plan, ch.id, fens, l)! : l[Math.floor(hasard() * l.length)]!); // avec l'indice, ou n'importe quel bon coup
          } else {
            dit ||= eloigne(plan, ch.id, fens); if (!p?.adverse.size) break;
            const k = cle(c.fen()), san = viser(c.fen(), plan, (x) => fois.get(x) ?? 0, (x) => fois.get(`${k} ${x}`) ?? 0, () => true, undefined, hasard, ch.id);
            plus(`${k} ${san}`); c.move(san);
          }
          fens.push(c.fen());
        }
        if (vue) { la++; expect(dit, `${ch.id} : dit « on s’éloigne » et y arrive`).toBe(false); } else if (dit) perdue++;
      }
      if (suit) expect(la, ch.id).toBe(12);
      // Chaque partie y arrive, ou bien on a dit à l'élève que son coup menait ailleurs.
      expect(la + perdue, ch.id).toBe(12);
    }
  });
  test('les leçons finies d’abord, puis les autres', () => {
    const contenu = CONTENUS.london!, plan = faireCas(contenu, faireLivre(contenu, 'w'), 'w'), c = new Chess();
    for (const s of 'd4 d5 Bf4'.split(' ')) c.move(s);
    const v = (vu: (k: string) => number) => viser(c.fen(), plan, vu, () => 0, (l) => l === 'c5', undefined, () => 0.5);
    expect(v(() => 0)).toBe('c5');
    expect(v((k) => (/c5/.test(k) ? 3 : 0))).not.toBe('c5');
  });
});

describe('la suite d’un coup', () => {
  test('e4 ouvre la colonne f : elle montre la reprise, et finit sur le fou perdu', () => {
    const avant = new Chess('r1bq1rk1/1ppnn1bp/3pp1p1/p4p2/P2P1B2/2PBPN2/1P1N1PPP/R2Q1RK1 w - - 0 10');
    const s = derouler(avant, 'e3e4', 'f5e4 f3g5 d7b6 d3e4 f8f4 e4b7 a8b8 b7c8 d8c8 f1e1'.split(' '), -489, 40);
    expect(s.etapes.map((e) => e.nom)).toEqual(['e4', 'fxe4', 'Cg5', 'Cb6', 'Fxe4', 'Txf4']);
    expect(s.etapes[1]!.texte).toBe('Les Noirs prennent ton pion en e4.');
    expect(s.etapes[5]!.texte).toBe('Les Noirs prennent ton fou en f4. Tu ne peux pas reprendre.');
    expect(s.conclusion).toBe('Tu perds ton fou.');
  });
  test('un mat se montre jusqu’au bout', () => {
    const c = new Chess(); for (const s of ['f3', 'e5']) c.move(s);
    const s = derouler(c, 'g2g4', ['d8h4'], -9999, 0);
    expect(s.etapes.at(-1)!.texte).toBe('Les Noirs jouent Dh4#. Échec et mat.'); expect(s.conclusion).toBe('Ton roi est mat.');
  });
  test('un échange égal n’est pas une perte', () => {
    const c = new Chess(); for (const s of 'e4 e5 Nf3 Nc6'.split(' ')) c.move(s);
    expect(derouler(c, 'f3e5', ['c6e5', 'd2d4', 'e5g6'], -250, 30).conclusion).toBe('Tu perds ton cavalier contre un pion.');
    expect(derouler(c, 'f1b5', ['a7a6', 'b5c6', 'd7c6', 'e1g1'], 20, 30).conclusion).toBe('La position est égale.');
  });
});
