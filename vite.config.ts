import { readFileSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { join, relative } from 'node:path';
import { defineConfig, type Plugin } from 'vite';
import { ecrireSw, nommerEssai } from './outils/sw.ts';

/** Après le build, liste tout le dossier de sortie et écrit sw.js. Lien d'essai : `PC_NOM=essai-premier-coup npm run build`. */
function horsLigne(): Plugin {
  let sortie = 'dist';
  return {
    name: 'hors-ligne',
    apply: 'build',
    configResolved(c) { sortie = c.build.outDir; },
    closeBundle() {
      const nom = process.env.PC_NOM, manifeste = join(sortie, 'manifest.webmanifest');
      if (nom) writeFileSync(manifeste, nommerEssai(readFileSync(manifeste, 'utf8'), nom));
      const tout = (d: string): string[] => readdirSync(d).flatMap((n) => (statSync(join(d, n)).isDirectory() ? tout(join(d, n)) : join(d, n)));
      const fichiers = Object.fromEntries(tout(sortie).filter((f) => !f.endsWith('.DS_Store')).map((f) => [relative(sortie, f).replaceAll('\\', '/'), readFileSync(f)]));
      writeFileSync(join(sortie, 'sw.js'), ecrireSw(fichiers, nom));
    },
  };
}

// base relative : l'app marche aussi dans un sous-dossier.
export default defineConfig({ base: './', build: { target: 'es2022', chunkSizeWarningLimit: 700 }, plugins: [horsLigne()] });
