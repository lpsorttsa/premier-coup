import { avecFiche, baseUtile, ficheDe, type Compte } from './compte.ts';
import { fusionner, memes } from './fusion.ts';
import type { Progression } from './progression.ts';
import { vide } from './suite.ts';

/** Ce que le service garde sous un nom. */
export interface Distant { nom: string; etat: Progression; version: number; epoque: number; vu: string }
export type Panne = 'reseau' | 'panne' | 'trop';
export type Lu = { ok: true; distant: Distant | null } | { ok: false; genre: Panne };
export type Ecrit = { ok: true; version: number } | { ok: false; genre: Panne } | { ok: false; genre: 'conflit'; distant: Distant | null };
export interface Envoi { nom: string; etat: Progression; version: number; epoque: number }
export interface Service { lire(nom: string): Promise<Lu>; ecrire(e: Envoi): Promise<Ecrit> }

/** L'appareil, vu par la synchro. `maj` change la progression d'un seul coup, à partir de la plus récente. */
export interface Appareil {
  compte(): Compte;
  garder(c: Compte): void;
  p(): Progression;
  maj(f: (p: Progression) => Progression): void;
}
/** `zero` : remis à zéro ailleurs, il faut demander. `encore` : ça a bougé pendant l'appel, il reste à envoyer. */
export type Bilan = 'absent' | 'ajour' | 'encore' | 'zero' | Panne;

const ESSAIS = 5;

/**
 * Met l'appareil et le service d'accord. L'appareil adopte la fusion d'abord, avec l'état lu comme base ; il l'écrit ensuite.
 * Une coupure n'importe où, ou une réponse perdue, laisse donc un état d'où l'on peut simplement recommencer.
 */
export async function synchroniser(a: Appareil, service: Service): Promise<Bilan> {
  const cle = a.compte().actif, nom = ficheDe(a.compte(), cle)?.nom;
  if (cle === null || nom === undefined) return 'absent';
  const lu = await service.lire(nom);
  if (!lu.ok) return lu.genre;
  let la = lu.distant;
  for (let i = 0; i < ESSAIS; i++) {
    // Après chaque attente, tout a pu changer ici : un autre nom, une remise à zéro, une leçon finie.
    const c = a.compte(), f = ficheDe(c, cle);
    if (c.actif !== cle || !f) return 'absent';
    const { zero } = f;
    let epoque: number;
    if (zero && (!la || zero.epoque === null || la.epoque <= zero.epoque)) epoque = la ? la.epoque + 1 : 0;
    else if (!la) epoque = f.base?.epoque ?? 0;
    else {
      const l = la;
      if (!zero && f.base && l.epoque > f.base.epoque && !vide(a.p())) return 'zero';
      // Rien de neuf : le même objet. Sinon, l'app croirait à un changement et relancerait une synchro, sans fin.
      a.maj((p) => { const q = fusionner(baseUtile(f, p, l.version), p, l.etat); return memes(q, p) ? p : q; });
      const { zero: _, ...reste } = f;
      a.garder(avecFiche(c, cle, { ...reste, base: { p: l.etat, version: l.version, epoque: l.epoque } }));
      if (memes(a.p(), l.etat)) return 'ajour';
      epoque = l.epoque;
    }
    const etat = a.p();
    const ecrit = await service.ecrire({ nom, etat, version: la?.version ?? 0, epoque });
    if (!ecrit.ok) {
      if (ecrit.genre !== 'conflit') return ecrit.genre;
      la = ecrit.distant;
      continue;
    }
    const d = a.compte(), g = ficheDe(d, cle);
    if (d.actif !== cle || !g) return 'absent';
    // Remis à zéro pendant l'envoi : ce qu'on vient d'envoyer est déjà périmé.
    if (g.zero && g.zero.n !== zero?.n) return 'encore';
    const { zero: _, ...reste } = g;
    a.garder(avecFiche(d, cle, { ...reste, base: { p: etat, version: ecrit.version, epoque } }));
    return memes(a.p(), etat) ? 'ajour' : 'encore';
  }
  return 'panne';
}

/** En quittant l'app : un seul envoi, sans attendre la réponse. Rien à envoyer, ou pas de base sûre : on laisse à la prochaine fois. */
export function dernierEnvoi(a: Appareil): Envoi | null {
  const c = a.compte(), f = ficheDe(c, c.actif), p = a.p();
  if (!f?.base || f.zero || memes(p, f.base.p) || !baseUtile(f, p, f.base.version)) return null;
  return { nom: f.nom, etat: p, version: f.base.version, epoque: f.base.epoque };
}
