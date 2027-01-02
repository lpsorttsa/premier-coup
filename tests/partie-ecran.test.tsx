import { render, type ComponentChild } from 'preact';
import { afterEach, beforeEach, expect, test, vi } from 'vitest';
import { Chess } from 'chess.js';
import { CONTENUS } from '../src/contenu/index.ts';
import { finir } from '../src/logique/chapitres.ts';
import { MAT, type Moteur } from '../src/logique/moteur.ts';
import { CLE_PARTIES } from '../src/logique/parties.ts';
import { nouvelle } from '../src/logique/progression.ts';
import { lireRoute } from '../src/ui/routes.ts';
import { Partie } from '../src/ui/Partie.tsx';
import type { Ctx } from '../src/ui/contexte.ts';
import { Noeud, faux } from './faux-dom.ts';

let racine: Noeud, boite: Map<string, string>;
beforeEach(() => {
  vi.useFakeTimers();
  boite = new Map();
  vi.stubGlobal('document', faux);
  vi.stubGlobal('window', { scrollTo: () => {}, localStorage: { getItem: (k: string) => boite.get(k) ?? null, setItem: (k: string, v: string) => { boite.set(k, v); } } });
  vi.stubGlobal('matchMedia', () => ({ matches: true }));
  racine = new Noeud(1, 'div');
});
afterEach(() => { render(null, racine as never); vi.useRealTimers(); vi.unstubAllGlobals(); });

const passe = (ms = 100) => vi.advanceTimersByTimeAsync(ms);
const la = (c: string) => racine.querySelector(`.${c}`)!;
const bouton = (t: string) => racine.tous((n) => n.localName === 'button' && n.texte.includes(t))[0];
const clic = async (t: string) => { bouton(t)!.envoyer('click'); await passe(); };
const touche = async (key: string) => { la('echiquier').envoyer('keydown', { key }); await passe(10); };
const jouer = async (uci: string, noirs = false) => {
  for (const c of [uci.slice(0, 2), uci.slice(2, 4)]) {
    if (!racine.querySelector('.curseur')) await touche('ArrowUp');
    for (let i = 0; i < 20; i++) {
      const n = racine.tous((x) => x.classe('case')).findIndex((x) => x.classe('curseur'));
      const col = c.charCodeAt(0) - 97, ran = 8 - Number(c[1]);
      const x = (noirs ? 7 - col : col) - (n % 8), y = (noirs ? 7 - ran : ran) - Math.floor(n / 8);
      if (!x && !y) break;
      await touche(x > 0 ? 'ArrowRight' : x < 0 ? 'ArrowLeft' : y > 0 ? 'ArrowDown' : 'ArrowUp');
    }
    await touche('Enter');
  }
  await passe();
};
/** Un moteur jouet : il compte les pièces un coup plus loin, et refuse une partie finie, comme Stockfish. */
const jouet = (casse = { oui: false }): Moteur => ({
  fermer() {},
  analyser: async (fen, _p, lignes = 1) => {
    if (casse.oui) throw new Error('moteur');
    const c = new Chess(fen); if (c.isGameOver()) throw new Error('partie finie');
    const V: Record<string, number> = { p: 100, n: 300, b: 300, r: 500, q: 900 };
    return c.moves({ verbose: true }).map((m) => {
      c.move(m.san); const mat = c.isCheckmate(), risque = Math.max(0, ...c.moves({ verbose: true }).map((r) => (r.captured ? V[r.captured]! : 0))); c.undo();
      return { uci: m.lan, cp: mat ? MAT - 1 : (m.captured ? V[m.captured]! : 0) - risque, suite: [m.lan] };
    }).sort((a, b) => b.cp - a.cp).slice(0, lignes);
  },
});
const p = finir(nouvelle(), 'london', 'depart', '2026-12-31');
const ctx = (aller = vi.fn()): Ctx => ({ p, auj: '2026-12-31', maj: () => {}, aller });
const montrer = async (x: ComponentChild) => { render(x, racine as never); await passe(); };

