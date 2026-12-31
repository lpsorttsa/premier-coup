import { existsSync, readFileSync } from 'node:fs';
import type { Color, Square } from 'chess.js';
import { afterEach, describe, expect, test, vi } from 'vitest';
import { CHAPITRES_LONDON } from '../src/contenu/london/chapitres.ts';
import { SITUATIONS } from '../src/contenu/london/situations.ts';
import verdictsJson from '../src/contenu/london/verdicts.json';
import type { Verdicts } from '../src/contenu/types.ts';
import { juger, position } from '../src/logique/juger.ts';
import { enFrancais } from '../src/logique/notation.ts';
import { ecrireSw } from '../outils/sw.ts';

// Tests nés de la relecture finale : ce que le joueur lit doit être vrai sur l'échiquier.
const V = verdictsJson as unknown as Verdicts;
const sit = (id: string) => SITUATIONS.find((s) => s.id === id)!;
const uci = (id: string, san: string) => position(sit(id).avant).move(san).lan;
const jouer = (id: string, san: string) => juger(sit(id), V, uci(id, san));
const nu = (san: string) => san.replace(/[+#x]/g, '');

describe('les flèches ne montrent pas une gaffe', () => {
  const VAL = { p: 1, n: 3, b: 3, r: 5, q: 9, k: 99 };
  const cas = [
    ...CHAPITRES_LONDON.flatMap((c) => c.coups.map((k, i) => ({
      nom: `${c.id} ${k.san}`, coup: k.san as string | undefined, fleches: k.fleches ?? [],
      avant: [c.avant, c.noir, ...c.coups.slice(0, i).flatMap((x) => [x.san, x.noir])].filter(Boolean).join(' '),
    }))),
    ...SITUATIONS.map((s) => ({ nom: s.id, avant: s.avant, coup: s.idee[0], fleches: s.fleches ?? [] })),
  ];
  test('aucune flèche n’envoie la dame blanche sur une case vide où une pièce plus faible la prend', () => {
    const fautes: string[] = [];
    for (const x of cas) {
      const c = position(x.avant);
      if (x.coup) c.move(x.coup);
      for (const f of x.fleches) {
        const de = f.slice(0, 2) as Square, vers = f.slice(2) as Square, p = c.get(de);
        if (p?.type !== 'q' || p.color !== 'w' || c.get(vers)) continue;
        // d2h6 montre la batterie dame et fou : c'est le fou qui y va en premier.
        // h6f8 montre une case surveillée (le roi noir ne peut pas y roquer), pas un trajet.
        if (f === 'd2h6' || f === 'h6f8') continue;
        if (c.attackers(vers, 'b' as Color).some((a) => VAL[c.get(a)!.type] < 9)) fautes.push(`${x.nom} ${f}`);
      }
    }
    expect(fautes).toEqual([]);
  });
});

describe('un deuxième coup du plan a sa propre explication', () => {
  const autres = SITUATIONS.flatMap((s) => s.idee.slice(1).map((san) => [s.id, san] as const));
  test.each(autres)('%s %s', (id, san) => {
    const r = jouer(id, san);
    expect(r).toMatchObject({ v: 'idee', reussi: true });
    expect(r.texte).not.toBe(sit(id).pourquoi);
    expect(r.texte).toBe(sit(id).aussi?.[san]);
  });
});

describe('le texte et les coups montrés racontent la même chose', () => {
  const ecrits = SITUATIONS.flatMap((s) => Object.entries(s.erreurs ?? {}).map(([san, t]) => [s.id, san, t] as const));
  test.each(ecrits)('%s %s', (id, san, t) => {
    const c = position(sit(id).avant);
    c.move(san);
    const suite = V[id]!.coups[uci(id, san)]!.suite.map((u) => c.move({ from: u.slice(0, 2), to: u.slice(2, 4), promotion: u[4] ?? 'q' }));
    const noms = suite.map((m) => nu(enFrancais(m.san)));
    for (const phrase of t.split(/(?<=[.!?]) /).filter((p) => /^Les Noirs|: les Noirs/.test(p)))
      for (const [, nom] of phrase.matchAll(/(?:jouent|jouer|répondent|avec|puis) ([CFTDR]?x?[a-h]?x?[a-h][1-8])/g))
        expect(noms, `${nom} annoncé`).toContain(nu(nom!));
    for (const [, c1] of t.matchAll(/\b(?:prend|prennent|reprend|va|saute|sort|échangent)\b(?:(?!attaque)[^.,:])*? en ([a-h][1-8])/g))
      expect(suite.map((m) => m.to), `${c1} annoncée`).toContain(c1);
  });
  test('un pion que les Noirs ne prennent pas n’est pas annoncé comme pris', () => {
    expect(sit('london-attaque-09').erreurs!['O-O-O']).not.toContain('e4');
  });
});

describe('« tu perds » veut dire perdre', () => {
  test('un échange égal n’est pas une perte', () => {
    for (const [id, san] of [['london-c5-10', 'Bxb8'], ['london-c5-11', 'Bxb8'], ['london-attaque-02', 'Nxc6'], ['london-bf5-07', 'cxd5']] as const)
      expect(jouer(id, san).texte, `${id} ${san}`).not.toContain('tu perds');
  });
  test('une vraie perte est toujours nommée', () => {
    expect(jouer('london-bases-02', 'Bh6').texte).toContain('tu perds ton fou');
  });
  test('une pièce annoncée perdue coûte vraiment cher selon Stockfish', () => {
    const fautes: string[] = [];
    for (const s of SITUATIONS) for (const [u, k] of Object.entries(V[s.id]!.coups)) {
      const t = juger(s, V, u).texte;
      if (/tu perds (ton fou|ton cavalier|ta tour|ta dame)\./.test(t) && V[s.id]!.meilleur - k.cp < 150) fautes.push(`${s.id} ${u} ${V[s.id]!.meilleur}→${k.cp} ${t}`);
    }
    expect(fautes).toEqual([]);
  });
  test('un avantage qui reste n’est pas dit disparu', () => {
    for (const s of SITUATIONS) for (const [u, k] of Object.entries(V[s.id]!.coups))
      if (k.cp >= 30) expect(juger(s, V, u).texte, `${s.id} ${u} ${k.cp}`).not.toContain('disparaît');
  });
});

describe('le son se débloque dans le geste du joueur', () => {
  afterEach(() => { vi.unstubAllGlobals(); vi.resetModules(); });
  test('un seul contexte audio, créé et relancé par le geste, partagé avec l’intro', async () => {
    const faits: { state: string; resume: () => Promise<void> }[] = [];
    vi.stubGlobal('AudioContext', class { state = 'suspended'; constructor() { faits.push(this); } resume() { this.state = 'running'; return Promise.resolve(); } });
    const { debloquer, contexte, reglerSon } = await import('../src/ui/bruit.ts');
    reglerSon(false);
    debloquer();
    expect(faits).toHaveLength(0);
    reglerSon(true);
    debloquer();
    expect(faits).toHaveLength(1);
    expect(faits[0]!.state).toBe('running');
    debloquer();
    expect(contexte()).toBe(faits[0]);
    expect(faits).toHaveLength(1);
  });
});

describe('mise à jour hors ligne', () => {
  test('une page d’accueil d’une autre version fait échouer l’installation au lieu de casser l’app', async () => {
    const installer = async (page: string) => {
      const ecoute: Record<string, (e: unknown) => void> = {};
      const effaces: string[] = [];
      const cache = { addAll: async () => {}, match: async () => new Response(page) };
      const caches = { match: async () => undefined, open: async () => cache, delete: async (n: string) => { effaces.push(n); return true; } };
      const sw = ecrireSw({ 'index.html': '<script src="./assets/index-NEUF.js"></script>', 'assets/index-NEUF.js': 'x', 'assets/scene-A.js': 'y' });
      new Function('self', 'caches', 'Request', 'location', sw)({ addEventListener: (n: string, f: (e: unknown) => void) => { ecoute[n] = f; } }, caches, class {}, {});
      let p: Promise<unknown> = Promise.resolve();
      ecoute.install!({ waitUntil: (x: Promise<unknown>) => { p = x; } });
      return p.then(() => 'installé', () => (effaces.length ? 'refusé et nettoyé' : 'refusé'));
    };
    expect(await installer('<script src="./assets/index-NEUF.js"></script>')).toBe('installé');
    expect(await installer('<script src="./assets/index-VIEUX.js"></script>')).toBe('refusé et nettoyé');
  });
});

test('les licences des outils et des polices partent avec l’app', () => {
  expect(existsSync('public/licences.txt')).toBe(true);
  const t = readFileSync('public/licences.txt', 'utf8');
  for (const n of ['chess.js', 'Preact', 'Three.js', 'Hammersmith One', 'Cabin', 'CC BY-SA 3.0', 'Redistribution and use', 'SIL OPEN FONT LICENSE']) expect(t).toContain(n);
});
