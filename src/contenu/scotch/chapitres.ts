import type { Chapitre } from '../types.ts';

const ex = (groupe: string, n: number, m: number) => Array.from({ length: m - n + 1 }, (_, i) => `scotch-${groupe}-${String(n + i).padStart(2, '0')}`);
const D4 = 'e4 e5 Nf3 Nc6 d4 exd4 Nxd4';
const PIECES = `${D4} d6 Nc3 Nf6 Bb5 Bd7 O-O`;
/** La partie du film : la dame est donnée en d4. */
const MAT = `${D4} Nge7 Nc3 g6 Bg5`;

export const CHAPITRES_SCOTCH: Chapitre[] = [
  {
    id: 'depart', nom: 'Les premiers coups', detail: 'd4 tout de suite',
    but: { dit: 'Le centre est ouvert, et ton cavalier s’y installe.', cases: ['d4'] },
    avant: '',
    coups: [
      { san: 'e4', dit: 'Prends le centre avec ce pion.', cases: ['e4'], reponse: 'e5' },
      { san: 'Nf3', dit: 'Sors ton cavalier : il attaque le pion e5.', fleches: ['f3e5'], reponse: 'Nc6' },
      { san: 'd4', dit: 'Il protège e5. Attaque ce pion encore une fois !', fleches: ['d4e5', 'f3e5'], reponse: 'exd4' },
      { san: 'Nxd4', dit: 'Reprends : ton cavalier arrive au centre.', cases: ['d4'] },
    ],
    retenir: 'e4, Cf3, d4. S’il prend, ton cavalier reprend.',
    exercices: ex('bases', 1, 9),
  },
  {
    id: 'pieces', nom: 'Les pièces sortent', detail: 'Cavalier, fou, roque',
    but: { dit: 'Trois pièces dehors, et ton roi à l’abri.', cases: ['c3', 'd4', 'b5', 'g1'] },
    avant: D4, reponse: 'd6',
    coups: [
      { san: 'Nc3', dit: 'La voie est libre. Sors ton autre cavalier.', fleches: ['c3d5'], reponse: 'Nf6' },
      { san: 'Bb5', dit: 'Ton fou sort et cloue son cavalier c6.', fleches: ['b5c6'], reponse: 'Bd7' },
      { san: 'O-O', dit: 'Il s’est protégé. Mets ton roi à l’abri.', cases: ['g1'] },
    ],
    retenir: 'Centre ouvert : un cavalier, un fou, puis tu roques.',
    exercices: ex('bases', 10, 14),
  },
  {
    id: 'echange', nom: 'Les échanges en c6', detail: 'Tu abîmes ses pions',
    but: { dit: 'Ses pions c6 et c7 se gênent. Les tiens avancent.', cases: ['c6', 'c7', 'e4', 'f4'] },
    avant: PIECES, reponse: 'Be7',
    coups: [
      { san: 'Nxc6', dit: 'Ton cavalier et ton fou visent c6. Prends avec le cavalier.', cases: ['c6'], reponse: 'Bxc6' },
      { san: 'Bxc6+', dit: 'Échange aussi les fous, avec échec.', fleches: ['c6e8'], reponse: 'bxc6' },
      { san: 'f4', dit: 'Ses deux pions c se gênent. Prends de la place.', cases: ['c6', 'c7'], fleches: ['f4e5'] },
    ],
    retenir: 'Deux échanges en c6, puis f4 pour gagner de la place.',
    exercices: ex('bases', 15, 18),
  },
  {
    id: 'attaque', nom: 'L’attaque', detail: 'Donne ta dame, fais mat',
    but: { dit: 'Échec et mat, avec un cavalier et un fou.', cases: ['f8'], fleches: ['h6f8'] },
    avant: MAT, reponse: 'Bg7',
    coups: [
      { san: 'Nd5', dit: 'Laisse d4. Saute au centre : tu vises f6 et e7.', menace: ['g7d4'], fleches: ['d5f6', 'd5e7'], reponse: 'Bxd4' },
      { san: 'Qxd4', dit: 'Reprends : ta dame vise sa tour, dans le coin.', fleches: ['d4h8'], reponse: 'Nxd4' },
      { san: 'Nf6+', dit: 'Il a pris ta dame ? Échec : son roi n’a qu’une case.', cases: ['f8'], fleches: ['f6e8'], reponse: 'Kf8' },
      { san: 'Bh6#', dit: 'Son roi est coincé en f8. Ton fou termine.', cases: ['f8'], fleches: ['h6f8'] },
    ],
    epilogue: {
      avant: `${MAT} Bg7 Nd5 Bxd4 Qxd4 O-O`, coups: ['Nf6+', 'Kh8', 'Ng4+'], fleches: ['d4h8'],
      dit: 'S’il roque, ton cavalier s’écarte, et ta dame donne échec.',
    },
    retenir: 'Il joue g6 trop tôt ? La case f6 est à toi.',
    exercices: ex('attaque', 1, 10),
  },
  {
    id: 'fc5', nom: 'Il joue Fc5', detail: 'Tu gardes ton cavalier en d4',
    but: { dit: 'Il vise d4 trois fois. Ton cavalier tient bon.', cases: ['d4'], fleches: ['c3d4', 'e3d4', 'd1d4'] },
    avant: D4, reponse: 'Bc5',
    coups: [
      { san: 'Be3', dit: 'Son fou attaque ton cavalier. Protège-le avec le tien.', menace: ['c5d4'], fleches: ['e3d4'], reponse: 'Qf6' },
      { san: 'c3', dit: 'Sa dame vise d4 aussi. Ajoute un gardien.', menace: ['f6d4', 'c5d4'], fleches: ['c3d4'], reponse: 'Nge7' },
      { san: 'Bc4', dit: 'Ton cavalier est bien gardé. Sors ton autre fou.', fleches: ['c4f7'], reponse: 'O-O' },
      { san: 'O-O', dit: 'Mets ton roi à l’abri, toi aussi.', cases: ['g1'] },
    ],
    epilogue: {
      avant: `${D4} Bc5 Be3 Nge7`, coups: ['Nxc6', 'bxc6', 'Bxc5'], cases: ['c5'],
      dit: 'Son fou c5 n’a pas de gardien ? Échange en c6, puis prends-le.',
    },
    retenir: 'Fe3 et c3 gardent d4. Et regarde qui garde son fou.',
    exercices: ex('fc5', 1, 10),
  },
  {
    id: 'cf6', nom: 'Il joue Cf6', detail: 'Il attaque e4, tu le protèges',
    but: { dit: 'Ton fou protège e4, et ton roi est à l’abri.', cases: ['g1'], fleches: ['d3e4'] },
    avant: D4, reponse: 'Nf6',
    coups: [
      { san: 'Nc3', dit: 'Il attaque ton pion e4. Protège-le avec ton cavalier.', menace: ['f6e4'], fleches: ['c3e4'], reponse: 'Bb4' },
      { san: 'Nxc6', dit: 'Son fou cloue ton cavalier. Échange d’abord en c6.', menace: ['b4c3', 'c6d4'], cases: ['c6'], reponse: 'bxc6' },
      { san: 'Bd3', dit: 'Maintenant, ton fou peut protéger e4.', menace: ['f6e4'], fleches: ['d3e4'], reponse: 'O-O' },
      { san: 'O-O', dit: 'Ton pion e4 tient. Mets ton roi à l’abri.', cases: ['g1'] },
    ],
    epilogue: {
      piege: true, avant: `${D4} Nf6 Nc3 Bb4`, coups: ['Bd3', 'Nxd4'], cases: ['d4'],
      dit: 'Échange avant de jouer Fd3. Sinon, ta dame ne garde plus d4.',
    },
    retenir: 'Cc3, puis Cxc6, puis Fd3 : garde cet ordre.',
    exercices: ex('cf6', 1, 10),
  },
  {
    id: 'dh4', nom: 'Il joue Dh4', detail: 'Il veut un pion, tu attaques',
    but: { dit: 'Il a un pion de plus, mais ton cavalier vise c7.', cases: ['c7'], fleches: ['b5c7'] },
    avant: D4, reponse: 'Qh4',
    coups: [
      { san: 'Nc3', dit: 'Sa dame vise e4. Protège-le en sortant une pièce.', menace: ['h4e4'], fleches: ['c3e4'], reponse: 'Bb4' },
      { san: 'Be2', dit: 'Il cloue ton cavalier. Laisse e4, et sors ton fou.', menace: ['b4c3', 'h4e4'], cases: ['e2'], reponse: 'Qxe4' },
      { san: 'Nb5', dit: 'Il a pris ton pion. Pendant ce temps, attaque c7 !', menace: ['e4d4'], fleches: ['b5c7'], reponse: 'Bxc3+' },
      { san: 'bxc3', dit: 'Reprends avec le pion : ton cavalier reste en b5.', fleches: ['b5c7'] },
    ],
    epilogue: {
      piege: true, avant: `${D4} Qh4 Nc3 Bb4 Be2 Qxe4`, coups: ['O-O', 'Qxd4'], cases: ['d4'],
      dit: 'Ne roque pas trop vite : ton cavalier d4 est en danger.',
    },
    retenir: 'S’il prend e4 avec sa dame, saute en b5. Ensuite, roque.',
    exercices: ex('dh4', 1, 10),
  },
  {
    id: 'cxd4', nom: 'Il joue Cxd4', detail: 'Ta dame reprend et reste là',
    but: { dit: 'Ta dame est au centre, et ton roi est à l’abri.', cases: ['d4', 'c1'] },
    avant: D4, reponse: 'Nxd4',
    coups: [
      { san: 'Qxd4', dit: 'Ta dame reprend. Son cavalier c6 n’est plus là pour la chasser.', cases: ['d4'], reponse: 'd6' },
      { san: 'Nc3', dit: 'Sors ton cavalier : il surveille d5.', fleches: ['c3d5'], reponse: 'Nf6' },
      { san: 'Bf4', dit: 'Ton fou sort et vise son pion d6.', fleches: ['f4d6'], reponse: 'Be7' },
      { san: 'O-O-O', dit: 'La place est libre à gauche. Fais le grand roque.', cases: ['c1'] },
    ],
    epilogue: {
      avant: `${D4} Nxd4 Qxd4 c5`, coups: ['Qe3'], cases: ['d7'],
      dit: 'S’il joue c5, recule en e3. Aucun pion ne gardera plus son pion d.',
    },
    retenir: 'S’il échange en d4, ta dame reprend. Puis cavalier, fou, roque.',
    exercices: ex('cxd4', 1, 10),
  },
  {
    id: 'fb4', nom: 'Il joue Fb4', detail: 'Échec : c3 chasse son fou',
    but: { dit: 'Son fou a bougé trois fois. Toi, tu as déjà roqué.', cases: ['b6', 'g1'] },
    avant: D4, reponse: 'Bb4+',
    coups: [
      { san: 'c3', dit: 'Bloque l’échec avec ce pion : il attaque son fou.', menace: ['b4e1'], fleches: ['c3b4'], reponse: 'Bc5' },
      { san: 'Be3', dit: 'Son fou vise d4, maintenant. Protège ton cavalier.', menace: ['c5d4'], fleches: ['e3d4'], reponse: 'Bb6' },
      { san: 'Bd3', dit: 'Sors ton autre fou : il protège e4.', fleches: ['d3e4'], reponse: 'Nf6' },
      { san: 'O-O', dit: 'Tout est gardé. Mets ton roi à l’abri.', cases: ['g1'] },
    ],
    epilogue: {
      avant: `${D4} Bb4+ c3 Bc5 Be3 Bxd4`, coups: ['cxd4'], cases: ['d4', 'e4'],
      dit: 'S’il prend en d4, ton pion c reprend : deux pions au centre.',
    },
    retenir: 'Échec en b4 ? Le pion c3 bloque et attaque son fou.',
    exercices: ex('fb4', 1, 10),
  },
  {
    id: 'partie', nom: 'Une partie complète', detail: 'Du premier coup au mat, sans flèche',
    but: { dit: 'Joue la partie du film, jusqu’au mat.', cases: ['f8'] },
    avant: '', sansFleche: true,
    coups: [
      { san: 'e4', dit: 'Commence par le centre.', reponse: 'e5' },
      { san: 'Nf3', dit: 'Attaque son pion e5 avec une pièce.', reponse: 'Nc6' },
      { san: 'd4', dit: 'Ouvre le centre tout de suite.', reponse: 'exd4' },
      { san: 'Nxd4', dit: 'Reprends.', reponse: 'Nge7' },
      { san: 'Nc3', dit: 'Sors ton autre cavalier.', reponse: 'g6' },
      { san: 'Bg5', dit: 'Son pion ne garde plus f6. Quel fou peut viser cette case ?', reponse: 'Bg7' },
      { san: 'Nd5', dit: 'Son fou vise d4. Toi, attaque f6.', menace: ['g7d4'], reponse: 'Bxd4' },
      { san: 'Qxd4', dit: 'Reprends, avec ta pièce la plus forte.', reponse: 'Nxd4' },
      { san: 'Nf6+', dit: 'Il a pris ta dame. Trouve l’échec.', reponse: 'Kf8' },
      { san: 'Bh6#', dit: 'Mat en un coup. Trouve-le.', cases: ['f8'] },
    ],
    retenir: 'Tu viens de jouer une Scotch Game au complet.',
    exercices: [],
  },
];