test('la page s’ouvre après une première leçon', () => {
  expect(lireRoute('#/london/partie', nouvelle(), '2026-12-31')).toEqual({ ecran: 'opening', opening: 'london' });
  expect(lireRoute('#/london/partie', p, '2026-12-31')).toEqual({ ecran: 'partie', opening: 'london' });
});

test('l’ouverture est demandée, une faute est arrêtée et reprise, puis la partie se retrouve', async () => {
  await montrer(<Partie ctx={ctx()} opening="london" moteur={() => jouet()} hasard={() => 0.9} />);
  await clic('Commencer');
  await jouer('e2e4');
  expect(la('panneau').texte).toContain('Ici, c’est d4');
  await jouer('d2d4'); expect(la('question').texte).toBe('Il réfléchit…');
  await passe(800); expect(la('question').texte).toMatch(/^Il joue .+ À toi\.$/);
  await jouer('c1f4'); await passe(800);
  // Le fou se donne : l'app arrête, dit pourquoi, et rend le coup.
  const lire = () => JSON.parse(boite.get(CLE_PARTIES)!).enCours.london, avant = lire().coups.length;
  await jouer('f4c7'); await passe(200);
  expect(la('panneau').texte).toContain('Mauvais coup');
  // La suite se joue sur l'échiquier, un coup à la fois, puis on voit mieux.
  await clic('Pourquoi');
  expect(la('question').texte).toContain('Si tu joues Fxc7 (2 sur'); expect(la('panneau').texte).toContain('prennent ton fou en c7');
  while (bouton('Coup suivant')) await clic('Coup suivant');
  await clic('Voir mieux'); expect(la('question').texte).toContain('Le meilleur : ');
  while (bouton('Coup suivant')) await clic('Coup suivant');
  await clic('Reprendre');
  expect(lire()).toMatchObject({ repris: 1 }); expect(lire().coups).toHaveLength(avant);
  // Reculer : son coup et la réponse s'effacent.
  await clic('Reculer'); expect(lire().coups).toHaveLength(avant - 2);
  await jouer('c1f4'); await passe(800);
  expect(la('panneau').texte).toContain('le coup de tes leçons'); expect(lire().coups).toHaveLength(avant);
  await clic('Indice');
  expect(la('panneau').texte).toContain('Joue ');
  render(null, racine as never);
  await montrer(<Partie ctx={ctx()} opening="london" moteur={() => jouet()} hasard={() => 0.9} />);
  await clic('Reprendre ma partie');
  expect(la('question').texte).toContain('À toi.');
});

test('abandonner se confirme, puis le bilan arrive et la partie est oubliée', async () => {
  const aller = vi.fn();
  await montrer(<Partie ctx={ctx(aller)} opening="london" moteur={() => jouet()} hasard={() => 0.9} />);
  await clic('Commencer'); await jouer('d2d4'); await passe(800);
  await clic('Abandonner'); await clic('Continuer'); expect(la('question').texte).toContain('À toi.');
  await clic('Abandonner'); await clic('Abandonner'); await passe(200);
  expect(la('fini').texte).toContain('Perdu'); expect(la('fini').texte).toContain('Tu as abandonné');
  expect(JSON.parse(boite.get(CLE_PARTIES)!).enCours.london).toBeUndefined();
  await clic('J’ai fini'); expect(aller).toHaveBeenCalledWith('#/london');
});

test('le moteur tombe : on le dit, et on repart', async () => {
  const casse = { oui: false };
  await montrer(<Partie ctx={ctx()} opening="london" moteur={() => jouet(casse)} hasard={() => 0.9} />);
  await clic('Commencer'); await jouer('d2d4'); await passe(800); await jouer('c1f4'); await passe(800);
  casse.oui = true;
  await jouer('b1a3'); await passe(800);
  expect(la('panneau').texte).toContain('ne répond plus');
  casse.oui = false;
  await clic('Réessayer'); await passe(800);
  expect(la('question').texte).toContain('À toi.');
  await jouer('b1a3'); await passe(900);
  expect(la('panneau').texte).not.toContain('ne répond plus');
});

