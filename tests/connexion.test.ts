import { readFileSync } from 'node:fs';
import { describe, expect, test, vi } from 'vitest';
import { CHAPITRES } from '../src/contenu/types.ts';
import { faits, finir, finirSeul, rattraper } from '../src/logique/chapitres.ts';
import { aTrier, avecFiche, brancher, chargerCompte, CLE_COMPTE, debrancher, enregistrerCompte, ficheDe, marquerZero, oublierBase, type Choix, type Compte } from '../src/logique/compte.ts';
import { fusionner, memes } from '../src/logique/fusion.ts';
import { lireNom } from '../src/logique/nom.ts';
import { nouvelle, reussir, type Progression } from '../src/logique/progression.ts';
import { noter, plusJours } from '../src/logique/revisions.ts';
import { accepter, charger, enregistrer } from '../src/logique/sauvegarde.ts';
import { vide } from '../src/logique/suite.ts';
import { dernierEnvoi, synchroniser, type Appareil, type Distant, type Service } from '../src/logique/synchro.ts';
import { brancherService } from '../src/logique/service.ts';
import { planifier } from '../src/ui/connexion.ts';
import { charger as chargerV1 } from './fige-v1/logique/sauvegarde.ts';
import serviceEnLigne, * as entree from '../service/index.ts';
import { NEUFS_PAR_JOUR } from '../service/limites.ts';
import { envLocal } from '../service/local.ts';

const J = '2026-12-30', O = 'london';
const lecon = (p: Progression, ...ids: (typeof CHAPITRES)[number][]) => ids.reduce((q, c) => finir(q, O, c, J), p);
const boite = (p: Progression, id: string) => p.revisions[id]?.boite;

describe('nom', () => {
  test.each([['Élise', 'elise'], ['ÉLISE', 'elise'], ['  jean  paul ', 'jeanpaul'], ['Jean-Paul', 'jeanpaul'], ['Lp42', 'lp42'], ['Cœur', 'coeur'], ['E\u0301lise', 'elise'], ['ﬁn', 'fin']])('%s → %s', (n, cle) => expect(lireNom(n)).toMatchObject({ ok: true, cle }));
  test.each(['', 'a', '--', 'moi@ici.ca', 'x'.repeat(21), '李小龙', 'pаpa', 'bob<b>', 'x'.repeat(5000)])('refusé : %s', (n) => expect(lireNom(n).ok).toBe(false));
});

describe('fusion', () => {
  const a = noter(lecon(nouvelle(), 'depart', 'pyramide'), 'london-c5-01', false, J);
  const b = reussir(finirSeul(lecon(nouvelle(), 'c5'), O, 'c5'), O, 'london-c5-02');
  test('réunit tout, dans les deux sens, et se répète sans rien changer', () => {
    const m = fusionner(undefined, a, b);
    expect(faits(m, O)).toEqual(['depart', 'pyramide', 'c5']);
    expect(m.openings[O]).toMatchObject({ seuls: ['c5'], reussies: ['london-c5-02'] });
    expect(boite(m, 'london-c5-01')).toBe(0);
    expect(fusionner(undefined, b, a)).toEqual(m);
    expect(fusionner(m, m, m)).toEqual(m);
    expect(fusionner(undefined, m, a)).toEqual(m);
  });
  test('une position maîtrisée d’un côté ne revient pas ; ratée de nouveau de l’autre, elle reste', () => {
    const sans = { ...a, revisions: {} };
    expect(fusionner(a, sans, a).revisions).toEqual({});
    expect(fusionner(a, a, sans).revisions).toEqual({});
    const ratee = noter(a, 'london-c5-01', false, plusJours(J, 3));
    expect(fusionner(a, sans, ratee).revisions).toEqual(ratee.revisions);
    expect(fusionner(undefined, sans, a).revisions).toEqual(a.revisions);
  });
  test('étapes, date du Mélange, champs inconnus et son', () => {
    const x: Progression = { v: 1, son: false, revisions: {}, openings: { london: { faites: ['intro'], reussies: [], etapes: { bases: 3 }, melangeLe: '2026-12-30' } } };
    const y = { v: 1, son: true, neuf: 1, revisions: {}, openings: { london: { faites: ['intro', 'bases'], reussies: [], etapes: { bases: 7, c5: 2 }, melangeLe: '2026-12-28', plus: ['z'] }, vienna: { faites: [], reussies: [] } } } as unknown as Progression;
    expect(fusionner(undefined, x, y)).toEqual({ v: 1, son: false, neuf: 1, revisions: {}, openings: { london: { faites: ['intro', 'bases'], reussies: [], etapes: { c5: 2 }, melangeLe: '2026-12-28', plus: ['z'] }, vienna: { faites: [], reussies: [] } } });
  });
  test('l’ordre des listes ne compte pas', () => {
    expect(memes(lecon(nouvelle(), 'c5', 'g6'), lecon(nouvelle(), 'g6', 'c5'))).toBe(true);
    expect(memes(a, b)).toBe(false);
  });
  test('la version 1 relit une progression fusionnée', () => {
    const s = memoire(); enregistrer(s, rattraper(fusionner(undefined, a, lecon(b, 'saut')), O, J));
    expect(chargerV1(s)).toMatchObject({ abime: false, progression: { openings: { london: { faites: ['intro', 'bases', 'c5'] } } } });
  });
});

