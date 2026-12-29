import { describe, expect, test } from 'vitest';
import { nouvelle } from '../src/logique/progression.ts';
import { aRevoir, jour, noter, plusJours } from '../src/logique/revisions.ts';

const J = '2026-12-29', A = 'london-c5-01', B = 'london-c5-02';

describe('jours locaux', () => {
  test('jour() suit l’heure locale, même tard le soir', () => {
    expect(jour(new Date(2026, 11, 29, 23, 59))).toBe('2026-12-29');
    expect(jour(new Date(2026, 0, 5, 0, 1))).toBe('2026-01-05');
  });
  test('plusJours traverse mois, années et changements d’heure', () => {
    expect(plusJours('2026-12-29', 7)).toBe('2027-01-05');
    expect(plusJours('2027-03-13', 2)).toBe('2027-03-15');
    expect(plusJours('2027-11-06', 2)).toBe('2027-11-08');
  });
});

describe('révisions', () => {
  test('une situation jamais ratée n’y entre pas', () => {
    expect(noter(nouvelle(), A, true, J).revisions).toEqual({});
  });
  test('ratée : revient demain, pas aujourd’hui', () => {
    const p = noter(nouvelle(), A, false, J);
    expect(aRevoir(p, J)).toEqual([]);
    expect(aRevoir(p, '2026-12-30')).toEqual([A]);
  });
  test('réussie trois fois de suite aux dates prévues : +3 jours, +7 jours, puis retirée', () => {
    let p = noter(nouvelle(), A, false, J);
    p = noter(p, A, true, '2026-12-30');
    expect(p.revisions[A]).toEqual({ boite: 1, le: '2027-01-02' });
    p = noter(p, A, true, '2027-01-02');
    expect(p.revisions[A]).toEqual({ boite: 2, le: '2027-01-09' });
    p = noter(p, A, true, '2027-01-09');
    expect(p.revisions[A]).toBeUndefined();
  });
  test('la réussir le jour même de l’erreur ne la repousse pas', () => {
    const p = noter(noter(nouvelle(), A, false, J), A, true, J);
    expect(p.revisions[A]).toEqual({ boite: 0, le: '2026-12-30' });
  });
  test('ratée de nouveau : repart à zéro', () => {
    let p = noter(noter(nouvelle(), A, false, J), A, true, '2026-12-30');
    p = noter(p, A, false, '2027-01-02');
    expect(p.revisions[A]).toEqual({ boite: 0, le: '2027-01-03' });
  });
  test('la plus en retard passe en premier', () => {
    const p = noter(noter(nouvelle(), A, false, J), B, false, '2026-12-20');
    expect(aRevoir(p, '2027-01-01')).toEqual([B, A]);
  });
  test('date de l’appareil reculée : rien n’est perdu, et une date trop loin redevient due', () => {
    const p = noter(nouvelle(), A, false, '2031-01-01');
    expect(aRevoir(p, J)).toEqual([A]);
    const q = noter(nouvelle(), A, false, J);
    expect(aRevoir(q, '2026-12-28')).toEqual([]);
    expect(aRevoir(q, '2026-12-30')).toEqual([A]);
  });
});
