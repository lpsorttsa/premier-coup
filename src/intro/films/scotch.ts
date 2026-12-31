import musique from './scotch.m4a?url';
import type { Partition } from '../partition.ts';

/**
 * Le film de la Scotch, avec les Blancs. 120 à la minute, chaque temps coupé en trois comme une gigue.
 * L'idée : d4 tout de suite, le centre s'ouvre, les pièces sortent vite. Tout passe par d4 : le pion y frappe, le cavalier s'y pose, la dame y est donnée.
 */
export const SCOTCH: Partition = {
  duree: 42,
  final: 38.75,
  lieu: { texte: 'SCOTCH', t: 3.5, fin: 5.5 },
  titre: 'Scotch Game',
  accroche: 'd4 tout de suite, et le centre s’ouvre.',
  camp: 'w',
  decor: 'ecosse',
  aube: 0.3,
  musique,
  ambiance: { fond: 0x1d0f20, cle: 0xffc9a0, contre: 0xd2a6e6, ville: 0xff9a50 },
  coups: [
    { t: 6, san: 'e4', d: 0.6, impact: true }, { t: 7, san: 'e5', d: 0.5 }, { t: 7.75, san: 'Nf3', d: 0.5 }, { t: 8.5, san: 'Nc6', d: 0.5 },
    { t: 10, san: 'd4', d: 0.8, impact: true },
    { t: 12.75, san: 'exd4', d: 0.4 }, { t: 13.75, san: 'Nxd4', d: 0.7, impact: true },
    { t: 19.5, san: 'Nge7', d: 0.4 }, { t: 20, san: 'Nc3', d: 0.4 }, { t: 20.5, san: 'g6', d: 0.3 }, { t: 21, san: 'Bg5', d: 0.45, impact: true }, { t: 21.5, san: 'Bg7', d: 0.3 },
    { t: 22.5, san: 'Nd5', d: 0.6, impact: true },
    { t: 25.75, san: 'Bxd4', d: 0.5, impact: true }, { t: 26.75, san: 'Qxd4', d: 0.5, impact: true },
    { t: 29.75, san: 'Nxd4', d: 0.7, impact: true },
    { t: 32, san: 'Nf6+', d: 0.9, saut: 1.4, impact: true }, { t: 33, san: 'Kf8', d: 0.4 },
    { t: 36, san: 'Bh6#', d: 0.8, impact: true },
  ],
  chute: { t: 37.35, d: 1.05, case: 'f8', vers: -1 },
  textes: [
    { t: 0.6, fin: 3.4, texte: 'Avec les Blancs, ouvre le centre tout de suite.' },
    { t: 6, fin: 7.6, texte: 'Tu joues e4, il répond e5.' },
    { t: 10.25, fin: 12.4, texte: '*d4* tout de suite ! Tu frappes le centre.' },
    { t: 14, fin: 16, texte: 'Il prend. Ton cavalier reprend en *d4*.' },
    { t: 16.5, fin: 19.25, texte: 'Le centre est ouvert : tes pièces ont la voie libre.' },
    { t: 20, fin: 22, texte: 'Un cavalier, un fou : ça sort vite.' },
    { t: 22.75, fin: 25.2, texte: 'Deux cavaliers en plein centre : *d4* et d5.' },
    { t: 27, fin: 29.1, texte: 'Ta dame reprend en *d4* et vise sa tour.' },
    { t: 30, fin: 31.75, texte: 'Il prend ta dame ? C’est le piège.' },
    { t: 33.25, fin: 35.1, texte: 'Ton cavalier ferme les deux côtés.' },
    { t: 37.35, fin: 38.65, texte: 'Mat.', grand: true },
  ],
  rayons: [
    { t: 10.25, fin: 12.3, de: 'd4', a: 'e5' },
    { t: 14, fin: 16, de: 'd4', a: ['b5', 'c6', 'e6', 'f5'] },
    { t: 16.5, fin: 19.2, de: 'c1', a: 'h6' }, { t: 17, fin: 19.2, de: 'f1', a: 'a6' }, { t: 17.5, fin: 19.2, de: 'd1', a: 'd4' },
    { t: 22.75, fin: 25.2, de: 'd5', a: ['c7', 'e7', 'f6'] }, { t: 23.25, fin: 25.2, de: 'd4', a: ['b5', 'c6', 'e6', 'f5'] },
    { t: 27, fin: 29, de: 'd4', a: 'h8' },
    { t: 33.25, fin: 35.1, de: 'f6', a: ['e8', 'g8'] },
    { t: 36.3, fin: 37.3, de: 'h6', a: 'f8' },
  ],
  lumieres: [
    { t: 10.2, fin: 12.4, cases: [], nuit: 0.6 },
    { t: 13.9, fin: 16.1, cases: [], nuit: 0.65 },
    { t: 16.3, fin: 19.3, cases: [], nuit: 0.72 },
    { t: 22.7, fin: 25.3, cases: [], nuit: 0.7 },
    { t: 26.9, fin: 29.1, cases: [], nuit: 0.65 },
    { t: 29.9, fin: 31.6, cases: ['d4'], nuit: 0.7 },
    { t: 33.1, fin: 35.2, cases: [], nuit: 0.65 },
    { t: 35.9, fin: 38.6, cases: ['f8'], nuit: 0.6 },
  ],
  ralentis: [{ t: 9.2, fin: 9.9, vitesse: 0.45 }, { t: 29.8, fin: 31, vitesse: 0.4 }, { t: 35, fin: 35.9, vitesse: 0.35 }, { t: 36, fin: 37.3, vitesse: 0.5 }],
  plans: [
    // Le pion d, le cavalier, le fou, puis le nom devant le château.
    { t: 0, de: [0.9, 0.85, 5.3], a: [0.5, 0.8, 5], vise: { case: 'd2', h: 0.75 }, focale: 17, flou: 1.6 },
    { t: 1.25, de: [4.9, 1.75, 1.3], a: [4.6, 1.7, 1.05], vise: { case: 'g1', h: 1.15 }, focale: 19, flou: 1.6 },
    { t: 2.5, de: [-0.5, 1.45, 5.6], a: [-0.9, 1.5, 5.4], vise: { case: 'c1', h: 1.32 }, focale: 17, flou: 1.6 },
    { t: 3.5, de: [-0.4, 1, 9.8], a: [0.2, 1.15, 8.6], vise: [0, 3, -4], net: { case: 'd1', h: 1 }, netA: [0, 2, -5.6], focale: 34, flou: 0.8, allure: 'freine' },
    // e4, e5, Cf3, Cc6 : quatre coups, vite.
    { t: 5.5, de: [-1.85, 2.55, -1.73], a: [-1.4, 1.61, -1.18], vise: { piece: 'e2', h: 0.65 }, focale: 36, flou: 0.9 },
    { t: 6.5, de: [3.97, 2.03, 2.13], a: [3.3, 1.5, 1.6], vise: [0.5, 0.5, 0], focale: 36, flou: 0.8 },
    { t: 7.25, de: [4.07, 2.41, -0.2], a: [3.96, 2.05, -0.29], vise: { piece: 'g1', h: 0.9 }, focale: 40, flou: 0.8 },
    { t: 8, de: [-4.4, 2.2, 1.7], a: [-4, 2, 1.4], vise: { case: 'c6', h: 0.7 }, focale: 38, flou: 0.7 },
    // d4 !
    { t: 9, de: [-2.74, 2.31, -1.31], a: [-2.07, 1.58, -1.4], vise: { piece: 'd2', h: 0.65 }, focale: 38, flou: 1, allure: 'freine' },
    { t: 10.25, de: [-3.4, 4, 2.2], a: [-2.8, 3.9, 1.8], vise: [0, 0.1, 0], net: { case: 'd4', h: 0.4 }, focale: 34, flou: 0.5 },
    { t: 12.25, de: [2.8, 1.6, -0.9], a: [2.5, 1.45, -0.7], vise: [-0.3, 0.5, 0.3], focale: 36, flou: 0.8 },
    { t: 13.25, de: [-3.75, 2.14, 1.96], a: [-3.41, 1.97, 1.62], vise: { case: 'd4', h: 0.8 }, focale: 38, flou: 0.9, allure: 'freine' },
    { t: 14, de: [-1.6, 5.4, 3.6], a: [-0.9, 5.2, 3.2], vise: [-0.5, 0, -0.5], net: { case: 'd4', h: 0.5 }, focale: 42, flou: 0.4, allure: 'doux' },
    // La voie libre.
    { t: 16.25, de: [1.5, 7, 6.4], a: [0.3, 7, 5.6], vise: [0, 0, 0.7], focale: 50, flou: 0.3, allure: 'doux' },
    // Ça sort.
    { t: 19.25, de: [-5.08, 2.49, -1.19], a: [-4.64, 2.28, -0.85], vise: { case: 'c3', h: 0.8 }, focale: 42, flou: 0.6 },
    { t: 20.25, de: [5.97, 2.43, 2.52], a: [5.64, 2.23, 2.08], vise: { case: 'g5', h: 0.7 }, focale: 42, flou: 0.7 },
    { t: 21.75, de: [-3.97, 2.45, 2.19], a: [-3.64, 2.25, 1.74], vise: { case: 'd5', h: 0.8 }, focale: 40, flou: 0.8, allure: 'freine' },
    { t: 22.75, de: [-3.2, 5.6, 2.6], a: [-2.3, 5.6, 2.8], vise: [-0.4, 0, -0.8], focale: 44, flou: 0.4, allure: 'doux' },
    // La bagarre en d4.
    { t: 25.25, de: [-2.7, 3.1, 2.8], a: [-2.5, 2.9, 2.6], vise: [-0.2, 0.7, 0], focale: 38, flou: 0.8 },
    { t: 26.25, de: [-4.42, 2.4, 1.28], a: [-4.08, 2.27, 1.06], vise: { case: 'd4', h: 0.9 }, focale: 40, flou: 0.8 },
    { t: 27, de: [-3.4, 4.6, 2.6], a: [-2.6, 4.4, 2.6], vise: [1.1, 0.25, -1.1], net: { case: 'e5', h: 0.6 }, netA: { case: 'h8', h: 0.7 }, focale: 44, flou: 0.4, allure: 'doux' },
    { t: 29.25, de: [2.75, 2.36, 2.63], a: [2.41, 2.19, 2.29], vise: { case: 'd4', h: 0.9 }, focale: 38, flou: 0.8 },
    { t: 30.25, de: [-0.8, 4.4, 3.8], a: [-0.7, 3.7, 3.3], vise: { case: 'd4', h: 0.4 }, focale: 34, flou: 0.7, allure: 'doux' },
    // Le filet.
    { t: 31.25, de: [-3.36, 3.05, 0.76], a: [-3.2, 2.81, 0.4], vise: { piece: 'b1', h: 0.9 }, focale: 44, flou: 0.8 },
    { t: 32.5, de: [3.8, 4.4, 0.9], a: [3.2, 4.4, 0.5], vise: [1.5, 0.2, -2.6], focale: 36, flou: 0.5, allure: 'doux' },
    { t: 35.25, de: [5.97, 2.26, 1.07], a: [5.4, 1.88, 0.63], vise: { piece: 'c1', h: 0.8 }, focale: 40, flou: 0.8 },
    { t: 36.25, de: [4.2, 3.7, 1.8], a: [4, 3.3, 1.4], vise: [2.2, 0.8, -2.6], net: { case: 'f8', h: 1.4 }, netA: { case: 'g7', h: 0.8 }, focale: 38, flou: 0.4, allure: 'freine' },
    // On s'éloigne vers le château.
    { t: 38, de: [4.2, 2.6, 2.4], a: [-0.6, 3.6, 10.6], vise: [1.5, 0.6, -3], viseA: [-1.6, 4.5, -8], net: { case: 'f8', h: 0.3 }, focale: 39, flou: 0.7, allure: 'doux' },
  ],
};
