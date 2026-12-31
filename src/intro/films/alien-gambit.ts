import musique from './alien-gambit.m4a?url';
import type { Partition } from '../partition.ts';

/**
 * Le film de l'Alien Gambit, avec les Blancs, seulement contre la Caro-Kann. 120 à la minute.
 * L'idée : un cavalier donné en f7 sort le roi noir de sa maison. Il part de e8 et finit en h4, dans le camp des Blancs.
 * C'est risqué (environ -2,5 après 6.Cxf7) : le film le dit. L'erreur des Noirs est 7...Fg4 ; la bonne réponse était 7...c5.
 */
export const ALIEN_GAMBIT: Partition = {
  duree: 42,
  final: 39,
  lieu: { texte: 'ALIEN', t: 3, fin: 5 },
  titre: 'Alien Gambit',
  accroche: 'Un piège amusant, mais risqué.',
  camp: 'w',
  decor: 'espace',
  aube: 0.3,
  musique,
  ambiance: { fond: 0x0d0c22, cle: 0xf0ffd9, contre: 0xa48cff, ville: 0x8dffb4 },
  risques: ['Nxf7'],
  coups: [
    { t: 5.5, san: 'e4', d: 0.6, impact: true }, { t: 7.25, san: 'c6', d: 0.6, impact: true },
    { t: 9.75, san: 'd4', d: 0.25 }, { t: 10, san: 'd5', d: 0.25 }, { t: 10.25, san: 'Nc3', d: 0.3 }, { t: 10.5, san: 'dxe4', d: 0.25 }, { t: 10.75, san: 'Nxe4', d: 0.3 }, { t: 11, san: 'Nf6', d: 0.3 },
    { t: 11.75, san: 'Ng5', d: 0.6, impact: true }, { t: 14.5, san: 'h6', d: 0.4 },
    { t: 17.25, san: 'Nxf7', d: 1.1, saut: 1.6, impact: true }, { t: 19, san: 'Kxf7', d: 0.6, impact: true },
    { t: 21.5, san: 'Nf3', d: 0.5 }, { t: 25.25, san: 'Bg4', d: 0.7, impact: true }, { t: 27.5, san: 'Ne5+', d: 0.8, saut: 1.2, impact: true },
    { t: 30, san: 'Ke6', d: 0.3 }, { t: 30.5, san: 'Bc4+', d: 0.35 }, { t: 31, san: 'Kf5', d: 0.3 }, { t: 31.5, san: 'Qd3+', d: 0.3 }, { t: 31.75, san: 'Ne4', d: 0.25 },
    { t: 32.25, san: 'Nxg4', d: 0.4, impact: true }, { t: 32.5, san: 'Qd6', d: 0.25 }, { t: 33, san: 'Qf3+', d: 0.3 }, { t: 33.25, san: 'Kg6', d: 0.25 },
    { t: 33.75, san: 'Qxe4+', d: 0.3 }, { t: 34, san: 'Kh5', d: 0.25 }, { t: 34.5, san: 'Qf5+', d: 0.3 }, { t: 34.75, san: 'Kh4', d: 0.25, impact: true },
    { t: 36, san: 'g3+', d: 0.3 }, { t: 36.5, san: 'Qxg3', d: 0.4 }, { t: 37.25, san: 'hxg3#', d: 0.5, impact: true },
  ],
  chute: { t: 38.3, d: 0.95, case: 'h4', vers: 1 },
  textes: [
    { t: 0.6, fin: 2.9, texte: 'Avec les Blancs, un piège venu d’ailleurs.' },
    { t: 5.25, fin: 6.75, texte: 'Tu commences par e4.' },
    { t: 7.25, fin: 9.6, texte: 'Il joue c6, la Caro-\u2060Kann : c’est ton signal.' },
    { t: 11.9, fin: 14.2, texte: 'Ton cavalier vise f7, juste à côté du *roi*.' },
    { t: 14.5, fin: 16.4, texte: 'h6 attaque ton cavalier. Tu recules ?' },
    { t: 17.35, fin: 18.9, texte: 'Non. Tu le donnes en f7 !' },
    { t: 19.1, fin: 21.2, texte: 'Le *roi* le prend et sort de sa maison.' },
    { t: 21.6, fin: 24.9, texte: 'Attention, c’est risqué : s’il répond bien, il gagne.' },
    { t: 25.3, fin: 27.2, texte: 'Son fou sort en g4 ? C’est l’erreur.' },
    { t: 27.6, fin: 29.8, texte: 'Ton cavalier attaque le *roi* et le fou !' },
    { t: 30.1, fin: 32.8, texte: 'Échec après échec, le *roi* s’éloigne de chez lui.' },
    { t: 34.8, fin: 36.8, texte: 'Regarde où il est rendu : chez toi !' },
    { t: 37.9, fin: 38.95, texte: 'Mat.', grand: true },
  ],
  rayons: [
    { t: 11.9, fin: 14.1, de: 'g5', a: 'f7' },
    { t: 14.6, fin: 15.9, de: 'h6', a: 'g5' },
    { t: 15.1, fin: 16.1, de: 'g5', a: 'f7' },
    { t: 21.9, fin: 24.9, de: 'd8', a: 'd4' }, { t: 22.3, fin: 24.9, de: 'f6', a: ['e4', 'g4'] },
    { t: 25.4, fin: 26.6, de: 'g4', a: 'f3' },
    { t: 27.6, fin: 29.7, de: 'e5', a: ['f7', 'g4'] },
    { t: 37.35, fin: 38.4, de: 'g3', a: 'h4' }, { t: 37.35, fin: 38.4, de: 'h1', a: 'h4' },
  ],
  lumieres: [
    { t: 11.8, fin: 14.3, cases: [], nuit: 0.65 },
    { t: 14.4, fin: 16.1, cases: [], nuit: 0.5 },
    { t: 15.7, fin: 17.6, cases: [], nuit: 0.72 }, { t: 17, fin: 18.9, cases: ['f7'], nuit: 0.72 },
    { t: 18.9, fin: 21.3, cases: ['e8', 'f7'], nuit: 0.7 },
    { t: 21.6, fin: 25, cases: [], nuit: 0.6 },
    { t: 27.5, fin: 29.9, cases: [], nuit: 0.7 },
    { t: 29.7, fin: 31.2, cases: ['e6'], nuit: 0.5 }, { t: 30.8, fin: 33.4, cases: ['f5'], nuit: 0.5 }, { t: 33, fin: 34.2, cases: ['g6'], nuit: 0.5 }, { t: 33.7, fin: 35, cases: ['h5'], nuit: 0.5 },
    { t: 34.5, fin: 38.9, cases: ['h4'], nuit: 0.65 }, { t: 35.1, fin: 36.4, cases: ['e8'], nuit: 0.65 },
  ],
  ralentis: [{ t: 16.2, fin: 17.1, vitesse: 0.35 }, { t: 26.8, fin: 27.4, vitesse: 0.45 }, { t: 36.6, fin: 37.2, vitesse: 0.35 }, { t: 37.25, fin: 38.3, vitesse: 0.5 }],
  plans: [
    // Le roi noir chez lui, le pion f7 à côté, puis le cavalier. Le nom sous la soucoupe.
    { t: 0, de: [1.9, 1.75, 0.6], a: [1.6, 1.8, 0.3], vise: { case: 'e8', h: 1.75 }, focale: 17, flou: 1.6 },
    { t: 1, de: [2.9, 1.05, 0.2], a: [2.7, 1, 0], vise: { case: 'f7', h: 0.75 }, focale: 19, flou: 1.6 },
    { t: 2, de: [-4.9, 1.7, 1.2], a: [-4.6, 1.65, 0.95], vise: { case: 'b1', h: 1.15 }, focale: 19, flou: 1.6 },
    { t: 3, de: [0.5, 1.7, 9.8], a: [0.1, 1.9, 8.6], vise: [0, 4.35, -4], net: { case: 'd1', h: 1 }, netA: [0, 2, -5.6], focale: 33, flou: 0.8, allure: 'freine' },
    // e4, c6 : le signal.
    { t: 5, de: [2.85, 2.51, -1.62], a: [2.52, 1.61, -1.07], vise: { piece: 'e2', h: 0.65 }, focale: 36, flou: 0.9 },
    { t: 6.75, de: [-4.19, 2.48, 1.52], a: [-3.74, 1.8, 0.96], vise: { piece: 'c7', h: 0.55 }, focale: 34, flou: 0.9, allure: 'freine' },
    { t: 9.5, de: [4.7, 3.6, 3.8], a: [3.8, 2.8, 3.2], vise: [0.3, 0.3, 0], focale: 40, flou: 0.5 },
    { t: 11.25, de: [-0.56, 2.66, 3.22], a: [-0.41, 2.48, 2.86], vise: { piece: 'b1', h: 0.8 }, focale: 42, flou: 0.8 },
    { t: 12, de: [5.4, 4.6, 1.5], a: [4.7, 4.4, 1], vise: [1.7, 0.2, -1.8], focale: 34, flou: 0.4, allure: 'doux' },
    { t: 14.25, de: [5.7, 1.8, 1.6], a: [5.4, 1.7, 1.2], vise: [2.6, 0.5, -1], focale: 36, flou: 0.6 },
    // Le don.
    { t: 16, de: [0.42, 4.43, 2.91], a: [0.6, 4.32, 2.65], vise: [1.5, 2.35, -2.5], focale: 54, flou: 0.6 },
    { t: 17.25, de: [4.7, 2.6, 0.2], a: [4.2, 2.4, -0.1], vise: { case: 'f7', h: 0.6 }, focale: 34, flou: 0.7, allure: 'freine' },
    { t: 18.75, de: [-1.7, 4.4, 0.8], a: [-1.1, 4.2, 0.5], vise: [1, 0.4, -2.9], focale: 34, flou: 0.4, allure: 'doux' },
    // Le risque : ses pièces à lui, en rouge.
    { t: 21.25, de: [4.3, 3.8, 5], a: [1.6, 4.4, 5.6], vise: [0.3, 0.1, -0.7], focale: 42, flou: 0.3, allure: 'doux' },
    { t: 25, de: [5.6, 2.3, 2.9], a: [5.2, 2.1, 2.5], vise: [1.8, 0.6, 0.6], focale: 44, flou: 0.7, allure: 'freine' },
    { t: 27, de: [-2.93, 3.43, 0.37], a: [-2.52, 1.98, 0.28], vise: { piece: 'g1', h: 0.8 }, focale: 42, flou: 0.7 },
    { t: 27.75, de: [-2.3, 4.7, 1.7], a: [-1.7, 4.6, 1.4], vise: [1.3, 0.6, -1.2], focale: 42, flou: 0.3, allure: 'doux' },
    // La chasse.
    { t: 29.75, de: [2.9, 4.4, 4], a: [3.3, 4.1, 3.4], vise: { piece: 'e8', h: 0.7 }, focale: 38, flou: 0.5 },
    { t: 31.25, de: [5.2, 3.4, -2.8], a: [5, 3.2, -2.4], vise: [1.2, 0.4, 0.1], focale: 40, flou: 0.5 },
    { t: 32.75, de: [5.8, 3.6, 2.6], a: [5.9, 3.5, 2.2], vise: { piece: 'e8', h: 0.7 }, focale: 40, flou: 0.5 },
    { t: 35, de: [0.3, 12.6, 0.3], a: [0.3, 12, 0.3], vise: [0.3, 0, 0.2], focale: 46, flou: 0, roulis: 4 },
    // Le mat : le pion prend, la tour s'ouvre.
    { t: 36.25, de: [6.9, 3, 3.9], a: [6.7, 2.9, 4.1], vise: [2.9, 0.8, 1.4], focale: 43, flou: 0.6 },
    { t: 37.25, de: [6.6, 3.4, 4.3], a: [6.4, 3.2, 4.5], vise: [3.1, 1, 1.5], focale: 43, flou: 0.4, allure: 'freine' },
    { t: 38.5, de: [5.2, 3, 6], a: [0.4, 3.6, 10.6], vise: [3, 0.6, 1], viseA: [-1.4, 5.4, -8], net: { case: 'h4', h: 0.3 }, focale: 38, flou: 0.7, allure: 'doux' },
  ],
};
