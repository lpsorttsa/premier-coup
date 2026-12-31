import musique from './kings-indian.m4a?url';
import type { Partition } from '../partition.ts';

/**
 * Le film de la King's Indian, vu du côté des Noirs, contre d4. 120 à la minute.
 * L'idée : tu laisses le centre, ton roi se cache derrière le fou g7, e5 fait fermer le centre, puis f5, f4, g5, h5, g4, g3 partent sur le roi blanc.
 * Le pion g3 garde h2 et f2 : c'est lui qui rend le mat possible.
 */
export const KINGS_INDIAN: Partition = {
  duree: 42,
  final: 39,
  lieu: { texte: 'INDIAN', t: 3.5, fin: 5.5 },
  titre: 'King’s Indian',
  accroche: 'Laisse le centre. Attaque le roi.',
  camp: 'b',
  decor: 'inde',
  aube: 0.3,
  musique,
  ambiance: { fond: 0x071a24, cle: 0xffd3a0, contre: 0x86d3dc, ville: 0xffab52 },
  coups: [
    { t: 6, san: 'd4', d: 0.6, impact: true }, { t: 7.25, san: 'Nf6', d: 0.5 }, { t: 7.5, san: 'c4', d: 0.3 }, { t: 7.75, san: 'g6', d: 0.3 }, { t: 8, san: 'Nc3', d: 0.3 }, { t: 8.75, san: 'Bg7', d: 0.6, impact: true },
    { t: 9.5, san: 'e4', d: 0.4, impact: true }, { t: 12, san: 'd6', d: 0.3 }, { t: 12.25, san: 'Nf3', d: 0.3 }, { t: 13, san: 'O-O', d: 0.6 },
    { t: 15.5, san: 'Be2', d: 0.3 }, { t: 16.5, san: 'e5', d: 0.8, impact: true }, { t: 18.5, san: 'd5', d: 0.5 },
    { t: 19.75, san: 'Ne8', d: 0.4 }, { t: 21.5, san: 'O-O', d: 0.4 },
    { t: 23.25, san: 'f5', d: 0.4, impact: true }, { t: 23.75, san: 'Ne1', d: 0.3 }, { t: 24.25, san: 'f4', d: 0.4, impact: true }, { t: 24.75, san: 'f3', d: 0.3 }, { t: 25.25, san: 'g5', d: 0.4, impact: true },
    { t: 25.75, san: 'b4', d: 0.3 }, { t: 26.25, san: 'h5', d: 0.4, impact: true }, { t: 26.75, san: 'Qb3', d: 0.4 }, { t: 27.25, san: 'g4', d: 0.4, impact: true }, { t: 27.75, san: 'c5', d: 0.3 }, { t: 28.25, san: 'g3', d: 0.4, impact: true },
    { t: 31, san: 'h3', d: 0.3 }, { t: 31.75, san: 'Qh4', d: 0.6, impact: true }, { t: 32.25, san: 'cxd6', d: 0.4 },
    { t: 34.75, san: 'Bxh3', d: 0.75, impact: true }, { t: 35.25, san: 'gxh3', d: 0.3 }, { t: 35.75, san: 'Qxh3', d: 0.4, impact: true }, { t: 36.25, san: 'dxc7', d: 0.3 },
    { t: 37.25, san: 'Qh2#', d: 0.6, impact: true },
  ],
  chute: { t: 38.35, d: 1.05, case: 'g1', vers: [1, 0] },
  textes: [
    { t: 0.6, fin: 3.4, texte: 'Avec les Noirs, laisse le centre. Vise le *roi*.' },
    { t: 5.6, fin: 7, texte: 'Les Blancs jouent d4.' },
    { t: 7.05, fin: 9.5, texte: 'Tu réponds Cf6, puis g6.' },
    { t: 9.6, fin: 11.7, texte: 'Trois pions au centre ? Laisse-les faire.' },
    { t: 13.2, fin: 15.2, texte: 'Ton roi se cache derrière ton fou.' },
    { t: 16.6, fin: 18.25, texte: 'Puis e5 attaque d4.' },
    { t: 18.55, fin: 20.05, texte: 'd5 : le centre est fermé.' },
    { t: 20.1, fin: 21.6, texte: 'Et ton fou garde e5.' },
    { t: 21.65, fin: 23.25, texte: 'Le *roi* blanc est là. Attaque !' },
    { t: 23.3, fin: 25.2, texte: 'Tes pions partent en tempête.' },
    { t: 26.45, fin: 28, texte: 'Eux attaquent de l’autre côté.' },
    { t: 28.4, fin: 30.75, texte: 'Ton pion g3 ferme f2 et h2 au *roi*.' },
    { t: 32.3, fin: 34.4, texte: 'Ta dame et ton fou visent h3.' },
    { t: 35.6, fin: 37.1, texte: 'g3 garde encore h2.' },
    { t: 37.75, fin: 38.95, texte: 'Mat.', grand: true },
  ],
  rayons: [
    { t: 9.75, fin: 11.75, de: 'd4', a: ['c5', 'e5'] }, { t: 10.1, fin: 11.75, de: 'c4', a: 'd5' }, { t: 10.4, fin: 11.75, de: 'e4', a: ['d5', 'f5'] },
    { t: 13.25, fin: 15.2, de: 'g7', a: ['h8', 'h6', 'f6'] },
    { t: 16.6, fin: 18, de: 'e5', a: 'd4' },
    { t: 20, fin: 21.25, de: 'g7', a: 'e5' },
    { t: 21.75, fin: 23.2, de: 'f7', a: 'f5', avance: true },
    { t: 23.3, fin: 24.25, de: 'f5', a: 'f4', avance: true },
    { t: 24.3, fin: 25.25, de: 'g6', a: 'g5', avance: true },
    { t: 25.35, fin: 27.2, de: 'g5', a: 'g4', avance: true },
    { t: 27.3, fin: 28.25, de: 'g4', a: 'g3', avance: true },
    { t: 28.5, fin: 30.8, de: 'g3', a: ['h2', 'f2'] },
    { t: 32.5, fin: 34.4, de: 'c8', a: 'h3' }, { t: 33, fin: 34.4, de: 'h4', a: 'h3' },
    { t: 35.8, fin: 37.2, de: 'g3', a: 'h2' },
  ],
  lumieres: [
    { t: 9.7, fin: 11.8, cases: [], nuit: 0.68 },
    { t: 13.2, fin: 15.3, cases: ['g8'], nuit: 0.68 },
    { t: 16.6, fin: 18.1, cases: [], nuit: 0.6 },
    { t: 18.6, fin: 19.7, cases: ['d5', 'e5'], nuit: 0.6 },
    { t: 19.9, fin: 21.5, cases: [], nuit: 0.68 },
    { t: 21.6, fin: 23.25, cases: ['g1'], nuit: 0.65 },
    { t: 28.4, fin: 30.9, cases: ['g1'], nuit: 0.72 },
    { t: 32.4, fin: 34.5, cases: ['c8'], nuit: 0.62 },
    { t: 35.8, fin: 38.9, cases: ['g1'], nuit: 0.62 },
  ],
  ralentis: [{ t: 15.7, fin: 16.4, vitesse: 0.5 }, { t: 34.75, fin: 35.2, vitesse: 0.5 }, { t: 36.4, fin: 37.1, vitesse: 0.35 }, { t: 37.25, fin: 38.3, vitesse: 0.5 }],
  plans: [
    // Le roi, son fou, puis les trois pions de la tempête.
    { t: 0, de: [2.5, 2.3, -1.1], a: [2.2, 2.25, -1.3], vise: { case: 'e8', h: 1.9 }, focale: 18, flou: 1.6 },
    { t: 1.25, de: [3.7, 1.9, -1.3], a: [3.4, 1.85, -1.5], vise: { case: 'f8', h: 1.35 }, focale: 19, flou: 1.6 },
    { t: 2.5, de: [6.2, 1.9, -0.9], a: [5.9, 1.8, -1.1], vise: [2.6, 0.7, -2.5], focale: 24, flou: 1.4 },
    { t: 3.5, de: [0.7, 1.2, -10], a: [0.3, 1.4, -8.8], vise: [0, 2.7, 4], net: [0, 2, 4], netA: [0, 2, 8.5], focale: 34, flou: 0.45, allure: 'freine' },
    // Les Blancs prennent le centre, vite.
    { t: 5.5, de: [-2.74, 2.49, -1.62], a: [-1.96, 1.49, -1.18], vise: { piece: 'd2', h: 0.65 }, focale: 38, flou: 0.9 },
    { t: 7, de: [5, 2.2, 0.8], a: [4.6, 2, 0.3], vise: [1.4, 0.5, -1.9], focale: 42, flou: 0.6 },
    { t: 8.25, de: [5.63, 2.89, -0.38], a: [5.19, 2.04, -0.82], vise: { piece: 'f8', h: 0.85 }, focale: 34, flou: 0.9, allure: 'freine' },
    { t: 9.25, de: [-1.9, 5.6, -4.8], a: [-1.3, 5.4, -4.2], vise: [-0.5, 0, 0.3], net: { case: 'd4' }, focale: 40, flou: 0.4, allure: 'doux' },
    // Le roi se cache.
    { t: 11.75, de: [6.4, 4.1, -6.4], a: [6.1, 3.9, -6], vise: [1.7, 0.6, -2.6], focale: 42, flou: 0.5 },
    { t: 13.25, de: [5.6, 3.9, -0.9], a: [5.1, 3.7, -0.7], vise: [2.6, 0.6, -2.45], net: { case: 'g7', h: 0.9 }, focale: 46, flou: 0.6, allure: 'doux' },
    // e5, puis le centre se ferme.
    { t: 15.25, de: [-3.4, 2.2, -1.2], a: [-3, 2, -1], vise: { piece: 'e7', h: 0.6 }, focale: 38, flou: 0.9, allure: 'freine' },
    { t: 16.75, de: [-3.6, 4.4, -3], a: [-2.6, 5.1, -3.4], vise: [0, 0, -0.1], net: { case: 'd4', h: 0.4 }, netA: { case: 'd5', h: 0.4 }, focale: 34, flou: 0.4, allure: 'doux' },
    { t: 19.5, de: [5.4, 5.4, -2.6], a: [4.8, 5.3, -2.1], vise: [1.1, 0, -1.2], net: { case: 'f6' }, focale: 38, flou: 0.4, allure: 'doux' },
    // La tempête.
    { t: 21.25, de: [5.1, 3.7, 6.6], a: [4.7, 3.5, 6.2], vise: [2, -0.1, 1.4], net: { case: 'g1', h: 1.4 }, focale: 47, flou: 0.25, allure: 'doux' },
    { t: 23, de: [5.9, 2.6, -1.9], a: [5.7, 2.4, -0.9], vise: [1.7, 0.2, -0.4], focale: 40, flou: 0.6 },
    { t: 25, de: [6.02, 2.47, 2.97], a: [5.8, 2.32, 2.64], vise: [2.1, 0.5, -0.5], focale: 40, flou: 0.7 },
    { t: 26.5, de: [0, 12, -0.1], a: [0, 11.4, -0.1], vise: [0, 0, 0], focale: 46, flou: 0, roulis: -8 },
    { t: 27.75, de: [5.75, 1.91, -0.73], a: [5.41, 1.91, -0.4], vise: { piece: 'g7', h: 0.6 }, focale: 38, flou: 0.8 },
    { t: 28.5, de: [4.8, 5.2, -1.4], a: [4.2, 5, -0.8], vise: [2.2, 0.2, 2.3], net: { case: 'g3', h: 0.6 }, focale: 41, flou: 0.4, allure: 'doux' },
    // La dame, le fou, le mat.
    { t: 30.75, de: [6, 3.6, -2.6], a: [5.7, 3.3, -2.1], vise: [2.7, 0.5, 1], focale: 42, flou: 0.7 },
    { t: 32.25, de: [6.3, 3.9, 3.7], a: [6, 3.6, 3.4], vise: [2, 0.15, -0.2], net: { case: 'f5' }, focale: 59, flou: 0.12, allure: 'doux' },
    { t: 34.5, de: [6.2, 1.8, 0.2], a: [6, 1.7, 0], vise: { case: 'h3', h: 0.7 }, focale: 40, flou: 0.8 },
    { t: 35.5, de: [4.5, 4.8, -0.2], a: [4.2, 4.5, -0.2], vise: [2.7, 0.5, 2.6], net: { case: 'g3', h: 0.6 }, focale: 46, flou: 0.5, allure: 'doux' },
    { t: 37, de: [7.03, 3.1, 2.91], a: [6.58, 2.93, 2.8], vise: [3.05, 0.9, 2.8], focale: 54, flou: 0.6, allure: 'freine' },
    { t: 38.75, de: [4.4, 2.8, -1], a: [0.8, 3.8, -10.6], vise: [2, 0.6, 3], viseA: [1.4, 4.2, 8], net: { case: 'g1', h: 0.3 }, netA: [1, 3, 14], focale: 36, flou: 0.4, allure: 'doux' },
  ],
};
