/** Écrit les situations et les leçons de chaque opening en JSON, pour outils/verifier.py et outils/verifier_chapitres.py.
 *  `node outils/exporter.ts caro-kann` : un seul opening, même s'il n'est pas encore branché dans l'app. */
import { existsSync, mkdirSync, readdirSync, writeFileSync } from 'node:fs';
import type { Chapitre, Situation } from '../src/contenu/types.ts';

const contenu = new URL('../src/contenu/', import.meta.url), cache = new URL('./.cache/', import.meta.url);
mkdirSync(cache, { recursive: true });
const demandes = process.argv.slice(2).filter((x) => !x.startsWith('-'));
const tous = readdirSync(contenu).filter((d) => existsSync(new URL(`${d}/situations.ts`, contenu)));
for (const id of demandes.length ? demandes : tous) {
  const { SITUATIONS } = await import(new URL(`${id}/situations.ts`, contenu).href) as { SITUATIONS: Situation[] };
  const m = await import(new URL(`${id}/chapitres.ts`, contenu).href) as Record<string, Chapitre[]>;
  const chapitres = Object.entries(m).find(([nom]) => nom.startsWith('CHAPITRES'))![1];
  writeFileSync(new URL(`${id}.json`, cache), JSON.stringify({ situations: SITUATIONS, chapitres }));
  console.log(`${id} : ${SITUATIONS.length} situations et ${chapitres.length} leçons exportées.`);
}