function memoire(): Storage {
  const m = new Map<string, string>();
  return { getItem: (k: string) => m.get(k) ?? null, setItem: (k: string, v: string) => void m.set(k, v), removeItem: (k: string) => void m.delete(k) } as unknown as Storage;
}

/** Le vrai code du service, sur une vraie base, sans réseau. `coupe` : 'avant' l'appel n'arrive pas ; 'apres' la réponse se perd. */
function enLigne(env = envLocal()) {
  const appeler = async (route: string, corps: unknown, origine = 'http://localhost:5188') => {
    const r = await serviceEnLigne.fetch(new Request(`http://x/${route}`, { method: 'POST', body: typeof corps === 'string' ? corps : JSON.stringify(corps), headers: { Origin: origine } }), env);
    return { code: r.status, x: JSON.parse(await r.text()) as { distant?: Distant | null; version?: number; erreur?: string } };
  };
  const fil = { coupe: null as null | 'avant' | 'apres', appels: 0, pendant: null as null | (() => void) };
  const passer = async (route: string, corps: unknown) => {
    fil.appels++;
    if (fil.coupe === 'avant') return null;
    const r = await appeler(route, corps);
    const f = fil.pendant; fil.pendant = null; f?.();
    return fil.coupe === 'apres' ? null : r;
  };
  const service: Service = {
    async lire(nom) { const r = await passer('lire', { nom }); return r ? { ok: true, distant: r.x.distant! } : { ok: false, genre: 'reseau' }; },
    async ecrire(e) {
      const r = await passer('ecrire', { ...e, etat: { ...e.etat, son: true } });
      if (!r) return { ok: false, genre: 'reseau' };
      return r.code === 200 ? { ok: true, version: r.x.version! } : r.code === 409 ? { ok: false, genre: 'conflit', distant: r.x.distant! } : { ok: false, genre: 'panne' };
    },
  };
  return { env, appeler, fil, service };
}

/** Un appareil complet : son stockage, relu à chaque geste comme après une fermeture. */
function appareil(service: Service, s = memoire()) {
  const p = () => charger(s).progression;
  const garder = (c: Compte) => void enregistrerCompte(s, c);
  const a: Appareil = { compte: () => chargerCompte(s), garder, p, maj: (f) => void enregistrer(s, rattraper(f(p()), O, J)) };
  return {
    ...a, s,
    sync: async () => { let b = await synchroniser(a, service); for (let i = 0; b === 'encore' && i < 5; i++) b = await synchroniser(a, service); return b; },
    nom(nom: string, choix: Choix = 'reunir') {
      const n = lireNom(nom); if (!n.ok) throw new Error(nom);
      const r = brancher(a.compte(), n.nom, n.cle, p(), choix);
      garder(r.compte); a.maj(() => r.p);
    },
    zero() { garder(marquerZero(a.compte(), Math.random())); a.maj((q) => ({ ...nouvelle(), son: q.son })); },
  };
}

