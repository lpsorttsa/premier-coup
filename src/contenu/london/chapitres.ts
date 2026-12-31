import type { Chapitre } from '../types.ts';

const ex = (groupe: string, ...n: number[]) => n.map((k) => `london-${groupe}-${String(k).padStart(2, '0')}`);
const PYRAMIDE = 'd4 d5 Bf4 Nf6 e3 e6 Nd2 c5 c3 Nc6 Ngf3';
const COLONNE = `${PYRAMIDE} Bd6 Bg3 Bxg3 hxg3 O-O Bd3 b6 Ne5`;

export const CHAPITRES_LONDON: Chapitre[] = [
  {
    id: 'depart', nom: 'Les premiers coups', detail: 'Ton fou sort en premier',
    but: { dit: 'Un pion au centre, et ton fou déjà dehors.', cases: ['d4', 'f4'] },
    avant: '',
    coups: [
      { san: 'd4', dit: 'Prends le centre avec ce pion.', cases: ['c5', 'e5'], reponse: 'd5' },
      { san: 'Bf4', dit: 'Sors ton fou tout de suite, avant qu’un pion l’enferme.', reponse: 'Nf6' },
      { san: 'e3', dit: 'Ce petit pion protège ton centre et ton fou.', fleches: ['e3d4', 'e3f4'] },
    ],
    retenir: 'Le fou sort d’abord. Le pion e3 vient ensuite.',
    exercices: ex('bases', 1, 2, 3, 10),
  },
  {
    id: 'pyramide', nom: 'La pyramide', detail: 'Trois pions qui tiennent le centre',
    but: { dit: 'Trois pions en pyramide : ton centre est solide.', cases: ['c3', 'd4', 'e3'] },
    avant: 'd4 d5 Bf4 Nf6 e3', reponse: 'e6',
    coups: [
      { san: 'Nd2', dit: 'Ton cavalier va en d2 : la case c3 reste libre.', cases: ['c3'], reponse: 'c5' },
      { san: 'c3', dit: 'Il attaque ton centre. Complète la pyramide.', menace: ['c5d4'], cases: ['c3', 'd4', 'e3'], reponse: 'Nc6' },
      { san: 'Ngf3', dit: 'Sors l’autre cavalier. Il regarde déjà la case e5.', fleches: ['f3e5'] },
    ],
    retenir: 'S’il prend ton pion d4, un autre pion prend sa place.',
    exercices: ex('bases', 4, 5),
  },
  {
    id: 'saut', nom: 'Le saut en e5', detail: 'Ton cavalier s’installe chez lui',
    but: { dit: 'Ton cavalier en e5, et deux pions qui le tiennent.', cases: ['e5'], fleches: ['d4e5', 'f4e5'] },
    avant: PYRAMIDE, reponse: 'Bd6',
    coups: [
      { san: 'Bg3', dit: 'Il veut échanger ton fou. Recule d’une case.', menace: ['d6f4'], reponse: 'O-O' },
      { san: 'Bd3', dit: 'Ton autre fou vise h7, à côté du roi noir.', fleches: ['d3h7'], reponse: 'Re8' },
      { san: 'Ne5', dit: 'La case e5 est bien gardée. Saute !', fleches: ['d4e5', 'g3e5'], reponse: 'Qc7' },
      { san: 'f4', dit: 'Un deuxième pion soutient ton cavalier.', fleches: ['f4e5', 'd4e5'] },
    ],
    retenir: 'Cavalier en e5, pion en f4 : maintenant, roque.',
    exercices: ex('bases', 6, 7, 8, 9),
  },
  {
    id: 'attaque', nom: 'L’attaque', detail: 'Donne ton fou, gagne la partie',
    but: { dit: 'Échec et mat. Voilà pourquoi on construit tout ça.', cases: ['h8'] },
    avant: COLONNE, reponse: 'Bb7',
    coups: [
      { san: 'Bxh7+', dit: 'Ton pion h a repris en g3 : ta tour voit h7. Donne ton fou !', fleches: ['h1h7'], reponse: 'Nxh7' },
      { san: 'Qh5', dit: 'Il a pris ? Amène ta dame : elle vise h7 et f7.', fleches: ['h5h7', 'h5f7'], reponse: 'Re8' },
      { san: 'Qxf7+', dit: 'Prends ce pion : le roi ne peut plus fuir par f8.', reponse: 'Kh8' },
      { san: 'Ng6#', dit: 'Le roi est dans le coin. Ton cavalier termine.', cases: ['h8'] },
    ],
    epilogue: {
      piege: true, avant: 'd4 d5 Bf4 Nf6 e3 e6 Nf3 Bd6 Bg3 O-O Bd3 b6 Ne5 Bb7', coups: ['Bxh7+', 'Nxh7'], cases: ['h2'],
      dit: 'Ici, ton pion h2 bloque ta tour. Garde ton fou.',
    },
    retenir: 'Ta tour voit h7, ton cavalier est en e5 : donne ton fou.',
    exercices: ex('attaque', 1, 2, 3, 4, 5, 11, 8),
  },
  {
    id: 'c5', nom: 'Il joue c5', detail: 'Il attaque ton centre',
    but: { dit: 'Il a attaqué ton centre, et ton centre est encore là.', cases: ['d4'], fleches: ['c3d4'] },
    avant: 'd4 d5 Bf4', reponse: 'c5',
    coups: [
      { san: 'e3', dit: 'Il veut ton pion d4. Protège-le avec un pion.', menace: ['c5d4'], fleches: ['e3d4'], reponse: 'cxd4' },
      { san: 'exd4', dit: 'Reprends avec ton pion, jamais avec ta dame.', reponse: 'Nc6' },
      { san: 'c3', dit: 'Son cavalier vise d4. Ajoute un gardien.', menace: ['c6d4'], fleches: ['c3d4'], reponse: 'Nf6' },
      { san: 'Bd3', dit: 'Ton centre tient. Ton fou vise h7, comme d’habitude.', fleches: ['d3h7'] },
    ],
    epilogue: {
      piege: true, avant: 'd4 d5 Bf4 c5 dxc5 e6', coups: ['b4', 'Qf6'], fleches: ['f6a1', 'f6f4'],
      dit: 'Ne t’accroche pas au pion c5 : sa dame attaque deux pièces.',
    },
    retenir: 'Un pion protège d4, un pion reprend en d4.',
    exercices: ex('c5', 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11),
  },
  {
    id: 'qb6', nom: 'Il joue Db6', detail: 'Il vise ton pion b2',
    but: { dit: 'Ta dame a tout gardé, et c’est toi qui ouvres le centre.', cases: ['b2', 'e4'] },
    avant: 'd4 d5 Bf4 c5 e3 Nc6 c3 Nf6 Nd2', reponse: 'Qb6',
    coups: [
      { san: 'Qb3', dit: 'Elle vise ton pion b2. Mets ta dame devant.', menace: ['b6b2'], fleches: ['b3b2'], reponse: 'c4' },
      { san: 'Qc2', dit: 'Un pion te chasse. Recule en gardant b2.', menace: ['c4b3'], fleches: ['c2b2'], reponse: 'e6' },
      { san: 'e4', dit: 'Son pion ne vise plus ton centre. Avance !', fleches: ['e4d5'] },
    ],
    epilogue: {
      avant: 'd4 d5 Bf4 c5 e3 Nc6 c3 Nf6 Nd2 Qb6 Qb3', coups: ['Qxb3', 'axb3'], fleches: ['a1a7'],
      dit: 'S’il échange les dames, reprends avec le pion a : ta tour s’ouvre.',
    },
    retenir: 'Dame en b3, puis en c2 : b2 est toujours gardé.',
    exercices: ex('qb6', 1, 2, 3, 4, 5, 6, 7, 8, 9, 10),
  },
  {
    id: 'bf5', nom: 'Il joue Ff5', detail: 'Il laisse b7 sans gardien',
    but: { dit: 'Son fou est parti : tu lui prends le pion b7.', cases: ['b7'] },
    avant: 'd4 d5 Bf4 Nf6 e3', reponse: 'Bf5',
    coups: [
      { san: 'c4', dit: 'Pas de pyramide ici : ouvre la route à ta dame.', fleches: ['d1b3'], reponse: 'e6' },
      { san: 'Qb3', dit: 'Son fou ne garde plus b7. Vise-le.', fleches: ['b3b7'], reponse: 'Bd6' },
      { san: 'Bxd6', dit: 'Échange d’abord les fous. Le pion b7 reste sans gardien.', reponse: 'Qxd6' },
      { san: 'Qxb7', dit: 'Plus personne ne garde b7. Prends-le, mais laisse la tour.' },
    ],
    epilogue: {
      piege: true, avant: 'd4 d5 Bf4 Nf6 e3 Bf5 c4 e6 Qb3 Qc8', coups: ['Qxb7', 'Qxb7'], cases: ['c8'],
      dit: 'Sa dame garde b7 ? Ne prends pas : tu perdrais la tienne.',
    },
    retenir: 'Fou en f5, cavalier en f6 : joue c4, puis ta dame en b3.',
    exercices: ex('bf5', 1, 2, 3, 4, 5, 6, 7, 11, 8, 9, 10),
  },
  {
    id: 'bd6', nom: 'Il joue Fd6', detail: 'Il ouvre la porte à ta tour',
    but: { dit: 'La colonne h est ouverte. Tu connais la suite : l’attaque.', cases: ['h7'], fleches: ['h1h7', 'd3h7'] },
    avant: PYRAMIDE, reponse: 'Bd6',
    coups: [
      { san: 'Bg3', dit: 'Il veut échanger les fous. Recule et attends.', menace: ['d6f4'], reponse: 'Bxg3' },
      { san: 'hxg3', dit: 'Reprends avec le pion h : ta tour se réveille.', fleches: ['h1h7'], reponse: 'O-O' },
      { san: 'Bd3', dit: 'Ajoute ton fou : lui aussi vise h7.', fleches: ['d3h7', 'h1h7'], reponse: 'b6' },
      { san: 'Ne5', dit: 'Et le cavalier saute en e5. Tout vise le roi.', fleches: ['d4e5'] },
    ],
    epilogue: {
      piege: true, avant: `${PYRAMIDE} Bd6 Bg3 Bxg3 hxg3 O-O Bd3 b6`, coups: ['O-O'], cases: ['h1'],
      dit: 'La colonne h est ouverte ? Ne roque pas : ta tour y est parfaite.',
    },
    retenir: 'Reprends avec le pion h. S’il joue ensuite h6, pas de sacrifice.',
    exercices: [...ex('bd6', 1, 2, 3, 4, 5, 6, 7, 8, 9, 10), ...ex('attaque', 6, 7)],
  },
  {
    id: 'g6', nom: 'Il joue g6', detail: 'Il cache son fou, tu prends tout',
    but: { dit: 'Tout le centre est à toi, et ton roi est de l’autre côté.', cases: ['d4', 'e4', 'c1'] },
    avant: 'd4 Nf6 Bf4', reponse: 'g6',
    coups: [
      { san: 'Nc3', dit: 'Pas de pyramide ici. Ce cavalier prépare e4.', fleches: ['c3e4'], reponse: 'Bg7' },
      { san: 'e4', dit: 'Il te laisse la place : prends tout le centre.', cases: ['d4', 'e4'], reponse: 'd6' },
      { san: 'Qd2', dit: 'Ta dame se place derrière ton fou. Ils visent h6.', fleches: ['f4h6'], reponse: 'O-O' },
      { san: 'O-O-O', dit: 'Ton roi va à gauche. Ton attaque ira à droite.', fleches: ['h2h4', 'f4h6'] },
    ],
    epilogue: {
      piege: true, avant: 'd4 Nf6 Bf4 g6 Nc3 Bg7 e4 d6', coups: ['e5', 'Nh5'], fleches: ['h5f4'],
      dit: 'N’avance pas en e5 trop tôt : son cavalier attaque ton fou.',
    },
    retenir: 'Pas de pion en d5 ? Cavalier c3, pion e4, dame d2, grand roque.',
    exercices: [...ex('g6', 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11), ...ex('attaque', 9, 10)],
  },
  {
    id: 'partie', nom: 'Une partie complète', detail: 'Du premier coup au mat, sans flèche',
    but: { dit: 'Tu connais chaque coup. Joue la partie jusqu’au mat.', cases: ['h8'] },
    avant: '', sansFleche: true,
    coups: [
      { san: 'd4', dit: 'Commence par le centre.', reponse: 'd5' },
      { san: 'Bf4', dit: 'Quelle pièce sort en premier ?', reponse: 'Nf6' },
      { san: 'e3', dit: 'Protège ton centre et ton fou.', reponse: 'e6' },
      { san: 'Nd2', dit: 'Un cavalier sort, sans bloquer ton pion c.', reponse: 'c5' },
      { san: 'c3', dit: 'Ton centre est attaqué. Complète la pyramide.', menace: ['c5d4'], reponse: 'Nc6' },
      { san: 'Ngf3', dit: 'L’autre cavalier regarde e5.', reponse: 'Bd6' },
      { san: 'Bg3', dit: 'Il veut échanger ton fou.', menace: ['d6f4'], reponse: 'Bxg3' },
      { san: 'hxg3', dit: 'Reprends, et réveille ta tour.', reponse: 'O-O' },
      { san: 'Bd3', dit: 'Ton dernier fou vise le roi.', reponse: 'b6' },
      { san: 'Ne5', dit: 'C’est le moment du saut.', reponse: 'Bb7' },
      { san: 'Bxh7+', dit: 'Ta tour voit h7, ton cavalier est en e5. Frappe !', reponse: 'Nxh7' },
      { san: 'Qh5', dit: 'Amène ta pièce la plus forte.', reponse: 'Re8' },
      { san: 'Qxf7+', dit: 'Ferme la fuite du roi.', reponse: 'Kh8' },
      { san: 'Ng6#', dit: 'Mat en un coup. Trouve-le.', cases: ['h8'] },
    ],
    retenir: 'Tu viens de jouer un London au complet.',
    exercices: [],
  },
];
