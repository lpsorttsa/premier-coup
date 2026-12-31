import type { Chapitre } from '../types.ts';

const ex = (groupe: string, n: number, de = 1) => Array.from({ length: n - de + 1 }, (_, k) => `kings-gambit-${groupe}-${String(k + de).padStart(2, '0')}`);
const F4 = 'e4 e5 f4';
const G = `${F4} exf4 Nf3`;
const ROQUE = `${G} g5 d4 h6 Bc4 g4 O-O`;
/** Il a mangé le cavalier f3, puis le pion d4. */
const FRAPPE = `${ROQUE} gxf3 Qxf3 Nc6 Bxf4 Nxd4 Bxf7+`;

export const CHAPITRES_KINGS_GAMBIT: Chapitre[] = [
  {
    id: 'depart', nom: 'Les premiers coups', detail: 'Tu donnes ton pion f, puis tu gardes h4',
    but: { dit: 'Ton pion f est parti, et ton cavalier garde la case h4.', cases: ['h4', 'f4'], fleches: ['f3h4'] },
    avant: '',
    coups: [
      { san: 'e4', dit: 'Prends le centre avec ce pion.', cases: ['d5', 'f5'], reponse: 'e5' },
      { san: 'f4', signature: true, dit: 'Offre ton pion f. C’est un pari : tu veux ouvrir la colonne f.', fleches: ['f4e5'], reponse: 'exf4' },
      { san: 'Nf3', dit: 'Il a pris. Sa dame peut venir en h4 : garde cette case.', menace: ['d8h4'], fleches: ['f3h4'] },
    ],
    epilogue: {
      piege: true, avant: `${F4} exf4`, coups: ['d3', 'Qh4+'], fleches: ['h4e1'],
      dit: 'Sans Cf3, sa dame donne échec en h4, et ton roi est en danger.',
    },
    retenir: 'Tu donnes un pion et tu découvres ton roi pour ouvrir la colonne f.',
    exercices: ex('bases', 4),
  },
  {
    id: 'roque', nom: 'Roque quand même', detail: 'Il attaque ton cavalier, tu roques',
    but: { dit: 'Ta tour est en f1, sur la colonne f. Ton fou vise f7.', cases: ['f1', 'f7'], fleches: ['c4f7'] },
    avant: G, reponse: 'g5',
    coups: [
      { san: 'd4', dit: 'Son pion g5 garde f4. Avance d4 : ton fou c1 visera f4.', fleches: ['c1f4'], reponse: 'h6' },
      { san: 'Bc4', dit: 'Sors ton autre fou : il vise f7, le point faible de son roi.', fleches: ['c4f7'], reponse: 'g4' },
      { san: 'O-O', dit: 'Il attaque ton cavalier. Laisse-le là, et roque !', menace: ['g4f3'], cases: ['f1'] },
    ],
    epilogue: {
      avant: `${G} g5 d4 g4`, coups: ['Ne5', 'Qh4+', 'g3'], cases: ['e5', 'g3'],
      dit: 'S’il joue g4 plus tôt, ton cavalier va en e5. Contre l’échec : g3.',
    },
    retenir: 'S’il joue g5 : pion en d4, fou en c4, puis le roque.',
    exercices: ex('bases', 10, 5),
  },
  {
    id: 'colonne', nom: 'La colonne f s’ouvre', detail: 'Un cavalier contre une grosse attaque',
    but: { dit: 'Tu donnes un cavalier, puis un fou. Son roi est en danger.', cases: ['e8'], fleches: ['f7e8'] },
    avant: ROQUE, reponse: 'gxf3',
    coups: [
      { san: 'Qxf3', dit: 'Il prend ton cavalier. Reprends : ta dame rejoint ta tour.', fleches: ['f3f4'], reponse: 'Nc6' },
      { san: 'Bxf4', dit: 'Son pion f4 bouche la colonne f. Prends-le avec ton fou.', cases: ['f4'], reponse: 'Nxd4' },
      { san: 'Bxf7+', dit: 'Il mange d4 et attaque ta dame. Donne ton fou, avec échec !', menace: ['d4f3'], fleches: ['f7e8'] },
    ],
    epilogue: {
      avant: `${ROQUE} gxf3 Qxf3 d6 Bxf4 Nc6`, coups: ['Bxf7+'], fleches: ['f7e8'],
      dit: 'S’il joue d6, puis Cc6, le même coup marche : ton fou prend f7.',
    },
    retenir: 'Reprends f3 et f4, puis frappe en f7 avec ton fou.',
    exercices: ex('bases', 15, 11),
  },
  {
    id: 'attaque', nom: 'L’attaque', detail: 'Ta tour f1 garde f7, et ta dame fait mat',
    but: { dit: 'Mat en f7. Ta dame est gardée par ta tour, de loin.', cases: ['f7', 'e7'], fleches: ['f1f7'] },
    avant: FRAPPE, reponse: 'Kxf7',
    coups: [
      { san: 'Qh5+', dit: 'Son cavalier attaque ta dame. Sauve-la en donnant échec.', menace: ['d4f3'], fleches: ['h5f7'], reponse: 'Ke6' },
      { san: 'Qd5+', dit: 'Son roi sort. Donne échec de tout près : ton pion e4 garde d5.', fleches: ['d5e6', 'e4d5'], reponse: 'Ke7' },
      { san: 'Bd6+', dit: 'Ton fou bouche la vue de ta tour. Écarte-le avec échec.', fleches: ['d6e7', 'f1f7'], reponse: 'cxd6' },
      { san: 'Qf7#', dit: 'La colonne f est ouverte : ta tour garde f7. Termine.', cases: ['e7'], fleches: ['f1f7'] },
    ],
    epilogue: {
      avant: `${FRAPPE} Kxf7 Qh5+ Kg7`, coups: ['Be5+', 'Nf6', 'Bxf6+', 'Qxf6', 'Rxf6'], cases: ['f6'],
      dit: 'S’il va en g7, donne échec en e5 : tu gagnes sa dame en f6.',
    },
    retenir: 'Son roi sort ? Donne échec, puis ouvre la colonne f à ta tour.',
    exercices: ex('attaque', 12),
  },
  {
    id: 'g5', nom: 'Il garde son pion', detail: 'Il soutient g5, tu l’attaques avec h4',
    but: { dit: 'Ton pion attaque f4, et ton cavalier attaque g5.', cases: ['f4', 'g5'], fleches: ['g3f4', 'f3g5'] },
    avant: `${G} g5 d4`, reponse: 'Bg7',
    coups: [
      { san: 'h4', dit: 'Son pion g5 garde f4. Attaque g5 avec ton pion h.', fleches: ['h4g5'], reponse: 'h6' },
      { san: 'hxg5', dit: 'Il soutient g5. Prends : la colonne h s’ouvre pour ta tour.', fleches: ['h1h6'], reponse: 'hxg5' },
      { san: 'Rxh8', dit: 'Vos deux tours sont face à face. Prends la sienne.', cases: ['h8'], reponse: 'Bxh8' },
      { san: 'g3', dit: 'Son fou a repris. Attaque maintenant f4 avec ton pion g.', fleches: ['g3f4', 'f3g5'] },
    ],
    epilogue: {
      avant: `${G} g5 d4 Bg7 h4 g4`, coups: ['Ne5', 'd6', 'Nxg4'], cases: ['g4'],
      dit: 'S’il pousse g4, va en e5. Ton cavalier prendra g4 ensuite.',
    },
    retenir: 'Il garde f4 avec g5 ? Attaque g5 avec ton pion h.',
    exercices: ex('g5', 11),
  },
  {
    id: 'd6', nom: 'Il laisse f4', detail: 'Tu reprends ton pion, et tu as le centre',
    but: { dit: 'Tu as repris ton pion, et tu tiens le centre.', cases: ['d4', 'e4', 'f4'] },
    avant: G, reponse: 'd6',
    coups: [
      { san: 'd4', dit: 'Prends le centre. Ton fou c1 visera f4.', cases: ['d4', 'e4'], fleches: ['c1f4'], reponse: 'Be7' },
      { san: 'Bxf4', dit: 'Son pion f4 n’a aucun gardien. Reprends ton pion.', cases: ['f4'], reponse: 'Nf6' },
      { san: 'Nc3', dit: 'Il attaque e4. Sors ton cavalier b1 : il garde e4.', menace: ['f6e4'], fleches: ['c3e4'], reponse: 'O-O' },
      { san: 'Bd3', dit: 'Sors ton dernier fou. Au prochain coup, tu pourras roquer.', cases: ['g1'], fleches: ['d3e4'] },
    ],
    epilogue: {
      avant: `${G} Nf6`, coups: ['e5', 'Nh5', 'Be2'], cases: ['e5', 'e2'],
      dit: 'S’il joue Cf6, attaque ce cavalier avec e5, puis sors ton fou.',
    },
    retenir: 'Il laisse f4 sans gardien ? Joue d4, puis reprends avec ton fou.',
    exercices: ex('d6', 13),
  },
  {
    id: 'fc5', nom: 'Il refuse avec Fc5', detail: 'Ne prends pas e5 : bâtis ton centre',
    but: { dit: 'Tes deux pions tiennent le centre, et son fou est attaqué.', cases: ['d4', 'e4'], fleches: ['d4c5'] },
    avant: F4, reponse: 'Bc5',
    coups: [
      { san: 'Nf3', dit: 'Ne prends pas e5 tout de suite. Sors ton cavalier : il garde h4.', menace: ['d8h4'], fleches: ['f3h4', 'f3e5'], reponse: 'd6' },
      { san: 'c3', dit: 'Son fou t’empêche de roquer. Prépare d4 pour le chasser.', menace: ['c5g1'], fleches: ['c3d4'], reponse: 'Nf6' },
      { san: 'd4', dit: 'Avance : ton pion attaque son fou et son pion e5.', fleches: ['d4c5', 'd4e5'], reponse: 'exd4' },
      { san: 'cxd4', dit: 'Reprends avec ton pion c. Son fou est encore attaqué.', cases: ['d4', 'e4'], fleches: ['d4c5'] },
    ],
    epilogue: {
      piege: true, avant: `${F4} Bc5`, coups: ['fxe5', 'Qh4+'], fleches: ['h4e1', 'h4e4'],
      dit: 'Si tu prends e5, sa dame donne échec, et elle vise aussi e4.',
    },
    retenir: 'Fou en c5 ? Cavalier en f3 d’abord, puis c3 et d4.',
    exercices: ex('fc5', 11),
  },
  {
    id: 'cc6', nom: 'Il garde e5', detail: 'Tu sors tes pièces derrière ton pion f',
    but: { dit: 'Ton roi est à l’abri, et ta tour est sur la colonne f.', cases: ['g1', 'f1'], fleches: ['f4e5'] },
    avant: F4, reponse: 'Nc6',
    coups: [
      { san: 'Nf3', dit: 'Son cavalier garde e5. Sors le tien : il attaque e5.', fleches: ['f3e5', 'f4e5'], reponse: 'd6' },
      { san: 'Bc4', dit: 'Il garde e5 deux fois. Sors ton fou : il vise f7.', fleches: ['c4f7'], reponse: 'Nf6' },
      { san: 'd3', dit: 'Son cavalier attaque e4. Garde e4 avec ce pion.', menace: ['f6e4'], fleches: ['d3e4'], reponse: 'Be7' },
      { san: 'O-O', dit: 'Mets ton roi à l’abri, et ta tour sur la colonne f.', cases: ['f1', 'g1'] },
    ],
    epilogue: {
      avant: `${F4} d6`, coups: ['Nc3', 'Nf6', 'Nf3'], cases: ['c3', 'f3'],
      dit: 'S’il joue d6 d’abord, sors tes deux cavaliers : c3, puis f3.',
    },
    retenir: 'S’il garde e5 : cavalier, fou en c4, pion en d3, puis le roque.',
    exercices: ex('cc6', 11),
  },
  {
    id: 'd5', nom: 'Il répond d5', detail: 'Tu prends d5, pas e5',
    but: { dit: 'L’échec est bloqué. Ton cavalier ira en f3 attaquer sa dame.', cases: ['f3'], fleches: ['g1f3'] },
    avant: F4, reponse: 'd5',
    coups: [
      { san: 'exd5', dit: 'Il attaque ton pion e4. Avec ce pion, prends d5.', menace: ['d5e4'], cases: ['d5'], reponse: 'Qxd5' },
      { san: 'Nc3', dit: 'Sa dame est sortie tôt. Attaque-la avec ton cavalier.', fleches: ['c3d5'], reponse: 'Qe6' },
      { san: 'fxe5', dit: 'Maintenant, tu peux prendre son pion e5.', cases: ['e5'], reponse: 'Qxe5+' },
      { san: 'Be2', dit: 'Échec sur la colonne e. Bloque en sortant ton fou.', menace: ['e5e1'], cases: ['e2'] },
    ],
    epilogue: {
      avant: `${F4} d5 exd5 e4`, coups: ['d3', 'Nf6', 'dxe4'], cases: ['e4'],
      dit: 'S’il pousse e4, attaque ce pion avec d3, puis prends-le.',
    },
    retenir: 'S’il joue d5 : prends d5, et chasse sa dame avec ton cavalier.',
    exercices: ex('d5', 12),
  },
  {
    id: 'partie', nom: 'Une partie complète', detail: 'Du premier coup au mat, sans flèche',
    but: { dit: 'Joue la partie au complet, jusqu’au mat en f7.', cases: ['f7', 'e7'] },
    avant: '', sansFleche: true,
    coups: [
      { san: 'e4', dit: 'Commence par le centre.', reponse: 'e5' },
      { san: 'f4', signature: true, dit: 'Offre un pion pour ouvrir la colonne f.', reponse: 'exf4' },
      { san: 'Nf3', dit: 'Empêche sa dame de venir en h4.', menace: ['d8h4'], reponse: 'g5' },
      { san: 'd4', dit: 'Prends le centre et ouvre la route vers f4.', reponse: 'h6' },
      { san: 'Bc4', dit: 'Sors le fou qui peut viser f7.', reponse: 'g4' },
      { san: 'O-O', dit: 'Ton cavalier est attaqué. Fais mieux que reculer.', menace: ['g4f3'], reponse: 'gxf3' },
      { san: 'Qxf3', dit: 'Reprends sur la colonne f.', reponse: 'Nc6' },
      { san: 'Bxf4', dit: 'Avec un fou, enlève le pion qui bouche la colonne f.', reponse: 'Nxd4' },
      { san: 'Bxf7+', dit: 'Il attaque ta dame. Réponds par un échec qui attire son roi.', menace: ['d4f3'], reponse: 'Kxf7' },
      { san: 'Qh5+', dit: 'Sauve ta dame en donnant échec.', menace: ['d4f3'], reponse: 'Ke6' },
      { san: 'Qd5+', dit: 'Son roi est au milieu. Encore échec avec ta dame.', reponse: 'Ke7' },
      { san: 'Bd6+', dit: 'Une de tes pièces bouche la colonne f. Écarte-la avec échec.', reponse: 'cxd6' },
      { san: 'Qf7#', dit: 'Mat en un coup. Trouve-le.', cases: ['e7'] },
    ],
    retenir: 'Tu viens de jouer un King’s Gambit au complet.',
    exercices: [],
  },
];
