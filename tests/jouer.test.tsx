import { render, type ComponentChild } from 'preact';
import { afterEach, beforeEach, expect, test, vi } from 'vitest';
import { chapitre } from '../src/contenu/index.ts';
import { finir } from '../src/logique/chapitres.ts';
import { trame } from '../src/logique/lecon.ts';
import { enFrancais } from '../src/logique/notation.ts';
import { nouvelle, type Progression } from '../src/logique/progression.ts';
import type { Ctx } from '../src/ui/contexte.ts';
import { Exercer } from '../src/ui/Exercer.tsx';
import { Lecon } from '../src/ui/Lecon.tsx';
import { Noeud, faux } from './faux-dom.ts';

let racine: Noeud;
beforeEach(() => {
  vi.useFakeTimers();
  vi.stubGlobal('document', faux);
  vi.stubGlobal('window', { scrollTo: () => {} });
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

test('s’exercer : d’abord la leçon sans les flèches, puis les positions seulement si on les demande', async () => {
  let p: Progression = finir(nouvelle(), 'london', 'depart', '2026-12-29');
  const ctx: Ctx = { p, auj: '2026-12-29', maj: (f) => { p = f(p); }, aller: () => {} };
  await montrer(<Exercer ctx={ctx} opening="london" id="depart" />);
  expect(la('question').texte).toContain('De mémoire');
  expect(!racine.querySelector('.fleches')).toBe(true);
  await clic('Montre-moi');
  expect(la('panneau').texte).toContain('Le coup est d4');
  expect(!!racine.querySelector('.fleches')).toBe(true);
  expect(faux.activeElement === la('echiquier')).toBe(true);
  for (const x of trame(chapitre('london', 'depart')).plis) if (x.coup) await jouer(x.uci); else await passe(1300);
  await passe(20000);
  expect(p.openings.london?.seuls).toEqual(['depart']);
  expect(la('panneau').texte).toContain('Refaite de mémoire');
  await clic('positions');
  expect(la('panneau').texte).toContain('À toi de jouer');
  expect(faux.activeElement === la('echiquier')).toBe(true);
});
