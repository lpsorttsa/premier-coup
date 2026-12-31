import musique from './ruy-lopez.m4a?url';
import type { Partition } from '../partition.ts';

/**
 * Le film du Ruy Lopez. 120 à la minute, mais compté en douze à l'espagnole : un tour = 3 s, accents à 0 · 0,75 · 1,5 · 2 · 2,5.
 * L'idée : le cavalier c6 est le seul gardien de e5, et ton fou s'en prend à lui. Tour et cavalier s'ajoutent, le gardien tombe en e5, la colonne e est ouverte.
 */
export const RUY_LOPEZ: Partition = {
  duree: 42,
  final: 39,
  lieu: { texte: 'RUY LOPEZ', t: 3.75, fin: 5.75 },
  titre: 'Ruy Lopez',
  accroche: 'Ton fou attaque le gardien de e5.',
  camp: 'w',
  decor: 'barcelone',
  aube: 0.3,
  musique,
  ambiance: { fond: 0x1f0d10, cle: 0xffcd98, contre: 0xe58f86, ville: 0xff9d4d },
  coups: [
    { t: 6, san: 'e4', d: 0.6, impact: true }, { t: 6.75, san: 'e5', d: 0.4 }, { t: 8, san: 'Nf3', d: 0.8 }, { t: 10.5, san: 'Nc6', d: 0.8 },
    { t: 13.5, san: 'Bb5', d: 0.9, impact: true },
    { t: 18, san: 'Nf6', d: 0.4 }, { t: 18.75, san: 'O-O', d: 0.5 }, { t: 20, san: 'Nxe4', d: 0.6 }, { t: 21.75, san: 'Re1', d: 0.6, impact: true }, { t: 23.5, san: 'Nd6', d: 0.5 },
    { t: 27, san: 'Nxe5', d: 0.6, impact: true }, { t: 27.75, san: 'Nxe5', d: 0.4 }, { t: 28.5, san: 'Rxe5+', d: 0.5, impact: true },
    { t: 30, san: 'Be7', d: 0.25 }, { t: 30.25, san: 'Nc3', d: 0.25 }, { t: 30.5, san: 'Nxb5', d: 0.25 }, { t: 30.75, san: 'Nd5', d: 0.25 }, { t: 31, san: 'O-O', d: 0.25 },
    { t: 31.5, san: 'Nxe7+', d: 0.4, impact: true }, { t: 32, san: 'Kh8', d: 0.25 }, { t: 32.5, san: 'Qh5', d: 0.5 }, { t: 32.75, san: 'g6', d: 0.22 }, { t: 33, san: 'Qh6', d: 0.22 }, { t: 33.25, san: 'd6', d: 0.22 },
    { t: 33.75, san: 'Rh5', d: 0.45, impact: true }, { t: 34.5, san: 'gxh5', d: 0.4 },
    { t: 36, san: 'Qf6#', d: 0.5, impact: true },
  ],
  chute: { t: 37.2, d: 1.05, case: 'h8', vers: [-0.57, 0.82] },
  textes: [
    { t: 0.9, fin: 3.5, texte: 'Avec les Blancs, tu vas attaquer un *gardien*.' },
    { t: 6, fin: 7.9, texte: 'Tu joues e4, les Noirs répondent e5.' },
    { t: 8.1, fin: 9.9, texte: 'Ton cavalier attaque e5.' },
    { t: 10.6, fin: 12.75, texte: 'Leur cavalier la garde : c’est le *gardien*.' },
    { t: 13.6, fin: 15.2, texte: 'Ton fou vise ce *gardien*.' },
    { t: 15.3, fin: 17.6, texte: 'e5 n’a que lui, et il est sous pression.' },
    { t: 20.1, fin: 21.7, texte: 'Les Noirs prennent ton pion e4.' },
    { t: 21.8, fin: 23.75, texte: 'Ta tour arrive sur la colonne e.' },
    { t: 24, fin: 26.4, texte: 'Deux attaquants sur e5, un seul *gardien*.' },
    { t: 27.4, fin: 29.9, texte: 'Le *gardien* tombe, la colonne e est ouverte !' },
    { t: 31.25, fin: 33.5, texte: 'Ton cavalier entre en e7, ta tour le garde.' },
    { t: 33.8, fin: 35.9, texte: 'Ta tour se donne : ta dame peut passer.' },
    { t: 37.25, fin: 38.9, texte: 'Mat.', grand: true },
  ],
  rayons: [
    { t: 8.1, fin: 10, de: 'f3', a: 'e5' },
    { t: 10.75, fin: 12.75, de: 'c6', a: 'e5' },
    { t: 13.6, fin: 17.6, de: 'b5', a: 'c6' }, { t: 15, fin: 17.6, de: 'c6', a: 'e5' }, { t: 15.75, fin: 17.6, de: 'f3', a: 'e5' },
    { t: 21.8, fin: 23, de: 'e1', a: 'e4' },
    { t: 23.75, fin: 26.4, de: 'e1', a: 'e5' }, { t: 24.25, fin: 26.4, de: 'f3', a: 'e5' }, { t: 24.75, fin: 26.4, de: 'c6', a: 'e5' }, { t: 25.25, fin: 26.4, de: 'b5', a: 'c6' },
    { t: 28.55, fin: 29.75, de: 'e5', a: 'e8' },
    { t: 31.55, fin: 32.25, de: 'e5', a: 'e7' },
    { t: 34.55, fin: 35.5, de: 'h6', a: 'f6' }, { t: 34.6, fin: 35.6, de: 'e7', a: 'g8' },
  ],
  lumieres: [
    { t: 8.1, fin: 10, cases: [], nuit: 0.55 },
    { t: 10.7, fin: 12.8, cases: ['c6'], nuit: 0.7 },
    { t: 13.6, fin: 17.7, cases: [], nuit: 0.72 },
    { t: 21.8, fin: 23, cases: [], nuit: 0.55 },
    { t: 23.7, fin: 26.6, cases: [], nuit: 0.74 },
    { t: 28.5, fin: 29.8, cases: ['e8'], nuit: 0.65 },
    { t: 34.5, fin: 35.9, cases: [], nuit: 0.65 },
    { t: 36, fin: 38.9, cases: ['h8'], nuit: 0.6 },
  ],
  ralentis: [{ t: 12.7, fin: 13.4, vitesse: 0.45 }, { t: 26.5, fin: 27, vitesse: 0.4 }, { t: 35, fin: 35.9, vitesse: 0.35 }, { t: 36, fin: 37.1, vitesse: 0.5 }],
  plans: [
    // Le noir : le fou, le cavalier, puis le gardien d'en face.
    { t: 0, de: [1.5, 1.45, 5.7], a: [1.9, 1.5, 5.5], vise: { case: 'f1', h: 1.32 }, focale: 17, flou: 1.6 },
    { t: 1.5, de: [4.7, 1.7, 1.4], a: [4.4, 1.65, 1.15], vise: { case: 'g1', h: 1.15 }, focale: 19, flou: 1.6 },
    { t: 2.5, de: [-3.9, 1.5, -0.8], a: [-3.7, 1.5, -0.95], vise: { case: 'b8', h: 1.1 }, focale: 26, flou: 1.5 },
    { t: 3.75, de: [0.5, 2, 9.8], a: [0.1, 2.1, 8.6], vise: [0, 2, -4], net: [0, 2, -8.5], netA: [0, 2, -8.5], focale: 34, flou: 0.8, allure: 'freine' },
    // e4, e5, puis l'attaquant et le gardien.
    { t: 5.75, de: [3.75, 1.71, 0.98], a: [3.3, 1.51, 0.54], vise: [0.5, 0.45, 0.2], focale: 38, flou: 0.8 },
    { t: 7.25, de: [4.4, 2.6, 3.4], a: [3.8, 3.4, 2.4], vise: [1, 0.3, 0.7], focale: 38, flou: 0.6, allure: 'doux' },
    { t: 9.75, de: [-4.2, 2.6, 2.2], a: [-3.6, 3.4, 1.4], vise: [-0.7, 0.4, -1.4], focale: 40, flou: 0.6, allure: 'doux' },
    // Le fou vise le gardien, puis la chaîne au complet.
    { t: 12.75, de: [-4.87, 3.36, 1.14], a: [-4.63, 1.82, 0.96], vise: { piece: 'f1', h: 0.85 }, focale: 40, flou: 1, allure: 'freine' },
    { t: 13.75, de: [0.9, 2.7, 2], a: [0.5, 2.9, 1.6], vise: [-2, 0.5, -1], focale: 34, flou: 0.6 },
    { t: 15, de: [-1.2, 7, 2.8], a: [-0.5, 6.9, 2.4], vise: [-0.4, 0, -0.1], net: { case: 'e5' }, focale: 38, flou: 0.4, allure: 'doux' },
    // Il va chercher e4, la tour arrive.
    { t: 17.75, de: [5.8, 2.6, 3.8], a: [5.4, 2.4, 3.4], vise: [1.4, 0.5, 1], focale: 42, flou: 0.6 },
    { t: 19.25, de: [-2.75, 2.29, 2.74], a: [-2.41, 2.11, 2.4], vise: { case: 'e4', h: 0.8 }, focale: 40, flou: 0.8 },
    { t: 21, de: [1.3, 3.9, 7.4], a: [0.9, 4.5, 7], vise: [0.5, 0.2, 0.3], focale: 42, flou: 0.4, allure: 'doux' },
    { t: 23.25, de: [1.4, 8.6, 3.8], a: [0.5, 8.6, 3.4], vise: [-0.3, 0, 0.9], net: { case: 'e5' }, focale: 42, flou: 0.3, allure: 'doux' },
    // Trois prises en e5.
    { t: 26.5, de: [3.75, 1.96, 1.07], a: [3.41, 1.79, 0.73], vise: { case: 'e5', h: 0.6 }, focale: 40, flou: 0.8 },
    { t: 27.5, de: [-2.97, 2.18, 1.85], a: [-2.64, 2.03, 1.63], vise: { case: 'e5', h: 0.6 }, focale: 40, flou: 0.8 },
    { t: 28.25, de: [2.6, 3, 3.2], a: [2.2, 2.8, 2.6], vise: [0.5, 0.4, -1.9], focale: 40, flou: 0.6, allure: 'freine' },
    // À toute vitesse vers le roi.
    { t: 30, de: [-5, 3.4, 2.2], a: [-4.6, 3.2, 1.8], vise: [-0.4, 0.4, -1], focale: 44, flou: 0.5 },
    { t: 31.25, de: [3.9, 3.4, 1.4], a: [3.6, 3.2, 1.1], vise: [1, 0.4, -2.3], focale: 40, flou: 0.6 },
    { t: 32.25, de: [6.4, 2.2, 1], a: [6.1, 2.1, 0.6], vise: [2.9, 0.7, -1.7], focale: 42, flou: 0.6 },
    { t: 33.5, de: [5.71, 3.6, 2.38], a: [5.38, 3.4, 2.05], vise: [2.8, 0.7, -1.2], focale: 40, flou: 0.7 },
    { t: 34.5, de: [4.4, 5.2, 1.6], a: [3.7, 4.8, 1.2], vise: [2.1, 0.2, -2.2], focale: 40, flou: 0.4, allure: 'doux' },
    { t: 35.75, de: [7.65, 2.92, -0.34], a: [7.64, 2.89, -0.48], vise: [2.6, 0.85, -2.5], focale: 40, flou: 0.6, allure: 'freine' },
    { t: 36.75, de: [3.2, 3.84, 2.9], a: [3.1, 3.7, 2.6], vise: [2.5, 0.9, -2.8], net: { case: 'g8', h: 0.6 }, focale: 38, flou: 0.6, allure: 'freine' },
    { t: 38.5, de: [4.4, 2.6, 2.6], a: [-0.8, 3.6, 10.6], vise: [2.2, 0.6, -3], viseA: [-1.6, 3.9, -8], net: { case: 'h8', h: 0.3 }, focale: 36, flou: 0.7, allure: 'doux' },
  ],
};
