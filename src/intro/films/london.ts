import musique from './london.m4a?url';
import type { Partition } from '../partition.ts';

/**
 * Le film du London. 120 à la minute : un temps = 0,5 s, une mesure = 2 s, 21 mesures.
 * L'idée : e5 est ta case. Le fou la voit dès le deuxième coup, trois pièces la gardent, le cavalier s'y pose, et c'est lui qui donne le mat.
 * La partie est jugée dans docs/lignes-london.md.
 */
export const LONDON: Partition = {
  duree: 42,
  final: 37.5,
  lieu: { texte: 'LONDON', t: 4, fin: 6 },
  titre: 'London System',
  accroche: 'La case e5 est à toi.',
  camp: 'w',
  decor: 'londres',
  aube: 0.3,
  musique,
  ambiance: { fond: 0x0a121d, cle: 0xffd9b0, contre: 0x86aef0, ville: 0xffb765 },
  coups: [
    { t: 6.5, san: 'd4', d: 0.6 }, { t: 7.5, san: 'd5', d: 0.5 }, { t: 9, san: 'Bf4', d: 1, impact: true },
    { t: 11, san: 'Nf6' }, { t: 11.5, san: 'e3' }, { t: 12, san: 'e6' }, { t: 12.5, san: 'Nf3' },
    { t: 15, san: 'Bd6', d: 0.3 }, { t: 15.25, san: 'Bg3', d: 0.22 }, { t: 15.5, san: 'Bxg3', d: 0.4 }, { t: 15.75, san: 'hxg3', d: 0.22 }, { t: 16, san: 'O-O', d: 0.25 },
    { t: 16.25, san: 'Bd3', d: 0.22 }, { t: 16.5, san: 'c5', d: 0.22 }, { t: 17, san: 'c3', impact: true },
    { t: 20.5, san: 'Nc6' }, { t: 21, san: 'Nbd2' }, { t: 21.5, san: 'b6' },
    { t: 26, san: 'Ne5', d: 1.75, saut: 1.5, impact: true }, { t: 27.5, san: 'Bb7' },
    { t: 29, san: 'Bxh7+', d: 0.75, impact: true }, { t: 30, san: 'Nxh7' }, { t: 31, san: 'Qh5', d: 0.6, impact: true },
    { t: 31.5, san: 'Re8' }, { t: 32, san: 'Qxf7+', d: 0.4, impact: true }, { t: 32.5, san: 'Kh8', d: 0.3 },
    { t: 34, san: 'Ng6#', d: 1.2, saut: 1.4, impact: true },
  ],
  chute: { t: 35.5, d: 1.05, case: 'h8', vers: -1 },
  textes: [
    { t: 1, fin: 3.8, texte: 'Avec les Blancs, une case compte plus que les autres.' },
    { t: 6.2, fin: 7.9, texte: 'Tu commences par d4.' },
    { t: 9.25, fin: 11, texte: 'Ton fou surveille déjà *e5*.' },
    { t: 12.75, fin: 15, texte: 'Fou, pion, cavalier : trois gardiens pour *e5*.' },
    { t: 17.25, fin: 20, texte: 'Une pyramide tient d4. Et d4 tient *e5*.' },
    { t: 21.75, fin: 24, texte: '*e5* est libre, et elle est à toi.' },
    { t: 26.25, fin: 28, texte: 'Ton cavalier s’installe en *e5*.' },
    { t: 29.25, fin: 31.2, texte: 'Ton cavalier soutient toute l’attaque.' },
    { t: 35.5, fin: 37.2, texte: 'Mat.', grand: true },
  ],
  rayons: [
    { t: 9.25, fin: 11, de: 'f4', a: 'e5' },
    { t: 12.75, fin: 15, de: 'f4', a: 'e5' }, { t: 13.25, fin: 15, de: 'd4', a: 'e5' }, { t: 13.75, fin: 15, de: 'f3', a: 'e5' },
    { t: 17.25, fin: 20, de: 'c3', a: 'd4' }, { t: 17.5, fin: 20, de: 'e3', a: 'd4' }, { t: 18.5, fin: 20, de: 'd4', a: 'e5' },
    { t: 21.75, fin: 24, de: 'd4', a: 'e5' }, { t: 22.25, fin: 24, de: 'f3', a: 'e5' },
    { t: 26.5, fin: 28.1, de: 'e5', a: ['f7', 'g6'] },
    { t: 31.25, fin: 32.2, de: 'e5', a: 'f7' },
    { t: 32.75, fin: 33.8, de: 'e5', a: 'g6' },
  ],
  lumieres: [
    { t: 9.2, fin: 10.8, cases: [], nuit: 0.55 },
    { t: 12.6, fin: 15.1, cases: [], nuit: 0.72 },
    { t: 17.1, fin: 20, cases: [], nuit: 0.72 },
    { t: 21.7, fin: 24.2, cases: [], nuit: 0.75 },
    { t: 24, fin: 27.2, cases: ['e5'], nuit: 0.8 },
    { t: 32.8, fin: 34.3, cases: ['g6'], nuit: 0.6 },
    { t: 34.25, fin: 37.4, cases: ['h8'], nuit: 0.7 },
  ],
  ralentis: [{ t: 24.2, fin: 25.9, vitesse: 0.3 }, { t: 29, fin: 29.6, vitesse: 0.45 }, { t: 32.8, fin: 33.9, vitesse: 0.3 }, { t: 34, fin: 35.4, vitesse: 0.5 }],
  plans: [
    // Le noir, puis trois gros plans : le fou, le cavalier, la croix du roi devant l'horloge.
    { t: 0, de: [-0.5, 1.45, 5.6], a: [-1, 1.5, 5.4], vise: { case: 'c1', h: 1.32 }, focale: 17, flou: 1.6 },
    { t: 1.5, de: [-4.9, 1.75, 1.3], a: [-4.6, 1.7, 1.05], vise: { case: 'b1', h: 1.15 }, focale: 19, flou: 1.6 },
    { t: 3, de: [0.85, 1.42, 5.75], a: [0.72, 1.46, 5.62], vise: { case: 'e1', h: 1.98 }, focale: 17, flou: 1.6 },
    { t: 4, de: [0.5, 1, 9.8], a: [0.1, 1.15, 8.6], vise: [0, 2, -4], net: { case: 'd1', h: 1 }, netA: [0, 2, -5.6], focale: 34, flou: 0.8, allure: 'freine' },
    // Deux coups.
    { t: 6, de: [1.6, 0.5, -1.7], a: [1.1, 0.55, -1.5], vise: { piece: 'd2', h: 0.65 }, focale: 34, flou: 1 },
    { t: 7, de: [-2.4, 0.75, 2.1], a: [-2.1, 0.7, 1.7], vise: { piece: 'd7', h: 0.6 }, focale: 34, flou: 1 },
    { t: 8, de: [3.3, 0.8, -1.5], a: [3, 0.7, -1.2], vise: { piece: 'c1', h: 0.85 }, focale: 38, flou: 1.2, allure: 'freine' },
    { t: 9.25, de: [5.6, 3.6, -1.1], a: [4.9, 3.3, -0.8], vise: [0.8, 0.2, 0], net: { case: 'e5', h: 0.1 }, focale: 34, flou: 0.6 },
    // Les trois gardiens de e5, un par un.
    { t: 10.75, de: [6.2, 3.6, 4.4], a: [5.7, 3.5, 4.8], vise: [0.8, 0.2, 0], focale: 40, flou: 0.4 },
    { t: 12.5, de: [1.9, 6.6, 3.6], a: [0.7, 6.4, 3], vise: [0.6, 0, 0.3], net: { case: 'e5' }, focale: 36, flou: 0.4, allure: 'doux' },
    // La mise en place, à toute vitesse.
    { t: 15, de: [5.4, 1.3, -0.2], a: [5.1, 1.2, 0.2], vise: { case: 'g3', h: 0.7 }, focale: 40, flou: 0.7 },
    { t: 15.75, de: [-3.8, 1.8, -1.9], a: [-3.4, 1.6, -1.5], vise: [0.2, 0.5, 0.6], focale: 42, flou: 0.6 },
    { t: 16.75, de: [-3.2, 4.6, 3.6], a: [-1.9, 5.2, 3.3], vise: [-0.1, 0.1, 0.5], net: { case: 'd4', h: 0.4 }, focale: 34, flou: 0.6, allure: 'freine' },
    { t: 20, de: [0, 11.5, 0.1], a: [0, 10.4, 0.1], vise: [0, 0, 0], focale: 46, flou: 0, roulis: 8 },
    // La case vide, puis le saut.
    { t: 21.75, de: [-3.6, 5, 1.6], a: [-2.7, 3.7, 1.1], vise: { case: 'e5', h: 0.1 }, focale: 34, flou: 0.6, allure: 'doux' },
    { t: 24, de: [3.4, 0.35, 0.4], a: [2.9, 0.25, -0.1], vise: { piece: 'g1', h: 0.75 }, focale: 42, flou: 1 },
    { t: 26.5, de: [-2.6, 3.8, 0.9], a: [-2, 3.3, 0.3], vise: [1.3, 0.3, -1.6], net: { case: 'e5', h: 0.8 }, focale: 38, flou: 0.6 },
    // L'attaque.
    { t: 28, de: [-3, 2.7, 3.2], a: [-2.7, 2.5, 2.9], vise: { case: 'h7', h: 0.6 }, net: { case: 'd3', h: 1.2 }, netA: { case: 'h7', h: 0.6 }, focale: 30, flou: 1.2, allure: 'elance' },
    { t: 29, de: [6.6, 2.5, 0.2], a: [6.3, 2.3, -0.2], vise: { case: 'h7', h: 0.9 }, focale: 36, flou: 0.8, allure: 'freine' },
    { t: 29.75, de: [5.4, 3.3, -5.4], a: [5.2, 3.1, -5.2], vise: { case: 'h7', h: 0.6 }, focale: 36, flou: 0.8 },
    { t: 30.5, de: [6.6, 2.6, -2.6], a: [6.4, 2.4, -2.3], vise: { piece: 'd1', h: 0.95 }, focale: 44, flou: 0.9 },
    { t: 31.25, de: [1.4, 4, -7], a: [1.4, 3.7, -6.6], vise: { case: 'f7', h: 0.9 }, focale: 36, flou: 0.8 },
    { t: 32.25, de: [5.4, 1.2, 3], a: [4.75, 0.75, 1.5], vise: [2.7, 1, -2.6], viseA: { piece: 'g1', h: 0.95 }, net: { case: 'h8', h: 1.4 }, netA: { piece: 'g1', h: 0.8 }, focale: 40, flou: 1.1, allure: 'doux' },
    { t: 34.25, de: [0.4, 2.6, -7], a: [0.8, 2.3, -6.7], vise: [2.6, 0.95, -3.1], focale: 38, flou: 0.4, allure: 'freine' },
    // On s'éloigne.
    { t: 36.5, de: [4.4, 2.6, 2.6], a: [-0.8, 3.6, 10.6], vise: [2, 0.6, -3], viseA: [-1.6, 3.9, -8], net: { case: 'h8', h: 0.3 }, focale: 36, flou: 0.7, allure: 'doux' },
  ],
};
