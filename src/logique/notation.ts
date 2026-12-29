const LETTRES: Record<string, string> = { N: 'C', B: 'F', R: 'T', Q: 'D', K: 'R' };
/** SAN anglais → notation française : Nxe5 → Cxe5, e8=Q → e8=D. Les roques ne changent pas. */
export const enFrancais = (san: string): string => (san.startsWith('O') ? san : san.replace(/[NBRQK]/g, (l) => LETTRES[l]!));

export const NOMS = { p: 'pion', n: 'cavalier', b: 'fou', r: 'tour', q: 'dame', k: 'roi' } as const;
export const taPiece = (p: keyof typeof NOMS): string => (p === 'r' || p === 'q' ? `ta ${NOMS[p]}` : `ton ${NOMS[p]}`);
export const unePiece = (p: keyof typeof NOMS): string => (p === 'r' || p === 'q' ? `une ${NOMS[p]}` : `un ${NOMS[p]}`);
