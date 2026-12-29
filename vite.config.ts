import { readFileSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { join, relative } from 'node:path';
import { defineConfig, type Plugin } from 'vite';
import { ecrireSw } from './outils/sw.ts';

/** Après le build, liste tout le dossier de sortie et écrit sw.js. */
function horsLigne(): Plugin {
  let sortie = 'dist';
  return {
    name: 'hors-ligne',
    apply: 'build',
    configResolved(c) { sortie = c.build.outDir; },
    closeBundle() {
      const tout = (d: string): string[] => readdirSync(d).flatMap((n) => (statSync(join(d, n)).isDirectory() ? tout(join(d, n)) : join(d, n)));
      const fichiers = Object.fromEntries(tout(sortie).filter((f) => !f.endsWith('.DS_Store')).map((f) => [relative(sortie, f).replaceAll('\\', '/'), readFileSync(f)]));
      writeFileSync(join(sortie, 'sw.js'), ecrireSw(fichiers));
    },
  };
}

// base relative : l'app marche aussi dans un sous-dossier.
export default defineConfig({ base: './', build: { target: 'es2022', chunkSizeWarningLimit: 700 }, plugins: [horsLigne()] });
