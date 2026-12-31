import { accepter } from './sauvegarde.ts';
import { tasser } from './tasser.ts';
import type { Distant, Ecrit, Envoi, Lu, Panne, Service } from './synchro.ts';

const DELAI = 10_000;
const entier = (x: unknown): x is number => Number.isInteger(x) && (x as number) >= 0;

/** `null` : le nom est libre. `undefined` : réponse illisible, donc une panne. */
function distant(x: unknown): Distant | null | undefined {
  if (x === null) return null;
  if (typeof x !== 'object') return undefined;
  const d = x as Record<string, unknown>, etat = accepter(d.etat);
  return etat && typeof d.nom === 'string' && entier(d.version) && entier(d.epoque) && typeof d.vu === 'string'
    ? { nom: d.nom, etat, version: d.version, epoque: d.epoque, vu: d.vu } : undefined;
}
/** Le son est un réglage de l'appareil : il ne part pas. Les positions réussies partent en paquets, pour tenir dans la limite. */
const corps = (e: Envoi) => JSON.stringify({ ...e, etat: { ...tasser(e.etat), son: true } });

/** Le vrai service, au bout du fil. Tout ce qui n'est pas une réponse claire est une panne : rien ne change ici. */
export function brancherService(adresse: string): Service & { partir(e: Envoi): void } {
  const appeler = async (route: string, texte: string): Promise<{ code: number; x: Record<string, unknown> } | Panne> => {
    const coupe = new AbortController(), t = setTimeout(() => coupe.abort(), DELAI);
    try {
      // Un corps en texte simple : le navigateur n'a pas besoin de demander la permission avant.
      const r = await fetch(`${adresse}/${route}`, { method: 'POST', body: texte, signal: coupe.signal, credentials: 'omit', referrerPolicy: 'no-referrer' });
      if (r.status === 429) return 'trop';
      const x: unknown = await r.json();
      return typeof x === 'object' && x !== null ? { code: r.status, x: x as Record<string, unknown> } : 'panne';
    } catch { return navigator.onLine === false ? 'reseau' : 'panne'; } finally { clearTimeout(t); }
  };
  return {
    async lire(nom): Promise<Lu> {
      const r = await appeler('lire', JSON.stringify({ nom }));
      if (typeof r === 'string') return { ok: false, genre: r };
      const d = r.code === 200 ? distant(r.x.distant) : undefined;
      return d === undefined ? { ok: false, genre: 'panne' } : { ok: true, distant: d };
    },
    async ecrire(e): Promise<Ecrit> {
      const r = await appeler('ecrire', corps(e));
      if (typeof r === 'string') return { ok: false, genre: r };
      if (r.code === 200 && entier(r.x.version)) return { ok: true, version: r.x.version };
      const d = r.code === 409 ? distant(r.x.distant) : undefined;
      return d === undefined ? { ok: false, genre: 'panne' } : { ok: false, genre: 'conflit', distant: d };
    },
    partir(e) { fetch(`${adresse}/ecrire`, { method: 'POST', body: corps(e), keepalive: true, credentials: 'omit', referrerPolicy: 'no-referrer' }).catch(() => {}); },
  };
}