describe('deux appareils', () => {
  test('la progression suit dans les deux sens', async () => {
    const { service, fil } = enLigne(), a = appareil(service), b = appareil(service);
    a.maj((p) => noter(lecon(p, 'depart'), 'london-c5-01', false, J));
    a.nom('Papa'); expect(await a.sync()).toBe('ajour');
    b.maj((p) => ({ ...lecon(p, 'pyramide'), son: false }));
    b.nom('papa'); expect(await b.sync()).toBe('ajour');
    expect(faits(b.p(), O)).toEqual(['depart', 'pyramide']);
    expect(b.p().son).toBe(false);
    expect(await a.sync()).toBe('ajour');
    expect(faits(a.p(), O)).toEqual(['depart', 'pyramide']);
    expect(a.p().son).toBe(true);
    // Rien de neuf : une seule lecture, aucune écriture.
    fil.appels = 0; await a.sync(); await b.sync(); expect(fil.appels).toBe(2);
    // Maîtrisée ici, elle part là-bas aussi, et ne revient pas.
    a.maj((p) => ({ ...p, revisions: {} })); await a.sync(); await b.sync(); await a.sync();
    expect(b.p().revisions).toEqual({}); expect(a.p().revisions).toEqual({});
  });
  test('réseau coupé, réponse perdue, reprise : rien ne se perd ni ne revient', async () => {
    const { service, fil } = enLigne(), a = appareil(service), b = appareil(service);
    a.maj((p) => noter(lecon(p, 'depart'), 'london-c5-01', false, J)); a.nom('lp'); await a.sync();
    b.nom('lp'); await b.sync();
    fil.coupe = 'avant';
    a.maj((p) => ({ ...lecon(p, 'saut'), revisions: {} })); expect(await a.sync()).toBe('reseau');
    expect(faits(a.p(), O)).toEqual(['depart', 'saut']);
    fil.coupe = null;
    // La lecture passe, l'écriture arrive, mais sa réponse se perd.
    fil.pendant = () => { fil.coupe = 'apres'; fil.pendant = null; };
    expect(await a.sync()).toBe('reseau');
    fil.coupe = null;
    b.maj((p) => noter(lecon(p, 'c5'), 'london-g6-01', false, J)); await b.sync();
    expect(await a.sync()).toBe('ajour'); expect(await b.sync()).toBe('ajour');
    for (const x of [a, b]) { expect(faits(x.p(), O)).toEqual(['depart', 'saut', 'c5']); expect(Object.keys(x.p().revisions)).toEqual(['london-g6-01']); }
  });
  test('la lecture passe, l’écriture n’arrive jamais : le changement d’ici reste à envoyer', async () => {
    const { service, fil } = enLigne(), a = appareil(service);
    a.nom('lp'); await a.sync();
    a.maj((p) => noter(p, 'london-c5-01', false, J));
    const lire = service.lire; service.lire = async (n) => { const r = await lire(n); fil.coupe = 'avant'; return r; };
    expect(await a.sync()).toBe('reseau');
    fil.coupe = null; service.lire = lire;
    expect(await a.sync()).toBe('ajour');
    expect(boite(a.p(), 'london-c5-01')).toBe(0);
    const lu = await service.lire('lp'); expect(lu.ok && boite(lu.distant!.etat, 'london-c5-01')).toBe(0);
  });
  test('une leçon finie pendant l’appel part à l’appel suivant', async () => {
    const { service, fil } = enLigne(), a = appareil(service);
    a.maj((p) => lecon(p, 'depart')); a.nom('lp');
    fil.pendant = () => { fil.pendant = () => a.maj((p) => lecon(p, 'g6')); };
    expect(await synchroniser(a, service)).toBe('encore');
    expect(await a.sync()).toBe('ajour');
    const lu = await service.lire('lp');
    expect(lu.ok && faits(lu.distant!.etat, O)).toEqual(['depart', 'g6']);
  });
  test('les deux écrivent en même temps : aucun n’écrase l’autre', async () => {
    const { service, fil } = enLigne(), a = appareil(service), b = appareil(service);
    a.nom('lp'); await a.sync(); b.nom('lp'); await b.sync();
    a.maj((p) => lecon(p, 'depart')); b.maj((p) => lecon(p, 'g6'));
    let autre: Promise<unknown> | undefined;
    fil.pendant = () => { autre = b.sync(); };
    await a.sync(); await autre; await a.sync(); await b.sync();
    for (const x of [a, b]) expect(faits(x.p(), O)).toEqual(['depart', 'g6']);
  });
  test('dernier envoi en quittant : la prochaine synchro s’y retrouve', async () => {
    const { service } = enLigne(), a = appareil(service);
    a.nom('lp'); expect(dernierEnvoi(a)).toBeNull(); await a.sync(); expect(dernierEnvoi(a)).toBeNull();
    a.maj((p) => noter(lecon(p, 'depart'), 'london-c5-01', false, J));
    await service.ecrire(dernierEnvoi(a)!);
    a.maj((p) => ({ ...p, revisions: {} }));
    expect(await a.sync()).toBe('ajour');
    const lu = await service.lire('lp');
    expect(lu.ok && lu.distant!.etat).toMatchObject({ revisions: {}, openings: { london: { chapitres: ['depart'] } } });
  });
});