test('un pion au bout : on choisit la pièce', async () => {
  // e4 … le pion blanc arrive en b7, puis prend en a8.
  const c = new Chess(); for (const s of 'd4 d5 Bf4 a6 e4 b5 exd5 b4 a3 h6 axb4 h5 b5 h4 bxa6 h3 a7 hxg2'.split(' ')) c.move(s);
  const coups = c.history({ verbose: true }).map((m) => ({ uci: m.lan, san: m.san }));
  boite.set(CLE_PARTIES, JSON.stringify({ niveau: 'facile', vues: {}, enCours: { london: { opening: 'london', niveau: 'facile', coups, surprise: null, repris: 0 } } }));
  await montrer(<Partie ctx={ctx()} opening="london" moteur={() => jouet()} hasard={() => 0.9} />);
  await clic('Reprendre ma partie');
  await jouer('a7b8');
  expect(la('panneau').texte).toContain('Ton pion arrive au bout');
  racine.tous((n) => n.localName === 'button' && n.attributs['aria-label'] === 'cavalier')[0]!.envoyer('click');
  await passe(300);
  if (bouton('Garder')) await clic('Garder');
  expect(JSON.parse(boite.get(CLE_PARTIES)!).enCours.london.coups.at(-1).uci).toBe('a7b8n');
});

test('une faute que la leçon dénonce est refusée avec les mots de la leçon, même si le moteur la trouve jouable', async () => {
  const c = new Chess(); for (const s of 'd4 d5 c4 e5 dxe5 d4'.split(' ')) c.move(s);
  const coups = c.history({ verbose: true }).map((m) => ({ uci: m.lan, san: m.san, perte: 0 }));
  boite.set(CLE_PARTIES, JSON.stringify({ niveau: 'facile', vues: {}, enCours: { 'queens-gambit': { opening: 'queens-gambit', niveau: 'facile', coups, surprise: null, repris: 0 } } }));
  const muet: Moteur = { fermer() {}, analyser: async (fen) => { const m = new Chess(fen).moves({ verbose: true })[0]!; return [{ uci: m.lan, cp: 0, suite: [m.lan] }]; } };
  await montrer(<Partie ctx={{ ...ctx(), p: finir(nouvelle(), 'queens-gambit', 'depart', '2026-12-31') }} opening="queens-gambit" moteur={() => muet} hasard={() => 0.9} />);
  await clic('Reprendre ma partie'); await vi.waitFor(async () => { await import('../src/contenu/queens-gambit/verdicts.json'); }); await passe(200);
  await jouer('e2e3');
  expect(la('panneau').texte).toContain('Mauvais coup');
  expect(la('panneau').texte).toContain(CONTENUS['queens-gambit']!.situations.find((s) => s.erreurs?.e3 && s.avant === 'd4 d5 c4 e5 dxe5 d4')!.erreurs!.e3);
});

test('chaque coup est jugé, même loin dans la partie, et le jugement reste écrit', async () => {
  const c = new Chess(); for (const s of 'd4 d5 Bf4 a6 e3 b6 Nf3 h6 Bd3 g6 O-O a5 h3 b5 c3 h5 Nbd2 b4 Qe2 bxc3 bxc3 h4 Rab1 g5'.split(' ')) c.move(s);
  const coups = c.history({ verbose: true }).map((m) => ({ uci: m.lan, san: m.san, perte: 0 }));
  boite.set(CLE_PARTIES, JSON.stringify({ niveau: 'cache', vues: {}, enCours: { london: { opening: 'london', niveau: 'difficile', cache: true, coups, surprise: null, repris: 0 } } }));
  await montrer(<Partie ctx={ctx()} opening="london" moteur={() => jouet()} hasard={() => 0.9} />);
  await clic('Reprendre ma partie');
  expect(racine.texte).not.toContain('Difficile');
  await jouer('b1b8'); await passe(200);
  expect(la('panneau').texte).toMatch(/Mauvais coup|Jouable/);
  await clic('Garder'); await passe(900);
  expect(la('panneau').texte).toMatch(/Txb8 : (mauvais coup|jouable)\. Le meilleur était/);
  await clic('Abandonner'); await clic('Abandonner'); await passe(300);
  expect(la('fini').texte).toContain('C’était le niveau Difficile'); expect(la('fini').texte).toContain('Tes coups');
});

