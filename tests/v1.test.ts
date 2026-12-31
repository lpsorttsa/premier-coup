import { describe, expect, test } from 'vitest';
import { faits, finir } from '../src/logique/chapitres.ts';
import { pourcent } from '../src/logique/progression.ts';
import { aRevoir } from '../src/logique/revisions.ts';
import { charger, enregistrer, lireCode } from '../src/logique/sauvegarde.ts';
import { action, rang } from '../src/logique/suite.ts';

// Textes écrits par la version 1 en ligne (commit 15cf520) et figés ici : ne jamais les régénérer.
const V1 = [
  {
    nom: 'à mi-chemin', pc: 40,
    brut: '{"v":1,"openings":{"london":{"faites":["intro","bases","c5","qb6"],"reussies":["london-bf5-01","london-bf5-02"],"etapes":{"bf5":3}}},"revisions":{"london-qb6-02":{"boite":0,"le":"2026-12-30"},"london-c5-04":{"boite":1,"le":"2027-01-02"}},"son":true}',
    code: 'PC1-eyJ2IjoxLCJvcGVuaW5ncyI6eyJsb25kb24iOnsiZmFpdGVzIjpbImludHJvIiwiYmFzZXMiLCJjNSIsInFiNiJdLCJyZXVzc2llcyI6WyJsb25kb24tYmY1LTAxIiwibG9uZG9uLWJmNS0wMiJdLCJldGFwZXMiOnsiYmY1IjozfX19LCJyZXZpc2lvbnMiOnsibG9uZG9uLXFiNi0wMiI6eyJib2l0ZSI6MCwibGUiOiIyMDI2LTEyLTMwIn0sImxvbmRvbi1jNS0wNCI6eyJib2l0ZSI6MSwibGUiOiIyMDI3LTAxLTAyIn19LCJzb24iOnRydWV9-UA6B',
  },
  {
    nom: 'après le mélange', pc: 85,
    brut: '{"v":1,"openings":{"london":{"faites":["intro","bases","c5","qb6","bf5","bd6","g6","melange"],"reussies":[],"melangeLe":"2026-12-29"}},"revisions":{"london-qb6-02":{"boite":0,"le":"2026-12-30"},"london-c5-04":{"boite":1,"le":"2027-01-02"}},"son":false}',
    code: 'PC1-eyJ2IjoxLCJvcGVuaW5ncyI6eyJsb25kb24iOnsiZmFpdGVzIjpbImludHJvIiwiYmFzZXMiLCJjNSIsInFiNiIsImJmNSIsImJkNiIsImc2IiwibWVsYW5nZSJdLCJyZXVzc2llcyI6W10sIm1lbGFuZ2VMZSI6IjIwMjYtMTItMjkifX0sInJldmlzaW9ucyI6eyJsb25kb24tcWI2LTAyIjp7ImJvaXRlIjowLCJsZSI6IjIwMjYtMTItMzAifSwibG9uZG9uLWM1LTA0Ijp7ImJvaXRlIjoxLCJsZSI6IjIwMjctMDEtMDIifX0sInNvbiI6ZmFsc2V9-LA4J',
  },
];
const memoire = (brut: string) => {
  const m = new Map([['premier-coup', brut]]);
  return { getItem: (k: string) => m.get(k) ?? null, setItem: (k: string, v: string) => void m.set(k, v) } as unknown as Storage;
};

describe.each(V1)('la progression de la version 1, $nom', ({ brut, code, pc }) => {
  test('se relit au complet, sans alarme', () => {
    const { progression, abime } = charger(memoire(brut));
    expect(abime).toBe(false);
    expect(progression).toEqual(JSON.parse(brut));
    expect(pourcent(progression, 'london')).toBe(pc);
  });
  test('son code de sauvegarde marche encore', () => {
    expect(lireCode(code)).toEqual({ ok: true, progression: JSON.parse(brut) });
  });
  test('est réécrite dans le même format : la version 1 peut la reprendre', () => {
    const s = memoire('');
    enregistrer(s, charger(memoire(brut)).progression);
    expect(s.getItem('premier-coup')).toBe(brut);
  });
});

test('on reprend avec les mêmes leçons finies', () => {
  const p = charger(memoire(V1[0]!.brut)).progression;
  expect(faits(p, 'london')).toEqual(['depart', 'pyramide', 'saut', 'c5', 'qb6']);
  expect(p.openings.london).toMatchObject({ etapes: { bf5: 3 }, reussies: ['london-bf5-01', 'london-bf5-02'] });
  expect(aRevoir(p, '2026-12-30')).toEqual(['london-qb6-02']);
  expect(rang(p, 'london')).toBe('cours');
  expect(action(p, 'london', '2026-12-29', 0)).toEqual({ type: 'lecon', chapitre: 'attaque' });
  const q = charger(memoire(V1[1]!.brut)).progression;
  const fini = finir(finir(q, 'london', 'attaque', '2026-12-31'), 'london', 'partie', '2026-12-31');
  expect(action(fini, 'london', '2026-12-31', 0)).toEqual({ type: 'attendre', le: '2027-01-05' });
  expect(action(fini, 'london', '2027-01-05', 0)).toEqual({ type: 'examen', station: 'maitrise' });
  expect(q.son).toBe(false);
});