describe('remise à zéro', () => {
  const deux = async () => {
    const x = enLigne(), a = appareil(x.service), b = appareil(x.service);
    a.maj((p) => noter(lecon(p, 'depart', 'c5'), 'london-c5-01', false, J)); a.nom('lp'); await a.sync(); b.nom('lp'); await b.sync();
    return { ...x, a, b };
  };
  test('vaut partout, mais l’autre appareil demande d’abord', async () => {
    const { a, b } = await deux();
    a.zero(); expect(await a.sync()).toBe('ajour'); expect(vide(a.p())).toBe(true);
    expect(await b.sync()).toBe('zero'); expect(faits(b.p(), O)).toEqual(['depart', 'c5']);
    // « Repartir à zéro ici aussi ».
    b.garder(oublierBase(b.compte(), 'lp')); b.maj(() => nouvelle());
    expect(await b.sync()).toBe('ajour'); expect(vide(b.p())).toBe(true);
    expect(await a.sync()).toBe('ajour'); expect(vide(a.p())).toBe(true);
  });
  test('« Garder celle d’ici » la remet partout, révisions comprises, sans que la question revienne', async () => {
    const { a, b } = await deux();
    a.zero(); await a.sync(); await b.sync();
    b.garder(oublierBase(b.compte(), 'lp'));
    expect(await b.sync()).toBe('ajour'); expect(await a.sync()).toBe('ajour'); expect(await b.sync()).toBe('ajour');
    for (const x of [a, b]) { expect(faits(x.p(), O)).toEqual(['depart', 'c5']); expect(boite(x.p(), 'london-c5-01')).toBe(0); }
  });
  test('hors ligne, puis pendant un appel : l’effacement gagne toujours', async () => {
    const { a, fil, service } = await deux();
    fil.coupe = 'avant'; a.zero(); expect(await a.sync()).toBe('reseau'); fil.coupe = null;
    a.maj((p) => lecon(p, 'pyramide')); expect(await a.sync()).toBe('ajour');
    expect(faits(a.p(), O)).toEqual(['pyramide']);
    for (const etape of ['lecture', 'ecriture']) {
      a.maj((p) => lecon(p, 'g6', 'saut'));
      fil.pendant = etape === 'lecture' ? () => a.zero() : () => { fil.pendant = () => a.zero(); };
      await a.sync();
      expect(vide(a.p()), etape).toBe(true);
      const lu = await service.lire('lp'); expect(lu.ok && vide(lu.distant!.etat), etape).toBe(true);
    }
  });
  test('ce qui est de côté pour quelqu’un d’autre survit à l’effacement', () => {
    const a = appareil(enLigne().service); a.maj((p) => lecon(p, 'depart')); a.nom('papa', 'seule'); a.zero();
    expect(faits(a.compte().anonyme!, O)).toEqual(['depart']);
    a.garder(debrancher(a.compte())); a.zero(); expect(a.compte().anonyme).toBeDefined();
  });
  test('effacer quand la question est à l’écran vaut partout', async () => {
    const { a, b, service } = await deux();
    a.zero(); a.maj((p) => lecon(p, 'g6')); await a.sync(); expect(await b.sync()).toBe('zero');
    b.garder(oublierBase(b.compte(), 'lp')); b.zero();
    expect(await b.sync()).toBe('ajour'); expect(vide(b.p())).toBe(true);
    const lu = await service.lire('lp'); expect(lu.ok && vide(lu.distant!.etat)).toBe(true);
  });
  test('un appareil neuf ne se fait pas demander', async () => {
    const { a, service } = await deux(); a.zero(); await a.sync();
    const c = appareil(service); c.maj((p) => lecon(p, 'g6')); c.nom('lp');
    expect(await c.sync()).toBe('ajour'); expect(faits(c.p(), O)).toEqual(['g6']);
  });
  test('faite avec la version 1, ou Safari qui efface : tout revient, révisions comprises', async () => {
    const { a, b, service } = await deux();
    enregistrer(a.s, lecon(nouvelle(), 'pyramide')); expect(await a.sync()).toBe('ajour'); expect(await b.sync()).toBe('ajour');
    for (const x of [a, b]) { expect(faits(x.p(), O)).toEqual(['depart', 'pyramide', 'c5']); expect(boite(x.p(), 'london-c5-01')).toBe(0); }
    const c = appareil(service); c.nom('LP'); await c.sync(); expect(faits(c.p(), O)).toEqual(['depart', 'pyramide', 'c5']);
  });
});

