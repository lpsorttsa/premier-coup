import musique from './caro-kann.m4a?url';
import type { Partition } from '../partition.ts';

/**
 * Le film de la Caro-Kann, vu du côté des Noirs. 120 à la minute.
 * L'idée : c6 prépare d5 et laisse la porte du fou ouverte. Il sort avant e6, vise c2, et c'est là que tout finit.
 */
export const CARO_KANN: Partition = {
  duree: 42,
  final: 39,
  lieu: { texte: 'CARO-KANN', t: 3.5, fin: 5.5 },
  titre: 'Caro-Kann',
  accroche: 'Ton fou sort, puis tu fermes la porte.',
  camp: 'b',
  decor: 'berlin',
  aube: 0.3,
  musique,
  ambiance: { fond: 0x0a1716, cle: 0xffe0b8, contre: 0xaccdd6, ville: 0xffc684 },
  coups: [
    { t: 6, san: 'e4', d: 0.6, impact: true }, { t: 8, san: 'c6', d: 0.7, impact: true }, { t: 11, san: 'd4', d: 0.5 }, { t: 12, san: 'd5', d: 0.6, impact: true },
    { t: 17.5, san: 'Nc3' }, { t: 18, san: 'dxe4' }, { t: 18.5, san: 'Nxe4' }, { t: 20, san: 'Bf5', d: 1, impact: true },
    { t: 22.5, san: 'Ng3' }, { t: 23, san: 'Bg6' },
    { t: 25.75, san: 'Be3', d: 0.25 }, { t: 26, san: 'Nf6', d: 0.25 }, { t: 26.5, san: 'Qd2', d: 0.25 }, { t: 26.75, san: 'e6', d: 0.25, impact: true },
    { t: 27.5, san: 'N1e2' }, { t: 28, san: 'Nd5' }, { t: 28.5, san: 'O-O-O' }, { t: 29, san: 'Na6' }, { t: 29.5, san: 'c3' }, { t: 30, san: 'Nab4', impact: true },
    { t: 30.5, san: 'Qe1' }, { t: 31, san: 'Qa5' }, { t: 31.5, san: 'a3' }, { t: 32.25, san: 'Qa4', impact: true }, { t: 34.5, san: 'h3', d: 0.3 },
    { t: 36.5, san: 'Qc2#', d: 1, impact: true },
  ],
  chute: { t: 37.6, d: 1.05, case: 'c1', vers: -1 },
  textes: [
    { t: 6, fin: 7.6, texte: 'Les Blancs jouent e4.' },
    { t: 8.25, fin: 10.5, texte: 'Tu réponds c6, pour préparer d5.' },
    { t: 12.25, fin: 14, texte: 'Ton pion attaque le centre.' },
    { t: 14.5, fin: 17, texte: 'Et la porte de ton *fou* reste ouverte.' },
    { t: 20.25, fin: 22.25, texte: 'Il sort tout de suite.' },
    { t: 23.25, fin: 25.5, texte: 'De là, ton *fou* vise c2. Retiens cette case.' },
    { t: 26.75, fin: 29, texte: 'e6 ferme la porte. Il est déjà dehors !' },
    { t: 32.5, fin: 34.75, texte: 'Fou, cavalier, dame : tout vise c2.' },
    { t: 37.5, fin: 38.9, texte: 'Mat.', grand: true },
  ],
  rayons: [
    { t: 8.5, fin: 10.5, de: 'c6', a: 'd5' },
    { t: 12.25, fin: 14, de: 'd5', a: 'e4' },
    { t: 14.5, fin: 17, de: 'c8', a: 'f5' },
    { t: 20.25, fin: 22, de: 'f5', a: 'e4' },
    { t: 23.25, fin: 25.4, de: 'g6', a: 'c2' },
    { t: 32.5, fin: 34.75, de: 'g6', a: 'c2' }, { t: 33, fin: 34.75, de: 'b4', a: 'c2' }, { t: 33.5, fin: 34.75, de: 'a4', a: 'c2' },
  ],
  lumieres: [
    { t: 8.4, fin: 10.6, cases: [], nuit: 0.65 },
    { t: 12.2, fin: 14.1, cases: [], nuit: 0.6 },
    { t: 14.3, fin: 17.2, cases: ['c8'], nuit: 0.75 },
    { t: 23.1, fin: 25.5, cases: [], nuit: 0.7 },
    { t: 32.4, fin: 34.9, cases: [], nuit: 0.75 },
    { t: 34.8, fin: 36.5, cases: ['c2'], nuit: 0.7 },
    { t: 36.5, fin: 38.9, cases: ['c1'], nuit: 0.7 },
  ],
  ralentis: [{ t: 19, fin: 19.8, vitesse: 0.45 }, { t: 35.5, fin: 36.4, vitesse: 0.35 }, { t: 36.5, fin: 37.6, vitesse: 0.5 }],
  plans: [
    // Le fou, le cavalier, le roi, puis le titre devant la porte de Brandebourg.
    { t: 0, de: [-0.5, 1.45, -5.6], a: [-1, 1.5, -5.4], vise: { case: 'c8', h: 1.32 }, focale: 17, flou: 1.6 },
    { t: 1.25, de: [-4.9, 1.75, -1.3], a: [-4.6, 1.7, -1.05], vise: { case: 'b8', h: 1.15 }, focale: 19, flou: 1.6 },
    { t: 2.5, de: [0.85, 1.42, -5.75], a: [0.72, 1.46, -5.62], vise: { case: 'e8', h: 1.98 }, focale: 17, flou: 1.6 },
    { t: 3.5, de: [-0.5, 1, -9.8], a: [-0.1, 1.15, -8.6], vise: [0, 2, 4], net: { case: 'd8', h: 1 }, netA: [0, 2, 5.6], focale: 34, flou: 0.8, allure: 'freine' },
    // e4, c6, d4, d5.
    { t: 5.5, de: [-0.9, 0.7, -2.3], a: [-0.5, 0.7, -2], vise: { piece: 'e2', h: 0.65 }, focale: 36, flou: 0.9 },
    { t: 7.25, de: [-4, 1.2, -0.2], a: [-3.7, 1.1, -0.5], vise: { piece: 'c7', h: 0.55 }, focale: 34, flou: 1 },
    { t: 8.25, de: [-2.8, 5.6, -5.2], a: [-2, 5.4, -4.6], vise: [-0.8, 0, -0.7], net: { case: 'd5' }, focale: 34, flou: 0.4, allure: 'doux' },
    { t: 10.5, de: [2.7, 1.1, -2.2], a: [2.5, 1, -1.9], vise: { piece: 'd2', h: 0.6 }, focale: 36, flou: 0.8 },
    { t: 11.5, de: [-3.4, 0.9, 1.3], a: [-3.1, 0.9, 1], vise: { piece: 'd7', h: 0.6 }, focale: 36, flou: 0.9 },
    { t: 12.25, de: [3.9, 3.9, -2.6], a: [3.4, 3.8, -2.2], vise: [0.1, 0.1, 0], net: { case: 'e4', h: 0.3 }, focale: 34, flou: 0.6 },
    // La porte ouverte.
    { t: 14.25, de: [4.2, 3.2, 1.3], a: [3.5, 2.7, 0.5], vise: [-0.2, 0.3, -2.1], net: { case: 'c8', h: 1 }, netA: { case: 'e6' }, focale: 40, flou: 0.6, allure: 'doux' },
    { t: 17.25, de: [-4.8, 2.6, -2], a: [-4.3, 2.4, -1.5], vise: [0.1, 0.4, 0.3], focale: 38, flou: 0.6 },
    { t: 18.75, de: [4.4, 2.4, 1.9], a: [4.2, 2.2, 1.2], vise: { piece: 'c8', h: 0.85 }, focale: 40, flou: 1.1, allure: 'freine' },
    { t: 20.25, de: [-1.3, 3.6, -3.9], a: [-0.9, 3.4, -3.5], vise: [1, 0.2, 0], net: { case: 'f5', h: 0.8 }, focale: 34, flou: 0.6 },
    { t: 22.25, de: [5.6, 2.2, -4.2], a: [5.4, 2.1, -3.9], vise: [2, 0.5, -0.4], focale: 38, flou: 0.6 },
    { t: 23.25, de: [2.6, 6.2, -5.4], a: [1.6, 6.2, -5], vise: [0.5, 0, 0.3], focale: 42, flou: 0.3, allure: 'doux' },
    // Tout le monde sort, en vitesse.
    { t: 25.5, de: [-5.2, 4.2, -5.6], a: [-4.9, 4, -5.8], vise: [0, 0, 0], focale: 40, flou: 0.4 },
    { t: 26.5, de: [5.4, 1.9, 0.6], a: [5, 1.7, 0.3], vise: [1.5, 0.5, -1.9], net: { case: 'g6', h: 0.9 }, focale: 38, flou: 0.6 },
    { t: 28.25, de: [-3.4, 3, -4], a: [-3, 2.9, -3.6], vise: [-0.8, 0.3, 1.2], focale: 42, flou: 0.5 },
    { t: 29.5, de: [-5.6, 2, -0.6], a: [-5.3, 1.8, -0.3], vise: [-2.2, 0.7, 1.4], net: { case: 'b4', h: 0.9 }, focale: 38, flou: 0.7 },
    { t: 30.75, de: [0, 11.5, -0.1], a: [0, 10.6, -0.1], vise: [0, 0, 0], focale: 46, flou: 0, roulis: 8 },
    // Trois pièces sur c2.
    { t: 31.75, de: [-1, 2.8, -2.4], a: [-1.2, 2.6, -2.2], vise: { case: 'a4', h: 1.1 }, focale: 50, flou: 0.8 },
    { t: 32.5, de: [0.9, 6.2, -3.4], a: [0.3, 5.7, -2.8], vise: [-0.2, 0, 0.9], net: { case: 'c2' }, focale: 44, flou: 0.4, allure: 'doux' },
    { t: 34.75, de: [0.6, 2.2, -0.6], a: [0.2, 1.8, 0], vise: { case: 'c2', h: 0.3 }, viseA: { case: 'c2', h: 0.5 }, focale: 38, flou: 0.9, allure: 'doux' },
    { t: 35.5, de: [-5.6, 3.6, -1], a: [-5.1, 3.2, -0.2], vise: { piece: 'd8', h: 0.7 }, focale: 44, flou: 0.9 },
    { t: 36.75, de: [-4.9, 2.9, 6.2], a: [-4.6, 2.5, 5.9], vise: [-1.9, 0.8, 3], focale: 36, flou: 0.8, allure: 'freine' },
    { t: 38.5, de: [-3.4, 2.6, -2], a: [0.8, 3.6, -10.6], vise: [-1.5, 0.6, 3], viseA: [1.6, 3.9, 8], net: { case: 'c1', h: 0.3 }, focale: 36, flou: 0.7, allure: 'doux' },
  ],
};
