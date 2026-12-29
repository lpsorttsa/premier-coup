import { describe, expect, test } from 'vitest';
import { STATIONS, type Station } from '../src/contenu/types.ts';
import { etat, marquerEtape, nouvelle, pourcent, recaler, reussir, terminer, type Progression } from '../src/logique/progression.ts';

const J = '2026-12-29';
const jusqua = (n: number, jour = J) => STATIONS.slice(0, n).reduce<Progression>((p, s) => terminer(p, 'london', s, jour), nouvelle());

describe('ordre des stations', () => {
  test('au départ, seule l’intro est ouverte', () => {
    const p = nouvelle();
    expect(etat(p, 'london', 'intro', J)).toBe('ouverte');
    for (const s of STATIONS.slice(1)) expect(etat(p, 'london', s, J)).toBe('fermee');
  });
  test('chaque étape réussie ouvre la suivante, une à la fois', () => {
    for (let n = 1; n < 8; n++) {
      const p = jusqua(n);
      expect(etat(p, 'london', STATIONS[n - 1] as Station, J)).toBe('faite');
      expect(etat(p, 'london', STATIONS[n] as Station, J)).toBe('ouverte');
      if (n < 7) expect(etat(p, 'london', STATIONS[n + 1] as Station, J)).toBe('fermee');
    }
  });
  test('une station fermée ne peut pas être terminée', () => {
    expect(etat(terminer(nouvelle(), 'london', 'g6', J), 'london', 'g6', J)).toBe('fermee');
  });
  test('terminer deux fois ne compte qu’une fois et ne repousse pas la maîtrise', () => {
    const p = terminer(jusqua(8), 'london', 'melange', '2027-01-03');
    expect(pourcent(p, 'london')).toBe(85);
    expect(p.openings.london?.melangeLe).toBe(J);
  });
  test('terminer ne modifie pas la progression reçue', () => {
    const p = nouvelle();
    terminer(p, 'london', 'intro', J);
    expect(p).toEqual(nouvelle());
  });
});

describe('maîtrise', () => {
  test('en attente à J+6, ouverte à J+7', () => {
    const p = jusqua(8);
    expect(etat(p, 'london', 'maitrise', J)).toBe('attente');
    expect(etat(p, 'london', 'maitrise', '2027-01-04')).toBe('attente');
    expect(etat(p, 'london', 'maitrise', '2027-01-05')).toBe('ouverte');
  });
  test('un mélange daté du futur est ramené à aujourd’hui', () => {
    const p = recaler(jusqua(8, '2031-01-01'), J);
    expect(etat(p, 'london', 'maitrise', '2027-01-05')).toBe('ouverte');
  });
});

describe('pourcentage', () => {
  test('intro + bases + deux réponses = 40 %', () => expect(pourcent(jusqua(4), 'london')).toBe(40));
  test('0 % au départ, 100 % à la maîtrise', () => {
    expect(pourcent(nouvelle(), 'london')).toBe(0);
    expect(pourcent(terminer(jusqua(8), 'london', 'maitrise', '2027-01-05'), 'london')).toBe(100);
  });
});

describe('reprendre où on était', () => {
  test('garde l’étape et les situations réussies, puis les oublie quand la station est finie', () => {
    let p = jusqua(1);
    p = marquerEtape(p, 'london', 'bases', 4);
    p = reussir(reussir(p, 'london', 'london-bases-01'), 'london', 'london-bases-01');
    expect(p.openings.london?.etapes?.bases).toBe(4);
    expect(p.openings.london?.reussies).toEqual(['london-bases-01']);
    p = terminer(p, 'london', 'bases', J);
    expect(p.openings.london?.etapes?.bases).toBeUndefined();
    expect(p.openings.london?.reussies).toEqual([]);
  });
});