describe('appareil partagé', () => {
  test('« seulement la mienne » : celle de l’autre l’attend sur l’appareil', async () => {
    const { service, fil } = enLigne(), a = appareil(service), b = appareil(service);
    b.maj((p) => lecon(p, 'g6')); b.nom('lp'); await b.sync();
    a.maj((p) => lecon(p, 'depart')); expect(aTrier(a.compte(), 'papa', a.p())).toBe(true);
    a.nom('papa'); await a.sync();
    fil.coupe = 'avant'; a.maj((p) => lecon(p, 'pyramide')); a.garder(debrancher(a.compte())); expect(await a.sync()).toBe('absent'); fil.coupe = null;
    expect(aTrier(a.compte(), 'papa', a.p())).toBe(false); expect(aTrier(a.compte(), 'lp', a.p())).toBe(true);
    a.nom('lp', 'seule'); await a.sync(); expect(faits(a.p(), O)).toEqual(['g6']);
    a.nom('papa', 'seule'); expect(faits(a.p(), O)).toEqual(['depart', 'pyramide']);
    expect(await a.sync()).toBe('ajour'); expect(faits(a.p(), O)).toEqual(['depart', 'pyramide']);
    const lu = await service.lire('lp'); expect(lu.ok && faits(lu.distant!.etat, O)).toEqual(['g6']);
  });
  test('une progression sans nom est gardée de côté', () => {
    const a = appareil(enLigne().service); a.maj((p) => lecon(p, 'depart')); a.nom('lp', 'seule');
    expect(vide(a.p())).toBe(true); expect(faits(a.compte().anonyme!, O)).toEqual(['depart']);
  });
  test('changer de nom pendant un appel ne mélange rien', async () => {
    const { service, fil } = enLigne(), a = appareil(service);
    a.maj((p) => lecon(p, 'depart')); a.nom('papa'); await a.sync(); a.maj((p) => lecon(p, 'saut'));
    fil.pendant = () => a.nom('lp', 'seule');
    expect(await a.sync()).toBe('absent'); expect(await a.sync()).toBe('ajour'); expect(vide(a.p())).toBe(true);
    const lu = await service.lire('papa'); expect(lu.ok && faits(lu.distant!.etat, O)).toEqual(['depart']);
  });
  test('un nom comme « constructor » est un nom ordinaire', async () => {
    const a = appareil(enLigne().service); a.maj((p) => lecon(p, 'depart')); a.nom('constructor');
    expect(await a.sync()).toBe('ajour'); expect(ficheDe(a.compte(), 'constructor')?.base?.version).toBe(1);
    expect(ficheDe({ actif: null, de: null, fiches: {} }, 'constructor')).toBeUndefined();
  });
});

test('compte abîmé : oublié, jamais bloquant, et « premier-coup » n’est pas touché', () => {
  const s = memoire();
  for (const t of ['{', 'null', '[]', '{"fiches":3}', '{"actif":"x","fiches":{}}']) { s.setItem(CLE_COMPTE, t); expect(chargerCompte(s).actif).toBeNull(); }
  s.setItem(CLE_COMPTE, JSON.stringify(avecFiche({ actif: 'lp', de: 'lp', fiches: {} }, 'lp', { nom: 'LP', base: { p: 3 as never, version: 1, epoque: 0 } })));
  expect(chargerCompte(s)).toEqual({ actif: 'lp', de: 'lp', fiches: { lp: { nom: 'LP' } } });
  expect(s.getItem('premier-coup')).toBeNull();
});

