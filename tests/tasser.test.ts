import { expect, test, vi } from 'vitest';
import { finir, finirSeul, rattraper } from '../src/logique/chapitres.ts';
import { fusionner, memes } from '../src/logique/fusion.ts';
import { nouvelle, reussir, terminer, type Progression } from '../src/logique/progression.ts';
import { noter } from '../src/logique/revisions.ts';
import { accepter, charger } from '../src/logique/sauvegarde.ts';
import { brancherService } from '../src/logique/service.ts';
import { enMots } from '../src/logique/suite.ts';
import { detasser, tasser } from '../src/logique/tasser.ts';
import { TAILLE } from '../service/limites.ts';
import * as v1 from './fige-v1/logique/sauvegarde.ts';
import { TOUT } from './tout.ts';

const J = '2026-12-31';
const poids = (x: unknown) => new TextEncoder().encode(JSON.stringify(x)).length;
/** Tout fini, comme le ferait un joueur assidu. */
function complete(): Progression {
  let p = nouvelle();
  for (const o of TOUT) {
    for (const c of o.chapitres) p = finirSeul(rattraper(finir(p, o.id, c.id, J), o.id, J), o.id, c.id);
    for (const s of o.situations) p = reussir(p, o.id, s.id);
    p = terminer(p, o.id, 'melange', J);
  }
  return p;
}

test('aller-retour : la même progression, bien plus légère', () => {
  const p = complete(), t = tasser(p);
  expect(memes(detasser(t), p)).toBe(true);
  expect(memes(detasser(detasser(t)), p)).toBe(true);
  expect(poids(t)).toBeLessThan(poids(p) / 2);
  expect(tasser(nouvelle())).toEqual(nouvelle());
});
test('des trous, des noms inconnus et des doublons ne changent rien', () => {
  const reussies = ['x-y-b-01', 'x-y-b-02', 'x-y-b-04', 'x-y-c-12', 'x-y-seule', 'autre-b-01', 'x-y-b-100', 'x-y-b-7'];
  const p: Progression = { ...nouvelle(), openings: { 'x-y': { faites: [], reussies } } };
  expect(tasser(p).openings['x-y']!.reussies.length).toBeLessThan(reussies.length);
  expect(memes(detasser(tasser(p)), p)).toBe(true);
  const deux = { ...p, openings: { 'x-y': { faites: [], reussies: [...tasser(p).openings['x-y']!.reussies, 'x-y-b-02'] } } };
  expect(memes(detasser(deux), p)).toBe(true);
});
test('un paquet abîmé est gardé tel quel, jamais une liste sans fin', () => {
  for (const r of ['+b:', '+b:9', '+b:01-', '+b:20-10', '+:01', '+b:01-999999999']) {
    const p: Progression = { ...nouvelle(), openings: { x: { faites: [], reussies: [r] } } };
    expect(detasser(p)).toEqual(p);
  }
});
test('une ancienne app qui reçoit une progression tassée ne perd rien et la rend', () => {
  const p = complete(), t = tasser(p), m = new Map([['premier-coup', JSON.stringify(t)]]);
  const s = { getItem: (k: string) => m.get(k) ?? null, setItem: (k: string, v: string) => void m.set(k, v) } as unknown as Storage;
  expect(v1.charger(s)).toEqual({ progression: t, abime: false });
  // La même app, mise à jour ensuite : tout se déplie au chargement.
  expect(memes(charger(s).progression, p)).toBe(true);
  // L'ancienne réunit sa liste à elle et les paquets : la nouvelle retrouve le tout.
  const vieille = reussir(nouvelle(), 'london', 'london-bases-01');
  expect(memes(accepter(fusionner(undefined, vieille, t))!, p)).toBe(true);
});
test('au bout du fil : tassée en partant, dépliée en arrivant', async () => {
  const p = complete();
  let envoye = '';
  vi.stubGlobal('fetch', async (_: string, o: { body: string }) => {
    if (_.endsWith('/ecrire')) { envoye = o.body; return new Response('{"version":1}'); }
    return new Response(JSON.stringify({ distant: { nom: 'lp', etat: JSON.parse(envoye).etat, version: 1, epoque: 0, vu: J } }));
  });
  const s = brancherService('http://x');
  expect(await s.ecrire({ nom: 'lp', etat: p, version: 0, epoque: 0 })).toEqual({ ok: true, version: 1 });
  const lu = await s.lire('lp');
  expect(lu.ok && lu.distant && memes(lu.distant.etat, p)).toBe(true);
  vi.unstubAllGlobals();
});
test('la place : dix-sept ouvertures finies et trois cents positions à revoir passent encore', () => {
  let p = complete();
  const modele = p.openings['kings-indian']!;
  for (let i = TOUT.length; i < 17; i++) {
    const id = `ouverture-bidon-${i}`;
    p = { ...p, openings: { ...p.openings, [id]: { ...modele, reussies: modele.reussies.map((r) => r.replace('kings-indian', id)) } } };
  }
  for (const r of Object.values(p.openings).flatMap((e) => e.reussies).slice(-300)) p = noter(p, r, false, J);
  expect(poids({ nom: 'x'.repeat(20), etat: tasser(p), version: 99999, epoque: 99 })).toBeLessThan(TAILLE - 2048);
});
test('une ouverture que l’app ne connaît pas encore est gardée, et ne dérange rien', () => {
  let p = reussir(finirSeul(finir(nouvelle(), 'pas-encore', 'depart', J), 'pas-encore', 'depart'), 'pas-encore', 'pas-encore-bases-01');
  p = noter(terminer(p, 'pas-encore', 'intro', J), 'pas-encore-bases-02', false, J);
  const m = new Map([['premier-coup', JSON.stringify(p)]]);
  const s = { getItem: (k: string) => m.get(k) ?? null, setItem: () => {} } as unknown as Storage;
  expect(charger(s)).toEqual({ progression: p, abime: false });
  const q = finir(charger(s).progression, 'london', 'depart', J);
  expect(q.openings['pas-encore']).toEqual(p.openings['pas-encore']);
  expect(q.revisions).toEqual(p.revisions);
  expect(memes(fusionner(p, q, p), q)).toBe(true);
  expect(enMots(q)).toBe('une leçon finie');
});
