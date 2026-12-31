import musique from './dutch.m4a?url';
import type { Partition } from '../partition.ts';

/**
 * Le film de la Dutch, vu du côté des Noirs. 120 à la minute.
 * L'idée : le pion f5 garde e4 ; ton cavalier s'y pose, ton fou b7 y reprend ; puis tout va vers son roi.
 * La fin : son cavalier g3 garde h1, alors ta dame s'y donne ; il doit la prendre, et ta tour descend de h6 à h1. Mat.
 */
export const DUTCH: Partition = {
  duree: 42,
  final: 39.75,
  lieu: { texte: 'DUTCH', t: 3.5, fin: 5.5 },
  titre: 'Dutch Defense',
  accroche: 'Prends e4, puis vise son roi.',
  camp: 'b',
  decor: 'polder',
  aube: 0.3,
  musique,
  ambiance: { fond: 0x2a2436, cle: 0xffdcb4, contre: 0xd9c6ea, ville: 0xffc48e },
  coups: [
    { t: 6, san: 'd4', d: 0.6, impact: true }, { t: 7, san: 'f5', d: 0.6, impact: true }, { t: 9, san: 'Nf3' }, { t: 9.5, san: 'Nf6' },
    { t: 11.5, san: 'e3' }, { t: 12, san: 'e6' }, { t: 12.5, san: 'Bd3' }, { t: 13, san: 'b6' }, { t: 13.5, san: 'O-O' }, { t: 14.25, san: 'Bb7', d: 0.5, impact: true },
    { t: 16.25, san: 'Nbd2' }, { t: 16.75, san: 'Bd6' }, { t: 17.25, san: 'c4' }, { t: 17.75, san: 'a5' }, { t: 18.25, san: 'b3' }, { t: 18.75, san: 'Na6' }, { t: 19.25, san: 'Qe2' },
    { t: 20.25, san: 'Ne4', d: 0.7, impact: true }, { t: 22.5, san: 'Bb2' }, { t: 23, san: 'Qf6' },
    { t: 23.75, san: 'Ne5' }, { t: 24.75, san: 'Bxe5' }, { t: 25.75, san: 'Bxe4' },
    { t: 27, san: 'Bxh2+', d: 0.6, impact: true }, { t: 28, san: 'Kxh2' }, { t: 28.75, san: 'Qh4+', d: 0.5, impact: true }, { t: 29.5, san: 'Kg1' }, { t: 30.25, san: 'Bxe4', d: 0.6, impact: true },
    { t: 31.75, san: 'Rfd1' }, { t: 32.25, san: 'O-O' }, { t: 32.75, san: 'a3' }, { t: 33.25, san: 'Rf6' }, { t: 33.75, san: 'Nf1' }, { t: 34.25, san: 'Rh6', impact: true },
    { t: 35.25, san: 'Ng3' }, { t: 36.25, san: 'Qh2+' }, { t: 36.75, san: 'Kf1' }, { t: 37.5, san: 'Qh1+', impact: true }, { t: 38, san: 'Nxh1' }, { t: 38.75, san: 'Rxh1#', d: 0.55, impact: true },
  ],
  chute: { t: 39.5, d: 0.6, case: 'f1', vers: [0.95, 0.31] },
  textes: [
    { t: 0.7, fin: 3.3, texte: 'Avec les Noirs, contre d4, tu vises une case : *e4*.' },
    { t: 5.6, fin: 6.75, texte: 'Les Blancs jouent d4.' },
    { t: 7.1, fin: 9.2, texte: 'Tu réponds f5 : ton pion garde *e4*.' },
    { t: 9.6, fin: 11.4, texte: 'Ton cavalier garde *e4* aussi.' },
    { t: 14.35, fin: 16.1, texte: 'Ton fou, en b7, vise *e4* de loin.' },
    { t: 16.3, fin: 18.8, texte: 'Chacun sort ses autres pièces.' },
    { t: 20.35, fin: 21.7, texte: 'Ton cavalier se pose en *e4*.' },
    { t: 21.7, fin: 23.4, texte: 'Ton pion et ton fou le soutiennent.' },
    { t: 24.1, fin: 25.75, texte: 'Ton fou prend son cavalier en e5.' },
    { t: 25.8, fin: 26.95, texte: 'Son fou prend en *e4*.' },
    { t: 27.05, fin: 28.6, texte: 'Ton fou se donne en h2 : échec !' },
    { t: 28.8, fin: 30.25, texte: 'Ta dame arrive en h4 : échec !' },
    { t: 30.3, fin: 31.7, texte: 'Ton fou b7 reprend en *e4*.' },
    { t: 33.3, fin: 35.2, texte: 'Ta tour passe par f6 et arrive en h6.' },
    { t: 35.3, fin: 36.7, texte: 'Son cavalier garde h1.' },
    { t: 37.25, fin: 38.75, texte: 'Ta dame se donne : il la prend.' },
    { t: 38.85, fin: 39.7, texte: 'Mat.', grand: true },
  ],
  rayons: [
    { t: 7.3, fin: 8.75, de: 'f5', a: 'e4' },
    { t: 9.75, fin: 11.2, de: 'f6', a: 'e4' }, { t: 9.75, fin: 11.2, de: 'f5', a: 'e4' },
    { t: 14.5, fin: 16, de: 'b7', a: 'e4' }, { t: 14.8, fin: 16, de: 'f6', a: 'e4' }, { t: 15.1, fin: 16, de: 'f5', a: 'e4' },
    { t: 21.2, fin: 22.25, de: 'f5', a: 'e4' }, { t: 21.2, fin: 22.25, de: 'b7', a: 'e4' },
    { t: 28.8, fin: 29.5, de: 'h4', a: 'h2' },
    { t: 30.8, fin: 31.5, de: 'e4', a: 'g2' },
    { t: 34.35, fin: 35.1, de: 'h4', a: ['h2', 'h1'] },
    { t: 35.33, fin: 36, de: 'g3', a: 'h1' },
  ],
  lumieres: [
    { t: 2.6, fin: 3.8, cases: ['e4'], nuit: 0.6 },
    { t: 7.2, fin: 8.8, cases: [], nuit: 0.66 },
    { t: 9.65, fin: 11.3, cases: [], nuit: 0.62 },
    { t: 14.4, fin: 16.1, cases: [], nuit: 0.68 },
    { t: 20.3, fin: 22.3, cases: ['e4'], nuit: 0.62 },
    { t: 28.75, fin: 29.55, cases: [], nuit: 0.5 },
    { t: 30.6, fin: 31.6, cases: [], nuit: 0.6 },
    { t: 34.3, fin: 36.3, cases: [], nuit: 0.58 },
    { t: 38.7, fin: 39.8, cases: ['f1'], nuit: 0.6 },
  ],
  ralentis: [{ t: 19.65, fin: 20.2, vitesse: 0.45 }, { t: 26.5, fin: 26.95, vitesse: 0.45 }, { t: 38.3, fin: 38.75, vitesse: 0.4 }],
  plans: [
    // Le pion f7, ton cavalier, ton fou, la case e4, puis le nom devant les moulins.
    { t: 0, de: [0.4, 1.7, 0.3], a: [0.6, 1.65, 0.1], vise: { case: 'f7', h: 0.7 }, focale: 20, flou: 1.6 },
    { t: 1, de: [4.9, 1.95, -0.9], a: [4.6, 1.9, -0.75], vise: { case: 'g8', h: 1.15 }, focale: 20, flou: 1.6 },
    { t: 1.75, de: [-3.6, 2.1, -6.4], a: [-3.3, 2.05, -6.3], vise: { case: 'c8', h: 1.25 }, focale: 20, flou: 1.6 },
    { t: 2.5, de: [-1.4, 3.6, -3.2], a: [-1.1, 3.4, -2.9], vise: { case: 'e4', h: 0.1 }, focale: 34, flou: 0.8 },
    { t: 3.5, de: [-0.5, 2, -9.8], a: [-0.1, 2.1, -8.6], vise: [0, 2, 4], net: [0, 2, 8.5], netA: [0, 2, 8.5], focale: 34, flou: 0.8, allure: 'freine' },
    // d4, puis ton pion garde e4 ; ton cavalier aussi.
    { t: 5.5, de: [2.9, 2, -1.8], a: [2.6, 1.9, -1.5], vise: { piece: 'd2', h: 0.6 }, focale: 36, flou: 0.9 },
    { t: 6.5, de: [-2.2, 3, -1.1], a: [-1.9, 2.9, -0.9], vise: { piece: 'f7', h: 0.5 }, focale: 36, flou: 0.7 },
    { t: 7.25, de: [-2.6, 4.8, -3.4], a: [-2, 4.6, -3.1], vise: [0.9, 0, 0], focale: 34, flou: 0.4, allure: 'doux' },
    { t: 8.75, de: [-3.2, 5.2, -3.8], a: [-2.6, 5, -3.5], vise: [1, 0.1, -0.2], focale: 42, flou: 0.4, allure: 'doux' },
    // Le troisième gardien : le fou, de loin.
    { t: 11.25, de: [5.2, 5.2, -4.8], a: [4.8, 5, -4.4], vise: [0.4, 0.2, -0.2], focale: 48, flou: 0.4 },
    { t: 13.75, de: [-5.2, 5.4, -0.5], a: [-4.8, 5.6, -0.1], vise: [-1, 0, -1], focale: 45, flou: 0.4, allure: 'doux' },
    { t: 16, de: [-4.8, 6.4, -5], a: [-4.4, 6.2, -4.7], vise: [-0.2, 0.1, 0], focale: 50, flou: 0.4 },
    { t: 18, de: [4.2, 6.6, -4.8], a: [3.8, 6.4, -4.5], vise: [-0.2, 0.1, 0], focale: 50, flou: 0.4 },
    // Il se pose en e4.
    { t: 19.5, de: [4.8, 3.6, -2], a: [4.4, 3.4, -1.7], vise: { piece: 'g8', h: 0.7 }, focale: 44, flou: 0.6 },
    { t: 20.5, de: [2.8, 5.8, -4], a: [1.6, 6.2, -4.4], vise: [-0.3, 0.1, -0.4], focale: 42, flou: 0.4, allure: 'doux' },
    { t: 22.25, de: [4.6, 5.8, -4.6], a: [4.2, 5.6, -4.3], vise: [0.1, 0.1, -0.2], focale: 48, flou: 0.4 },
    // Les échanges.
    { t: 23.5, de: [-4.4, 5.4, -3.6], a: [-3.3, 4.7, -2.7], vise: [0.4, 0.3, 0.2], focale: 45, flou: 0.4, allure: 'doux' },
    // Vers son roi.
    { t: 26.5, de: [-0.7, 5.1, -3], a: [-0.4, 4.9, -2.7], vise: [2.2, 0.6, 1.6], focale: 48, flou: 0.4 },
    { t: 28.25, de: [0.2, 5.2, -3.2], a: [0.5, 5, -2.9], vise: [2.6, 0.55, 1.6], focale: 47, flou: 0.4 },
    { t: 29.75, de: [-5.2, 7, -3.8], a: [-4.8, 6.8, -3.5], vise: [-0.2, 0.4, -0.2], focale: 53, flou: 0.4 },
    { t: 30.75, de: [-0.8, 6.2, -2.4], a: [-0.4, 6, -2.1], vise: [1.7, 0.5, 2], focale: 47, flou: 0.4, allure: 'doux' },
    { t: 31.5, de: [-3.6, 6.8, -5], a: [-3.2, 6.6, -4.7], vise: [0.6, 0.4, 0.3], focale: 52, flou: 0.4 },
    { t: 33, de: [-0.6, 6, -5.2], a: [-0.2, 5.8, -4.9], vise: [2.3, 0.3, -0.1], focale: 50, flou: 0.4 },
    { t: 34.5, de: [-0.4, 6.4, -4], a: [-0.2, 6.3, -3.8], vise: [2.6, 0.2, 0.9], focale: 48, flou: 0.4, allure: 'doux' },
    { t: 35, de: [6.6, 5.2, 0.6], a: [6.4, 5.1, 0.8], vise: [2.8, 0.6, 2.4], focale: 45, flou: 0.4 },
    { t: 36, de: [5, 5.8, -1.7], a: [4.8, 5.6, -1.4], vise: [2.3, 0.7, 2.5], focale: 44, flou: 0.4 },
    { t: 37.25, de: [0.2, 6, -2.2], a: [0.6, 5.8, -1.9], vise: [2.4, 0.2, 2], focale: 46, flou: 0.4 },
    { t: 39.75, de: [2.6, 3.8, -3.6], a: [0.4, 3.6, -10.6], vise: [1.6, 0.5, 3], viseA: [2.2, 4.2, 8], net: { case: 'f1', h: 0.3 }, focale: 38, flou: 0.7, allure: 'doux' },
  ],
};
