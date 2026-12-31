import musique from './kings-gambit.m4a?url';
import type { Partition } from '../partition.ts';

/**
 * Le film du King's Gambit, avec les Blancs. 120 à la minute.
 * L'idée : tu donnes ton pion f, la colonne f s'ouvre, et ta tour y arrive par le roque. Elle prend en f4, l'autre tour la double, et c'est elle qui mate en f5.
 * C'est un pari (f4 et Bxf7+ perdent chacun environ 75 centipions, et un cavalier est donné) : le film le dit.
 * Le mat : la tour f5 donne échec par g5 ; la dame g3 garde g4, h4, g5 et g6 ; h6 est pris par son propre pion.
 */
export const KINGS_GAMBIT: Partition = {
  duree: 42,
  final: 39.6,
  lieu: { texte: 'KING’S GAMBIT', t: 3, fin: 5 },
  titre: 'King’s Gambit',
  accroche: 'Un pion donné, et ta tour arrive.',
  camp: 'w',
  decor: 'camp',
  aube: 0.3,
  musique,
  ambiance: { fond: 0x0c171b, cle: 0xffd3a2, contre: 0x8fc0c4, ville: 0xff8f3c },
  risques: ['f4', 'Bxf7+'],
  coups: [
    { t: 5.5, san: 'e4', d: 0.6, impact: true }, { t: 6.5, san: 'e5', d: 0.5 }, { t: 7.75, san: 'f4', d: 0.8, impact: true }, { t: 9.5, san: 'exf4', d: 0.5 },
    { t: 13.5, san: 'Nf3' }, { t: 14, san: 'g5' }, { t: 14.5, san: 'Bc4' }, { t: 15, san: 'g4', impact: true },
    { t: 17, san: 'O-O', d: 0.7, impact: true }, { t: 19.75, san: 'gxf3' }, { t: 20.5, san: 'Qxf3', d: 0.5, impact: true },
    { t: 24, san: 'Bh6' }, { t: 24.5, san: 'd4' }, { t: 25, san: 'd6' },
    { t: 25.75, san: 'Bxf7+', d: 0.6, impact: true }, { t: 26.75, san: 'Kxf7', d: 0.5 }, { t: 28, san: 'Bxf4', d: 0.5, impact: true },
    { t: 29.25, san: 'Kg6' }, { t: 29.75, san: 'Qg3+' }, { t: 30.25, san: 'Kh5' }, { t: 30.75, san: 'Qe3' }, { t: 31.25, san: 'Bxf4' },
    { t: 31.75, san: 'Rxf4', d: 0.45, impact: true }, { t: 33.5, san: 'Nf6' }, { t: 34, san: 'Nc3' }, { t: 34.5, san: 'Nbd7' }, { t: 35, san: 'Raf1', d: 0.45, impact: true },
    { t: 36.25, san: 'h6' }, { t: 36.75, san: 'Qg3' }, { t: 37.25, san: 'b6' }, { t: 38.25, san: 'Rf5#', d: 0.6, impact: true },
  ],
  chute: { t: 39.35, d: 0.7, case: 'h5', vers: [0, 1] },
  textes: [
    { t: 0.8, fin: 2.9, texte: 'Avec les Blancs, tu fais un pari.' },
    { t: 5.6, fin: 7.3, texte: 'Tu pousses e4, il pousse e5.' },
    { t: 7.85, fin: 9.45, texte: 'Et là, f4 : tu donnes ton pion !' },
    { t: 9.6, fin: 11.6, texte: 'Il le prend : la *colonne\u00a0f* va s’ouvrir.' },
    { t: 11.65, fin: 13.4, texte: 'C’est risqué : il a un pion de plus.' },
    { t: 15.05, fin: 17, texte: 'Son pion attaque ton cavalier. Tant pis.' },
    { t: 17.15, fin: 19.5, texte: 'Le roque amène ta tour sur la *colonne\u00a0f*.' },
    { t: 19.85, fin: 21.7, texte: 'Il prend le cavalier, ta dame reprend.' },
    { t: 21.75, fin: 23.9, texte: 'Pion et cavalier donnés : le pari est gros.' },
    { t: 25.8, fin: 27.98, texte: 'Un fou aussi ! Son roi sort sur la *colonne\u00a0f*.' },
    { t: 28, fin: 29.8, texte: 'Fou, dame, tour : alignés face à lui.' },
    { t: 30, fin: 31.4, texte: 'Il s’enfuit jusqu’en h5.' },
    { t: 31.85, fin: 33.8, texte: 'Ta tour prend en f4, par la *colonne\u00a0f*.' },
    { t: 35.1, fin: 36.9, texte: 'Tes deux tours sur la *colonne\u00a0f*.' },
    { t: 37, fin: 38.35, texte: 'Ta dame ferme la colonne g.' },
    { t: 38.4, fin: 39.45, texte: 'Mat.', grand: true },
  ],
  rayons: [
    { t: 17.35, fin: 19.4, de: 'f1', a: 'f3' },
    { t: 20.9, fin: 23.4, de: 'f1', a: 'f3' }, { t: 21.3, fin: 23.4, de: 'f3', a: 'f4' },
    { t: 28.35, fin: 29.2, de: 'f1', a: 'f3' }, { t: 28.35, fin: 29.2, de: 'f3', a: 'f4' },
    { t: 32.1, fin: 33.4, de: 'f4', a: 'f7' },
    { t: 35.25, fin: 36.8, de: 'f1', a: 'f4' }, { t: 35.65, fin: 36.8, de: 'f4', a: 'f6' },
    { t: 37, fin: 38.2, de: 'g3', a: 'g6' },
    { t: 38.4, fin: 39.5, de: 'f1', a: 'f5' }, { t: 38.4, fin: 39.5, de: 'f5', a: 'h5' },
  ],
  lumieres: [
    { t: 9.7, fin: 11.7, cases: ['f1', 'f2', 'f3'], nuit: 0.68 },
    { t: 15.1, fin: 16.3, cases: ['f3'], nuit: 0.5 },
    { t: 17.25, fin: 19.5, cases: [], nuit: 0.7 },
    { t: 20.8, fin: 23.5, cases: [], nuit: 0.66 },
    { t: 26.9, fin: 27.8, cases: ['f7'], nuit: 0.6 },
    { t: 28.25, fin: 29.2, cases: ['f7'], nuit: 0.62 },
    { t: 32, fin: 33.5, cases: [], nuit: 0.66 },
    { t: 35.15, fin: 36.9, cases: [], nuit: 0.7 },
    { t: 36.95, fin: 38.2, cases: ['f5'], nuit: 0.62 },
    { t: 38.35, fin: 39.5, cases: ['h5'], nuit: 0.6 },
  ],
  ralentis: [{ t: 7, fin: 7.7, vitesse: 0.4 }, { t: 25.2, fin: 25.7, vitesse: 0.45 }, { t: 37.7, fin: 38.7, vitesse: 0.4 }],
  plans: [
    // La tour h1, le pion f2, le roi noir ; puis le nom devant le camp.
    { t: 0, de: [5.6, 1.5, 5.7], a: [5.4, 1.45, 5.5], vise: { case: 'h1', h: 0.85 }, focale: 19, flou: 1.6 },
    { t: 1, de: [2.9, 1.05, 0.1], a: [2.7, 1, 0], vise: { case: 'f2', h: 0.7 }, focale: 20, flou: 1.6 },
    { t: 2, de: [2.2, 1.8, 0.7], a: [1.9, 1.85, 0.4], vise: { case: 'e8', h: 1.7 }, focale: 18, flou: 1.6 },
    { t: 3, de: [0.5, 2, 9.8], a: [0.1, 2.1, 8.6], vise: [0, 2, -4], net: [0, 2, -8.5], netA: [0, 2, -8.5], focale: 34, flou: 0.8, allure: 'freine' },
    // e4, e5, f4, exf4 : la colonne se vide.
    { t: 5, de: [-2.9, 2.4, 3], a: [-2.5, 2.2, 2.6], vise: [0.5, 0.4, 0.4], focale: 38, flou: 0.8 },
    { t: 6.75, de: [4.6, 2.5, -1.3], a: [4.1, 2.1, -0.9], vise: { piece: 'f2', h: 0.6 }, focale: 36, flou: 0.9 },
    { t: 8, de: [4.6, 3.4, 2.6], a: [4.3, 3.2, 2.2], vise: [1.1, 0.3, 0.4], focale: 38, flou: 0.6 },
    { t: 9.75, de: [-1.4, 6.2, 5.6], a: [-0.8, 6, 5.2], vise: [1.3, 0, 1.4], focale: 40, flou: 0.3, allure: 'doux' },
    { t: 11.75, de: [-4.4, 4.6, 4.6], a: [-4, 4.4, 4.2], vise: [0.6, 0.3, 0.2], focale: 42, flou: 0.5 },
    // Le cavalier, le fou, les pions noirs qui avancent.
    { t: 13.25, de: [5.6, 4.6, 4.4], a: [5.2, 4.4, 4], vise: [1, 0.3, 0.4], focale: 44, flou: 0.5 },
    { t: 14.75, de: [-1.3, 3.6, 3.9], a: [-1, 3.4, 3.5], vise: [1.9, 0.4, 0.8], focale: 40, flou: 0.6 },
    { t: 16.25, de: [5.8, 4.2, 7.2], a: [5.4, 4, 6.8], vise: [1.9, 0.4, 2.8], focale: 38, flou: 0.5, allure: 'freine' },
    { t: 17.5, de: [-1.6, 5.6, 5.2], a: [-1, 5.4, 4.9], vise: [1.8, 0, 1.6], focale: 40, flou: 0.4, allure: 'doux' },
    { t: 19.5, de: [-2.4, 3.6, 4], a: [-2.1, 3.4, 3.6], vise: [1.4, 0.4, 1.4], focale: 40, flou: 0.6 },
    { t: 20.75, de: [-2.2, 5.4, 4.8], a: [-1.4, 5.4, 4.8], vise: [1.7, 0, 1.4], focale: 42, flou: 0.4, allure: 'doux' },
    { t: 23.5, de: [5.6, 5.2, 4.6], a: [5.2, 5, 4.2], vise: [0.8, 0.3, -0.4], focale: 46, flou: 0.4 },
    // Le fou en f7, le roi sur la colonne, l'autre fou en f4.
    { t: 25.25, de: [4.8, 3.6, 0.4], a: [4.4, 3.4, 0], vise: { case: 'f7', h: 0.95 }, focale: 46, flou: 0.7 },
    { t: 27.25, de: [-2.4, 5, 3.6], a: [-2, 4.8, 3.2], vise: [1.2, 0.3, 0], focale: 44, flou: 0.4 },
    { t: 28.5, de: [-2.6, 6.2, 4.8], a: [-2.2, 6.1, 4.4], vise: [1.8, 0, 0.4], focale: 48, flou: 0.3, allure: 'doux' },
    { t: 29.75, de: [-1.2, 5.6, 4.6], a: [-0.8, 5.4, 4.2], vise: [2, 0.3, 0.4], focale: 44, flou: 0.4 },
    { t: 31, de: [0.5, 5, 5.6], a: [0.7, 4.8, 5.2], vise: [1.7, 0.4, 0.4], focale: 42, flou: 0.5 },
    { t: 32, de: [5.2, 5.8, 3.6], a: [4.7, 5.6, 3.1], vise: [1.6, 0, -0.7], focale: 42, flou: 0.3, allure: 'doux' },
    // Tout le monde sort, les tours se doublent.
    { t: 33.25, de: [5.4, 5.8, 5], a: [5, 5.6, 4.6], vise: [0.4, 0.2, -0.2], focale: 48, flou: 0.4 },
    { t: 34.75, de: [4.1, 6.6, 5.9], a: [3.7, 6.4, 5.4], vise: [1.6, 0, 1.3], focale: 46, flou: 0.4, allure: 'doux' },
    { t: 36.5, de: [-0.6, 5.8, 4.8], a: [-0.2, 5.6, 4.4], vise: [2.2, 0.2, 0], focale: 42, flou: 0.4, allure: 'doux' },
    { t: 37.75, de: [6.7, 4, 2.3], a: [6.2, 3.8, 1.7], vise: [2.4, 0.7, 0.1], focale: 42, flou: 0.4, allure: 'freine' },
    { t: 39.5, de: [4.8, 3.5, 4], a: [0.4, 3.6, 10.6], vise: [2.4, 0.5, 0], viseA: [-0.6, 4.2, -8], net: { case: 'h5', h: 0.3 }, focale: 38, flou: 0.7, allure: 'doux' },
  ],
};
