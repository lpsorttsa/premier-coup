import { describe, expect, test } from 'vitest';
import { nouvelle, terminer } from '../src/logique/progression.ts';
import { noter } from '../src/logique/revisions.ts';
import { charger, enregistrer, exporterCode, lireCode } from '../src/logique/sauvegarde.ts';

const J = '2026-12-29';
const p = noter(terminer(terminer(nouvelle(), 'london', 'intro', J), 'london', 'bases', J), 'london-bases-03', false, J);

class Memoire implements Storage {
  m = new Map<string, string>();
  plein = false;
  get length() { return this.m.size; }
  clear() { this.m.clear(); }
  key(i: number) { return [...this.m.keys()][i] ?? null; }
  getItem(k: string) { return this.m.get(k) ?? null; }
  removeItem(k: string) { this.m.delete(k); }
  setItem(k: string, v: string) {
    if (this.plein) throw new DOMException('plein', 'QuotaExceededError');
    this.m.set(k, v);
  }
}

describe('code de sauvegarde', () => {
  test('aller-retour', () => {
    const code = exporterCode(p);
    expect(code).toMatch(/^PC1-[\w-]+-[0-9A-Z]{4}$/);
    expect(lireCode(code)).toEqual({ ok: true, progression: p });
  });
  test('la somme de contrôle fait toujours 4 caractères', () => {
    for (let i = 0; i < 300; i++) {
      const q = noter(nouvelle(), `london-c5-${i}`, false, J);
      expect(exporterCode(q)).toMatch(/^PC1-[\w-]+-[0-9A-Z]{4}$/);
      expect(lireCode(exporterCode(q))).toEqual({ ok: true, progression: q });
    }
  });
  test('espaces, retours à la ligne et texte autour sont réparés', () => {
    const code = exporterCode(p);
    const abime = `Mon code :\n${code.match(/.{1,20}/g)!.join('\n  ')}\u200b\nMerci!`;
    expect(lireCode(abime)).toEqual({ ok: true, progression: p });
  });
  test('un code tronqué, modifié ou vide est refusé avec une raison', () => {
    const code = exporterCode(p);
    const change = code.slice(0, 12) + (code[12] === 'A' ? 'B' : 'A') + code.slice(13);
    for (const t of [code.slice(0, -6), code.slice(0, 20), change, '', 'bonjour']) {
      const r = lireCode(t);
      expect(r.ok).toBe(false);
      if (!r.ok) expect(r.raison.length).toBeGreaterThan(10);
    }
  });
});

describe('sauvegarde sur l’appareil', () => {
  test('aller-retour', () => {
    const s = new Memoire();
    expect(enregistrer(s, p)).toBe(true);
    expect(charger(s)).toEqual({ progression: p, abime: false });
  });
  test('rien de sauvegardé : départ à zéro, sans alarme', () => {
    expect(charger(new Memoire())).toEqual({ progression: nouvelle(), abime: false });
  });
  test.each(['{oups', '{"v":99,"openings":{},"revisions":{},"son":true}', '{"v":1}', 'null',
    '{"v":1,"openings":{"london":{"faites":"non","reussies":[]}},"revisions":{},"son":true}',
    '{"v":1,"openings":{},"revisions":{"a":{"boite":9,"le":"hier"}},"son":true}',
  ])('illisible (%s) : repart à zéro et garde l’ancien texte', (texte) => {
    const s = new Memoire();
    s.setItem('premier-coup', texte);
    expect(charger(s)).toEqual({ progression: nouvelle(), abime: true });
    expect(s.getItem('premier-coup:abime')).toBe(texte);
  });
  test('stockage plein : enregistrer le dit', () => {
    const s = new Memoire();
    s.plein = true;
    expect(enregistrer(s, p)).toBe(false);
  });
  test('stockage interdit : l’app démarre quand même', () => {
    const s = new Memoire();
    s.getItem = () => { throw new Error('interdit'); };
    expect(charger(s)).toEqual({ progression: nouvelle(), abime: false });
  });
});
