import { expect, test } from 'vitest';
import { juger } from '../src/logique/juger.ts';
import { TOUT } from './tout.ts';

// Chaque coup possible de chaque position (environ 25 000) : ce que l'app en dit doit être vrai.
test.each(TOUT)('$id : le texte de tous les coups', { timeout: 60_000 }, ({ situations, verdicts }) => {
  const fautes: string[] = [];
  for (const s of situations) for (const [u, k] of Object.entries(verdicts[s.id]!.coups)) {
    const r = juger(s, verdicts, u), m = verdicts[s.id]!.meilleur, dit = `${s.id} ${u} ${m}→${k.cp} ${r.texte}`;
    if (r.texte.length <= 10 || /\b[NBQK]x?[a-h][1-8]|undefined/.test(r.texte)) fautes.push(`texte vide ou anglais : ${dit}`);
    if (r.reussi !== (r.v === 'idee' || r.v === 'bon')) fautes.push(`mal compté : ${dit}`);
    if (/tu perds (ton fou|ton cavalier|ta tour|ta dame)\./.test(r.texte) && m - k.cp < 150) fautes.push(`une pièce annoncée perdue ne coûte presque rien : ${dit}`);
    if (k.cp >= 30 && r.texte.includes('avantage disparaît')) fautes.push(`un avantage qui reste est dit disparu : ${dit}`);
    if (m <= -60 && /prennent l’avantage/.test(r.texte)) fautes.push(`l’adversaire avait déjà l’avantage : ${dit}`);
  }
  expect(fautes).toEqual([]);
});
