/** Écrit les situations en JSON pour outils/verifier.py. */
import { mkdirSync, writeFileSync } from 'node:fs';
import { SITUATIONS } from '../src/contenu/london/situations.ts';

const dossier = new URL('./.cache/', import.meta.url);
mkdirSync(dossier, { recursive: true });
writeFileSync(new URL('situations.json', dossier), JSON.stringify(SITUATIONS));
console.log(`${SITUATIONS.length} situations exportées.`);
