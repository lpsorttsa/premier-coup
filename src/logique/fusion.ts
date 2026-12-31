import { leconsDe } from '../contenu/lecons.ts';
import { STATIONS, type Station } from '../contenu/types.ts';
import type { EtatOpening, Progression } from './progression.ts';

type Revision = Progression['revisions'][string];
type Sac = Record<string, unknown>;

const rangDans = (ordre: readonly string[], x: string) => { const i = ordre.indexOf(x); return i < 0 ? ordre.length : i; };
/** Ordre fixe, le même sur tous les appareils : sinon deux listes pareilles ont l'air différentes. */
const trier = <T extends string>(liste: Iterable<T>, ordre: readonly string[] = []): T[] =>
  [...liste].sort((a, b) => rangDans(ordre, a) - rangDans(ordre, b) || (a < b ? -1 : a > b ? 1 : 0));
const unir = <T extends string>(a: readonly T[] | undefined, b: readonly T[] | undefined, ordre?: readonly string[]): T[] =>
  trier(new Set([...(a ?? []), ...(b ?? [])]), ordre);

/** Champs d'une app plus récente : on les garde. Si les deux diffèrent, le choix est le même des deux côtés. */
function inconnus(a: object, b: object, connus: readonly string[]): Sac {
  const x = a as Sac, y = b as Sac, r: Sac = {};
  for (const c of new Set([...Object.keys(x), ...Object.keys(y)])) {
    if (connus.includes(c)) continue;
    r[c] = !Object.hasOwn(x, c) ? y[c] : !Object.hasOwn(y, c) ? x[c] : canon(x[c]) > canon(y[c]) ? x[c] : y[c];
  }
  return r;
}

const VIDE: EtatOpening = { faites: [], reussies: [] };
function opening(id: string, ici: EtatOpening = VIDE, la: EtatOpening = VIDE): EtatOpening {
  const faites = unir(ici.faites, la.faites, STATIONS);
  const e = { ...inconnus(ici, la, ['faites', 'reussies', 'etapes', 'melangeLe', 'chapitres', 'seuls']), faites, reussies: unir(ici.reussies, la.reussies) } as EtatOpening;
  const etapes: Partial<Record<Station, number>> = {};
  for (const s of STATIONS) {
    const n = Math.max(ici.etapes?.[s] ?? -1, la.etapes?.[s] ?? -1);
    if (n >= 0 && !faites.includes(s)) etapes[s] = n;
  }
  if (Object.keys(etapes).length) e.etapes = etapes;
  const melange = [ici.melangeLe, la.melangeLe].filter((x) => x !== undefined).sort()[0];
  if (melange) e.melangeLe = melange;
  if (ici.chapitres || la.chapitres) e.chapitres = unir(ici.chapitres, la.chapitres, leconsDe(id));
  if (ici.seuls || la.seuls) e.seuls = unir(ici.seuls, la.seuls, leconsDe(id));
  return e;
}

const pareille = (a: Revision | undefined, b: Revision | undefined) => a?.boite === b?.boite && a?.le === b?.le;
/** Une position maîtrisée est retirée de la liste. La base dit si elle vient d'être retirée d'un côté, ou ajoutée de l'autre. */
function revision(base: Revision | undefined, connue: boolean, ici: Revision | undefined, la: Revision | undefined): Revision | undefined {
  if (pareille(ici, la)) return ici;
  if (connue && pareille(la, base)) return ici;
  if (connue && pareille(ici, base)) return la;
  if (!ici || !la) return ici ?? la;
  return ici.boite !== la.boite ? (ici.boite < la.boite ? ici : la) : ici.le < la.le ? ici : la;
}

const prendre = <T>(r: Record<string, T> | undefined, c: string): T | undefined => (r && Object.hasOwn(r, c) ? r[c] : undefined);

/** Réunit deux progressions sans rien effacer. `base` : leur dernier état commun, s'il y en a un. */
export function fusionner(base: Progression | undefined, ici: Progression, la: Progression): Progression {
  const cles = (champ: 'openings' | 'revisions') => trier(new Set([...Object.keys(ici[champ]), ...Object.keys(la[champ])]));
  const revisions = cles('revisions').flatMap((id) => {
    const r = revision(prendre(base?.revisions, id), !!base, prendre(ici.revisions, id), prendre(la.revisions, id));
    return r ? [[id, r] as const] : [];
  });
  return {
    ...inconnus(ici, la, ['v', 'openings', 'revisions', 'son']), v: 1,
    openings: Object.fromEntries(cles('openings').map((id) => [id, opening(id, prendre(ici.openings, id), prendre(la.openings, id))])),
    revisions: Object.fromEntries(revisions),
    son: ici.son,
  };
}

/** Vrai si tout ce que la base contient de définitif est encore ici. Sinon, l'appareil a été vidé entre-temps : elle ne compare plus rien. */
export function baseTient(base: Progression, ici: Progression): boolean {
  return Object.entries(base.openings).every(([id, e]) => {
    const i = prendre(ici.openings, id);
    return (['faites', 'chapitres', 'seuls'] as const).every((c) => (e[c] ?? []).every((x) => (i?.[c] as string[] | undefined)?.includes(x)));
  });
}

/** Le même texte pour le même contenu, peu importe l'ordre des champs et des listes. */
function canon(x: unknown): string {
  if (Array.isArray(x)) return `[${x.map(canon).sort().join()}]`;
  if (typeof x === 'object' && x !== null) return `{${Object.keys(x).sort().map((c) => `${JSON.stringify(c)}:${canon((x as Sac)[c])}`).join()}}`;
  return JSON.stringify(x) ?? 'null';
}
/** Même progression ? Le son est un réglage de l'appareil : il ne compte pas. */
export const memes = (a: Progression, b: Progression): boolean => canon({ ...a, son: true }) === canon({ ...b, son: true });
