import musique from './nimzo-indian.m4a?url';
import type { Partition } from '../partition.ts';

/**
 * Le film de la Nimzo-Indian, vu du côté des Noirs. 120 temps à la minute, trois croches par temps.
 * L'idée : le cavalier blanc c3 garde e4 ; ton fou b4 enlève ce gardien ; quand le fou blanc s'en va aussi, e4 est à ton cavalier.
 * La tour a8 est donnée exprès : le pion prend le fou en e2 et ferme d1 et f1.
 * Le mat : la dame f2, soutenue par le cavalier e4, qui garde aussi d2 ; le pion e2 garde d1 et f1.
 */
export const NIMZO_INDIAN: Partition = {
  duree: 42,
  final: 39.6,
  lieu: { texte: 'NIMZO-INDIAN', t: 3.5, fin: 5.5 },
  titre: 'Nimzo-Indian Defense',
  accroche: 'Enlève le gardien, prends la case.',
  camp: 'b',
  decor: 'copenhague',
  aube: 0.3,
  musique,
  ambiance: { fond: 0x111d38, cle: 0xffe0bc, contre: 0xb4c8f2, ville: 0xffb75e },
  coups: [
    { t: 6, san: 'd4', d: 0.6, impact: true }, { t: 7, san: 'Nf6', d: 0.6, impact: true }, { t: 9, san: 'c4', d: 0.5 }, { t: 9.5, san: 'e6' },
    { t: 11.5, san: 'Nc3', d: 0.6, impact: true }, { t: 14, san: 'Bb4', d: 0.6, impact: true },
    { t: 16.5, san: 'e3' }, { t: 17, san: 'O-O' }, { t: 18, san: 'Bd3', d: 0.5 }, { t: 19.5, san: 'd5', d: 0.5 }, { t: 20.5, san: 'a3' },
    { t: 21.5, san: 'Bxc3+', d: 0.6, impact: true }, { t: 22.5, san: 'bxc3' },
    { t: 23.5, san: 'e5' }, { t: 24, san: 'a4' }, { t: 24.5, san: 'c6' }, { t: 25, san: 'Qb3' }, { t: 25.5, san: 'Be6' }, { t: 26, san: 'Be2', d: 0.5 },
    { t: 28, san: 'exd4' }, { t: 28.5, san: 'Nf3' }, { t: 29, san: 'dxc4' }, { t: 29.5, san: 'Qxb7' }, { t: 30.5, san: 'd3' },
    { t: 31.5, san: 'Qxa8' }, { t: 32.5, san: 'dxe2', impact: true }, { t: 33.5, san: 'Nd4' }, { t: 34.5, san: 'Ne4', d: 0.7, impact: true },
    { t: 36, san: 'Qxa7' }, { t: 36.5, san: 'Qh4', impact: true }, { t: 37.5, san: 'a5' }, { t: 38.5, san: 'Qxf2#', d: 0.5, impact: true },
  ],
  chute: { t: 39.4, d: 0.65, case: 'e1', vers: [-0.88, -0.47] },
  textes: [
    { t: 0.7, fin: 3.3, texte: 'Avec les Noirs, contre d4, tu vises une case : *e4*.' },
    { t: 6, fin: 7.1, texte: 'Les Blancs jouent d4.' },
    { t: 7.1, fin: 9.2, texte: 'Ton cavalier répond et vise *e4*.' },
    { t: 9.6, fin: 11.2, texte: 'e6 ouvre le chemin à ton fou.' },
    { t: 11.6, fin: 13.4, texte: 'Son cavalier c3 garde *e4*.' },
    { t: 14.1, fin: 16.1, texte: 'Ton fou en b4 vise ce gardien.' },
    { t: 18.1, fin: 19.4, texte: 'Son fou vient garder *e4*.' },
    { t: 19.6, fin: 21.4, texte: 'Ton pion et ton cavalier visent *e4*.' },
    { t: 21.6, fin: 23.3, texte: 'Ton fou prend le gardien : échec !' },
    { t: 26.1, fin: 28.3, texte: 'Son fou recule : plus personne ne garde *e4*.' },
    { t: 29.3, fin: 30.45, texte: 'Sa dame vise ta tour a8.' },
    { t: 30.45, fin: 32.95, texte: 'Tu donnes ta tour exprès, pour prendre son fou.' },
    { t: 33, fin: 34.45, texte: 'Ton pion e2 ferme d1 et f1.' },
    { t: 34.6, fin: 36.4, texte: 'Ton cavalier se pose en *e4*.' },
    { t: 36.55, fin: 38.4, texte: 'Ta dame vise f2, soutenue depuis *e4*.' },
    { t: 38.6, fin: 39.5, texte: 'Mat.', grand: true },
  ],
  rayons: [
    { t: 7.3, fin: 9, de: 'f6', a: 'e4' },
    { t: 9.8, fin: 11, de: 'f8', a: 'b4' },
    { t: 11.9, fin: 13.5, de: 'c3', a: 'e4' },
    { t: 14.3, fin: 16, de: 'b4', a: 'c3' }, { t: 14.7, fin: 16, de: 'c3', a: 'e4' },
    { t: 18.15, fin: 19.25, de: 'd3', a: 'e4' },
    { t: 19.7, fin: 20.75, de: 'd5', a: 'e4' }, { t: 19.7, fin: 20.75, de: 'f6', a: 'e4' },
    { t: 26.5, fin: 27.7, de: 'd5', a: 'e4' }, { t: 26.5, fin: 27.7, de: 'f6', a: 'e4' },
    { t: 29.65, fin: 30.45, de: 'b7', a: 'a8' },
    { t: 30.55, fin: 31.25, de: 'd3', a: 'e2' },
    { t: 32.7, fin: 33.75, de: 'e2', a: ['d1', 'f1'] },
    { t: 34.85, fin: 36.1, de: 'e4', a: ['f2', 'd2'] },
    { t: 36.65, fin: 37.95, de: 'h4', a: 'f2' }, { t: 36.65, fin: 37.95, de: 'e4', a: 'f2' },
    { t: 38.65, fin: 39.5, de: 'e4', a: ['f2', 'd2'] }, { t: 38.65, fin: 39.5, de: 'e2', a: ['d1', 'f1'] },
  ],
  lumieres: [
    { t: 2.6, fin: 3.8, cases: ['e4'], nuit: 0.6 },
    { t: 7.2, fin: 9, cases: [], nuit: 0.64 },
    { t: 9.7, fin: 11.1, cases: [], nuit: 0.6 },
    { t: 11.8, fin: 13.5, cases: [], nuit: 0.68 },
    { t: 14.2, fin: 16.1, cases: [], nuit: 0.7 },
    { t: 18.05, fin: 19.3, cases: [], nuit: 0.62 },
    { t: 19.6, fin: 20.8, cases: [], nuit: 0.62 },
    { t: 26.3, fin: 27.9, cases: ['e4'], nuit: 0.7 },
    { t: 29.55, fin: 31.25, cases: [], nuit: 0.55 },
    { t: 32.65, fin: 33.8, cases: [], nuit: 0.6 },
    { t: 34.75, fin: 36.2, cases: [], nuit: 0.55 },
    { t: 36.55, fin: 38, cases: [], nuit: 0.62 },
    { t: 38.55, fin: 39.6, cases: ['e1'], nuit: 0.6 },
  ],
  ralentis: [{ t: 20.9, fin: 21.4, vitesse: 0.45 }, { t: 33.85, fin: 34.4, vitesse: 0.4 }, { t: 38, fin: 38.6, vitesse: 0.35 }],
  plans: [
    // Son cavalier, ton fou, ton cavalier, la case e4, puis le nom devant le port.
    { t: 0, de: [-4.9, 1.95, 0.9], a: [-4.6, 1.9, 0.75], vise: { case: 'b1', h: 1.15 }, focale: 20, flou: 1.6 },
    { t: 1, de: [3.6, 2.1, -6.4], a: [3.3, 2.05, -6.3], vise: { case: 'f8', h: 1.25 }, focale: 20, flou: 1.6 },
    { t: 1.75, de: [4.9, 1.95, -0.9], a: [4.6, 1.9, -0.75], vise: { case: 'g8', h: 1.15 }, focale: 20, flou: 1.6 },
    { t: 2.5, de: [-1.8, 3.6, -3.2], a: [-1.5, 3.4, -2.9], vise: { case: 'e4', h: 0.1 }, focale: 34, flou: 0.8 },
    { t: 3.5, de: [-0.5, 2, -9.8], a: [-0.1, 2.1, -8.6], vise: [0, 2, 4], net: [0, 2, 8.5], netA: [0, 2, 8.5], focale: 34, flou: 0.8, allure: 'freine' },
    // d4, puis ton cavalier regarde e4.
    { t: 5.5, de: [2.9, 2, -1.8], a: [2.6, 1.9, -1.5], vise: { piece: 'd2', h: 0.6 }, focale: 36, flou: 0.9 },
    { t: 6.5, de: [-3.4, 4.8, -4.2], a: [-2.8, 4.6, -3.9], vise: [0.9, 0.1, -0.5], focale: 38, flou: 0.4, allure: 'doux' },
    { t: 8.75, de: [-2.6, 6.8, -6], a: [-1.8, 6.6, -5.6], vise: [-0.4, 0, -1.2], focale: 45, flou: 0.4, allure: 'doux' },
    // Le gardien.
    { t: 11, de: [-4.8, 3.8, -1.6], a: [-4.5, 3.6, -1.3], vise: [-1.7, 0.5, 1.9], focale: 36, flou: 0.6 },
    { t: 11.75, de: [1, 6.6, -2.4], a: [0.5, 6.4, -2.1], vise: [-0.5, 0, 0.9], focale: 34, flou: 0.4, allure: 'doux' },
    { t: 13.5, de: [-5.2, 4.4, -3.6], a: [-4.9, 4.2, -3.2], vise: [-1.4, 0.2, -0.4], focale: 44, flou: 0.5 },
    { t: 14.25, de: [1.4, 5.4, -3.2], a: [0.8, 5.2, -2.9], vise: [-1, 0, 0.9], focale: 38, flou: 0.4, allure: 'doux' },
    // Le roque, un deuxième gardien, le pion d5.
    { t: 16.25, de: [5.4, 4.8, -5], a: [5, 4.6, -4.6], vise: [0.8, 0.3, -0.6], focale: 46, flou: 0.4 },
    { t: 17.75, de: [3, 5.2, -2.8], a: [2.6, 5, -2.5], vise: [-0.3, 0, 1], focale: 38, flou: 0.4, allure: 'doux' },
    { t: 19.25, de: [-3.4, 5.6, -3.6], a: [-2.9, 5.4, -3.3], vise: [0.4, 0, -0.2], focale: 40, flou: 0.4, allure: 'doux' },
    // Le gardien tombe.
    { t: 21, de: [-5, 4.6, -1.4], a: [-4.6, 4.3, -1], vise: [-1.7, 0.3, 1.2], focale: 40, flou: 0.6 },
    { t: 23, de: [-4.4, 6.4, -5], a: [-3.8, 6.2, -4.6], vise: [0, 0.1, 0], focale: 50, flou: 0.4 },
    { t: 25.75, de: [-2.6, 5.6, -3.4], a: [-2.1, 5.3, -3], vise: [0.4, 0, 0.8], focale: 42, flou: 0.4, allure: 'doux' },
    // La tour donnée exprès.
    { t: 27.75, de: [4.6, 5.6, -4.4], a: [4.2, 5.4, -4], vise: [0, 0.2, 0], focale: 48, flou: 0.4 },
    { t: 29.25, de: [-5.8, 5.4, -1], a: [-5.5, 5.2, -1.2], vise: [-2.6, 0.2, -2.7], focale: 38, flou: 0.4 },
    { t: 30.25, de: [-3, 5.2, -1.4], a: [-2.6, 5, -1.2], vise: [0, 0.1, 1.8], focale: 38, flou: 0.4, allure: 'doux' },
    { t: 31.25, de: [-6, 5.2, -0.6], a: [-5.8, 5, -0.8], vise: [-3, 0.2, -2.8], focale: 40, flou: 0.4 },
    { t: 32, de: [-2.8, 5.4, -1.4], a: [-2.4, 5.2, -1.2], vise: [0.4, 0.1, 2.5], focale: 40, flou: 0.4, allure: 'doux' },
    // Le cavalier prend la case.
    { t: 33.75, de: [4.8, 3.8, -3], a: [4.4, 3.5, -2.7], vise: { piece: 'g8', h: 0.6 }, focale: 44, flou: 0.6 },
    { t: 34.75, de: [2.4, 5.4, -2.2], a: [-1.4, 8.4, -4.8], vise: [0.9, 0.2, 1.4], viseA: [-0.5, 0, 0], focale: 46, flou: 0.3, allure: 'doux' },
    { t: 36.25, de: [5.6, 5.6, -3], a: [5.2, 5.4, -2.6], vise: [1.7, 0.1, 0.9], focale: 44, flou: 0.4, allure: 'doux' },
    { t: 38, de: [2, 6.4, -1.8], a: [1.6, 6.1, -1.5], vise: [0.5, 0.45, 2.5], focale: 45, flou: 0.4, allure: 'freine' },
    { t: 39.5, de: [2.2, 3.6, -3.6], a: [0.4, 3.6, -10.6], vise: [0.4, 0.5, 3], viseA: [-0.6, 4.2, 8], net: { case: 'e1', h: 0.3 }, focale: 38, flou: 0.7, allure: 'doux' },
  ],
};
