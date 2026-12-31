import type { Chapitre } from '../types.ts';

const ex = (groupe: string, ...n: number[]) => n.map((k) => `vienna-${groupe}-${String(k).padStart(2, '0')}`);
const V = 'e4 e5 Nc3 Nf6 f4';
const CHASSE = `${V} exf4 e5 Ng8 Nf3`;
const COLONNE = `${CHASSE} g5 Bc4 g4 O-O gxf3 Qxf3 Bc5+ d4`;

export const CHAPITRES_VIENNA: Chapitre[] = [
  {
    id: 'depart', nom: 'Les premiers coups', detail: 'Ton cavalier libère ton pion f',
    but: { dit: 'Ton cavalier garde e4, et ton pion f est parti.', cases: ['f4'], fleches: ['c3e4'] },
    avant: '',
    coups: [
      { san: 'e4', dit: 'Prends le centre avec ce pion.', cases: ['d5', 'f5'], reponse: 'e5' },
      { san: 'Nc3', dit: 'Sors ce cavalier : il garde ton pion e4.', fleches: ['c3e4'], reponse: 'Nf6' },
      { san: 'f4', dit: 'Il attaque e4, mais ton cavalier est là. Lance ton pion f !', menace: ['f6e4'], fleches: ['f4e5'] },
    ],
    retenir: 'Le cavalier en c3 d’abord, puis le pion en f4.',
    exercices: ex('bases', 1, 2),
  },
  {
    id: 'chasse', nom: 'Chasse le cavalier', detail: 'Il prend en f4, tu avances en e5',
    but: { dit: 'Son cavalier est rentré chez lui, et tu attaques e5.', cases: ['g8'], fleches: ['e2e5', 'f3e5'] },
    avant: V, reponse: 'exf4',
    coups: [
      { san: 'e5', dit: 'Il a pris ton pion f. Avance ton pion e contre son cavalier.', fleches: ['e5f6'], reponse: 'Ng8' },
      { san: 'Nf3', dit: 'Il rentre chez lui. Sors ton cavalier : il garde h4.', menace: ['d8h4'], fleches: ['f3h4'], reponse: 'd6' },
      { san: 'd4', dit: 'Il attaque ton pion e5. Protège-le avec un autre pion.', menace: ['d6e5'], fleches: ['d4e5'], reponse: 'dxe5' },
      { san: 'Qe2', dit: 'Avant de reprendre, cloue ce pion devant son roi.', fleches: ['e2e8'] },
    ],
    epilogue: {
      piege: true, avant: `${V} exf4 e5 Ng8`, coups: ['d4', 'Qh4+'], fleches: ['h4e1'],
      dit: 'Joue Cf3 avant d4. Sinon, sa dame donne échec en h4.',
    },
    retenir: 'S’il prend en f4, joue e5 : son cavalier doit partir.',
    exercices: ex('bases', 3, 4, 5, 6, 7, 8, 9, 10),
  },
  {
    id: 'colonne', nom: 'La colonne f', detail: 'Tu donnes un cavalier pour l’ouvrir',
    but: { dit: 'Ta dame et ta tour sont ensemble sur la colonne f.', cases: ['f1', 'f3'], fleches: ['f3f4'] },
    avant: CHASSE, reponse: 'g5',
    coups: [
      { san: 'Bc4', dit: 'Il protège f4 avec g5. Ton fou sort et vise f7.', fleches: ['c4f7'], reponse: 'g4' },
      { san: 'O-O', dit: 'Il attaque ton cavalier. Laisse-le, et roque !', menace: ['g4f3'], cases: ['f1'], reponse: 'gxf3' },
      { san: 'Qxf3', dit: 'Reprends : ta dame rejoint ta tour sur la colonne f.', fleches: ['f3f4'], reponse: 'Bc5+' },
      { san: 'd4', dit: 'Échec ! Ce pion bloque, et ton fou peut viser f4.', menace: ['c5g1'], fleches: ['c1f4'] },
    ],
    retenir: 'S’il joue g5 puis g4 : roque, et ouvre la colonne f.',
    exercices: ex('bases', 11, 12, 13, 14),
  },
  {
    id: 'attaque', nom: 'L’attaque', detail: 'Tout finit en f7',
    but: { dit: 'Échec et mat en f7, au bout de la colonne f.', cases: ['f7', 'g7'] },
    avant: `${COLONNE} Bxd4+ Kh1`, reponse: 'Bxc3',
    coups: [
      { san: 'Bxf4', dit: 'Il mange. Toi, tu attaques : prends f4 avec ton fou.', reponse: 'Ne7' },
      { san: 'Bxf7+', dit: 'Donne ton autre fou, juste à côté de son roi.', fleches: ['f7e8'], reponse: 'Kxf7' },
      { san: 'Bg5+', dit: 'Écarte ton fou : ta dame donne échec sur la colonne f.', fleches: ['f3f7'], reponse: 'Kg7' },
      { san: 'Qf7#', dit: 'Ta tour garde f7. Termine.', cases: ['g7'], fleches: ['f1f7'] },
    ],
    epilogue: {
      avant: `${COLONNE} Bxd4+ Kh1 Bxc3 Bxf4 Ne7 Bxf7+ Kf8`, coups: ['Bh6#'], fleches: ['h6f8'],
      dit: 'S’il refuse ton fou, l’autre fait mat en h6.',
    },
    retenir: 'Son roi arrive en f7 ? Ouvre la colonne f avec échec.',
    exercices: ex('attaque', 1, 2, 3, 4, 5, 6, 7, 8, 9, 10),
  },
  {
    id: 'exf4', nom: 'Il prend, puis De7', detail: 'Il cloue ton pion, tu le punis',
    but: { dit: 'Échec au roi, et sa tour est attaquée aussi.', cases: ['c7'], fleches: ['c7e8', 'c7a8'] },
    avant: `${V} exf4 e5`, reponse: 'Qe7',
    coups: [
      { san: 'Qe2', dit: 'Sa dame cloue ton pion e5. Mets la tienne devant ton roi.', menace: ['e7e5'], fleches: ['e5f6'], reponse: 'Ng8' },
      { san: 'd4', dit: 'Son cavalier est rentré. Prends tout le centre.', cases: ['d4', 'e5'], reponse: 'd6' },
      { san: 'Nd5', dit: 'Saute au centre : tu attaques sa dame et c7.', fleches: ['d5e7', 'd5c7'], reponse: 'Qd8' },
      { san: 'Nxc7+', dit: 'Prends en c7 : échec, et sa tour est attaquée.', fleches: ['c7e8', 'c7a8'] },
    ],
    epilogue: {
      avant: `${V} exf4 e5 Qe7 Qe2 Ng8 d4 d6 Nd5 Qd8 Nxc7+ Qxc7`, coups: ['exd6+'], fleches: ['e2e8', 'd6c7'],
      dit: 'S’il prend ton cavalier, ce pion attaque sa dame, avec échec.',
    },
    retenir: 'Dame en e7 ? Joue De2, puis d4, puis Cd5.',
    exercices: ex('exf4', 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11),
  },
  {
    id: 'd5', nom: 'Il joue d5', detail: 'Sa meilleure réponse : frapper au centre',
    but: { dit: 'Ton centre tient, et tu attaques son cavalier.', cases: ['d4', 'e5'], fleches: ['d3e4', 'c3e4'] },
    avant: V, reponse: 'd5',
    coups: [
      { san: 'fxe5', dit: 'Il attaque e4. Réponds en prenant son pion e5.', menace: ['d5e4'], fleches: ['e5f6'], reponse: 'Nxe4' },
      { san: 'Nf3', dit: 'Sors ton cavalier : il garde e5, et la case h4.', menace: ['d8h4'], fleches: ['f3e5', 'f3h4'], reponse: 'Be7' },
      { san: 'd4', dit: 'Donne un pion ami à ton pion e5.', fleches: ['d4e5'], reponse: 'O-O' },
      { san: 'Bd3', dit: 'Ton fou sort et attaque son cavalier.', fleches: ['d3e4', 'c3e4'] },
    ],
    epilogue: {
      avant: `${V} d5 fxe5 d4`, coups: ['exf6', 'dxc3', 'bxc3'], cases: ['f6', 'c3'],
      dit: 'S’il avance en d4, prends son cavalier : tu gagnes un pion.',
    },
    retenir: 'S’il joue d5 : prends en e5, puis Cf3 et d4.',
    exercices: ex('d5', 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11),
  },
  {
    id: 'cc6', nom: 'Il joue Cc6', detail: 'Prépare f4 avec ton pion d',
    but: { dit: 'Ton fou vise f7, et ton pion f est parti quand même.', cases: ['f4'], fleches: ['c4f7'] },
    avant: 'e4 e5 Nc3', reponse: 'Nc6',
    coups: [
      { san: 'Bc4', dit: 'Son cavalier garde e5. Sors ton fou : il vise f7.', fleches: ['c4f7'], reponse: 'Nf6' },
      { san: 'd3', dit: 'Pas encore f4 : donne d’abord un autre gardien à e4.', menace: ['f6e4'], fleches: ['d3e4', 'c3e4'], reponse: 'Bc5' },
      { san: 'f4', dit: 'Maintenant, e4 est solide. Ton pion f peut partir.', fleches: ['f4e5'], reponse: 'd6' },
      { san: 'Nf3', dit: 'Sors ton cavalier : lui aussi attaque e5.', fleches: ['f3e5', 'f4e5'] },
    ],
    epilogue: {
      piege: true, avant: 'e4 e5 Nc3 Nc6 Bc4 Nf6', coups: ['f4', 'Nxe4'], cases: ['e4', 'd5'],
      dit: 'Sans d3, il prend e4. Si tu reprends, d5 attaque deux pièces.',
    },
    retenir: 'S’il joue Cc6 : fou en c4, pion en d3, puis f4.',
    exercices: ex('cc6', 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11),
  },
  {
    id: 'fc5', nom: 'Il joue Fc5', detail: 'Garde ton pion f, et joue d4',
    but: { dit: 'Ton cavalier est au centre, et le sien est cloué.', cases: ['d4'], fleches: ['g5d8'] },
    avant: 'e4 e5 Nc3', reponse: 'Bc5',
    coups: [
      { san: 'Nf3', dit: 'Garde ton pion f : il arrête son fou. Attaque plutôt e5.', cases: ['f2'], fleches: ['f3e5'], reponse: 'd6' },
      { san: 'd4', dit: 'Ouvre le centre en attaquant son fou.', fleches: ['d4c5', 'd4e5'], reponse: 'exd4' },
      { san: 'Nxd4', dit: 'Reprends : ton cavalier est au milieu de l’échiquier.', cases: ['d4'], reponse: 'Nf6' },
      { san: 'Bg5', dit: 'Ton fou sort et cloue son cavalier devant sa dame.', fleches: ['g5d8'] },
    ],
    epilogue: {
      avant: 'e4 e5 Nc3 Bc5 Nf3 Nc6', coups: ['Nxe5', 'Nxe5', 'd4'], fleches: ['d4c5', 'd4e5'],
      dit: 'S’il joue Cc6, prends en e5 : ensuite, d4 attaque deux pièces.',
    },
    retenir: 'Fou en c5 ? Joue Cf3, puis d4.',
    exercices: ex('fc5', 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11),
  },
  {
    id: 'd6', nom: 'Il joue d6', detail: 'Il garde e5, tu sors tes pièces',
    but: { dit: 'Tes deux fous sont dehors, et ton roi peut roquer.', cases: ['c4', 'f4', 'g1'] },
    avant: V, reponse: 'd6',
    coups: [
      { san: 'Nf3', dit: 'Il garde e5 avec un pion. Ajoute un attaquant.', fleches: ['f3e5', 'f4e5'], reponse: 'Be7' },
      { san: 'Bc4', dit: 'Ton fou sort et vise f7.', fleches: ['c4f7'], reponse: 'O-O' },
      { san: 'd3', dit: 'Ajoute un gardien à e4, et ouvre la route à ton fou.', menace: ['f6e4'], fleches: ['d3e4'], reponse: 'exf4' },
      { san: 'Bxf4', dit: 'Il prend en f4 ? Reprends en sortant ton dernier fou.', cases: ['f4'] },
    ],
    epilogue: {
      avant: `${V} d6 Nf3 Bg4`, coups: ['h3', 'Bxf3', 'Qxf3'], cases: ['f3'],
      dit: 'S’il joue Fg4, attaque ce fou. S’il prend, ta dame reprend.',
    },
    retenir: 'S’il joue d6 : Cf3, Fc4, d3, puis le roque.',
    exercices: ex('d6', 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12),
  },
  {
    id: 'partie', nom: 'Une partie complète', detail: 'Du premier coup au mat, sans flèche',
    but: { dit: 'Joue la partie au complet, jusqu’au mat en f7.', cases: ['f7', 'g7'] },
    avant: '', sansFleche: true,
    coups: [
      { san: 'e4', dit: 'Commence par le centre.', reponse: 'e5' },
      { san: 'Nc3', dit: 'Quelle pièce va garder e4 ?', reponse: 'Nf6' },
      { san: 'f4', dit: 'Ton pion e4 est gardé. Lance le pion d’à côté.', menace: ['f6e4'], reponse: 'exf4' },
      { san: 'e5', dit: 'Chasse son cavalier.', reponse: 'Ng8' },
      { san: 'Nf3', dit: 'Empêche sa dame de venir en h4.', menace: ['d8h4'], reponse: 'g5' },
      { san: 'Bc4', dit: 'Sors ton fou vers f7.', reponse: 'g4' },
      { san: 'O-O', dit: 'Ton cavalier est attaqué. Fais mieux que reculer.', menace: ['g4f3'], reponse: 'gxf3' },
      { san: 'Qxf3', dit: 'Reprends sur la colonne f.', reponse: 'Bc5+' },
      { san: 'd4', dit: 'Bloque l’échec, et libère ton fou.', menace: ['c5g1'], reponse: 'Bxd4+' },
      { san: 'Kh1', dit: 'Encore échec. Va dans le coin.', menace: ['d4g1'], reponse: 'Bxc3' },
      { san: 'Bxf4', dit: 'Ne reprends pas son fou : attaque avec le tien.', reponse: 'Ne7' },
      { san: 'Bxf7+', dit: 'Attire son roi sur la colonne f.', reponse: 'Kxf7' },
      { san: 'Bg5+', dit: 'Ouvre la colonne f avec échec.', reponse: 'Kg7' },
      { san: 'Qf7#', dit: 'Mat en un coup. Trouve-le.', cases: ['g7'] },
    ],
    retenir: 'Tu viens de jouer une Vienna au complet.',
    exercices: [],
  },
];
