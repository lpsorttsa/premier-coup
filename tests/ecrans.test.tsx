import { renderToString } from 'preact-render-to-string';
import { beforeAll, describe, expect, test, vi } from 'vitest';
import { OPENINGS } from '../src/contenu/openings.ts';
import { CONTENUS } from '../src/contenu/index.ts';
import { leconsDe } from '../src/contenu/lecons.ts';
import { CHAPITRES } from '../src/contenu/types.ts';
import { finir } from '../src/logique/chapitres.ts';
import { nouvelle, terminer, type Progression } from '../src/logique/progression.ts';
import { noter } from '../src/logique/revisions.ts';
import { Accueil } from '../src/ui/Accueil.tsx';
import type { Ctx } from '../src/ui/contexte.ts';
import { Compte } from '../src/ui/Compte.tsx';
import type { Connexion } from '../src/ui/connexion.ts';
import { Opening } from '../src/ui/Opening.tsx';
import { Pratique } from '../src/ui/Pratique.tsx';
import { Lecon } from '../src/ui/Lecon.tsx';
import { lireRoute } from '../src/ui/routes.ts';

const J = '2026-12-29', TARD = '2027-01-05';
const intro = () => terminer(nouvelle(), 'london', 'intro', J);
const jusqua = (n: number) => CHAPITRES.slice(0, n).reduce<Progression>((p, c) => finir(p, 'london', c, J), intro());
const melange = () => terminer(jusqua(10), 'london', 'melange', J);
const su = () => terminer(melange(), 'london', 'maitrise', TARD);
const ctx = (p: Progression, auj = J): Ctx => ({ p, auj, maj: () => {}, aller: () => {} });
const texte = (html: string) => html.replace(/<[^>]+>/g, '|').replace(/\|+/g, '|');
const accueil = (p: Progression, auj?: string) => renderToString(<Accueil ctx={ctx(p, auj)} />);
const boutons = (html: string) => [...html.matchAll(/<button[^>]*>(.*?)<\/button>/gs)].map((m) => m[1]!.replace(/<[^>]+>/g, ''));

beforeAll(() => { vi.stubGlobal('matchMedia', () => ({ matches: false, addEventListener: () => {} })); });

describe('adresses', () => {
  test.each([
    ['', 'accueil'], ['#/', 'accueil'], ['#/nimporte', 'accueil'], ['#/constructor', 'accueil'], ['#/__proto__/x', 'accueil'],
    ['#/reglages', 'reglages'], ['#/revoir', 'revoir'], ['#/compte', 'compte'], ['#/london', 'opening'], ['#/london/xyz', 'opening'],
    ['#/london/intro', 'intro'], ['#/london/lecon/depart', 'lecon'], ['#/london/lecon/g6', 'lecon'], ['#/london/lecon/xyz', 'opening'], ['#/london/lecon', 'opening'],
    ['#/london/exercer/depart', 'opening'], ['#/london/pratiquer', 'opening'], ['#/london/melange', 'opening'], ['#/london/maitrise', 'opening'],
    ['#/london/bases', 'opening'], ['#/london/c5', 'opening'],
    ['#/london/revoir', 'revoir'], ['#/vienna', 'opening'], ['#/vienna/bases', 'opening'],
  ])('%s, avec l’intro finie : %s', (hash, ecran) => expect(lireRoute(hash, jusqua(0), J).ecran).toBe(ecran));
  test('les exercices s’ouvrent avec leur leçon, le Mélange après la neuvième', () => {
    expect(lireRoute('#/london/pratiquer', jusqua(1), J).ecran).toBe('pratiquer');
    expect(lireRoute('#/london/exercer/depart', jusqua(1), J)).toEqual({ ecran: 'exercer', opening: 'london', chapitre: 'depart' });
    expect(lireRoute('#/london/exercer/saut', jusqua(1), J).ecran).toBe('opening');
    expect(lireRoute('#/london/partie/depart', jusqua(1), J)).toEqual({ ecran: 'partie', opening: 'london', chapitre: 'depart' });
    // Une leçon pas encore faite ne se vise pas : la partie s'ouvre sans elle.
    expect(lireRoute('#/london/partie/saut', jusqua(1), J)).toEqual({ ecran: 'partie', opening: 'london' });
    expect(lireRoute('#/london/melange', jusqua(9), J)).toEqual({ ecran: 'examen', opening: 'london', station: 'melange' });
    expect(lireRoute('#/london/maitrise', melange(), J).ecran).toBe('opening');
    expect(lireRoute('#/london/maitrise', melange(), TARD).ecran).toBe('examen');
  });
});

