import type { Chapitre } from '../types.ts';

const ex = (groupe: string, ...n: number[]) => n.map((k) => `ruy-lopez-${groupe}-${String(k).padStart(2, '0')}`);
const B = 'e4 e5 Nf3 Nc6 Bb5';
const TOUR = `${B} a6 Ba4 Nf6 O-O Be7 Re1`;
/** La partie du film : la colonne e s'ouvre, puis tout le monde va vers h8. */
const FILM = `${B} Nf6 O-O Nxe4 Re1 Nd6 Nxe5 Nxe5 Rxe5+ Be7 Nc3 Nxb5 Nd5 O-O Nxe7+`;

export const CHAPITRES_RUY_LOPEZ: Chapitre[] = [
  {
    id: 'depart', nom: 'Les premiers coups', detail: 'Ton fou attaque le gardien de e5',
    but: { dit: 'Ton cavalier vise e5, et ton fou vise son gardien.', cases: ['e5', 'c6'], fleches: ['f3e5', 'b5c6'] },
    avant: '',
    coups: [
      { san: 'e4', dit: 'Prends le centre avec ce pion.', cases: ['d5', 'f5'], reponse: 'e5' },
      { san: 'Nf3', dit: 'Sors ce cavalier : il attaque le pion e5.', fleches: ['f3e5'], reponse: 'Nc6' },
      { san: 'Bb5', dit: 'Son cavalier garde e5. Attaque ce gardien avec ton fou.', fleches: ['b5c6'] },
    ],
    retenir: 'Un cavalier contre e5, un fou contre son gardien.',
    exercices: ex('bases', 1, 2, 3, 4),
  },
  {
    id: 'roque', nom: 'Le roi à l’abri', detail: 'Ton fou recule, tu roques, ta tour arrive',
    but: { dit: 'Ton roi est à l’abri, et ta tour garde e4.', cases: ['g1'], fleches: ['e1e4', 'a4c6'] },
    avant: B, reponse: 'a6',
    coups: [
      { san: 'Ba4', dit: 'Un pion attaque ton fou. Recule : il vise toujours c6.', menace: ['a6b5'], fleches: ['a4c6'], reponse: 'Nf6' },
      { san: 'O-O', dit: 'Il attaque ton pion e4. Roque quand même.', menace: ['f6e4'], cases: ['g1'], reponse: 'Be7' },
      { san: 'Re1', dit: 'Maintenant, ta tour garde ton pion e4.', menace: ['f6e4'], fleches: ['e1e4'] },
    ],
    retenir: 'S’il joue a6 : fou en a4, roque, puis tour en e1.',
    exercices: ex('bases', 5, 6, 7, 8, 9),
  },
  {
    id: 'centre', nom: 'Le grand centre', detail: 'c3 et h3 préparent d4',
    but: { dit: 'Deux pions au centre, et chacun a son gardien.', cases: ['d4', 'e4'], fleches: ['c3d4', 'e1e4'] },
    avant: TOUR, reponse: 'b5',
    coups: [
      { san: 'Bb3', dit: 'Il attaque encore ton fou. Recule : d’ici, il vise f7.', menace: ['b5a4'], fleches: ['b3f7'], reponse: 'd6' },
      { san: 'c3', dit: 'Ce petit pion prépare d4, et libère c2 pour ton fou.', cases: ['c2'], fleches: ['c3d4'], reponse: 'O-O' },
      { san: 'h3', dit: 'Avant d4, empêche son fou de venir en g4.', menace: ['c8g4'], fleches: ['h3g4'], reponse: 'Bb7' },
      { san: 'd4', dit: 'Tout est prêt : avance au centre.', fleches: ['d4e5', 'c3d4'] },
    ],
    epilogue: {
      avant: `${TOUR} b5 Bb3 d6 c3 O-O h3 Na5`, coups: ['Bc2'], cases: ['c2'],
      dit: 'S’il attaque ton fou avec Ca5, la case c2 est prête.',
    },
    retenir: 'c3, h3, puis d4 : prépare ton centre avant d’avancer.',
    exercices: ex('bases', 10, 11, 12, 13, 14, 15, 16),
  },
  {
    id: 'attaque', nom: 'L’attaque', detail: 'Ta tour quitte la colonne e et va vers le roi',
    but: { dit: 'Échec et mat. Ton cavalier ferme la sortie en g8.', cases: ['h8'], fleches: ['f6h8', 'e7g8'] },
    avant: FILM, reponse: 'Kh8',
    coups: [
      { san: 'Qh5', dit: 'Son roi est dans le coin. Amène ta dame : elle vise h7.', fleches: ['h5h7'], reponse: 'g6' },
      { san: 'Qh6', dit: 'Un pion attaque ta dame. Avance-la encore.', menace: ['g6h5'], fleches: ['h6h7'], reponse: 'd6' },
      { san: 'Rh5', dit: 'Donne ta tour ! Elle prépare le mat de ta dame en h7.', menace: ['d6e5'], fleches: ['h6h7'], reponse: 'gxh5' },
      { san: 'Qf6#', dit: 'Son pion g est parti : la diagonale vers h8 est ouverte.', cases: ['h8'], fleches: ['f6h8', 'e7g8'] },
    ],
    epilogue: {
      avant: `${FILM} Kh8 Qh5 d6`, coups: ['Qxh7+', 'Kxh7', 'Rh5#'], fleches: ['h5h7', 'e7g8'],
      dit: 'S’il joue d6 trop vite, donne ta dame : ta tour fait mat.',
    },
    retenir: 'Cavalier en e7, roi en h8 : amène ta dame et ta tour.',
    exercices: ex('attaque', 1, 2, 3, 4, 5, 6, 7, 8, 9, 10),
  },
  {
    id: 'a6', nom: 'Il joue a6, puis d6', detail: 'Il chasse ton fou, tu gardes la pression',
    but: { dit: 'Ton centre avance, et son cavalier est cloué.', cases: ['d4'], fleches: ['a4e8', 'd4e5'] },
    avant: `${B} a6 Ba4`, reponse: 'd6',
    coups: [
      { san: 'O-O', dit: 'Il garde e5 avec un pion. Mets ton roi à l’abri.', cases: ['g1'], reponse: 'Bg4' },
      { san: 'h3', dit: 'Son fou gêne ton cavalier. Attaque-le.', menace: ['g4f3'], fleches: ['h3g4'], reponse: 'Bh5' },
      { san: 'c3', dit: 'Il recule sans lâcher ton cavalier. Prépare d4.', menace: ['h5f3'], fleches: ['c3d4'], reponse: 'Nf6' },
      { san: 'd4', dit: 'Avance : ton pion attaque e5 avec ton cavalier.', fleches: ['d4e5'] },
    ],
    epilogue: {
      piege: true, avant: `${B} a6 Ba4 d6 d4 b5 Bb3 Nxd4 Nxd4 exd4`, coups: ['Qxd4', 'c5'], fleches: ['c5d4'],
      dit: 'Ne prends pas ici : c5, puis c4, et ton fou est enfermé.',
    },
    retenir: 'Fou en a4, roque, puis c3 et d4.',
    exercices: ex('a6', 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12),
  },
  {
    id: 'cf6', nom: 'Il joue Cf6', detail: 'Il prend e4, tu ouvres la colonne e',
    but: { dit: 'La colonne e est ouverte, et ta tour donne échec.', cases: ['e5'], fleches: ['e5e8'] },
    avant: B, reponse: 'Nf6',
    coups: [
      { san: 'O-O', dit: 'Il attaque e4. Laisse ce pion, et roque.', menace: ['f6e4'], cases: ['g1'], reponse: 'Nxe4' },
      { san: 'Re1', dit: 'Il a pris e4. Ta tour attaque son cavalier.', fleches: ['e1e4'], reponse: 'Nd6' },
      { san: 'Nxe5', dit: 'Il attaque ton fou. Prends e5 quand même !', menace: ['d6b5'], cases: ['e5'], reponse: 'Nxe5' },
      { san: 'Rxe5+', dit: 'Reprends avec ta tour : échec sur la colonne e.', fleches: ['e5e8'] },
    ],
    epilogue: {
      avant: `${B} Nf6 O-O Nxe4 Re1 Nd6 Nxe5 Nxb5`, coups: ['Nxc6+', 'Be7', 'Nxd8'], cases: ['d8'],
      dit: 'S’il prend ton fou, ton cavalier s’écarte : échec, et tu gagnes sa dame.',
    },
    retenir: 'S’il prend e4 : tour en e1, puis cavalier en e5.',
    exercices: ex('cf6', 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11),
  },
  {
    id: 'd6', nom: 'Il joue d6', detail: 'Son cavalier est cloué, tu ouvres le centre',
    but: { dit: 'Ton roi est à l’abri, et deux pièces visent c6.', cases: ['g1'], fleches: ['d4c6', 'b5c6'] },
    avant: B, reponse: 'd6',
    coups: [
      { san: 'd4', dit: 'Son cavalier est cloué devant son roi. Attaque e5 !', fleches: ['d4e5', 'b5e8'], reponse: 'exd4' },
      { san: 'Nxd4', dit: 'Reprends : ton cavalier vise c6, lui aussi.', fleches: ['d4c6', 'b5c6'], reponse: 'Bd7' },
      { san: 'Nc3', dit: 'Son fou s’est mis entre les deux. Sors ton autre cavalier.', fleches: ['c3e4'], reponse: 'Nf6' },
      { san: 'O-O', dit: 'Mets ton roi à l’abri.', cases: ['g1'] },
    ],
    epilogue: {
      avant: `${B} d6 d4 Bg4`, coups: ['d5'], fleches: ['d5c6', 'b5e8'],
      dit: 'S’il joue Fg4, avance en d5 : son cavalier cloué est attaqué.',
    },
    retenir: 'S’il joue d6 : attaque tout de suite avec d4.',
    exercices: ex('d6', 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12),
  },
  {
    id: 'fc5', nom: 'Il joue Fc5', detail: 'Roque, puis chasse son fou avec d4',
    but: { dit: 'Tes pions tiennent le centre, et son fou a reculé.', cases: ['d4', 'e4'], fleches: ['e1e4', 'c3d4'] },
    avant: B, reponse: 'Bc5',
    coups: [
      { san: 'O-O', dit: 'Son fou vise f2. Roque : ta tour garde ce pion.', menace: ['c5f2'], fleches: ['f1f2'], reponse: 'Nf6' },
      { san: 'c3', dit: 'Prépare d4 : ce coup va attaquer son fou.', fleches: ['c3d4'], reponse: 'O-O' },
      { san: 'd4', dit: 'Avance : tu attaques son fou et son pion e5.', fleches: ['d4c5', 'd4e5'], reponse: 'Bb6' },
      { san: 'Re1', dit: 'Son cavalier vise e4. Ta tour garde ce pion.', menace: ['f6e4'], fleches: ['e1e4'] },
    ],
    epilogue: {
      avant: `${B} Bc5 O-O Nd4`, coups: ['Nxd4', 'Bxd4', 'c3'], fleches: ['c3d4'],
      dit: 'S’il joue Cd4, échange, puis attaque son fou avec c3.',
    },
    retenir: 'S’il joue Fc5 : roque, c3, puis d4.',
    exercices: ex('fc5', 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12),
  },
  {
    id: 'cd4', nom: 'Il joue Cd4', detail: 'Échange, roque, et vise f7',
    but: { dit: 'Ton roi est à l’abri. Le sien est encore au centre.', cases: ['g1', 'e8'], fleches: ['c4f7'] },
    avant: B, reponse: 'Nd4',
    coups: [
      { san: 'Nxd4', dit: 'Il attaque ton fou et ton cavalier. Échange.', menace: ['d4b5', 'd4f3'], reponse: 'exd4' },
      { san: 'O-O', dit: 'Aucune pièce noire n’est sortie. Roque tranquillement.', cases: ['g1'], reponse: 'c6' },
      { san: 'Bc4', dit: 'Un pion attaque ton fou. Va viser f7.', menace: ['c6b5'], fleches: ['c4f7'], reponse: 'Nf6' },
      { san: 'Re1', dit: 'Il attaque e4. Ta tour garde ce pion.', menace: ['f6e4'], fleches: ['e1e4'] },
    ],
    epilogue: {
      piege: true, avant: `${B} Nd4`, coups: ['Nxe5', 'Nxb5'], cases: ['b5'],
      dit: 'Ne prends pas e5 : son cavalier prend ton fou.',
    },
    retenir: 'S’il joue Cd4 : échange, roque, puis fou en c4.',
    exercices: ex('cd4', 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11),
  },
  {
    id: 'partie', nom: 'Une partie complète', detail: 'Du premier coup au mat, sans flèche',
    but: { dit: 'Joue la partie du film, jusqu’au mat dans le coin.', cases: ['h8'] },
    avant: '', sansFleche: true,
    coups: [
      { san: 'e4', dit: 'Commence par le centre.', reponse: 'e5' },
      { san: 'Nf3', dit: 'Attaque son pion.', reponse: 'Nc6' },
      { san: 'Bb5', dit: 'Qui garde e5 ? Attaque ce gardien.', reponse: 'Nf6' },
      { san: 'O-O', dit: 'Il vise e4. Pense d’abord à ton roi.', menace: ['f6e4'], reponse: 'Nxe4' },
      { san: 'Re1', dit: 'Attaque son cavalier par la colonne e.', reponse: 'Nd6' },
      { san: 'Nxe5', dit: 'Laisse ton fou. Ouvre la colonne e.', menace: ['d6b5'], reponse: 'Nxe5' },
      { san: 'Rxe5+', dit: 'Reprends avec échec.', reponse: 'Be7' },
      { san: 'Nc3', dit: 'Ne recule pas ton fou : sors ton cavalier.', menace: ['d6b5'], reponse: 'Nxb5' },
      { san: 'Nd5', dit: 'Son fou est cloué en e7. Saute pour l’attaquer.', cases: ['e7'], reponse: 'O-O' },
      { san: 'Nxe7+', dit: 'Prends en e7 avec échec : ta tour protège ton cavalier.', reponse: 'Kh8' },
      { san: 'Qh5', dit: 'Amène ta pièce la plus forte.', reponse: 'g6' },
      { san: 'Qh6', dit: 'Reste tout près de son roi.', menace: ['g6h5'], reponse: 'd6' },
      { san: 'Rh5', dit: 'Ta tour est attaquée. Donne-la au bon endroit.', menace: ['d6e5'], reponse: 'gxh5' },
      { san: 'Qf6#', dit: 'Mat en un coup. Trouve-le.', cases: ['h8'] },
    ],
    retenir: 'Tu viens de jouer une Ruy Lopez au complet.',
    exercices: [],
  },
];