test('une étiquette dit toujours si la position est dans les leçons', async () => {
  const ouvrir = async (sans: string) => {
    render(null, racine as never);
    const c = new Chess(); for (const s of sans.split(' ')) c.move(s);
    boite.set(CLE_PARTIES, JSON.stringify({ niveau: 'facile', vues: {}, enCours: { london: { opening: 'london', niveau: 'facile', coups: c.history({ verbose: true }).map((m) => ({ uci: m.lan, san: m.san, perte: 0 })), surprise: null, repris: 0 } } }));
    await montrer(<Partie ctx={ctx()} opening="london" moteur={() => jouet()} hasard={() => 0.9} />);
    await clic('Reprendre ma partie');
  };
  await ouvrir('d4 Nf6 Bf4 g6'); expect(la('pastille').texte).toBe('Dans tes leçons');
  // La position de la capture du user : d5 et g6 ensemble.
  await ouvrir('d4 d5 Bf4 Nf6 e3 g6 Nf3 Nfd7'); expect(la('pastille').texte).toBe('Hors leçons');
  await clic('Reculer'); await clic('Reculer'); expect(la('pastille').texte).toBe('Dans tes leçons');
  // Un autre ordre de coups, la même position.
  await ouvrir('d4 Nf6 Bf4 d5 e3 e6'); expect(la('pastille').texte).toBe('Dans tes leçons');
});

test('le coup que l’indice montre n’est jamais arrêté ensuite', async () => {
  // Au deuxième calcul du même coup, le moteur le trouve un peu moins bon : il changeait d'avis juste après l'indice.
  let dur = false;
  const base = jouet(), moteur: Moteur = { ...base, analyser: async (f, p, l) => { const r = await base.analyser(f, p, l); return dur && f.includes(' b ') ? r.map((x) => ({ ...x, cp: x.cp + 200 })) : r; } };
  boite.clear();
  boite.set(CLE_PARTIES, JSON.stringify({ niveau: 'facile', vues: {}, enCours: { london: { opening: 'london', niveau: 'facile', coups: [{ uci: 'd2d4', san: 'd4', perte: 0 }, { uci: 'g7g6', san: 'g6' }], surprise: null, repris: 0 } } }));
  render(null, racine as never);
  await montrer(<Partie ctx={ctx()} opening="london" moteur={() => moteur} hasard={() => 0.9} />);
  await clic('Reprendre ma partie');
  await clic('Indice'); expect(racine.texte).toContain('Joue Ff4');
  dur = true;
  await jouer('c1f4'); await passe(200);
  expect(racine.texte).not.toContain('Tu veux jouer');
  expect(JSON.parse(boite.get(CLE_PARTIES)!).enCours.london.coups[2].san).toBe('Bf4');
});

test('une partie vers la leçon choisie : il y va, et on le dit quand on s’en éloigne', async () => {
  boite.clear();
  const q = finir(p, 'london', 'qb6', '2026-12-31');
  render(null, racine as never);
  await montrer(<Partie ctx={{ ...ctx(), p: q }} opening="london" vise="qb6" moteur={() => jouet()} hasard={() => 0.05} />);
  expect(racine.texte).toContain('L’adversaire va vers ta leçon « Il joue Db6 »');
  await clic('Commencer');
  const lire = () => JSON.parse(boite.get(CLE_PARTIES)!).enCours.london;
  await jouer('d2d4'); await passe(800); await jouer('c1f4'); await passe(800);
  // Aucune surprise, même quand le hasard en voudrait une.
  expect(lire()).toMatchObject({ vise: 'qb6', surprise: null });
  expect(racine.texte).not.toContain('On s’éloigne');
  await jouer('h2h3'); await passe(200); if (bouton('Garder')) await clic('Garder'); await passe(900);
  expect(la('panneau').texte).toContain('On s’éloigne de « Il joue Db6 »');
});
