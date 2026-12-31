import { describe, expect, test } from 'vitest';
import { CONTENUS } from '../src/contenu/index.ts';
import { OPENINGS } from '../src/contenu/openings.ts';
import { position } from '../src/logique/juger.ts';
import { trame } from '../src/logique/lecon.ts';
import { connu } from '../src/logique/partie.ts';
import { cle, faireLivre } from '../src/logique/livre.ts';

const livres = OPENINGS.map((o) => ({ o, livre: faireLivre(CONTENUS[o.id]!, o.camp === 'blancs' ? 'w' : 'b') }));
const page = (id: string, avant: string) => livres.find((x) => x.o.id === id)!.livre.get(cle(position(avant).fen()));

describe('le livre', () => {
  test.each(livres)('$o.id : chaque coup est légal, et chaque page est du bon côté', ({ o, livre }) => {
    expect(livre.size).toBeGreaterThan(40);
    for (const [k, p] of livre) {
      const c = position(''); c.load(`${k} 0 1`);
      const aEleve = (c.turn() === 'w') === (o.camp === 'blancs');
      expect(aEleve ? p.adverse.size : p.eleve.size + p.vus.size, k).toBe(0);
      for (const san of [...p.eleve.keys(), ...p.vus, ...p.adverse.keys()]) expect(c.moves(), k).toContain(san);
    }
  });
  test.each(livres)('$o.id : les coups qui définissent l’ouverture y sont', ({ o, livre }) => {
    const c = position('');
    for (const san of o.coups.split(' ')) {
      const p = livre.get(cle(c.fen())), eleve = (c.turn() === 'w') === (o.camp === 'blancs');
      expect([...(eleve ? p?.eleve : p?.adverse)?.keys() ?? []], `${o.id} ${san}`).toContain(san);
      c.move(san);
    }
  });
  test.each(livres)('$o.id : l’adversaire a plusieurs réponses à montrer', ({ livre }) => {
    expect([...livre.values()].filter((p) => p.adverse.size > 1).length).toBeGreaterThanOrEqual(3);
  });
  test('un autre ordre de coups mène à la même page', () => {
    expect(page('london', 'd4 d5 Nf3 Nf6 Bf4')).toBe(page('london', 'd4 Nf6 Nf3 d5 Bf4'));
  });
  test.each(livres)('$o.id : rejouer une de ses leçons ne sort jamais des leçons', ({ o, livre }) => {
    for (const ch of CONTENUS[o.id]!.chapitres) {
      const c = position('');
      for (const san of `${ch.avant} ${trame(ch).plis.map((p) => p.san).join(' ')}`.split(' ').filter(Boolean)) { expect(connu(livre.get(cle(c.fen())), san), `${ch.id} ${san}`).toBe(true); c.move(san); }
    }
  });
  test('une faute vue en exercice n’est pas un coup enseigné', () => {
    const p = page('queens-gambit', 'd4 d5 c4 e5 dxe5 d4')!;
    expect(p.eleve.has('e3')).toBe(false); expect(p.exercice?.erreurs?.e3).toBeTruthy();
  });
  test('une réponse connue dit sa leçon', () => {
    expect([...page('london', 'd4 d5 Bf4')!.adverse.values()].some((x) => typeof x === 'string')).toBe(true);
  });
});
