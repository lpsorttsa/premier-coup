import musique from './french.m4a?url';
import type { Partition } from '../partition.ts';

/**
 * Le film de la French, vu du côté des Noirs. 120 à la minute.
 * L'idée : e6 prépare d5, les Blancs avancent en e5, et tout frappe la base de leur chaîne, d4. Le prix : le fou c8 est enfermé.
 * d4 tombe, e5 tombe aussi, ton pion passe en d4 et ouvre la route du fou, qui soutient le mat en g2.
 * 8. O-O laisse le pion d4 exprès (gambit Milner-Barry) : Stockfish approuve la prise. La vraie faute des Blancs est 14. Rc1.
 */
export const FRENCH: Partition = {
  duree: 42,
  final: 39,
  lieu: { texte: 'FRENCH', t: 3.5, fin: 5.5 },
  titre: 'French Defense',
  accroche: 'Fais tomber d4, et tout s’ouvre.',
  camp: 'b',
  decor: 'paris',
  aube: 0.3,
  musique,
  ambiance: { fond: 0x081233, cle: 0xffdcae, contre: 0x7f9dff, ville: 0xffb850 },
  coups: [
    { t: 6, san: 'e4', d: 0.6, impact: true }, { t: 7.5, san: 'e6', d: 0.6, impact: true }, { t: 9.75, san: 'd4', d: 0.4 }, { t: 10.25, san: 'd5', d: 0.45, impact: true },
    { t: 11.5, san: 'e5', d: 0.5 },
    { t: 16.5, san: 'c5', d: 0.25, impact: true }, { t: 17.25, san: 'c3', d: 0.3 }, { t: 18.25, san: 'Nc6', d: 0.6 }, { t: 18.75, san: 'Nf3', d: 0.4 }, { t: 19.75, san: 'Qb6', d: 0.5 },
    { t: 20.25, san: 'Bd3', d: 0.3 }, { t: 20.75, san: 'cxd4', d: 0.25 }, { t: 21, san: 'cxd4', d: 0.25 }, { t: 21.5, san: 'Bd7', d: 0.25 },
    { t: 24.25, san: 'O-O', d: 0.5 }, { t: 26.5, san: 'Nxd4', d: 0.7, impact: true }, { t: 27, san: 'Nxd4', d: 0.4 }, { t: 27.5, san: 'Qxd4', d: 0.4, impact: true },
    { t: 29, san: 'g3', d: 0.3 }, { t: 29.75, san: 'Qxe5', d: 0.4, impact: true }, { t: 31.25, san: 'Nc3', d: 0.4 }, { t: 32, san: 'd4', d: 0.4, impact: true },
    { t: 32.5, san: 'Ne2', d: 0.3 }, { t: 33, san: 'Bc6', d: 0.4, impact: true }, { t: 34.25, san: 'Bf4', d: 0.3 }, { t: 34.75, san: 'Qd5', d: 0.3, impact: true },
    { t: 35.5, san: 'Rc1', d: 0.4 }, { t: 36.75, san: 'Qg2#', d: 0.75, impact: true },
  ],
  chute: { t: 37.85, d: 1.05, case: 'g1', vers: 1 },
  textes: [
    { t: 1.25, fin: 3.4, texte: 'Contre e4, tu vises une case : *d4*.' },
    { t: 6, fin: 7.5, texte: 'Les Blancs jouent e4.' },
    { t: 7.75, fin: 9.5, texte: 'Tu réponds e6, pour préparer d5.' },
    { t: 11.6, fin: 14.1, texte: 'Les Blancs avancent. Leur chaîne tient sur *d4*.' },
    { t: 14.25, fin: 16.25, texte: 'Le prix à payer : ton fou est enfermé.' },
    { t: 16.6, fin: 18.2, texte: 'Alors tu frappes *d4*.' },
    { t: 18.4, fin: 20, texte: 'Ton cavalier aussi.' },
    { t: 21.75, fin: 24, texte: 'Ta dame et ton cavalier visent *d4*.' },
    { t: 24.25, fin: 26.2, texte: 'Les Blancs roquent et te laissent *d4*.' },
    { t: 27.6, fin: 29.1, texte: '*d4* est tombé.' },
    { t: 29.85, fin: 31.4, texte: 'Sans sa base, e5 tombe aussi.' },
    { t: 32.1, fin: 34.5, texte: 'Ton pion passe en *d4* et ouvre la route du fou.' },
    { t: 34.9, fin: 36.5, texte: 'Ta dame et ton fou visent g2.' },
    { t: 37.8, fin: 38.9, texte: 'Mat.', grand: true },
  ],
  rayons: [
    { t: 7.75, fin: 9.5, de: 'e6', a: 'd5' },
    { t: 11.75, fin: 14.1, de: 'd4', a: 'e5' },
    { t: 14.4, fin: 16.35, de: 'c8', a: 'e6' },
    { t: 16.6, fin: 19.4, de: 'c5', a: 'd4' }, { t: 18.4, fin: 19.4, de: 'c6', a: 'd4' },
    { t: 21.75, fin: 24, de: 'b6', a: 'd4' }, { t: 22.25, fin: 24, de: 'c6', a: 'd4' },
    { t: 28, fin: 29.3, de: 'd4', a: 'e5' },
    { t: 33.1, fin: 34.4, de: 'c6', a: 'g2' },
    { t: 34.9, fin: 36, de: 'c6', a: 'd5' }, { t: 34.9, fin: 36, de: 'd5', a: 'g2' },
    { t: 37, fin: 38.9, de: 'c6', a: 'g2' },
  ],
  lumieres: [
    { t: 2.25, fin: 3.45, cases: ['d4'], nuit: 0.5 },
    { t: 7.7, fin: 9.6, cases: [], nuit: 0.65 },
    { t: 11.7, fin: 14.2, cases: ['d4'], nuit: 0.7 },
    { t: 14.25, fin: 15.3, cases: ['c8'], nuit: 0.45 },
    { t: 14.25, fin: 16.9, cases: [], nuit: 0.45 },
    { t: 16.6, fin: 19.5, cases: [], nuit: 0.68 },
    { t: 21.7, fin: 24.1, cases: [], nuit: 0.72 },
    { t: 25.3, fin: 26.6, cases: ['d4'], nuit: 0.7 },
    { t: 27.9, fin: 29.4, cases: [], nuit: 0.6 },
    { t: 33, fin: 34.5, cases: [], nuit: 0.72 },
    { t: 34.8, fin: 36.3, cases: [], nuit: 0.72 },
    { t: 36.8, fin: 38.9, cases: ['g1'], nuit: 0.65 },
  ],
  ralentis: [{ t: 25.6, fin: 26.4, vitesse: 0.35 }, { t: 35.8, fin: 36.6, vitesse: 0.35 }, { t: 36.75, fin: 37.8, vitesse: 0.5 }],
  plans: [
    // Le fou derrière ses pions, la dame, puis la case d4, vide.
    { t: 0, de: [1.1, 1.5, -0.4], a: [0.7, 1.45, -0.7], vise: { case: 'c8', h: 1.15 }, focale: 22, flou: 1.6 },
    { t: 1.25, de: [2.2, 1.9, -6.6], a: [1.9, 1.85, -6.4], vise: { case: 'd8', h: 1.6 }, focale: 18, flou: 1.6 },
    { t: 2.25, de: [-2.9, 1.7, -2.1], a: [-2.5, 1.5, -1.7], vise: { case: 'd4', h: 0.1 }, focale: 30, flou: 1 },
    { t: 3.5, de: [1, 6, -11.6], a: [0.2, 6.6, -10.4], vise: [0, 8, 4], net: [0, 4, 9], focale: 47, flou: 0.5, allure: 'freine' },
    // e4, e6, d4, d5, e5.
    { t: 5.5, de: [4.31, 2.35, 0.4], a: [3.97, 1.91, 0.39], vise: { piece: 'e2', h: 0.6 }, focale: 34, flou: 0.9 },
    { t: 7, de: [3.75, 2.23, -0.16], a: [3.41, 1.76, -0.49], vise: { piece: 'e7', h: 0.6 }, focale: 34, flou: 0.9 },
    { t: 7.75, de: [2.4, 5.4, -5.2], a: [1.7, 5.2, -4.6], vise: [0, 0, -0.7], net: { case: 'd5' }, focale: 34, flou: 0.4, allure: 'doux' },
    { t: 9.5, de: [-4.1, 1.9, -1.02], a: [-3.76, 1.75, -0.68], vise: [-0.4, 0.45, 0.1], focale: 40, flou: 0.8 },
    { t: 11, de: [0.9, 6, -4.8], a: [0.1, 5.8, -4.3], vise: [0, 0, 0], net: { case: 'd4', h: 0.4 }, focale: 34, flou: 0.4, allure: 'doux' },
    // Le prix : le fou, derrière e6.
    { t: 14.25, de: [-4, 5, -0.2], a: [-3.8, 4.7, -0.4], vise: [-0.65, -0.05, -2.6], net: { case: 'c8', h: 0.8 }, focale: 38, flou: 0.3, allure: 'doux' },
    // Tout sur d4.
    { t: 16.25, de: [0.2, 6.1, -4.4], a: [-0.9, 5.9, -4.2], vise: [-0.9, 0, -0.3], net: { case: 'd4', h: 0.3 }, focale: 36, flou: 0.4, allure: 'doux' },
    { t: 19.5, de: [4.2, 3.4, -3], a: [3.8, 3.2, -2.8], vise: [-0.8, 0.3, 0], focale: 40, flou: 0.6 },
    { t: 21.75, de: [-1.4, 6.2, -4.2], a: [-0.9, 5.9, -3.7], vise: [-1.1, 0, -0.2], net: { case: 'd4', h: 0.3 }, focale: 36, flou: 0.4, allure: 'doux' },
    { t: 24, de: [5.2, 2.2, -0.4], a: [4.9, 2, -0.1], vise: [1.4, 0.6, 2.6], focale: 38, flou: 0.6 },
    { t: 25.25, de: [-4.4, 2.2, 1.2], a: [-3.8, 1.8, 0.9], vise: [-0.6, 0.65, 0.2], net: { case: 'd4', h: 0.6 }, focale: 38, flou: 0.7, allure: 'doux' },
    { t: 27.75, de: [-1, 4.6, -4], a: [-0.7, 4.3, -3.6], vise: [0, 0.4, 0.1], net: { case: 'd4', h: 0.9 }, focale: 38, flou: 0.6 },
    { t: 29.5, de: [4.2, 2.33, -2.18], a: [3.97, 2.2, -1.84], vise: { case: 'e5', h: 0.8 }, focale: 38, flou: 0.8 },
    // Ton pion passe, le fou sort.
    { t: 31, de: [-4.6, 2.1, -1.9], a: [-4.64, 2.37, -1.74], vise: { case: 'd4', h: 0.6 }, focale: 38, flou: 0.7 },
    { t: 32.25, de: [-3.6, 5.2, -4.8], a: [-2.9, 5.4, -4.4], vise: [0.1, 0, 0], net: { case: 'c6', h: 0.6 }, netA: { case: 'e4' }, focale: 50, flou: 0.3, allure: 'doux' },
    { t: 34.5, de: [3.7, 6, -3.6], a: [3.2, 5.6, -3.1], vise: [0.5, 0, 0.5], focale: 46, flou: 0.3, allure: 'doux' },
    { t: 36.25, de: [6.7, 3.4, -1.8], a: [6.4, 3.1, -1.5], vise: [1.9, 0.4, 2], focale: 54, flou: 0.4 },
    { t: 37.25, de: [6, 3.29, -1.02], a: [5.84, 3.26, -1.04], vise: [2.7, 1.3, 3.1], net: { case: 'g2', h: 0.8 }, focale: 48, flou: 0.6, allure: 'freine' },
    { t: 38.25, de: [5, 2.4, -2], a: [0.8, 3.6, -10.8], vise: [2.2, 0.6, 3], viseA: [1.4, 4.2, 8], net: { case: 'g1', h: 0.3 }, focale: 38, flou: 0.7, allure: 'doux' },
  ],
};
