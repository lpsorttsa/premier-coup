import musique from './queens-gambit.m4a?url';
import type { Partition } from '../partition.ts';

/**
 * Le film du Queen's Gambit, avec les Blancs. 120 à la minute.
 * L'idée : tu prêtes c4, son pion d5 quitte le centre. Il s'accroche au pion prêté, a4 défait sa chaîne, et la dame vise la tour a8 :
 * il donne un cavalier, tu reprends c4, et tes deux pions tiennent le centre. Pas de mat : le film finit sur ce centre.
 */
export const QUEENS_GAMBIT: Partition = {
  duree: 42,
  final: 39,
  lieu: { texte: 'GAMBIT', t: 3.5, fin: 5.5 },
  titre: 'Queen’s Gambit',
  accroche: 'Prête un pion, gagne le centre.',
  camp: 'w',
  decor: 'palais',
  aube: 0.3,
  musique,
  ambiance: { fond: 0x100c20, cle: 0xffdca6, contre: 0x92a2f4, ville: 0xffc468 },
  coups: [
    { t: 6, san: 'd4', d: 0.6, impact: true }, { t: 7, san: 'd5', d: 0.5 }, { t: 8.5, san: 'c4', d: 0.8, impact: true },
    { t: 12, san: 'dxc4', d: 0.5, impact: true }, { t: 15.5, san: 'e3', d: 0.5 },
    { t: 18.5, san: 'b5', d: 0.5 }, { t: 21.5, san: 'a4', d: 0.8, impact: true }, { t: 24.25, san: 'c6', d: 0.4 },
    { t: 25, san: 'axb5', d: 0.4, impact: true }, { t: 25.75, san: 'cxb5', d: 0.4 }, { t: 27, san: 'Qf3', d: 0.8, impact: true },
    { t: 30.25, san: 'Nc6', d: 0.6 }, { t: 31.75, san: 'Qxc6+', d: 0.7, impact: true }, { t: 32.75, san: 'Bd7', d: 0.3 }, { t: 33, san: 'Qa6', d: 0.25 },
    { t: 33.25, san: 'e6', d: 0.22 }, { t: 33.5, san: 'Nf3', d: 0.25 }, { t: 33.75, san: 'b4', d: 0.22 }, { t: 34.5, san: 'Bxc4', d: 0.5, impact: true },
    { t: 35, san: 'Nf6', d: 0.25 }, { t: 35.25, san: 'O-O', d: 0.4 }, { t: 35.5, san: 'Be7', d: 0.22 }, { t: 35.75, san: 'Nbd2', d: 0.25 }, { t: 36, san: 'O-O', d: 0.4 },
    { t: 36.5, san: 'e4', d: 0.4, impact: true },
  ],
  textes: [
    { t: 0.6, fin: 3.4, texte: 'Avec les Blancs, prête un pion pour avoir le *centre*.' },
    { t: 6, fin: 7.6, texte: 'Tu commences par d4.' },
    { t: 8.75, fin: 11.2, texte: 'c4 attaque son pion du *centre*.' },
    { t: 12.25, fin: 15, texte: 'Il prend ? Il ne reste que ton pion au *centre*.' },
    { t: 15.75, fin: 18, texte: 'Et ton fou vise déjà le pion prêté.' },
    { t: 18.75, fin: 20.6, texte: 'Avec b5, il s’accroche au pion.' },
    { t: 21.75, fin: 24, texte: 'Alors a4 attaque sa chaîne.' },
    { t: 27.25, fin: 29.75, texte: 'Ta dame vise la tour, enfermée dans son coin.' },
    { t: 30.25, fin: 32.25, texte: 'Il donne un cavalier pour la sauver.' },
    { t: 34.5, fin: 36.25, texte: 'Et tu reprends le pion prêté.' },
    { t: 36.6, fin: 38.95, texte: 'Une pièce de plus, et le *centre* est à toi.' },
  ],
  rayons: [
    { t: 8.75, fin: 11.2, de: 'c4', a: 'd5' },
    { t: 13, fin: 15, de: 'd4', a: ['c5', 'e5'] },
    { t: 15.75, fin: 18, de: 'e3', a: 'd4' }, { t: 16.25, fin: 18, de: 'f1', a: 'c4' },
    { t: 18.75, fin: 20.6, de: 'b5', a: 'c4' },
    { t: 21.75, fin: 23.9, de: 'a4', a: 'b5' },
    { t: 27.25, fin: 30, de: 'f3', a: 'a8' },
    { t: 36.75, fin: 38.95, de: 'd4', a: ['c5', 'e5'] }, { t: 37.25, fin: 38.95, de: 'e4', a: ['d5', 'f5'] },
  ],
  lumieres: [
    { t: 8.7, fin: 11.3, cases: [], nuit: 0.65 },
    { t: 12.3, fin: 15.1, cases: ['d5'], nuit: 0.7 },
    { t: 15.6, fin: 18.1, cases: [], nuit: 0.65 },
    { t: 18.6, fin: 20.7, cases: [], nuit: 0.65 },
    { t: 21.6, fin: 24, cases: [], nuit: 0.65 },
    { t: 27.1, fin: 30.1, cases: ['a8'], nuit: 0.72 },
    { t: 36.6, fin: 39, cases: [], nuit: 0.65 },
  ],
  ralentis: [{ t: 7.7, fin: 8.4, vitesse: 0.5 }, { t: 12, fin: 13, vitesse: 0.5 }, { t: 26.2, fin: 26.9, vitesse: 0.45 }, { t: 31.75, fin: 32.5, vitesse: 0.5 }],
  plans: [
    // La dame, le pion c, la croix du roi, puis le nom devant le trône.
    { t: 0, de: [-2.9, 1.9, 0.9], a: [-2.5, 1.95, 0.7], vise: { case: 'd1', h: 1.5 }, focale: 19, flou: 1.6 },
    { t: 1.25, de: [-3.4, 0.9, 0.2], a: [-3.1, 0.85, 0.1], vise: { case: 'c2', h: 0.75 }, focale: 19, flou: 1.6 },
    { t: 2.5, de: [1.6, 1.5, 5.9], a: [1.4, 1.55, 5.7], vise: { case: 'e1', h: 1.95 }, focale: 17, flou: 1.6 },
    { t: 3.5, de: [-0.8, 1.7, 9.8], a: [-0.3, 1.9, 8.7], vise: [0, 3, -4], net: { case: 'd1', h: 1 }, netA: [0, 2, -6.5], focale: 34, flou: 0.7, allure: 'freine' },
    // d4, d5, c4 !
    { t: 5.5, de: [1.96, 2.61, -1.84], a: [1.52, 1.67, -1.29], vise: { piece: 'd2', h: 0.65 }, focale: 36, flou: 0.9 },
    { t: 6.5, de: [3.87, 2.27, 2.05], a: [3.53, 2.1, 1.72], vise: [-0.5, 0.4, -0.3], focale: 36, flou: 0.8 },
    { t: 7.5, de: [-4.75, 2.11, 0.15], a: [-4.3, 1.68, -0.06], vise: { piece: 'c2', h: 0.6 }, focale: 38, flou: 1, allure: 'freine' },
    { t: 8.75, de: [-4.6, 4.4, -1.2], a: [-4.1, 4.3, -1], vise: [-0.9, 0.1, 0], net: { case: 'd5', h: 0.4 }, focale: 34, flou: 0.4, allure: 'doux' },
    // Il prend : d5 se vide.
    { t: 11.25, de: [1, 2.5, -2.1], a: [0.8, 2.4, -1.9], vise: [-1, 0.4, 0.2], focale: 38, flou: 0.6 },
    { t: 12.5, de: [1.6, 5.4, 3.8], a: [0.6, 5.2, 3.4], vise: [-0.4, 0, 0], net: { case: 'd5' }, focale: 36, flou: 0.4, allure: 'doux' },
    // e3 ouvre la porte du fou.
    { t: 15, de: [3.4, 5.8, -2.2], a: [2.8, 5.8, -2.3], vise: [-0.3, 0, 1.6], net: { case: 'd3' }, focale: 40, flou: 0.4, allure: 'doux' },
    { t: 18, de: [-4.6, 3.8, 2.4], a: [-4.2, 3.8, 2], vise: [-1.7, 0.2, 0], net: { case: 'c4', h: 0.4 }, focale: 34, flou: 0.5, allure: 'doux' },
    // a4 casse la chaîne.
    { t: 20.75, de: [-5.9, 1.4, 2.4], a: [-5.85, 1.69, 2.18], vise: { piece: 'a2', h: 0.6 }, focale: 38, flou: 0.9, allure: 'freine' },
    { t: 21.75, de: [-4.6, 4.4, 2.6], a: [-4, 4.3, 2.2], vise: [-2.4, 0.1, -0.2], net: { case: 'b5', h: 0.4 }, focale: 34, flou: 0.4, allure: 'doux' },
    { t: 24, de: [-2.6, 3.3, 3.1], a: [-2.9, 3, 2.7], vise: [-2.2, 0.3, -0.8], net: { case: 'b5', h: 0.6 }, focale: 38, flou: 0.6 },
    // La dame, la diagonale, la tour.
    { t: 26, de: [3, 3.51, -2.16], a: [2.84, 2.45, -2.08], vise: { piece: 'd1', h: 1 }, focale: 38, flou: 0.9, allure: 'freine' },
    // Vu du coin de la tour : elle est coincée devant, la dame au bout du rayon.
    { t: 27.25, de: [-7.1, 3.25, -6.4], a: [-6.95, 3.15, -6.25], vise: [-1.6, -0.05, -1.6], net: { case: 'b7' }, focale: 44, flou: 0, allure: 'doux' },
    { t: 29.75, de: [-5, 3, 0.5], a: [-4.6, 2.8, 0.2], vise: [-1.7, 1.1, -1.9], net: { case: 'c6', h: 0.9 }, focale: 46, flou: 0.7 },
    { t: 31.25, de: [2.3, 2.3, -0.6], a: [2, 2.2, -0.8], vise: { case: 'c6', h: 0.8 }, focale: 42, flou: 0.7 },
    { t: 32.5, de: [3.8, 4.6, 5], a: [3.2, 4.4, 4.8], vise: [-0.6, 0.2, -0.4], focale: 42, flou: 0.4 },
    { t: 34, de: [1.1, 2.1, -1.8], a: [0.9, 2, -1.6], vise: { case: 'c4', h: 0.7 }, focale: 40, flou: 0.7 },
    { t: 35, de: [4.8, 4.2, 5.6], a: [4.2, 4, 5.4], vise: [0, 0.2, 0.2], focale: 42, flou: 0.4 },
    // Deux pions côte à côte, puis on s'éloigne.
    { t: 36.25, de: [0.6, 3.9, -3.4], a: [0.2, 4.4, -3.4], vise: [0, 0.2, 0.4], net: { case: 'e4', h: 0.5 }, focale: 38, flou: 0.5, allure: 'freine' },
    { t: 38.75, de: [1.8, 3.8, 5.4], a: [-0.6, 5, 9.6], vise: [0, 0.6, 0], viseA: [-0.4, 1.7, -6], net: { case: 'd4', h: 0.6 }, focale: 36, flou: 0.7, allure: 'doux' },
  ],
};
