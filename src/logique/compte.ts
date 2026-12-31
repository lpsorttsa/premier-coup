import { baseTient, fusionner } from './fusion.ts';
import { nouvelle, type Progression } from './progression.ts';
import { accepter } from './sauvegarde.ts';
import { vide } from './suite.ts';

/** Le dernier état commun avec le service. */
export interface Base { p: Progression; version: number; epoque: number }
export interface Fiche {
  nom: string;
  base?: Base;
  /** Sa progression, mise de côté pendant que l'appareil sert à quelqu'un d'autre. */
  garde?: Progression;
  /** Remise à zéro demandée ici, pas encore dite au service. `n` change à chaque demande. */
  zero?: { epoque: number | null; n: number };
}
export interface Compte {
  /** Clé du nom connecté. */
  actif: string | null;
  /** À qui est la progression de cet appareil, même déconnecté. */
  de: string | null;
  fiches: Record<string, Fiche>;
  /** Progression sans nom, mise de côté en se connectant. */
  anonyme?: Progression;
}

/** Gardé à part : les versions 1 et 2 ne lisent que « premier-coup ». */
export const CLE_COMPTE = 'premier-coup:compte';
const vierge = (): Compte => ({ actif: null, de: null, fiches: {} });
const objet = (x: unknown): x is Record<string, unknown> => typeof x === 'object' && x !== null && !Array.isArray(x);
const cleOuRien = (x: unknown) => (typeof x === 'string' ? x : null);

/** Une partie abîmée est oubliée : sans base, on réunit tout, donc rien ne se perd. */
export function chargerCompte(s: Storage): Compte {
  try {
    const x: unknown = JSON.parse(s.getItem(CLE_COMPTE) ?? 'null');
    if (!objet(x) || !objet(x.fiches)) return vierge();
    const fiches: Record<string, Fiche> = {};
    for (const [cle, f] of Object.entries(x.fiches)) {
      if (!objet(f) || typeof f.nom !== 'string') continue;
      const b = objet(f.base) ? f.base : null, p = b && accepter(b.p), garde = accepter(f.garde), z = objet(f.zero) ? f.zero : null;
      fiches[cle] = {
        nom: f.nom,
        ...(p && Number.isInteger(b.version) && Number.isInteger(b.epoque) && { base: { p, version: b.version as number, epoque: b.epoque as number } }),
        ...(garde && { garde }),
        ...(z && { zero: { epoque: Number.isInteger(z.epoque) ? z.epoque as number : null, n: Number(z.n) } }),
      };
    }
    const actif = cleOuRien(x.actif), anonyme = accepter(x.anonyme);
    return { actif: actif !== null && Object.hasOwn(fiches, actif) ? actif : null, de: cleOuRien(x.de), fiches, ...(anonyme && { anonyme }) };
  } catch { return vierge(); }
}
export function enregistrerCompte(s: Storage, c: Compte): boolean {
  try { s.setItem(CLE_COMPTE, JSON.stringify(c)); return true; } catch { return false; }
}

export const ficheDe = (c: Compte, cle: string | null): Fiche | undefined => (cle !== null && Object.hasOwn(c.fiches, cle) ? c.fiches[cle] : undefined);
export const avecFiche = (c: Compte, cle: string, f: Fiche): Compte => ({ ...c, fiches: { ...c.fiches, [cle]: f } });

/** La base, si elle dit encore vrai sur ce qu'il y a ici. */
export const baseUtile = (f: Fiche, ici: Progression, version: number): Progression | undefined =>
  f.base && f.base.version <= version && baseTient(f.base.p, ici) ? f.base.p : undefined;

/** La progression de l'appareil est-elle à quelqu'un d'autre, ou à personne ? Alors il faut demander quoi en faire. */
export const aTrier = (c: Compte, cle: string, ici: Progression): boolean => c.de !== cle && !vide(ici);

export type Choix = 'reunir' | 'seule';
/** Se connecter : quelle progression reste sur l'appareil, et ce qu'on met de côté. */
export function brancher(c: Compte, nom: string, cle: string, ici: Progression, choix: Choix): { compte: Compte; p: Progression } {
  const f: Fiche = { ...ficheDe(c, cle), nom };
  const garde = f.garde;
  delete f.garde;
  if (c.de === cle) return { compte: { ...avecFiche(c, cle, f), actif: cle }, p: ici };
  if (choix === 'reunir' && !vide(ici)) {
    delete f.base;
    return { compte: { ...avecFiche(c, cle, f), actif: cle, de: cle }, p: garde ? fusionner(undefined, ici, garde) : ici };
  }
  let q: Compte = c;
  if (!vide(ici)) {
    const autre = ficheDe(c, c.de);
    q = c.de !== null && autre ? avecFiche(c, c.de, { ...autre, garde: ici }) : { ...c, anonyme: c.anonyme ? fusionner(undefined, ici, c.anonyme) : ici };
  }
  return { compte: { ...avecFiche(q, cle, f), actif: cle, de: cle }, p: { ...(garde ?? nouvelle()), son: ici.son } };
}

export const debrancher = (c: Compte): Compte => ({ ...c, actif: null });

export const oublierBase = (c: Compte, cle: string | null): Compte => {
  const f = ficheDe(c, cle);
  if (!f || cle === null) return c;
  const { base: _, ...reste } = f;
  return avecFiche(c, cle, reste);
};

/** À enregistrer avant de vider la progression. Ce qui est de côté pour quelqu'un d'autre reste là. Connecté : la remise à zéro vaudra partout. Sinon : ici seulement. */
export function marquerZero(c: Compte, n: number): Compte {
  const f = ficheDe(c, c.actif);
  if (!f || c.actif === null) return { ...oublierBase(c, c.de), de: null };
  const zero = { epoque: f.zero ? f.zero.epoque : f.base?.epoque ?? null, n };
  return oublierBase(avecFiche(c, c.actif, { ...f, zero }), c.actif);
}
