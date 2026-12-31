import musique from './italian.m4a?url';
import type { Partition } from '../partition.ts';

/**
 * Le film de l'Italian Game. 150 à la minute : un temps = 0,4 s, une mesure de tarentelle = 0,8 s.
 * L'idée : le fou vise f7, la case que seul le roi garde. Tout finit par là : la dame est laissée exprès (mat de Légal).
 */
export const ITALIAN: Partition = {
  duree: 42,
  tempo: 150,
  final: 39,
  lieu: { texte: 'ITALIAN', t: 3.6, fin: 5.6 },
  titre: 'Italian Game',
  accroche: 'Ton fou vise f7.',
  camp: 'w',
  decor: 'pise',
  aube: 0.2,
  musique,
  ambiance: { fond: 0x24100c, cle: 0xffd2a0, contre: 0xffd2b4, ville: 0xffa850 },
  coups: [
    { t: 6.4, san: 'e4', d: 0.6, impact: true }, { t: 7.2, san: 'e5', d: 0.5 }, { t: 8.4, san: 'Nf3', d: 0.6 }, { t: 9.2, san: 'Nc6', d: 0.5 },
    { t: 10.4, san: 'Bc4', d: 0.8, impact: true },
    { t: 16.8, san: 'd6', d: 0.4 }, { t: 17.6, san: 'Nc3', d: 0.5 }, { t: 18.8, san: 'Bg4', d: 0.7, impact: true },
    { t: 22.4, san: 'h3', d: 0.4 }, { t: 23.2, san: 'Bh5', d: 0.4 },
    { t: 25.6, san: 'Nxe5', d: 1.4, saut: 1.4, impact: true }, { t: 31.2, san: 'Bxd1', d: 0.8, impact: true },
    { t: 33.2, san: 'Bxf7+', d: 0.5, impact: true }, { t: 34.4, san: 'Ke7', d: 0.4 },
    { t: 35.6, san: 'Nd5#', d: 0.8, saut: 1.2, impact: true },
  ],
  chute: { t: 38.5, d: 1.05, case: 'e7', vers: [-0.97, -0.26] },
  textes: [
    { t: 0.8, fin: 3.4, texte: 'Avec les Blancs, vise le point faible.' },
    { t: 6, fin: 7.6, texte: 'Tu joues e4, il répond e5.' },
    { t: 10.8, fin: 13, texte: 'Ton fou vise *f7*.' },
    { t: 13.2, fin: 16, texte: 'Seul le roi noir garde *f7*.' },
    { t: 19.2, fin: 21.8, texte: 'Si ton cavalier bouge, ta dame est prise.' },
    { t: 22.4, fin: 24, texte: 'Tu chasses son fou.' },
    { t: 25.8, fin: 28.2, texte: 'Tu laisses ta dame en prise, exprès.' },
    { t: 28.4, fin: 30.6, texte: 'Fou et cavalier visent *f7*.' },
    { t: 31.2, fin: 33.1, texte: 'Il prend ta dame : c’est l’erreur.' },
    { t: 33.3, fin: 34.9, texte: 'Ton fou prend *f7*.' },
    { t: 35.7, fin: 37.3, texte: 'Le roi n’a plus aucune case.' },
    { t: 37.5, fin: 38.9, texte: 'Mat.', grand: true },
  ],
  rayons: [
    { t: 10.8, fin: 13.1, de: 'c4', a: 'f7' }, { t: 13.3, fin: 16, de: 'e8', a: 'f7' },
    { t: 19.2, fin: 21.8, de: 'g4', a: 'f3' },
    { t: 25.9, fin: 28.2, de: 'h5', a: 'd1' },
    { t: 28.4, fin: 30.4, de: 'c4', a: 'f7' }, { t: 28.8, fin: 30.4, de: 'e5', a: 'f7' },
    { t: 32, fin: 33, de: 'c4', a: 'f7' },
    { t: 35.8, fin: 36.45, de: 'f7', a: ['e6', 'e8'] }, { t: 36.25, fin: 36.9, de: 'e5', a: 'd7' }, { t: 36.7, fin: 37.35, de: 'd5', a: ['e7', 'f6'] },
  ],
  lumieres: [
    { t: 10.7, fin: 13.4, cases: [], nuit: 0.68 }, { t: 13.1, fin: 16.2, cases: ['e8'], nuit: 0.68 },
    { t: 19.1, fin: 22, cases: ['d1'], nuit: 0.6 },
    { t: 25.8, fin: 28.3, cases: ['d1'], nuit: 0.65 },
    { t: 28.3, fin: 30.6, cases: [], nuit: 0.7 },
    { t: 31.9, fin: 33.1, cases: [], nuit: 0.5 },
    { t: 35.7, fin: 37.4, cases: [], nuit: 0.6 },
    { t: 37.3, fin: 38.9, cases: ['e7'], nuit: 0.6 },
  ],
  ralentis: [{ t: 24.4, fin: 25.5, vitesse: 0.4 }, { t: 32.5, fin: 33.1, vitesse: 0.45 }, { t: 35, fin: 35.6, vitesse: 0.5 }],
  plans: [
    // Le fou, le pion f7, son roi, puis le titre devant la tour.
    { t: 0, de: [0.3, 1.5, 6.4], a: [0.8, 1.55, 6.1], vise: { case: 'f1', h: 1.3 }, focale: 17, flou: 1.5 },
    { t: 1.2, de: [2.3, 1.1, 0.6], a: [2.1, 1.05, 0.2], vise: { case: 'f7', h: 0.6 }, focale: 19, flou: 1.6 },
    { t: 2.4, de: [1.6, 1.9, 1.2], a: [1.4, 1.9, 0.8], vise: { case: 'e8', h: 1.6 }, focale: 19, flou: 1.6 },
    { t: 3.6, de: [0.5, 2, 9.8], a: [0.1, 2.1, 8.6], vise: [0, 2, -4], net: [0, 2, -8.5], netA: [0, 2, -8.5], focale: 34, flou: 0.8, allure: 'freine' },
    // Les premiers coups.
    { t: 5.6, de: [2.85, 2.52, -1.87], a: [2.29, 1.64, -1.4], vise: { piece: 'e2', h: 0.65 }, focale: 34, flou: 0.9 },
    { t: 6.8, de: [-1.97, 2.76, 2.33], a: [-1.96, 1.92, 2.19], vise: { piece: 'e7', h: 0.55 }, focale: 34, flou: 0.9 },
    { t: 8, de: [4.9, 3.54, -1.22], a: [4.52, 2.19, -0.85], vise: { piece: 'g1', h: 0.75 }, focale: 38, flou: 0.8 },
    { t: 8.8, de: [-4.88, 3.46, 1.84], a: [-4.86, 2.46, 1.75], vise: { piece: 'b8', h: 0.7 }, focale: 38, flou: 0.8 },
    { t: 9.6, de: [-4.78, 3.25, 2.47], a: [-4.64, 2.23, 2.4], vise: { piece: 'f1', h: 0.85 }, focale: 38, flou: 1, allure: 'freine' },
    // f7, gardée par le roi seul.
    { t: 10.8, de: [-3.6, 4.2, 4], a: [-2.8, 4, 3.6], vise: [0.3, 0.1, -1.1], net: { case: 'f7', h: 0.5 }, focale: 38, flou: 0.4, allure: 'doux' },
    { t: 13.2, de: [-1.2, 5.2, 0.6], a: [-0.5, 4.8, 0.3], vise: [0.9, 0.3, -2.7], net: { case: 'f7', h: 0.5 }, focale: 34, flou: 0.3, allure: 'doux' },
    // Son fou, ton cavalier, ta dame.
    { t: 16.4, de: [-5.4, 2.1, -0.4], a: [-5, 1.9, -0.1], vise: [-0.9, 0.5, 0], focale: 40, flou: 0.6 },
    { t: 18.2, de: [5.6, 4.42, 3.19], a: [5.52, 2.3, 3.08], vise: { piece: 'c8', h: 0.8 }, focale: 40, flou: 0.9 },
    { t: 19.2, de: [0.6, 5, -2.8], a: [0.3, 4.8, -2.3], vise: [0.9, 0.1, 2.1], net: { case: 'f3', h: 0.6 }, focale: 42, flou: 0.4, allure: 'doux' },
    { t: 22, de: [6.12, 2.27, 3.55], a: [5.9, 2.12, 3.21], vise: [3.1, 0.6, 0.3], focale: 38, flou: 0.8 },
    { t: 24, de: [-3.09, 2.8, -1.19], a: [-2.75, 2.05, -0.84], vise: { piece: 'g1', h: 0.8 }, focale: 42, flou: 0.9 },
    { t: 25.8, de: [0.8, 5.8, -3.2], a: [0.5, 5.6, -2.8], vise: [1.3, 0, 1.6], net: { case: 'd1', h: 0.8 }, focale: 44, flou: 0.3, allure: 'doux' },
    { t: 28.4, de: [-2.6, 5.9, 1.4], a: [-1.9, 5.6, 1.1], vise: [0.4, 0, -1.1], net: { case: 'f7', h: 0.5 }, focale: 38, flou: 0.3, allure: 'doux' },
    // Il prend la dame, tu prends f7.
    { t: 30.6, de: [1.3, 2.3, 0.1], a: [1.1, 2.2, 0.3], vise: [-0.3, 0.8, 3.4], focale: 40, flou: 0.7 },
    { t: 32, de: [4.7, 2.9, 0.5], a: [4.41, 2.21, -0.15], vise: [0.9, 0.3, -1.9], viseA: { case: 'f7', h: 0.8 }, net: { case: 'f7', h: 0.7 }, focale: 40, flou: 0.6, allure: 'doux' },
    { t: 34, de: [4.16, 2.65, 0.98], a: [3.94, 2.5, 0.65], vise: [0.8, 0.8, -2.6], focale: 36, flou: 0.6 },
    { t: 35, de: [3.6, 3.1, 3], a: [3.3, 2.9, 2.7], vise: [-0.3, 1, -1.4], focale: 40, flou: 0.5 },
    { t: 35.8, de: [2.8, 4.5, 1.9], a: [2.3, 4.3, 1.5], vise: [0.4, 0.3, -2], net: { case: 'e7', h: 1 }, focale: 38, flou: 0.3, allure: 'doux' },
    { t: 37.4, de: [3.1, 2.68, 1.84], a: [2.76, 2.51, 1.51], vise: [0.3, 0.8, -2.3], focale: 38, flou: 0.6 },
    { t: 38.8, de: [-1.4, 2.4, 3.4], a: [0.6, 3.6, 10.6], vise: [0.5, 0.6, -2.5], viseA: [-1.6, 3.9, -8], net: { case: 'e7', h: 0.3 }, focale: 36, flou: 0.7, allure: 'doux' },
  ],
};
