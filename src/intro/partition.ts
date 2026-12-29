/** Une partition décrit une intro au complet. Un autre opening = une autre partition. */
type V3 = [number, number, number];
export interface Partition {
  duree: number;
  /** Mot géant du début, puis titre de la fin. */
  lieu: string;
  titre: string;
  accroche: string;
  coups: { t: number; san: string; d?: number; impact?: boolean }[];
  textes: { t: number; fin: number; texte: string; grand?: boolean }[];
  /** Cases éclairées ; `faisceau` ajoute une colonne de lumière, `lien` relie les cases d'un trait. */
  lumieres: { t: number; fin: number; cases: string[]; faisceau?: boolean; lien?: boolean }[];
  /** Un plan dure jusqu'au suivant. La caméra glisse de `de` à `a`. */
  plans: { t: number; de: V3; a: V3; vise: V3; viseA?: V3; focale?: number }[];
  lampadaire: number;
  chute: { t: number; case: string };
  sons: { t: number; quoi: 'cloche' | 'impact' | 'montee' | 'souffle'; force?: number }[];
}

export const LONDON: Partition = {
  duree: 40,
  lieu: 'LONDON',
  titre: 'London System',
  accroche: 'Solide, puis brutal.',
  lampadaire: 1.1,
  coups: [
    { t: 6.2, san: 'd4', d: 0.6 }, { t: 7.1, san: 'd5', d: 0.5 }, { t: 8.1, san: 'Bf4', d: 0.7 },
    { t: 11.2, san: 'Nf6' }, { t: 11.75, san: 'e3' }, { t: 12.2, san: 'e6' }, { t: 12.65, san: 'Nf3' }, { t: 13.1, san: 'Bd6' },
    { t: 13.55, san: 'Bg3' }, { t: 14, san: 'Bxg3' }, { t: 14.4, san: 'hxg3' }, { t: 14.85, san: 'O-O' }, { t: 15.3, san: 'Bd3' },
    { t: 15.75, san: 'c5' }, { t: 16.3, san: 'c3', d: 0.55, impact: true },
    { t: 19.9, san: 'Nc6' }, { t: 20.3, san: 'Nbd2' }, { t: 20.7, san: 'b6' },
    { t: 24.1, san: 'Ne5', d: 0.75, impact: true }, { t: 26.3, san: 'Bb7' },
    { t: 27.5, san: 'Bxh7+', d: 0.45, impact: true }, { t: 28.5, san: 'Nxh7' }, { t: 29.25, san: 'Qh5', d: 0.45, impact: true },
    { t: 30.05, san: 'Re8' }, { t: 30.7, san: 'Qxf7+', d: 0.4, impact: true }, { t: 31.45, san: 'Kh8' },
    { t: 32.3, san: 'Ng6#', d: 0.8, impact: true },
  ],
  textes: [
    { t: 2.1, fin: 5.3, texte: 'LONDON', grand: true },
    { t: 8.6, fin: 11, texte: 'Deux coups, et le plan est déjà là.' },
    { t: 16.6, fin: 19.6, texte: 'Une pyramide. Rien ne la bouscule.' },
    { t: 21.4, fin: 23.8, texte: 'Une seule case à prendre.' },
    { t: 24.9, fin: 27, texte: 'Et tout bascule.' },
    { t: 33.5, fin: 35.6, texte: 'Mat.', grand: true },
  ],
  lumieres: [
    { t: 16.5, fin: 19.8, cases: ['c3', 'd4', 'e3'], lien: true },
    { t: 21.2, fin: 27.2, cases: ['e5'], faisceau: true },
    { t: 27.6, fin: 29.4, cases: ['h7'] },
    { t: 33, fin: 40, cases: ['h8'], faisceau: true },
  ],
  plans: [
    { t: 0, de: [-6.4, 1.1, 9.4], a: [-4.6, 1.5, 7.9], vise: [-1.5, 3.1, -6], viseA: [-1, 2.7, -6] },
    { t: 5.5, de: [-1.6, 1.5, 6.4], a: [-2.9, 2.3, 5.2], vise: [-0.4, 0.4, 0.6] },
    { t: 11, de: [5.8, 5.2, 6.6], a: [3.4, 6.6, 6.8], vise: [0, 0, 0] },
    { t: 16.2, de: [-2.4, 3.9, 5.2], a: [0.2, 3.4, 5], vise: [-0.4, 0.4, 0.9] },
    { t: 19.7, de: [3.8, 4.4, 3.8], a: [2.6, 2.2, 3], vise: [0.5, 0.2, -0.5] },
    { t: 23.8, de: [3.1, 1.3, 0.2], a: [2.4, 1, 0.8], vise: [0.5, 0.75, -0.5] },
    { t: 26.1, de: [1, 1.9, 2.2], a: [1.5, 1.35, 1], vise: [3, 0.5, -2.6] },
    { t: 28.95, de: [6.6, 2.3, 2.4], a: [5.9, 2.7, 1.2], vise: [2.5, 0.4, -2] },
    { t: 31.3, de: [4.9, 1.1, 0.4], a: [5.6, 1.5, -0.4], vise: [2.9, 0.7, -2.9] },
    { t: 33.15, de: [5.5, 3.1, -0.8], a: [4.8, 3.7, -1.2], vise: [2.5, 0.2, -3.2] },
    { t: 35.4, de: [6.6, 3.6, 7], a: [-1, 4.4, 9.8], vise: [0.6, 1.2, -1.5], viseA: [0, 2.6, -3] },
  ],
  chute: { t: 33.3, case: 'h8' },
  sons: [
    { t: 1.1, quoi: 'souffle' }, { t: 2.1, quoi: 'cloche' }, { t: 16.55, quoi: 'impact', force: 0.6 }, { t: 21.2, quoi: 'cloche', force: 0.4 },
    { t: 24.8, quoi: 'impact', force: 0.8 }, { t: 25, quoi: 'montee' }, { t: 27.9, quoi: 'impact' }, { t: 29.65, quoi: 'impact', force: 0.8 },
    { t: 31.05, quoi: 'impact', force: 0.9 }, { t: 33.05, quoi: 'impact', force: 1.2 }, { t: 33.6, quoi: 'cloche', force: 1.2 }, { t: 36, quoi: 'cloche', force: 0.7 },
  ],
};
