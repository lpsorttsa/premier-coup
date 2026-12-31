import musique from './sicilian.m4a?url';
import type { Partition } from '../partition.ts';

/**
 * Le film de la Sicilian, vu du côté des Noirs. Une tarentelle : 160 à la minute, un temps = 0,375 s.
 * L'idée : c5 surveille d4 sans copier les Blancs. Le pion y prend, le cavalier la vise, puis il y saute, et ce saut ouvre le mat en h2.
 */
export const SICILIAN: Partition = {
  duree: 42,
  tempo: 160,
  final: 39,
  lieu: { texte: 'SICILIAN', t: 3.75, fin: 5.625 },
  titre: 'Sicilian Defense',
  accroche: 'Ton pion c5 surveille d4.',
  camp: 'b',
  decor: 'sicile',
  aube: 0.3,
  musique,
  ambiance: { fond: 0x170a10, cle: 0xffcfa6, contre: 0xf0a08c, ville: 0xff9a48 },
  coups: [
    { t: 6, san: 'e4', d: 0.6, impact: true }, { t: 8.25, san: 'c5', d: 0.75, impact: true },
    { t: 13.5, san: 'd4', d: 0.6, impact: true }, { t: 15, san: 'cxd4', d: 0.6, impact: true },
    { t: 17.625, san: 'c3', d: 0.3 }, { t: 18, san: 'dxc3', d: 0.3 }, { t: 18.375, san: 'Nxc3', d: 0.3 },
    { t: 21.75, san: 'Nc6', d: 0.8, impact: true },
    { t: 24, san: 'Nf3', d: 0.35 }, { t: 24.375, san: 'e6', d: 0.3 }, { t: 24.75, san: 'Bc4', d: 0.35 }, { t: 25.125, san: 'Nf6', d: 0.35 },
    { t: 25.5, san: 'Qe2', d: 0.3 }, { t: 25.875, san: 'Qc7', d: 0.3 }, { t: 26.25, san: 'O-O', d: 0.5 },
    { t: 27.375, san: 'Ng4', d: 0.7, impact: true }, { t: 30.75, san: 'h3', d: 0.4 },
    { t: 32.625, san: 'Nd4', d: 1.1, saut: 1.5, impact: true }, { t: 34.875, san: 'Nxd4', d: 0.5 },
    { t: 37.125, san: 'Qh2#', d: 0.8, impact: true },
  ],
  chute: { t: 38.25, d: 1.05, case: 'g1', vers: 1 },
  textes: [
    { t: 1, fin: 3.5, texte: 'Avec les Noirs, garde un œil sur *d4*.' },
    { t: 6, fin: 7.7, texte: 'Les Blancs jouent e4.' },
    { t: 8.4, fin: 10.4, texte: 'Tu réponds c5, sans les copier.' },
    { t: 10.6, fin: 13, texte: 'De là, ton pion surveille *d4*.' },
    { t: 13.55, fin: 15.05, texte: 'Ils jouent *d4* quand même.' },
    { t: 15.1, fin: 17.4, texte: 'Ton pion du côté prend un pion du centre.' },
    { t: 18.95, fin: 21.25, texte: 'Au centre, il leur reste un pion. Toi, deux.' },
    { t: 21.9, fin: 23.8, texte: 'Ton cavalier vise *d4* à son tour.' },
    { t: 27.6, fin: 29.2, texte: 'Dame et cavalier visent h2.' },
    { t: 29.25, fin: 30.87, texte: 'Mais un cavalier blanc garde h2.' },
    { t: 30.9, fin: 32.55, texte: 'Ils jouent h3 : c’est la faute.' },
    { t: 32.7, fin: 34.85, texte: 'Tu sautes en *d4* et tu attaques le gardien.' },
    { t: 35, fin: 37.1, texte: 'S’il te prend en *d4*, il ne garde plus h2.' },
    { t: 37.85, fin: 38.95, texte: 'Mat.', grand: true },
  ],
  rayons: [
    { t: 10.6, fin: 13, de: 'c5', a: 'd4' },
    { t: 21.95, fin: 23.8, de: 'c6', a: 'd4' },
    { t: 27.7, fin: 29.2, de: 'c7', a: 'h2' }, { t: 28.1, fin: 30.7, de: 'g4', a: 'h2' },
    { t: 29.3, fin: 30.7, de: 'f3', a: 'h2' },
    { t: 31.5, fin: 32.6, de: 'c6', a: 'd4' },
    { t: 32.7, fin: 34.8, de: 'd4', a: ['f3', 'e2'] },
    { t: 35.1, fin: 37.1, de: 'c7', a: 'h2' }, { t: 35.5, fin: 38.9, de: 'g4', a: 'h2' },
  ],
  lumieres: [
    { t: 10.4, fin: 13.1, cases: [], nuit: 0.72 },
    { t: 18.9, fin: 21.3, cases: ['e4', 'd7', 'e7'], nuit: 0.72 },
    { t: 21.8, fin: 23.9, cases: [], nuit: 0.7 },
    { t: 27.55, fin: 30.8, cases: [], nuit: 0.7 },
    { t: 31.45, fin: 32.7, cases: ['d4'], nuit: 0.7 },
    { t: 32.7, fin: 34.8, cases: [], nuit: 0.68 },
    { t: 35, fin: 37, cases: [], nuit: 0.72 },
    { t: 37.1, fin: 38.9, cases: ['g1'], nuit: 0.55 },
  ],
  ralentis: [{ t: 12.7, fin: 13.4, vitesse: 0.4 }, { t: 31.5, fin: 32.5, vitesse: 0.35 }, { t: 36.2, fin: 37, vitesse: 0.35 }, { t: 37.125, fin: 38.2, vitesse: 0.5 }],
  plans: [
    // Le noir : le pion c, le cavalier, la dame, puis le nom devant l'Etna.
    { t: 0, de: [-0.2, 1, 0.4], a: [-0.5, 0.95, 0.1], vise: { case: 'c7', h: 0.72 }, focale: 20, flou: 1.6 },
    { t: 1.3125, de: [-4.3, 1.5, -6.3], a: [-4, 1.45, -6.1], vise: { case: 'b8', h: 0.95 }, focale: 22, flou: 1.6 },
    { t: 2.625, de: [-2.4, 1.6, -6.6], a: [-2.1, 1.65, -6.4], vise: { case: 'd8', h: 1.6 }, focale: 17, flou: 1.6 },
    { t: 3.75, de: [0.8, 1.5, -10.2], a: [-0.2, 1.9, -9.1], vise: [0, 3.5, 4], net: { case: 'd8', h: 1 }, netA: [0, 2, 5.6], focale: 40, flou: 0.8, allure: 'freine' },
    // e4, c5.
    { t: 5.625, de: [3.19, 2.73, -1.66], a: [2.74, 1.7, -1.18], vise: { piece: 'e2', h: 0.65 }, focale: 36, flou: 0.9 },
    { t: 7.5, de: [-4.41, 2.27, 0.86], a: [-4.08, 1.62, 0.28], vise: { piece: 'c7', h: 0.6 }, focale: 36, flou: 1, allure: 'freine' },
    { t: 8.4375, de: [1.8, 2.8, -4.4], a: [1.4, 2.6, -4], vise: [-0.5, 0.3, 0], net: { case: 'c5', h: 0.6 }, focale: 36, flou: 0.6 },
    { t: 10.5, de: [-3, 5.2, -4.2], a: [-2.2, 4.8, -3.6], vise: [-0.9, 0, 0.1], net: { case: 'd4' }, focale: 34, flou: 0.4, allure: 'doux' },
    // d4, et l'échange.
    { t: 13.125, de: [-4.53, 2.82, -0.65], a: [-4.2, 2.02, -0.28], vise: { piece: 'd2', h: 0.6 }, focale: 38, flou: 0.9 },
    { t: 14.625, de: [-3.97, 1.99, 1.73], a: [-3.75, 1.88, 1.51], vise: { case: 'd4', h: 0.6 }, focale: 36, flou: 0.8 },
    { t: 15.5625, de: [1.6, 3.6, -3.4], a: [1.1, 3.4, -3], vise: [-0.4, 0.2, 0.5], focale: 36, flou: 0.6 },
    { t: 17.4375, de: [-4.8, 2.4, -0.8], a: [-4.4, 2.2, -0.6], vise: [-1.2, 0.4, 1.4], focale: 38, flou: 0.7 },
    { t: 18.9375, de: [4.6, 5.2, 1.4], a: [4, 5.4, 1.7], vise: [0.2, 0, -1.05], focale: 38, flou: 0.3, allure: 'doux' },
    // Le cavalier vise d4, puis tout le monde sort.
    { t: 21.1875, de: [-4.9, 3.39, 0.55], a: [-4.52, 2.16, 0.18], vise: { piece: 'b8', h: 0.85 }, focale: 40, flou: 0.9, allure: 'freine' },
    { t: 21.9375, de: [2, 4.8, -4], a: [1.4, 4.6, -3.6], vise: [-0.9, 0.1, -0.4], focale: 38, flou: 0.4, allure: 'doux' },
    { t: 23.8125, de: [5, 3.8, -5.2], a: [4.6, 3.6, -4.8], vise: [0.2, 0.3, 0.3], focale: 46, flou: 0.4 },
    { t: 25.3125, de: [-5.2, 3, -4], a: [-4.8, 2.8, -3.8], vise: [0.2, 0.4, 0.3], focale: 46, flou: 0.4 },
    { t: 26.625, de: [6.2, 2.67, -1.72], a: [5.75, 2.37, -1.63], vise: { piece: 'g8', h: 0.9 }, focale: 42, flou: 0.8, allure: 'freine' },
    // h2 : deux pièces la visent, un cavalier la garde.
    { t: 27.5625, de: [1.2, 7.2, -5.4], a: [0.6, 6.8, -5.2], vise: [0.9, 0, -1], focale: 53, flou: 0.3, allure: 'doux' },
    { t: 29.25, de: [6.4, 3.8, 1.3], a: [6.2, 3.6, 1.7], vise: [2.5, 0.1, 1.7], focale: 40, flou: 0.5 },
    { t: 30.5625, de: [5.8, 1.9, 0], a: [5.6, 1.8, 0.2], vise: [2.8, 0.6, 1.05], focale: 40, flou: 0.7 },
    // Le saut en d4.
    { t: 31.5, de: [2.5, 3.7, -2.3], a: [2.1, 3.2, -1.9], vise: [-0.9, 0.5, -0.3], viseA: [-0.6, 0.85, 0.3], net: { piece: 'b8', h: 0.8 }, focale: 50, flou: 0.8 },
    { t: 32.8125, de: [-3, 4.8, -2], a: [-2.3, 4.6, -1.8], vise: [0.4, 0.2, 1.5], focale: 38, flou: 0.4, allure: 'doux' },
    { t: 34.5, de: [1.6, 2.9, -2.6], a: [1.4, 2.7, -2.4], vise: [0, 0.6, 0.7], focale: 38, flou: 0.8 },
    { t: 35.25, de: [0.4, 7, -5.4], a: [0.9, 6.3, -4.7], vise: [0.9, 0, -0.9], focale: 53, flou: 0.3, allure: 'doux' },
    { t: 36.5625, de: [6.9, 3.1, 3.7], a: [6.5, 2.7, 3.9], vise: [2.7, 0.5, 2.3], net: { case: 'h2', h: 1 }, focale: 44, flou: 0.35, allure: 'freine' },
    { t: 38.4375, de: [5, 3.4, -1.6], a: [-0.6, 3.8, -10.8], vise: [2.6, 0.6, 2.6], viseA: [1.4, 4.4, 8], net: { case: 'h2', h: 0.6 }, focale: 40, flou: 0.6, allure: 'doux' },
  ],
};
