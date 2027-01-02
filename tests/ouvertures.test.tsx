import { render } from 'preact';
import { renderToString } from 'preact-render-to-string';
import { afterEach, beforeEach, describe, expect, test, vi } from 'vitest';
import { LECONS } from '../src/contenu/lecons.ts';
import { faits, finir, finirSeul, prochain, rattraper } from '../src/logique/chapitres.ts';
import { fusionner, memes } from '../src/logique/fusion.ts';
import { trame } from '../src/logique/lecon.ts';
import { etat, nouvelle, reussir, terminer, type Progression } from '../src/logique/progression.ts';
import { noter } from '../src/logique/revisions.ts';
import { accepter, charger, enregistrer, exporterCode, lireCode } from '../src/logique/sauvegarde.ts';
import { action, enTete, rang } from '../src/logique/suite.ts';
import { tasser } from '../src/logique/tasser.ts';
import { TAILLE } from '../service/limites.ts';
import type { Ctx } from '../src/ui/contexte.ts';
import { Exercer } from '../src/ui/Exercer.tsx';
import { Lecon } from '../src/ui/Lecon.tsx';
import { Opening } from '../src/ui/Opening.tsx';
import { Noeud, faux } from './faux-dom.ts';
import * as v1p from './fige-v1/logique/progression.ts';
import * as v1 from './fige-v1/logique/sauvegarde.ts';
import { TOUT } from './tout.ts';

// Les openings venus après le London : leurs leçons, leur progression, et ce que les anciennes versions en font.
const J = '2026-12-31', TARD = '2027-01-07', AUTRES = TOUT.filter((o) => o.id !== 'london').map((o) => o.id);
const london: Progression = { ...nouvelle(), openings: { london: { faites: ['intro', 'bases', 'c5'], reussies: ['london-qb6-01'], etapes: { qb6: 2 }, chapitres: ['attaque'], seuls: ['depart'] } }, revisions: { 'london-c5-04': { boite: 1, le: '2027-01-02' } } };
const memoire = () => { const m = new Map<string, string>(); return { getItem: (k: string) => m.get(k) ?? null, setItem: (k: string, v: string) => void m.set(k, v) } as unknown as Storage; };
const jusqua = (o: string, n: number, p: Progression = nouvelle()) => LECONS[o]!.slice(0, n).reduce((q, c) => rattraper(finir(q, o, c, J), o, J), p);

describe.each(AUTRES)('%s : la progression', (o) => {
  const toutes = LECONS[o]!.length;
  test('leçon par leçon, le Mélange avant la partie complète, puis Maîtrisé une semaine après', () => {
    expect(action(nouvelle(), o, J, 0)).toEqual({ type: 'commencer' });
    for (let n = 1; n < toutes; n++) {
      const p = jusqua(o, n);
      expect(action(p, o, J, 0)).toEqual({ type: 'lecon', chapitre: LECONS[o]![n] });
      expect(etat(p, o, 'melange', J)).toBe(n === toutes - 1 ? 'ouverte' : 'fermee');
    }
    const m = terminer(jusqua(o, toutes), o, 'melange', J);
    expect(action(jusqua(o, toutes), o, J, 0)).toEqual({ type: 'examen', station: 'melange' });
    expect(action(m, o, J, 0)).toEqual({ type: 'attendre', le: TARD });
    expect(action(m, o, TARD, 0)).toEqual({ type: 'examen', station: 'maitrise' });
    expect(rang(terminer(m, o, 'maitrise', TARD), o)).toBe('su');
  });
  test('celle du London ne bouge pas, et les anciennes versions relisent tout', () => {
    let p = terminer(london, o, 'intro', J);
    p = finirSeul(jusqua(o, toutes, p), o, LECONS[o]![0]!);
    p = noter(reussir(terminer(p, o, 'melange', J), o, `${o}-bases-01`), `${o}-bases-02`, false, J);
    expect(p.openings.london).toEqual(london.openings.london);
    expect(p.revisions['london-c5-04']).toEqual(london.revisions['london-c5-04']);
    const s = memoire();
    enregistrer(s, p);
    expect(v1.charger(s)).toEqual({ progression: p, abime: false });
    expect(v1.lireCode(exporterCode(p))).toEqual({ ok: true, progression: p });
    // On avance dans le London avec la version 1 : l'autre opening est gardé.
    v1.enregistrer(s, v1p.terminer(v1.charger(s).progression, 'london', 'qb6', J));
    expect(charger(s).progression.openings[o]).toEqual(p.openings[o]);
    expect(lireCode(exporterCode(p))).toEqual({ ok: true, progression: p });
  });
  test('deux appareils se réunissent sans rien perdre', () => {
    const a = jusqua(o, 3, london), b = finir(finir(nouvelle(), o, LECONS[o]!.at(-1)!, J), o, LECONS[o]![1]!, J);
    const q = fusionner(undefined, a, b);
    expect(faits(q, o)).toEqual([...LECONS[o]!.slice(0, 3), LECONS[o]!.at(-1)]);
    expect(memes(q, fusionner(undefined, b, a))).toBe(true);
    expect(q.openings.london).toEqual(london.openings.london);
  });
});

test('le gros bouton : là où tu jouais, sinon un opening commencé, sinon un nouveau', () => {
  const prets = ['london', 'caro-kann'], deux = finir(jusqua('london', 2), 'caro-kann', 'depart', J);
  expect(enTete(nouvelle(), prets, J)).toBe('london');
  expect(enTete(deux, prets, J)).toBe('london');
  expect(enTete(deux, prets, J, 'caro-kann')).toBe('caro-kann');
  expect(enTete(jusqua('caro-kann', 2), prets, J)).toBe('caro-kann');
  expect(enTete(jusqua('caro-kann', 2), prets, J, 'london')).toBe('caro-kann');
  const melange = terminer(jusqua('london', 10), 'london', 'melange', J);
  expect(enTete(melange, prets, J)).toBe('caro-kann');
  // Une semaine d'attente : autant commencer autre chose, même si tu jouais ici.
  expect(enTete(melange, prets, J, 'london')).toBe('caro-kann');
  expect(enTete(melange, prets, TARD)).toBe('london');
});

