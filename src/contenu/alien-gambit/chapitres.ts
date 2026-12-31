import type { Chapitre } from '../types.ts';

const ex = (groupe: string, ...n: number[]) => n.map((k) => `alien-gambit-${groupe}-${String(k).padStart(2, '0')}`);
const E4 = 'e4 c6 d4 d5 Nc3 dxe4 Nxe4';
const SAUT = `${E4} Nf6 Ng5`;
/** Le cavalier est donné, l'autre arrive : tout le gambit part d'ici. */
const GAMBIT = `${SAUT} h6 Nxf7 Kxf7 Nf3`;

export const CHAPITRES_ALIEN_GAMBIT: Chapitre[] = [
  {
    id: 'depart', nom: 'Les premiers coups', detail: 'Contre la Caro-Kann, et rien d’autre',
    but: { dit: 'Ton cavalier est au centre, prêt à sauter vers son roi.', cases: ['e4'], fleches: ['e4g5'] },
    avant: '',
    coups: [
      { san: 'e4', dit: 'Commence avec le pion devant ton roi.', reponse: 'c6' },
      { san: 'd4', dit: 'Il joue c6 : c’est ton signal. Prends tout le centre.', cases: ['d4', 'e4'], reponse: 'd5' },
      { san: 'Nc3', dit: 'Il attaque ton pion e4. Ton cavalier le protège.', menace: ['d5e4'], fleches: ['c3e4'], reponse: 'dxe4' },
      { san: 'Nxe4', dit: 'Il prend. Reprends avec ton cavalier.', cases: ['e4'] },
    ],
    retenir: 'S’il répond c6 à ton pion e4, l’Alien Gambit devient possible.',
    exercices: ex('bases', 1, 2, 3, 4, 5, 6),
  },
  {
    id: 'sacrifice', nom: 'Le sacrifice', detail: 'Tu donnes un cavalier en f7',
    but: { dit: 'Tu donnes un cavalier pour sortir son roi. C’est risqué !', cases: ['f7'] },
    avant: E4, reponse: 'Nf6',
    coups: [
      { san: 'Ng5', dit: 'Il attaque ton cavalier. Saute en g5 : tu vises f7.', menace: ['f6e4'], fleches: ['g5f7'], reponse: 'h6' },
      { san: 'Nxf7', dit: 'Il te chasse. Au lieu de reculer, donne ton cavalier !', menace: ['h6g5'], fleches: ['f7d8', 'f7h8'], risque: true, reponse: 'Kxf7' },
      { san: 'Nf3', dit: 'Son roi est sorti de chez lui. Appelle ton autre cavalier.', fleches: ['f3e5'] },
    ],
    epilogue: {
      avant: `${SAUT} h6`, coups: ['N5f3'], cases: ['f3'],
      dit: 'Pas envie de risquer ? Recule en f3 : la partie reste égale.',
    },
    retenir: 'Cxf7 est un pari : s’il se défend bien, c’est lui qui est mieux.',
    exercices: ex('bases', 7, 8, 9, 10, 11, 12),
  },
  {
    id: 'fg4', nom: 'Il sort son fou en g4', detail: 'L’erreur que tu espères',
    but: { dit: 'Ta dame est entrée, et son roi n’a plus qu’une case.', cases: ['g8', 'h7'] },
    avant: GAMBIT, reponse: 'Bg4',
    coups: [
      { san: 'Ne5+', dit: 'Voilà l’erreur ! Ton cavalier attaque le roi et le fou.', fleches: ['e5f7', 'e5g4'], reponse: 'Kg8' },
      { san: 'Bc4+', dit: 'Son roi recule. Encore échec, avec ton fou.', menace: ['g4d1'], fleches: ['c4g8'], reponse: 'Nd5' },
      { san: 'Qxg4', dit: 'Il bloque. Prends son fou : plus rien ne le protège.', menace: ['g4d1'], reponse: 'Qe8' },
      { san: 'Qe6+', dit: 'Entre en e6 avec échec, tout près de son roi.', fleches: ['e6g8'] },
    ],
    epilogue: {
      avant: `${GAMBIT} Bg4 Ne5+ Kg8 Bc4+ Nd5 Qxg4 Qe8 Qe6+ Kh7`, coups: ['Bd3+', 'Qg6', 'Bxg6#'], cases: ['h7'],
      dit: 'Fou en d3, échec. Si sa dame bloque en g6, prends-la : c’est mat.',
    },
    retenir: 'Son fou va en g4 ? Cavalier en e5, échec : le fou est perdu.',
    exercices: [...ex('fg4', 1, 2, 3, 4, 5, 6, 7, 8, 9), ...ex('attaque', 1, 2, 3, 4, 5)],
  },
  {
    id: 'attaque', nom: 'Le roi au milieu', detail: 'Il s’avance, tu le mates au centre',
    but: { dit: 'Échec et mat, en plein centre. Son roi est en d6 !', cases: ['d6'] },
    avant: `${GAMBIT} Bg4 Ne5+ Ke6 Bc4+`, reponse: 'Kd6',
    coups: [
      { san: 'Nxg4', dit: 'Son roi se promène, mais son fou vise ta dame. Prends-le.', menace: ['g4d1'], reponse: 'Nxg4' },
      { san: 'Qxg4', dit: 'Il reprend. Ta dame prend à son tour.', cases: ['g4'], reponse: 'Nd7' },
      { san: 'Bf4+', dit: 'Son roi est au milieu. Donne échec avec ton autre fou.', fleches: ['f4d6'], reponse: 'Ne5' },
      { san: 'Bxe5#', dit: 'Il bloque avec son cavalier. Prends-le : c’est mat.', cases: ['d6'] },
    ],
    retenir: 'Un roi sorti se chasse avec des échecs, l’un après l’autre.',
    exercices: ex('attaque', 6, 7, 8, 9, 10, 11, 12),
  },
  {
    id: 'ff5', nom: 'Il sort son fou en f5', detail: 'Des échecs, puis ton pion g',
    but: { dit: 'Échec et mat : son propre fou lui prend sa sortie.', cases: ['g8', 'h7'] },
    avant: GAMBIT, reponse: 'Bf5',
    coups: [
      { san: 'Ne5+', dit: 'Ici, son fou est mieux placé. Donne échec quand même.', fleches: ['e5f7'], reponse: 'Kg8' },
      { san: 'Bc4+', dit: 'Son roi recule. Ton fou donne échec à son tour.', fleches: ['c4g8'], reponse: 'e6' },
      { san: 'g4', dit: 'Son fou est seul à garder e6. Chasse-le avec ton pion.', fleches: ['g4f5'], reponse: 'Bh7' },
      { san: 'Bxe6#', dit: 'Il s’est mis en h7, la sortie de son roi. Termine !', cases: ['g8', 'h7'] },
    ],
    epilogue: {
      avant: `${GAMBIT} Bf5 Ne5+ Ke8`, coups: ['Bc4'], fleches: ['c4f7'],
      dit: 'Si son roi va en e8, vise f7. Mais c’est lui qui est mieux.',
    },
    retenir: 'Son fou va en f5 ? Deux échecs, puis g4 pour le chasser.',
    exercices: ex('ff5', 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11),
  },
  {
    id: 'defense', nom: 'Il se défend bien', detail: 'Une pièce de moins : sors tout',
    but: { dit: 'Tes pièces sont dehors, mais tu as un cavalier de moins.', cases: ['d3', 'e2', 'f3'] },
    avant: GAMBIT, reponse: 'e6',
    coups: [
      { san: 'Bd3', dit: 'Il joue e6, une bonne défense. Vise g6, près de son roi.', fleches: ['d3g6'], reponse: 'Bd6' },
      { san: 'Qe2', dit: 'Ta dame vise e6 et surveille e5.', fleches: ['e2e6'], reponse: 'Nbd7' },
      { san: 'O-O', dit: 'Mets ton roi à l’abri. Le sien ne peut plus roquer.', cases: ['g1', 'f7'] },
    ],
    epilogue: {
      avant: `${GAMBIT} c5`, coups: ['Bc4+'], fleches: ['c4f7'],
      dit: 'S’il pousse c5, donne échec en c4 et sors tes pièces.',
    },
    retenir: 'Tu as une pièce de moins : évite les échanges, vise son roi.',
    exercices: ex('defense', 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11),
  },
  {
    id: 'refus', nom: 'Il ne joue pas h6', detail: 'Pas de sacrifice : tu joues normalement',
    but: { dit: 'Pas de sacrifice ici : ton centre tient, et tout est calme.', cases: ['d4'], fleches: ['c3d4', 'e2d4', 'f3d4'] },
    avant: SAUT, reponse: 'e6',
    coups: [
      { san: 'Bd3', dit: 'Il ne chasse pas ton cavalier. Sors ton fou.', reponse: 'h6' },
      { san: 'N5f3', dit: 'Son fou de c8 est enfermé : pas de piège ici. Recule.', menace: ['h6g5'], reponse: 'c5' },
      { san: 'Ne2', dit: 'Il attaque d4. Ton autre cavalier vient le garder.', menace: ['c5d4'], fleches: ['e2d4', 'f3d4'], reponse: 'Nc6' },
      { san: 'c3', dit: 'Un attaquant de plus sur d4 ? Un gardien de plus.', menace: ['c6d4', 'c5d4'], fleches: ['c3d4'] },
    ],
    epilogue: {
      avant: `${SAUT} Bf5`, coups: ['Bd3'], fleches: ['d3f5'],
      dit: 'S’il sort son fou en f5, propose un échange avec Fd3.',
    },
    retenir: 'Son fou est enfermé par e6 ? Oublie le sacrifice, et recule.',
    exercices: ex('refus', 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11),
  },
  {
    id: 'classique', nom: 'Il sort son fou d’abord', detail: 'Pas d’Alien : tu chasses son fou',
    but: { dit: 'Son fou est parti au bout, et tu as plus de place.', cases: ['h7', 'h5'] },
    avant: E4, reponse: 'Bf5',
    coups: [
      { san: 'Ng3', dit: 'Son fou vise ton cavalier. Recule en l’attaquant.', menace: ['f5e4'], fleches: ['g3f5'], reponse: 'Bg6' },
      { san: 'h4', dit: 'Ton pion h court après son fou.', fleches: ['h4h5'], reponse: 'h6' },
      { san: 'Nf3', dit: 'Il se fait une cachette en h7. Sors ton cavalier.', fleches: ['f3e5'], reponse: 'Nd7' },
      { san: 'h5', dit: 'Pousse encore : son fou doit rentrer dans sa cachette.', fleches: ['h5g6'], reponse: 'Bh7' },
    ],
    epilogue: {
      avant: `${E4} Bf5 Ng3 Bg6 h4 e6`, coups: ['h5'], fleches: ['h5g6'],
      dit: 'S’il oublie h6, avance en h5 : son fou n’a plus de case sûre.',
    },
    retenir: 'Son fou va en f5 tout de suite ? Cg3, puis h4.',
    exercices: ex('classique', 1, 2, 3, 4, 5, 6, 7, 8, 9, 10),
  },
  {
    id: 'partie', nom: 'Une partie complète', detail: 'Du premier coup au mat, sans flèche',
    but: { dit: 'Joue tout le piège, jusqu’au mat en g6.', cases: ['g6', 'h7'] },
    avant: '', sansFleche: true,
    coups: [
      { san: 'e4', dit: 'Commence au centre.', reponse: 'c6' },
      { san: 'd4', dit: 'Voilà ton signal. Prends le centre.', reponse: 'd5' },
      { san: 'Nc3', dit: 'Protège ton pion e4.', menace: ['d5e4'], reponse: 'dxe4' },
      { san: 'Nxe4', dit: 'Reprends.', reponse: 'Nf6' },
      { san: 'Ng5', dit: 'Il attaque ton cavalier. Où le fais-tu sauter ?', menace: ['f6e4'], reponse: 'h6' },
      { san: 'Nxf7', dit: 'Reculer, ou tenter le pari ?', menace: ['h6g5'], risque: true, reponse: 'Kxf7' },
      { san: 'Nf3', dit: 'Son roi est dehors. Appelle du renfort.', reponse: 'Bg4' },
      { san: 'Ne5+', dit: 'Son fou est sorti en g4. Punis-le.', reponse: 'Kg8' },
      { san: 'Bc4+', dit: 'Continue avec un échec.', menace: ['g4d1'], reponse: 'Nd5' },
      { san: 'Qxg4', dit: 'Une pièce n’est plus protégée. Prends-la.', menace: ['g4d1'], reponse: 'Qe8' },
      { san: 'Qe6+', dit: 'Fais entrer ta dame avec échec.', reponse: 'Kh7' },
      { san: 'Bd3+', dit: 'Ton fou change de diagonale.', reponse: 'Qg6' },
      { san: 'Bxg6#', dit: 'Mat en un coup. Trouve-le.', cases: ['h7'] },
    ],
    retenir: 'Tu viens de jouer un Alien Gambit au complet.',
    exercices: [],
  },
];
