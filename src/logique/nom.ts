/** Un nom d'utilisateur, et sa clé : « Élise », « elise » et « ÉLISE » sont la même personne. Sert à l'app et au service. */
export const MIN = 2, MAX = 20;

const LETTRES: Record<string, string> = { œ: 'oe', æ: 'ae', ß: 'ss', ø: 'o', ł: 'l', đ: 'd' };

export type Nom = { ok: true; nom: string; cle: string } | { ok: false; raison: string };

export function lireNom(texte: string): Nom {
  if (texte.length > 200) return { ok: false, raison: `${MAX} caractères au plus.` };
  const nom = texte.normalize('NFKC').trim().replace(/\s+/g, ' ');
  if (nom.includes('@')) return { ok: false, raison: 'Pas de courriel ici : un surnom suffit.' };
  if ([...nom].length > MAX) return { ok: false, raison: `${MAX} caractères au plus.` };
  const cle = nom.toLowerCase().replace(/[œæßøłđ]/g, (c) => LETTRES[c]!).normalize('NFKD').replace(/\p{M}/gu, '').replace(/[ '’._-]/g, '');
  if (/[^a-z0-9]/.test(cle)) return { ok: false, raison: 'Seulement des lettres et des chiffres.' };
  if (cle.length < MIN) return { ok: false, raison: `Au moins ${MIN} lettres ou chiffres.` };
  return { ok: true, nom, cle };
}
