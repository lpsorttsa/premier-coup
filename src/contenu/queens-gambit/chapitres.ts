import type { Chapitre } from '../types.ts';

const ex = (groupe: string, ...n: number[]) => n.map((k) => `queens-gambit-${groupe}-${String(k).padStart(2, '0')}`);
const C4 = 'd4 d5 c4';
const E6 = `${C4} e6 Nc3`;
/** La partie complète : le pion prêté revient, le centre avance, et h7 tombe. */
const H7 = `${C4} dxc4 e3 Nf6 Bxc4 e6 Nf3 Be7 O-O O-O Nc3 c6 Qe2 b5 Bd3`;

export const CHAPITRES_QUEENS_GAMBIT: Chapitre[] = [
  {
    id: 'depart', nom: 'Les premiers coups', detail: 'Prête un pion, vise le centre',
    but: { dit: 'Un pion et un cavalier appuient sur d5.', cases: ['d5'], fleches: ['c4d5', 'c3d5'] },
    avant: '',
    coups: [
      { san: 'd4', dit: 'Prends le centre avec ce pion.', cases: ['c5', 'e5'], reponse: 'd5' },
      { san: 'c4', dit: 'Attaque son pion d5. Tu lui prêtes c4, tu le reprendras.', fleches: ['c4d5'], reponse: 'e6' },
      { san: 'Nc3', dit: 'Il protège d5. Ajoute un attaquant : ton cavalier.', fleches: ['c3d5', 'c4d5'] },
    ],
    retenir: 'd4, c4, puis le cavalier en c3 : tout appuie sur d5.',
    exercices: ex('bases', 1, 2, 3, 4, 5, 6),
  },
  {
    id: 'pieces', nom: 'Tes pièces sortent', detail: 'Le fou d’abord, le pion e3 ensuite',
    but: { dit: 'Ton fou est dehors, et ton centre est solide.', cases: ['g5', 'e3', 'd4'] },
    avant: E6, reponse: 'Nf6',
    coups: [
      { san: 'Bg5', dit: 'Son cavalier garde d5. Cloue-le devant sa dame.', fleches: ['g5d8'], reponse: 'Be7' },
      { san: 'e3', dit: 'Ton fou est dehors. Maintenant, ce pion peut tenir d4.', fleches: ['e3d4'], reponse: 'O-O' },
      { san: 'Nf3', dit: 'Sors ton autre cavalier : il surveille e5.', fleches: ['f3e5'] },
    ],
    epilogue: {
      piege: true, avant: `${E6} Nf6 Bg5 Nbd7 cxd5 exd5`, coups: ['Nxd5', 'Nxd5'], cases: ['d5'],
      dit: 'Son cavalier a l’air cloué, mais il reprend : tu perds une pièce.',
    },
    retenir: 'Le fou sort en g5, puis e3, puis le cavalier.',
    exercices: ex('bases', 7, 8, 9, 10, 11),
  },
  {
    id: 'roque', nom: 'Le roi à l’abri', detail: 'Tes pièces sont prêtes, tu roques',
    but: { dit: 'Tes fous et tes cavaliers sont sortis. Ton roi est à l’abri.', cases: ['g1'] },
    avant: `${E6} Nf6 Bg5 Be7 e3 O-O Nf3`, reponse: 'h6',
    coups: [
      { san: 'Bh4', dit: 'Il chasse ton fou. Recule en h4 : ton fou vise toujours son cavalier.', menace: ['h6g5'], fleches: ['h4f6'], reponse: 'b6' },
      { san: 'Bd3', dit: 'Ton autre fou regarde h7, à côté de son roi.', fleches: ['d3h7'], reponse: 'Bb7' },
      { san: 'O-O', dit: 'Mets ton roi à l’abri.', cases: ['g1'] },
    ],
    retenir: 'Fous et cavaliers dehors, puis le roque. Ensuite, tu attaques.',
    exercices: ex('bases', 12, 13, 14, 15, 16),
  },
  {
    id: 'attaque', nom: 'L’attaque', detail: 'Ton centre avance, et h7 tombe',
    but: { dit: 'Échec et mat en h7. Tout est parti de ton centre.', cases: ['g8', 'h7'] },
    avant: H7, reponse: 'Bb7',
    coups: [
      { san: 'e4', dit: 'Son pion d5 est parti. Avance : le centre est à toi.', cases: ['d4', 'e4'], reponse: 'Nbd7' },
      { san: 'e5', dit: 'Son cavalier garde h7, près de son roi. Chasse-le !', fleches: ['e5f6'], reponse: 'Nd5' },
      { san: 'Qe4', dit: 'Seul son roi garde encore h7. Vise ce pion avec ta dame.', fleches: ['e4h7'], reponse: 'Nxc3' },
      { san: 'Qxh7#', dit: 'Il prend ton cavalier, mais il oublie h7. Termine !', menace: ['c3e4'], cases: ['g8'] },
    ],
    epilogue: {
      avant: `${H7} Bb7 e4 Nbd7 e5 Nd5 Qe4`, coups: ['Re8', 'Qxh7+', 'Kf8', 'Qh8#'], cases: ['f8'],
      dit: 'S’il joue Te8, prends quand même en h7 : mat au coup suivant.',
    },
    retenir: 'Fou en d3, pion en e5, dame en e4 : regarde h7.',
    exercices: ex('attaque', 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11),
  },
  {
    id: 'dxc4', nom: 'Il prend le pion', detail: 'Tu le reprends avec ton fou',
    but: { dit: 'Ton pion est revenu, et ton roi est à l’abri.', cases: ['c4', 'g1'] },
    avant: C4, reponse: 'dxc4',
    coups: [
      { san: 'e3', dit: 'Il a pris. Ouvre la route à ton fou, qui vise c4.', fleches: ['f1c4'], reponse: 'Nf6' },
      { san: 'Bxc4', dit: 'Reprends ton pion : ton fou est déjà dehors.', cases: ['c4'], reponse: 'e6' },
      { san: 'Nf3', dit: 'Sors ton cavalier : il soutient d4, et tu pourras roquer.', fleches: ['f3d4'], reponse: 'c5' },
      { san: 'O-O', dit: 'Il attaque d4, mais ton pion est bien gardé. Roque.', menace: ['c5d4'], cases: ['g1'] },
    ],
    epilogue: {
      avant: `${C4} dxc4 e3`, coups: ['e5', 'Bxc4', 'exd4', 'exd4'], cases: ['c4', 'd4'],
      dit: 'S’il répond e5, reprends en c4 quand même, puis en d4.',
    },
    retenir: 'Il prend en c4 ? Joue e3, et ton fou reprend.',
    exercices: ex('dxc4', 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11),
  },
  {
    id: 'b5', nom: 'Il s’accroche au pion', detail: 'Il garde c4, et il perd bien plus',
    but: { dit: 'Il voulait garder un pion. Il a perdu un cavalier.', cases: ['c6'] },
    avant: `${C4} dxc4 e3`, reponse: 'b5',
    coups: [
      { san: 'a4', dit: 'Son pion b5 garde c4. Attaque ce gardien.', fleches: ['a4b5'], reponse: 'c6' },
      { san: 'axb5', dit: 'Il a ajouté un pion. Prends en b5 quand même.', reponse: 'cxb5' },
      { san: 'Qf3', dit: 'Regarde sa tour, dans le coin : personne ne la garde.', fleches: ['f3a8'], reponse: 'Nc6' },
      { san: 'Qxc6+', dit: 'Il donne son cavalier pour sauver sa tour. Prends-le !', cases: ['c6'] },
    ],
    epilogue: {
      avant: `${C4} dxc4 e3 b5 a4 a6 axb5`, coups: ['axb5', 'Rxa8'], cases: ['a8'],
      dit: 'Avec a6, il ouvre la colonne a : ta tour prend la sienne.',
    },
    retenir: 'S’il s’accroche avec b5 : a4, puis la dame en f3.',
    exercices: ex('b5', 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11),
  },
  {
    id: 'c6', nom: 'Il joue c6', detail: 'Il protège d5, puis il prend c4',
    but: { dit: 'Son pion c4 est seul : ton fou va le reprendre.', cases: ['c4'], fleches: ['f1c4'] },
    avant: C4, reponse: 'c6',
    coups: [
      { san: 'Nf3', dit: 'Il protège d5 avec un pion. Sors un cavalier.', fleches: ['f3e5'], reponse: 'Nf6' },
      { san: 'Nc3', dit: 'Ton autre cavalier appuie sur d5.', fleches: ['c3d5', 'c4d5'], reponse: 'dxc4' },
      { san: 'a4', dit: 'Il veut garder ce pion avec b5. Empêche-le.', menace: ['b7b5'], fleches: ['a4b5'], reponse: 'Bf5' },
      { san: 'e3', dit: 'Maintenant, ouvre la route à ton fou.', fleches: ['f1c4'] },
    ],
    epilogue: {
      avant: `${C4} c6 Nf3 Nf6 Nc3`, coups: ['Bf5', 'cxd5', 'cxd5', 'Qb3'], fleches: ['b3b7'],
      dit: 'S’il sort son fou en f5, échange en d5, puis vise b7.',
    },
    retenir: 'S’il prend en c4 après c6 : a4 d’abord, e3 ensuite.',
    exercices: ex('c6', 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11),
  },
  {
    id: 'cf6', nom: 'Il joue Cf6', detail: 'Son cavalier garde d5, tu le chasses',
    but: { dit: 'Tes deux pions tiennent le centre.', cases: ['d4', 'e4'], fleches: ['c3e4'] },
    avant: C4, reponse: 'Nf6',
    coups: [
      { san: 'cxd5', dit: 'Aucun pion ne protège d5. Prends tout de suite.', cases: ['d5'], reponse: 'Nxd5' },
      { san: 'Nf3', dit: 'Avant d’avancer, empêche son pion de venir en e5.', fleches: ['f3e5'], reponse: 'e6' },
      { san: 'e4', dit: 'Maintenant, chasse son cavalier avec ton pion.', fleches: ['e4d5'], reponse: 'Nf6' },
      { san: 'Nc3', dit: 'Il attaque ton pion e4. Protège-le avec ton cavalier.', menace: ['f6e4'], fleches: ['c3e4'] },
    ],
    epilogue: {
      avant: `${C4} Nf6 cxd5`, coups: ['Qxd5', 'Nc3'], fleches: ['c3d5'],
      dit: 'S’il reprend avec sa dame, ton cavalier sort en l’attaquant.',
    },
    retenir: 'Cavalier en f6 ? Prends en d5, puis prépare e4.',
    exercices: ex('cf6', 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11),
  },
  {
    id: 'e5', nom: 'Il joue e5', detail: 'Il donne un pion pour te gêner',
    but: { dit: 'Tu as un pion de plus, et tu peux roquer.', cases: ['e5', 'g1'] },
    avant: C4, reponse: 'e5',
    coups: [
      { san: 'dxe5', dit: 'Il te donne un pion. Prends-le.', cases: ['e5'], reponse: 'd4' },
      { san: 'Nf3', dit: 'Son pion d4 te gêne. Attaque-le avec ton cavalier.', fleches: ['f3d4'], reponse: 'Nc6' },
      { san: 'g3', dit: 'Laisse e3 tranquille. Ton fou va sortir par g2.', fleches: ['f1g2'], reponse: 'Bg4' },
      { san: 'Bg2', dit: 'Ton fou est en place, et ton roi peut roquer.', cases: ['g1'] },
    ],
    epilogue: {
      piege: true, avant: `${C4} e5 dxe5 d4 e3 Bb4+ Bd2 dxe3`, coups: ['Bxb4', 'exf2+'], fleches: ['f2e1'],
      dit: 'Tu as joué e3 ? Ne prends pas ce fou : son pion arrive en f2.',
    },
    retenir: 'Prends en e5, sors ton cavalier, puis g3 et le fou en g2.',
    exercices: ex('e5', 1, 2, 3, 4, 5, 6, 7, 8, 9, 10),
  },
  {
    id: 'partie', nom: 'Une partie complète', detail: 'Du premier coup au mat, sans flèche',
    but: { dit: 'Prête ton pion, prends le centre, et finis en h7.', cases: ['g8', 'h7'] },
    avant: '', sansFleche: true,
    coups: [
      { san: 'd4', dit: 'Commence par le centre.', reponse: 'd5' },
      { san: 'c4', dit: 'Prête ton pion.', reponse: 'dxc4' },
      { san: 'e3', dit: 'Il l’a pris. Ouvre la route à ton fou.', reponse: 'Nf6' },
      { san: 'Bxc4', dit: 'Reprends ce qui est à toi.', reponse: 'e6' },
      { san: 'Nf3', dit: 'Sors le cavalier du côté de ton roi.', reponse: 'Be7' },
      { san: 'O-O', dit: 'Mets ton roi à l’abri.', reponse: 'O-O' },
      { san: 'Nc3', dit: 'L’autre cavalier regarde e4.', reponse: 'c6' },
      { san: 'Qe2', dit: 'Ta dame se place derrière le pion e : il va avancer.', reponse: 'b5' },
      { san: 'Bd3', dit: 'Ton fou est attaqué. D’où peut-il viser h7, près de son roi ?', menace: ['b5c4'], reponse: 'Bb7' },
      { san: 'e4', dit: 'Prends tout le centre.', reponse: 'Nbd7' },
      { san: 'e5', dit: 'Chasse le gardien de h7.', reponse: 'Nd5' },
      { san: 'Qe4', dit: 'Ton fou vise h7. Ajoute ta pièce la plus forte.', reponse: 'Nxc3' },
      { san: 'Qxh7#', dit: 'Mat en un coup. Trouve-le.', menace: ['c3e4'], cases: ['g8'] },
    ],
    retenir: 'Tu viens de jouer un Queen’s Gambit au complet.',
    exercices: [],
  },
];