describe('accueil', () => {
  test('nouveau joueur : commencer, sans rubrique vide', () => {
    const t = texte(accueil(nouvelle()));
    expect(t).toContain('|Commencer|');
    expect(t).toContain('Voir les leçons');
    for (const absent of ['Continuer', 'En cours', 'Maîtrisés', 'sur 10']) expect(t).not.toContain(absent);
  });
  test('à mi-chemin : continuer là où on était', () => {
    const t = texte(accueil(jusqua(4)));
    expect(t).toContain('Il joue c5');
    expect(t).toContain('|Continuer|');
    expect(t).toContain('En cours');
    expect(t).toContain('4 leçons sur 10');
    expect(t).not.toContain('Maîtrisés');
  });
  test('des positions à revoir passent en premier', () => {
    const p = noter(jusqua(4), 'london-c5-04', false, J);
    expect(texte(accueil(p, J))).toContain('|Continuer|');
    const t = texte(accueil(p, '2026-12-30'));
    expect(t).toContain('Une position à revoir');
    expect(t).toContain('|Revoir|');
  });
  test('après le Mélange : un nouvel opening, plutôt que d’attendre une semaine', () => {
    const t = texte(accueil(melange()));
    expect(t).toContain('Un nouvel opening');
    expect(t).toContain('|Commencer|');
  });
  test('quand il ne reste que l’attente : la date, et de quoi pratiquer', () => {
    const p = OPENINGS.filter((o) => o.id !== 'london').reduce((q, { id }) => terminer(terminer(leconsDe(id).reduce((r, c) => finir(r, id, c, J), q), id, 'melange', '2026-12-01'), id, 'maitrise', J), melange());
    const t = texte(accueil(p));
    expect(t).toContain('5 janvier');
    expect(t).toContain('|Pratiquer|');
  });
  test('maîtrisé : la carte change de rubrique', () => {
    const t = texte(accueil(su(), TARD));
    expect(t).toContain('Maîtrisés');
    expect(t).not.toContain('En cours');
  });
  test('tous les openings ont une place, une seule fois, sans promesse creuse ni ancien vocabulaire', () => {
    for (const p of [nouvelle(), jusqua(4), jusqua(10), su()]) {
      const html = accueil(p, TARD), cartes = [...html.matchAll(/data-carte="([^"]+)"/g)].map((m) => m[1]);
      expect(new Set(cartes).size).toBe(cartes.length);
      expect(OPENINGS.filter((o) => !cartes.includes(o.id)).length).toBeLessThanOrEqual(1);
      expect(html.slice(html.indexOf('À découvrir'))).not.toContain('data-carte="london"');
      expect(texte(html)).not.toMatch(/bientôt|station|ligne|destination|terminus|étape/i);
      expect(html.match(/class="gros/g)).toHaveLength(1);
    }
  });
});

describe('page d’un opening', () => {
  const page = (p: Progression, onglet: number, auj?: string) => renderToString(<Opening ctx={ctx(p, auj)} opening="london" onglet={onglet} />);
  test('apprendre : toutes les leçons se touchent, une seule est la prochaine', () => {
    const b = boutons(page(jusqua(4), 0));
    expect(b).toContain('Il joue c5');
    expect(b.filter((x) => x.includes('Refaire'))).toHaveLength(4);
    expect(b.filter((x) => x.includes('Tu es ici'))).toHaveLength(1);
    expect(b.filter((x) => /^\d+\. /.test(x))).toHaveLength(10);
  });
  test('pratiquer sans leçon finie : on dit quoi faire', () => {
    expect(boutons(page(nouvelle(), 1))).toContain('Commencer');
    expect(boutons(page(jusqua(0), 1))).toContain('Les premiers coups');
    expect(texte(page(jusqua(0), 1))).not.toContain('au hasard');
  });
  test('pratiquer : une rangée par leçon finie, le vrai nombre de positions', () => {
    const b = boutons(page(jusqua(2), 1));
    expect(b.some((x) => x.includes('Au hasard') && x.includes('6 positions'))).toBe(true);
    expect(b.filter((x) => /^(Les premiers coups|La pyramide)/.test(x))).toHaveLength(2);
    // On choisit d'abord ; le hasard vient après.
    expect(texte(page(jusqua(2), 1)).indexOf('Choisis ce que tu pratiques')).toBeLessThan(texte(page(jusqua(2), 1)).indexOf('Au hasard'));
    const un = { ...jusqua(5), openings: { london: { ...jusqua(5).openings.london!, reussies: ['london-c5-01'] } } };
    expect(boutons(page(un, 1)).some((x) => /Il joue c5.*1 cas réussis? sur/.test(x))).toBe(true);
    expect(b.some((x) => x.includes('Mélange'))).toBe(false);
    expect(boutons(page(jusqua(9), 1)).some((x) => x.includes('Mélange'))).toBe(true);
    expect(texte(page(melange(), 1))).toContain('Ouvre le 5 janvier');
  });
  test('réviser : ce qui est dû, ce qui s’en vient, ou rien', () => {
    const p = noter(noter(jusqua(4), 'london-c5-04', false, J), 'london-c5-05', false, J);
    expect(texte(page(jusqua(4), 2))).toContain('Rien à revoir aujourd’hui');
    expect(boutons(page(p, 2)).some((x) => x.startsWith('Revoir'))).toBe(false);
    expect(texte(page(p, 2))).toContain('30 décembre');
    expect(boutons(page(p, 2, '2026-12-30'))).toContain('Revoir les 2');
    expect(texte(page(p, 2, '2026-12-30'))).toContain('2 positions');
  });
});

test.each(OPENINGS)('$nom : son idée en une phrase, seulement avant de commencer', ({ id, style }) => {
  const page = (p: Progression) => renderToString(<Opening ctx={ctx(p)} opening={id} />);
  expect(page(nouvelle())).toContain(style);
  expect(page(finir(nouvelle(), id, leconsDe(id)[0]!, J))).not.toContain(style);
});

test('pratiquer : dix positions', () => {
  expect(texte(renderToString(<Pratique ctx={ctx(jusqua(3))} opening="london" />))).toContain('1 sur 10');
});

test('une leçon montre d’abord son but, sans rien à jouer', () => {
  for (const c of CONTENUS.london!.chapitres) {
    const html = renderToString(<Lecon chapitre={c} onFini={() => {}} quitter={() => {}} bilan={null} actions={null} />);
    expect(texte(html)).toContain(c.but.dit);
    expect(boutons(html)).toEqual(['', 'Commencer']);
    expect(html).not.toContain('role="application"');
  }
});

describe('connexion', () => {
  const c = (plus: Partial<Connexion> = {}): Connexion => ({ nom: null, statut: 'absent', compte: { actif: null, de: null, fiches: {} }, chercher: async () => ({ ok: true, distant: null }), entrer: () => {}, sortir: () => {}, reprendre: () => {}, trancher: () => {}, effacer: () => {}, oublier: () => {}, ...plus });
  const compte = (x: Connexion, p = jusqua(3)) => renderToString(<Compte ctx={ctx(p)} connexion={x} />);
  test('le bouton de l’accueil : absent sans service, puis « Se connecter », puis le nom', () => {
    const avec = (x?: Connexion) => renderToString(<Accueil ctx={{ ...ctx(jusqua(3)), connexion: x }} />);
    expect(texte(avec())).not.toContain('Se connecter');
    expect(texte(avec(c()))).toContain('|Se connecter|');
    expect(texte(avec(c({ nom: 'Papa', statut: 'panne' })))).toContain('|Papa|');
    expect(texte(avec(c({ nom: 'Papa', statut: 'panne' })))).not.toContain('service');
  });
  test('l’écran avertit que tout le monde peut écrire ce nom', () => expect(texte(compte(c()))).toContain('toute personne qui l’écrit voit et change'));
  test('connecté : l’état en clair, et la question si le nom a été remis à zéro ailleurs', () => {
    expect(texte(compte(c({ nom: 'Papa', statut: 'ajour' })))).toContain('À jour');
    expect(texte(compte(c({ nom: 'Papa', statut: 'reseau' })))).toContain('gardée ici et partira plus tard');
    const z = compte(c({ nom: 'Papa', statut: 'zero' }));
    expect(texte(z)).toContain('3 leçons finies');
    expect(boutons(z)).toEqual(['', 'Garder celle d’ici', 'Repartir à zéro ici aussi']);
  });
});

test('une ouverture que l’app ne connaît pas encore : l’accueil, l’adresse et les révisions tiennent', () => {
  const p = noter({ ...nouvelle(), openings: { 'pas-encore': { faites: ['intro'], reussies: ['pas-encore-bases-01'], chapitres: ['depart'] } } }, 'pas-encore-bases-02', false, '2026-01-01');
  const h = renderToString(<Accueil ctx={{ ...ctx(p), dernier: 'pas-encore' }} />);
  expect(h).toContain('London System');
  expect(h).not.toContain('pas-encore');
  expect(lireRoute('#/pas-encore/lecon/depart', p, J)).toEqual({ ecran: 'accueil' });
});

test('à découvrir : rangé par couleur et par premier coup, sans rubrique vide', () => {
  const html = accueil(nouvelle()), entre = (a: string, b?: string) => html.slice(html.indexOf(a), b ? html.indexOf(b) : undefined);
  const cartes = (h: string) => [...h.matchAll(/data-carte="([^"]+)"/g)].map((m) => OPENINGS.find((o) => o.id === m[1])!);
  const [blancs, e4, d4] = ['Avec les Blancs', 'Avec les Noirs, contre e4', 'Avec les Noirs, contre d4'] as const;
  expect(cartes(entre(blancs, e4)).every((o) => o.camp === 'blancs')).toBe(true);
  expect(cartes(entre(e4, d4)).every((o) => o.camp === 'noirs' && o.coups.startsWith('e4'))).toBe(true);
  expect(cartes(entre(d4)).every((o) => o.camp === 'noirs' && o.coups.startsWith('d4'))).toBe(true);
  const sansD4 = OPENINGS.filter((o) => o.camp === 'noirs' && o.coups.startsWith('d4')).reduce((p, o) => terminer(p, o.id, 'intro', J), nouvelle());
  expect(accueil(sansD4)).not.toContain(d4);
});