test('tout fini, avec trois cents positions à revoir : le service en ligne accepte encore la sauvegarde', () => {
  let p = nouvelle();
  for (const o of TOUT) {
    p = jusqua(o.id, o.chapitres.length, p);
    for (const c of o.chapitres) p = finirSeul(p, o.id, c.id);
    for (const s of o.situations) p = reussir(p, o.id, s.id);
  }
  for (const s of TOUT.flatMap((o) => o.situations).slice(0, 300)) p = noter(p, s.id, false, J);
  expect(accepter(p)).toEqual(p);
  expect(new TextEncoder().encode(JSON.stringify(tasser(p))).length).toBeLessThan(TAILLE - 2048);
});

describe('à l’écran', () => {
  let racine: Noeud;
  beforeEach(() => {
    vi.useFakeTimers();
    vi.stubGlobal('document', faux);
    vi.stubGlobal('window', { scrollTo: () => {} });
    vi.stubGlobal('matchMedia', () => ({ matches: true, addEventListener: () => {} }));
    racine = new Noeud(1, 'div');
  });
  afterEach(() => { render(null, racine as never); vi.useRealTimers(); vi.unstubAllGlobals(); });
  const passe = (ms = 100) => vi.advanceTimersByTimeAsync(ms);
  const la = (c: string) => racine.querySelector(`.${c}`)!;
  const bouton = (t: string) => racine.tous((n) => n.localName === 'button' && n.texte.includes(t))[0]!;
  const touche = async (key: string) => { la('echiquier').envoyer('keydown', { key }); await passe(); };
  /** Au clavier, comme un joueur : les flèches suivent l'écran, même quand l'échiquier est retourné. */
  const jouer = async (uci: string, noirs: boolean) => {
    for (const c of [uci.slice(0, 2), uci.slice(2, 4)]) {
      if (!racine.querySelector('.curseur')) await touche('ArrowUp');
      const i = racine.tous((n) => n.classe('case')).findIndex((x) => x.classe('curseur'));
      const x = c.charCodeAt(0) - 97, y = 8 - Number(c[1]), dx = (noirs ? 7 - x : x) - (i % 8), dy = (noirs ? 7 - y : y) - Math.floor(i / 8);
      for (let k = 0; k < Math.abs(dx); k++) await touche(dx > 0 ? 'ArrowRight' : 'ArrowLeft');
      for (let k = 0; k < Math.abs(dy); k++) await touche(dy > 0 ? 'ArrowDown' : 'ArrowUp');
      await touche('Enter');
    }
  };

  test.each(TOUT.flatMap((o) => o.chapitres.map((c) => [o.id, c.id, c] as const)))('%s, « %s » se joue du début à la fin', async (_, __, ch) => {
    const t = trame(ch), onFini = vi.fn(), noirs = t.camp === 'b';
    render(<Lecon chapitre={ch} onFini={onFini} quitter={() => {}} bilan={null} actions={null} />, racine as never);
    await passe();
    bouton('Commencer').envoyer('click');
    await passe();
    // En bas à gauche : a1 pour les Blancs, h8 pour les Noirs.
    expect(racine.tous((n) => n.classe('col'))[0]!.texte).toBe(noirs ? 'h' : 'a');
    for (const p of t.plis) if (p.coup) { expect(la('question').texte).toBe(p.coup.dit); await jouer(p.uci, noirs); } else await passe(1300);
    expect(onFini).toHaveBeenCalledTimes(1);
    if (ch.epilogue) { await passe(1300); await passe(1100 * ch.epilogue.coups.length); expect(la('question').texte).toBe(ch.epilogue.dit); bouton('Compris').envoyer('click'); await passe(); } else await passe(1300);
    expect(la('question').texte).toBe(ch.retenir);
  });

  test('un exercice des Noirs dit de quel côté on joue, et attend les verdicts avant d’accepter un coup', async () => {
    let p = finirSeul(finir(nouvelle(), 'caro-kann', 'depart', J), 'caro-kann', 'depart');
    const ctx: Ctx = { p, auj: J, maj: (f) => { p = f(p); }, aller: () => {} };
    render(<Exercer ctx={ctx} opening="caro-kann" id="depart" />, racine as never);
    racine.tous((n) => n.localName === 'button' && n.texte.startsWith('Faire les'))[0]!.envoyer('click');
    vi.useRealTimers();
    await vi.waitFor(() => expect(la('echiquier').classe('actif')).toBe(true), 4000);
    vi.useFakeTimers();
    expect(la('panneau').texte).toContain('avec les Noirs');
    await jouer('c7c6', true);
    expect(la('panneau').texte).toContain('C’est le plan !');
    expect(p.openings['caro-kann']?.reussies).toEqual(['caro-kann-bases-01']);
  });
});

test.each(AUTRES)('%s : sa page dit la bonne leçon pour ouvrir le Mélange', (o) => {
  const p = jusqua(o, 1), html = renderToString(<Opening ctx={{ p, auj: J, maj: () => {}, aller: () => {} }} opening={o} onglet={1} />);
  expect(html).toContain(`S’ouvre après la leçon ${LECONS[o]!.length - 1}`);
  expect(prochain(p, o)).toBe(LECONS[o]![1]);
});
