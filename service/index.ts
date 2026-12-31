import { lireNom } from '../src/logique/nom.ts';
import { NEUFS_PAR_JOUR, NOMS_EN_TOUT, TAILLE } from './limites.ts';

/** Le petit service en ligne : une progression par nom. Pas de mot de passe, donc rien de personnel ici. */
interface Requete { bind(...v: unknown[]): Requete; first(): Promise<Record<string, unknown> | null> }
export interface Env {
  DB: { prepare(sql: string): Requete; batch(r: Requete[]): Promise<{ results: Record<string, unknown>[] }[]> };
  /** Limiteurs de Cloudflare, en mémoire : aucune adresse IP n'est gardée. */
  PAR_IP?: { limit(o: { key: string }): Promise<{ success: boolean }> };
  PAR_NOM?: { limit(o: { key: string }): Promise<{ success: boolean }> };
  /** Sites permis, séparés par des virgules. */
  ORIGINES: string;
}

const objet = (x: unknown): x is Record<string, unknown> => typeof x === 'object' && x !== null && !Array.isArray(x);
const entier = (x: unknown): x is number => Number.isInteger(x) && (x as number) >= 0 && (x as number) < 1e9;
const seulement = (o: object, champs: string[]) => Object.keys(o).every((c) => champs.includes(c));
const ID = /^[a-z0-9-]{1,40}$/;
const sac = (x: unknown): x is Record<string, unknown> => objet(x) && Object.keys(x).every((c) => ID.test(c));

/** La forme seulement : l'app revérifie tout le contenu avant de s'en servir. */
const etatPermis = (x: unknown): boolean =>
  objet(x) && seulement(x, ['v', 'openings', 'revisions', 'son']) && x.v === 1 && typeof x.son === 'boolean'
  && sac(x.openings) && Object.values(x.openings).every(objet) && sac(x.revisions) && Object.values(x.revisions).every(objet);

const sortir = (l: Record<string, unknown> | null) => l && { nom: l.nom, etat: JSON.parse(l.etat as string), version: l.version, epoque: l.epoque, vu: l.vu };

async function traiter(req: Request, env: Env): Promise<[number, object]> {
  const route = new URL(req.url).pathname;
  if (req.method !== 'POST' || (route !== '/lire' && route !== '/ecrire')) return [404, { erreur: 'inconnu' }];
  const limite = await env.PAR_IP?.limit({ key: req.headers.get('CF-Connecting-IP') ?? 'local' });
  if (limite && !limite.success) return [429, { erreur: 'trop' }];
  if (Number(req.headers.get('Content-Length') ?? 0) > TAILLE) return [413, { erreur: 'taille' }];
  const texte = await req.text();
  if (new TextEncoder().encode(texte).length > TAILLE) return [413, { erreur: 'taille' }];
  let c: unknown;
  try { c = JSON.parse(texte); } catch { return [400, { erreur: 'forme' }]; }
  if (!objet(c) || typeof c.nom !== 'string') return [400, { erreur: 'forme' }];
  const n = lireNom(c.nom);
  if (!n.ok) return [400, { erreur: 'nom' }];
  const actuel = async () => sortir(await env.DB.prepare('SELECT nom, etat, version, epoque, vu FROM noms WHERE cle = ?').bind(n.cle).first());
  if (route === '/lire') return seulement(c, ['nom']) ? [200, { distant: await actuel() }] : [400, { erreur: 'forme' }];

  if (!seulement(c, ['nom', 'etat', 'version', 'epoque']) || !entier(c.version) || !entier(c.epoque) || !etatPermis(c.etat)) return [400, { erreur: 'forme' }];
  const parNom = await env.PAR_NOM?.limit({ key: n.cle });
  if (parNom && !parNom.success) return [429, { erreur: 'trop' }];
  const etat = JSON.stringify(c.etat), jour = new Date().toISOString().slice(0, 10);

  if (c.version > 0) {
    // On remplace seulement la version qu'on a lue. Une remise à zéro avance l'époque d'un seul pas.
    const l = await env.DB.prepare('UPDATE noms SET etat = ?1, version = version + 1, epoque = ?2, vu = ?3 WHERE cle = ?4 AND version = ?5 AND ?2 BETWEEN epoque AND epoque + 1 RETURNING version')
      .bind(etat, c.epoque, jour, n.cle, c.version).first();
    return l ? [200, { version: l.version }] : [409, { distant: await actuel() }];
  }
  // Tout ou rien : le nom neuf, puis ses deux compteurs, qui n'avancent que s'il vient d'être créé.
  const compter = 'INSERT INTO compteurs (quoi, n) SELECT ?1, 1 WHERE changes() > 0 ON CONFLICT (quoi) DO UPDATE SET n = n + 1';
  const plafond = '(SELECT count(*) FROM compteurs WHERE (quoi = ?6 AND n >= ?7) OR (quoi = \'total\' AND n >= ?8)) = 0';
  const [cree] = await env.DB.batch([
    env.DB.prepare(`INSERT INTO noms (cle, nom, etat, version, epoque, vu) SELECT ?1, ?2, ?3, 1, ?4, ?5 WHERE ${plafond} ON CONFLICT (cle) DO NOTHING RETURNING version`)
      .bind(n.cle, n.nom, etat, c.epoque, jour, jour, NEUFS_PAR_JOUR, NOMS_EN_TOUT),
    env.DB.prepare(compter).bind(jour),
    env.DB.prepare(compter).bind('total'),
  ]);
  if (cree?.results.length) return [200, { version: 1 }];
  const deja = await actuel();
  return deja ? [409, { distant: deja }] : [429, { erreur: 'plein' }];
}

export default {
  async fetch(req: Request, env: Env): Promise<Response> {
    const origine = req.headers.get('Origin') ?? '';
    if (!env.ORIGINES.split(',').includes(origine)) return new Response('{"erreur":"origine"}', { status: 403 });
    const entetes = { 'Access-Control-Allow-Origin': origine, Vary: 'Origin', 'Cache-Control': 'no-store', 'Content-Type': 'application/json; charset=utf-8', 'X-Content-Type-Options': 'nosniff' };
    try {
      const [status, x] = await traiter(req, env);
      return new Response(JSON.stringify(x), { status, headers: entetes });
    } catch { return new Response('{"erreur":"panne"}', { status: 500, headers: entetes }); }
  },
};