test('au hasard : pannes, réponses perdues et appels croisés, puis tout le monde finit pareil', async () => {
  let g = 7; const h = (n: number) => { g = (g * 48271) % 2147483647; return g % n; };
  for (let tour = 0; tour < 60; tour++) {
    const { service, fil } = enLigne(), tous = [0, 1, 2].map(() => appareil(service)), faites = new Set<string>();
    for (const a of tous) a.nom('lp');
    for (let i = 0; i < 40; i++) {
      const a = tous[h(3)]!, c = CHAPITRES[h(10)]!, id = `london-c5-0${1 + h(5)}`, auj = plusJours(J, i);
      fil.coupe = ([null, null, 'avant', 'apres'] as const)[h(4)]!;
      if (h(4) === 0) { const b = tous[h(3)]!; fil.pendant = () => { b.maj((p) => noter(p, id, false, auj)); }; }
      if (h(3) === 0) { a.maj((p) => lecon(p, c)); faites.add(c); } else if (h(2)) a.maj((p) => noter(p, id, !!h(3), auj)); else await a.sync();
    }
    fil.coupe = null; fil.pendant = null;
    for (let k = 0; k < 2; k++) for (const a of tous) expect(await a.sync()).toBe('ajour');
    fil.appels = 0; for (const a of tous) await a.sync();
    expect(fil.appels).toBe(3);
    for (const a of tous) { expect(memes(a.p(), tous[0]!.p())).toBe(true); expect(faits(a.p(), O).length).toBe(faites.size); }
  }
});

describe('service', () => {
  test('le fichier d’entrée n’exporte que le service : sinon Cloudflare ne démarre pas', () => expect(Object.keys(entree)).toEqual(['default']));
  const etat = nouvelle(), envoi = { nom: 'lp', etat, version: 0, epoque: 0 };
  test('refuse ce qui est trop gros, mal formé, ou d’un autre site', async () => {
    const { appeler } = enLigne();
    expect((await appeler('ecrire', envoi, 'https://ailleurs.example')).code).toBe(403);
    expect((await appeler('ecrire', JSON.stringify({ ...envoi, etat: { ...etat, revisions: Object.fromEntries(Array.from({ length: 2000 }, (_, i) => [`a${i}`, { boite: 0, le: J }])) } }))).code).toBe(413);
    for (const x of ['{', '3', {}, { nom: 3 }, { ...envoi, nom: '<b>' }, { ...envoi, plus: 1 }, { ...envoi, version: -1 }, { ...envoi, epoque: 1.5 }, { ...envoi, etat: 'x' }, { ...envoi, etat: { ...etat, page: 'x' } }, { ...envoi, etat: { ...etat, openings: { 'A b': {} } } }, '{"nom":"lp","version":0,"epoque":0,"etat":{"v":1,"son":true,"openings":{"__proto__":{}},"revisions":{}}}'])
      expect((await appeler('ecrire', x)).code, JSON.stringify(x)).toBe(400);
    expect((await appeler('autre', envoi)).code).toBe(404);
    expect((await appeler('lire', { nom: 'lp' })).x).toEqual({ distant: null });
  });
  test('ne remplace que la version lue ; vingt appels d’un coup, un seul gagne', async () => {
    const { appeler, env } = enLigne();
    const crees = await Promise.all(Array.from({ length: 20 }, () => appeler('ecrire', envoi)));
    expect(crees.map((r) => r.code).sort()).toEqual([200, ...Array(19).fill(409)]);
    const suite = await Promise.all(Array.from({ length: 20 }, () => appeler('ecrire', { ...envoi, version: 1 })));
    expect(suite.filter((r) => r.code === 200)).toHaveLength(1);
    expect((await appeler('ecrire', { ...envoi, version: 2, epoque: 2 })).code).toBe(409);
    expect((await appeler('ecrire', { ...envoi, version: 2, epoque: 1 })).x).toEqual({ version: 3 });
    expect((await appeler('ecrire', { ...envoi, version: 3, epoque: 0 })).code).toBe(409);
    expect((await appeler('ecrire', { ...envoi, nom: 'autre', version: 4 })).x).toEqual({ distant: null });
    expect(env.base.prepare('SELECT quoi, n FROM compteurs ORDER BY n').all()).toMatchObject([{ n: 1 }, { n: 1 }]);
  });
  test('noms neufs plafonnés par jour ; les anciens continuent', async () => {
    const { appeler } = enLigne();
    for (let i = 0; i < NEUFS_PAR_JOUR; i++) expect((await appeler('ecrire', { ...envoi, nom: `n${i}` })).code).toBe(200);
    expect(await appeler('ecrire', envoi)).toEqual({ code: 429, x: { erreur: 'plein' } });
    expect((await appeler('ecrire', { ...envoi, nom: 'n3', version: 1 })).code).toBe(200);
  });
  test('trop d’appels : refusés avant de toucher à la base', async () => {
    const env = envLocal(); env.PAR_IP = { limit: async () => ({ success: false }) };
    expect((await enLigne(env).appeler('lire', { nom: 'lp' })).code).toBe(429);
  });
  test('une progression reçue est vérifiée : une station inconnue est refusée', () => {
    expect(accepter({ v: 1, son: true, revisions: {}, openings: { london: { faites: ['secrete'], reussies: [] } } })).toBeNull();
    expect(readFileSync('service/wrangler.jsonc', 'utf8')).toContain('"https://lpsorttsa.github.io"');
  });
});

