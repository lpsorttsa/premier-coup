import { render, type ComponentChild } from 'preact';
import { afterEach, beforeEach, describe, expect, test, vi } from 'vitest';
import { chapitre } from '../src/contenu/index.ts';
import type { IdChapitre } from '../src/contenu/types.ts';
import { finir } from '../src/logique/chapitres.ts';
import { trame } from '../src/logique/lecon.ts';
import { enFrancais } from '../src/logique/notation.ts';
import { nouvelle } from '../src/logique/progression.ts';
import { Exercer } from '../src/ui/Exercer.tsx';
import { Lecon } from '../src/ui/Lecon.tsx';
import { Noeud, faux } from './faux-dom.ts';

let racine: Noeud;
beforeEach(() => {
  vi.useFakeTimers();
  vi.stubGlobal('document', faux);
  vi.stubGlobal('window', { scrollTo: () => {}, scrollY: 0, setTimeout: (f: () => void, ms: number) => setTimeout(f, ms) });
  vi.stubGlobal('matchMedia', () => ({ matches: true }));
  racine = new Noeud(1, 'div');
});
afterEach(() => { render(null, racine as never); vi.useRealTimers(); vi.unstubAllGlobals(); });

const passe = (ms = 100) => vi.advanceTimersByTimeAsync(ms);
const montrer = async (x: ComponentChild) => { render(x, racine as never); await passe(); };
const la = (c: string) => racine.querySelector(`.${c}`)!;
const bouton = (t: string) => racine.tous((n) => n.localName === 'button' && n.texte.includes(t))[0];
const clic = async (t: string) => { bouton(t)!.envoyer('click'); await passe(); };
const touche = async (key: string) => { la('echiquier').envoyer('keydown', { key }); await passe(); };
const vers = async (c: string) => {
  const cases = () => racine.tous((n) => n.classe('case'));
  if (!racine.querySelector('.curseur')) await touche('ArrowUp');
  for (let i = 0; i < 20; i++) {
    const n = cases().findIndex((x) => x.classe('curseur')), x = c.charCodeAt(0) - 97 - (n % 8), y = 8 - Number(c[1]) - Math.floor(n / 8);
    if (!x && !y) return;
    await touche(x > 0 ? 'ArrowRight' : x < 0 ? 'ArrowLeft' : y > 0 ? 'ArrowDown' : 'ArrowUp');
  }
  throw new Error(c);
};
const jouer = async (uci: string) => { for (const c of [uci.slice(0, 2), uci.slice(2, 4)]) { await vers(c); await touche('Enter'); } };

test('« Les premiers coups » se joue au complet, un mauvais coup est refusé, et la leçon compte une fois', async () => {
  const ch = chapitre('london', 'depart'), onFini = vi.fn();
  await montrer(<Lecon chapitre={ch} onFini={onFini} quitter={() => {}} bilan={<p>Bravo</p>} actions={<button class="gros">Suite</button>} />);
  await clic('Commencer');
  expect(faux.activeElement === la('echiquier')).toBe(true);
  await jouer('a2a3');
  expect(la('panneau').texte).toContain('Pas celui-là. Le coup est d4');
  for (const p of trame(ch).plis) {
    if (!p.coup) { await passe(1300); expect(la('panneau').texte).toContain(`Il joue ${enFrancais(p.san)}`); continue; }
    expect(onFini).not.toHaveBeenCalled();
    expect(la('question').texte).toBe(p.coup.dit);
    await jouer(p.uci);
  }
  expect(onFini).toHaveBeenCalledTimes(1);
  await passe(1300);
  expect(la('question').texte).toBe(ch.retenir);
  expect(faux.activeElement === bouton('Suite')).toBe(true);
  expect(onFini).toHaveBeenCalledTimes(1);
});

describe('s’exercer', () => {
  const ouvrir = async (id: IdChapitre = 'qb6') => {
    const etat = { p: finir(nouvelle(), 'london', id, '2026-12-29') }, aller = vi.fn();
    const montre = () => render(<Exercer ctx={{ p: etat.p, auj: '2026-12-29', maj: (f) => { etat.p = f(etat.p); queueMicrotask(montre); }, aller }} opening="london" id={id} />, racine as never);
    montre(); await passe();
    return { etat, aller };
  };
  const rangs = () => racine.tous((n) => n.classe('rangee'));
  test('on choisit son cas, on sait lequel c’est, puis on revient à la liste où il est coché', async () => {
    const { etat } = await ouvrir(), ch = chapitre('london', 'qb6');
    expect(rangs()).toHaveLength(ch.exercices.length);
    expect(rangs()[0]!.texte).toContain('La dame noire vise ton pion b2.'); expect(rangs()[0]!.texte).toContain('Il vient de jouer Db6');
    await clic('Le pion c4 attaque ta dame');
    expect(la('barre').texte).toContain('Il joue Db6');
    expect(la('question').texte).toBe('Le pion c4 attaque ta dame.');
    expect(la('chemin').texte).toContain('1. d4 d5 2. Ff4 c5 3. e3 Cc6 4. c3 Db6 5. Db3 c4');
    await passe(500); await jouer('b3c2');
    expect(etat.p.openings.london!.reussies).toEqual(['london-qb6-02']);
    await clic('Choisir un autre cas');
    expect(rangs()[1]!.texte).toContain('Réussi'); expect(rangs()[0]!.texte).not.toContain('Réussi');
    expect(bouton('cas qui restent')!.texte).toBe(`Faire les ${ch.exercices.length - 1} cas qui restent`);
  });
  test('un cas raté revient demain, et on retourne choisir', async () => {
    const { etat } = await ouvrir();
    await clic('Le pion c4 attaque ta dame'); await passe(500);
    await jouer('b3b6'); await passe(5000); await clic('Voir le bon coup'); await jouer('b3c2');
    expect(etat.p.openings.london!.reussies).toEqual([]);
    expect(Object.keys(etat.p.revisions)).toEqual(['london-qb6-02']);
    await clic('Choisir un autre cas'); expect(rangs().length).toBeGreaterThan(5);
  });
  test('la leçon de mémoire, sans les flèches, et la partie là-dessus', async () => {
    const { etat, aller } = await ouvrir('depart');
    await clic('Jouer une partie là-dessus'); expect(aller).toHaveBeenCalledWith('#/london/partie/depart');
    await clic('de mémoire');
    expect(la('question').texte).toContain('De mémoire');
    expect(!racine.querySelector('.fleches')).toBe(true);
    await clic('Montre-moi');
    expect(la('panneau').texte).toContain('Le coup est d4');
    expect(!!racine.querySelector('.fleches')).toBe(true);
    expect(faux.activeElement === la('echiquier')).toBe(true);
    for (const x of trame(chapitre('london', 'depart')).plis) if (x.coup) await jouer(x.uci); else await passe(1300);
    await passe(20000);
    expect(etat.p.openings.london?.seuls).toEqual(['depart']);
    expect(la('panneau').texte).toContain('Refaite de mémoire');
    await clic('J’ai fini'); expect(bouton('de mémoire')).toBeTruthy();
  });
});
