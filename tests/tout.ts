import { readFileSync } from 'node:fs';
import process from 'node:process';
import { CONTENUS } from '../src/contenu/index.ts';
import type { Chapitre, Situation, Verdicts } from '../src/contenu/types.ts';

/** Chaque opening prêt, avec ses verdicts déjà lus : l'app, elle, les charge à part. */
const json = (f: string) => JSON.parse(readFileSync(new URL(f, import.meta.url), 'utf8'));
/** `OUVERTURE=italian npx vitest run tests/contenu.test.ts` : une ouverture en chantier, pas encore branchée dans l'app. */
const chantier = process.env.OUVERTURE;
async function enChantier(id: string): Promise<[string, { chapitres: Chapitre[]; situations: Situation[] }][]> {
  const lire = (f: string) => import(/* @vite-ignore */ new URL(`../src/contenu/${id}/${f}.ts`, import.meta.url).href) as Promise<Record<string, unknown>>;
  const chapitres = Object.entries(await lire('chapitres')).find(([n]) => n.startsWith('CHAPITRES'))![1] as Chapitre[];
  return [[id, { chapitres, situations: (await lire('situations')).SITUATIONS as Situation[] }]];
}
export const TOUT = (chantier ? await enChantier(chantier) : Object.entries(CONTENUS)).map(([id, { chapitres, situations }]) => ({
  id, chapitres, situations,
  verdicts: json(`../src/contenu/${id}/verdicts.json`) as Verdicts,
  /** « position coup » → ce que le coup perd contre le meilleur. */
  juges: json(`./juges/${id}.json`) as Record<string, number>,
}));