describe('au bout du fil', () => {
  const repondre = (status: number, corps: string) => vi.stubGlobal('fetch', async () => new Response(corps, { status }));
  test.each([[200, '<html>'], [200, 'null'], [200, '{}'], [500, '{"erreur":"panne"}'], [503, 'error code: 1027'], [200, '{"distant":{"nom":"lp","etat":{"v":9},"version":1,"epoque":0,"vu":"x"}}'], [409, '{"distant":3}']])('une réponse %s %s est une panne, jamais un nom libre', async (status, corps) => {
    repondre(status, corps); vi.stubGlobal('navigator', { onLine: true });
    const s = brancherService('http://x');
    expect(await s.lire('lp')).toEqual({ ok: false, genre: 'panne' });
    expect(await s.ecrire({ nom: 'lp', etat: nouvelle(), version: 1, epoque: 0 })).toEqual({ ok: false, genre: 'panne' });
    vi.unstubAllGlobals();
  });
  test('après un échec, on réessaie de moins en moins souvent, puis tout de suite au retour du réseau', async () => {
    vi.useFakeTimers(); vi.stubGlobal('navigator', {});
    const { service, fil } = enLigne(), a = appareil(service), dits: string[] = [];
    a.nom('lp'); fil.coupe = 'avant';
    const plan = planifier(a, service, (s) => dits.push(s));
    await plan.lancer(); expect(dits.at(-1)).toBe('reseau'); expect(fil.appels).toBe(1);
    await vi.advanceTimersByTimeAsync(15_100); expect(fil.appels).toBe(2);
    await vi.advanceTimersByTimeAsync(59_000); expect(fil.appels).toBe(2);
    await vi.advanceTimersByTimeAsync(1_100); expect(fil.appels).toBe(3);
    fil.coupe = null; await plan.lancer(); expect(dits.at(-1)).toBe('ajour');
    fil.appels = 0; await vi.advanceTimersByTimeAsync(900_000); expect(fil.appels).toBe(0);
    for (let i = 0; i < 5; i++) { a.maj((p) => lecon(p, CHAPITRES[i]!)); plan.bouge(); await vi.advanceTimersByTimeAsync(300); }
    await vi.advanceTimersByTimeAsync(3000); expect(fil.appels).toBe(2);
    plan.arreter(); vi.useRealTimers(); vi.unstubAllGlobals();
  });  test('à jour, on ne rappelle plus : la synchro ne se relance pas elle-même', async () => {
    vi.useFakeTimers(); vi.stubGlobal('navigator', {});
    const { service, fil } = enLigne(), b = appareil(service); b.maj((p) => lecon(p, 'c5')); b.nom('lp'); await b.sync();
    const a = appareil(service); let courant = a.p(), bouge = () => {};
    // Comme dans l'app : tout objet neuf est un changement, et tout changement prévoit une synchro.
    const app: Appareil = { ...a, p: () => courant, maj: (f) => { const q = f(courant); if (q === courant) return; courant = q; enregistrer(a.s, q); bouge(); } };
    const plan = planifier(app, service, () => {}); bouge = plan.bouge;
    a.nom('lp'); await plan.lancer(); await vi.advanceTimersByTimeAsync(5000);
    fil.appels = 0; await vi.advanceTimersByTimeAsync(600_000);
    expect(fil.appels).toBe(0); expect(faits(courant, O)).toEqual(['c5']);
    plan.arreter(); vi.useRealTimers(); vi.unstubAllGlobals();
  });
});
