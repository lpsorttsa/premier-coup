export interface Piece { id: number; type: string; case: string }

/** Lit la partie « pièces » d'une FEN : [{ type: 'wk', case: 'e1' }, …]. */
export function piecesDe(fen: string): Omit<Piece, 'id'>[] {
  const pieces: Omit<Piece, 'id'>[] = [];
  fen.split(' ')[0]!.split('/').forEach((rangee, i) => {
    let col = 0;
    for (const c of rangee) {
      if (/\d/.test(c)) { col += Number(c); continue; }
      pieces.push({ type: (c === c.toUpperCase() ? 'w' : 'b') + c.toLowerCase(), case: 'abcdefgh'[col]! + (8 - i) });
      col++;
    }
  });
  return pieces;
}

export const colonne = (c: string): number => c.charCodeAt(0) - 97;
export const rangee = (c: string): number => 8 - Number(c[1]);
/** Où dessiner une case : colonne et rangée à l'écran, à partir du coin en haut à gauche. */
export const vue = (c: string, retourne = false): [number, number] => (retourne ? [7 - colonne(c), 7 - rangee(c)] : [colonne(c), rangee(c)]);
export const caseEn = (x: number, y: number, retourne = false): string => (retourne ? 'hgfedcba'[x]! + (y + 1) : 'abcdefgh'[x]! + (8 - y));
const distance = (a: string, b: string) => Math.hypot(colonne(a) - colonne(b), rangee(a) - rangee(b));

/** Garde l'identité de chaque pièce d'une position à l'autre, pour qu'elle glisse au lieu de sauter. */
export function associer(avant: Piece[], apres: Omit<Piece, 'id'>[]): Piece[] {
  const libres = new Map(avant.map((p) => [p.id, p]));
  let prochain = avant.reduce((m, p) => Math.max(m, p.id), 0) + 1;
  const sortie: Piece[] = [];
  const restantes: Omit<Piece, 'id'>[] = [];
  for (const p of apres) {
    const meme = [...libres.values()].find((x) => x.type === p.type && x.case === p.case);
    if (meme) { libres.delete(meme.id); sortie.push(meme); } else restantes.push(p);
  }
  for (const p of restantes) {
    const proche = [...libres.values()].filter((x) => x.type === p.type).sort((a, b) => distance(a.case, p.case) - distance(b.case, p.case))[0];
    if (proche) libres.delete(proche.id);
    sortie.push({ ...p, id: proche?.id ?? prochain++ });
  }
  // Ordre stable : le navigateur ne déplace pas les éléments, il les anime.
  return sortie.sort((a, b) => a.id - b.id);
}
