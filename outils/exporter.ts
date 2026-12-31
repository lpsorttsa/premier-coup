/** Écrit les situations et les leçons en JSON pour outils/verifier.py et outils/verifier_chapitres.py. */
import { mkdirSync, writeFileSync } from 'node:fs';
import { CHAPITRES_LONDON } from '../src/contenu/london/chapitres.ts';
import { SITUATIONS } from '../src/contenu/london/situations.ts';

const dossier = new URL('./.cache/', import.meta.url);
mkdirSync(dossier, { recursive: true });
writeFileSync(new URL('situations.json', dossier), JSON.stringify(SITUATIONS));
writeFileSync(new URL('chapitres.json', dossier), JSON.stringify(CHAPITRES_LONDON));
console.log(`${SITUATIONS.length} situations et ${CHAPITRES_LONDON.length} leçons exportées.`);
