import type { Chapitre } from '../types.ts';

const ex = (groupe: string, n: number, m: number) => Array.from({ length: m - n + 1 }, (_, i) => `italian-${groupe}-${String(n + i).padStart(2, '0')}`);
const FOU = 'e4 e5 Nf3 Nc6 Bc4';
/** La partie du film : le mat passe par f7. */
const F7 = `${FOU} d6 Nc3`;

export const CHAPITRES_ITALIAN: Chapitre[] = [
  {
    id: 'depart', nom: 'Les premiers coups', detail: 'Ton fou vise f7',
    but: { dit: 'Ton fou vise f7, la case que seul le roi noir garde.', cases: ['f7'], fleches: ['c4f7'] },
    avant: '',
    coups: [
      { san: 'e4', dit: 'Prends le centre. Ton fou et ta dame ont la voie libre.', cases: ['e4'], reponse: 'e5' },
      { san: 'Nf3', dit: 'Sors ton cavalier : il attaque le pion e5.', fleches: ['f3e5'], reponse: 'Nc6' },
      { san: 'Bc4', dit: 'Il protège e5. Sors ton fou vers le point faible.', fleches: ['c4f7'] },
    ],
    retenir: 'Le pion, le cavalier, le fou. Et ton fou vise f7.',
    exercices: ex('bases', 1, 7),
  },
  {
    id: 'centre', nom: 'Le centre solide', detail: 'Deux petits pions, c3 et d3',
    but: { dit: 'Deux petits pions tiennent ton centre.', cases: ['c3', 'd3'], fleches: ['c3d4', 'd3e4'] },
    avant: 'e4 e5 Nf3', reponse: 'Nc6',
    coups: [
      { san: 'Bc4', dit: 'Ton fou sort vers f7, comme toujours.', fleches: ['c4f7'], reponse: 'Bc5' },
      { san: 'c3', dit: 'Il fait comme toi. Garde la case d4 avec ce pion.', fleches: ['c3d4'], reponse: 'Nf6' },
      { san: 'd3', dit: 'Son cavalier attaque ton pion e4. Protège-le.', menace: ['f6e4'], fleches: ['d3e4'] },
    ],
    retenir: 'c3 garde d4, et d3 protège e4.',
    exercices: ex('bases', 8, 10),
  },
  {
    id: 'roque', nom: 'Le roi à l’abri', detail: 'Tu roques, puis tu renforces',
    but: { dit: 'Ton roi est à l’abri, et ton pion h3 garde g4.', cases: ['g1', 'g4'] },
    avant: `${FOU} Bc5 c3 Nf6 d3`, reponse: 'd6',
    coups: [
      { san: 'O-O', dit: 'La place est libre entre ton roi et ta tour. Roque.', cases: ['g1'], reponse: 'O-O' },
      { san: 'Re1', dit: 'Amène ta tour : elle aussi protège e4.', fleches: ['e1e4'], reponse: 'a6' },
      { san: 'Bb3', dit: 'Son pion veut chasser ton fou. Recule avant, en visant f7.', fleches: ['b3f7'], reponse: 'Ba7' },
      { san: 'h3', dit: 'Garde g4 : son fou et son cavalier voudraient y aller.', fleches: ['h3g4'] },
    ],
    retenir: 'Ensuite, ton cavalier de b1 ira en d2, en f1, puis en g3.',
    exercices: ex('bases', 11, 17),
  },
  {
    id: 'attaque', nom: 'L’attaque', detail: 'Laisse ta dame, fais mat',
    but: { dit: 'Échec et mat. Tout est passé par f7.', cases: ['e7', 'f7'] },
    avant: F7, reponse: 'Bg4',
    coups: [
      { san: 'h3', dit: 'Son fou gêne ton cavalier. Chasse-le.', menace: ['g4f3'], fleches: ['h3g4'], reponse: 'Bh5' },
      { san: 'Nxe5', dit: 'Laisse ta dame, exprès ! Cavalier et fou visent f7.', fleches: ['e5f7', 'c4f7'], reponse: 'Bxd1' },
      { san: 'Bxf7+', dit: 'Il a pris ta dame ? Prends f7 avec échec.', fleches: ['f7e8'], reponse: 'Ke7' },
      { san: 'Nd5#', dit: 'Ton autre cavalier ferme la dernière sortie.', cases: ['e7'], fleches: ['d5e7', 'd5f6'] },
    ],
    epilogue: {
      avant: `${F7} Bg4 h3 Bh5 Nxe5 Nxe5`, coups: ['Qxh5', 'Nxc4', 'Qb5+'], fleches: ['b5e8', 'b5c4'],
      dit: 'S’il prend ton cavalier, prends son fou. Db5 regagne une pièce.',
    },
    retenir: 'Son fou recule en h5, sans gardien ? Prends en e5.',
    exercices: ex('attaque', 1, 9),
  },
  {
    id: 'cf6', nom: 'Il joue Cf6', detail: 'Ton cavalier saute en g5',
    but: { dit: 'Son roi est sorti, et son cavalier d5 est attaqué deux fois.', cases: ['f7'], fleches: ['c4d5', 'f3d5'] },
    avant: FOU, reponse: 'Nf6',
    coups: [
      { san: 'Ng5', dit: 'Son cavalier bouche la route de sa dame. Saute en g5 !', fleches: ['g5f7', 'c4f7'], reponse: 'd5' },
      { san: 'exd5', dit: 'Son pion coupe la route de ton fou. Prends-le.', menace: ['d5c4'], reponse: 'Nxd5' },
      { san: 'Nxf7', dit: 'Il reprend avec son cavalier : c’est l’erreur. Frappe f7 !', fleches: ['f7d8', 'f7h8'], reponse: 'Kxf7' },
      { san: 'Qf3+', dit: 'Donne échec, et attaque aussi son cavalier d5.', fleches: ['f3f7', 'f3d5'] },
    ],
    epilogue: {
      avant: `${FOU} Nf6 Ng5 d5 exd5 Na5`, coups: ['Bb5+', 'c6', 'dxc6'], fleches: ['b5e8'],
      dit: 'S’il joue Ca5, donne échec en b5. Tu gardes un pion de plus.',
    },
    retenir: 'Il joue Cf6 tout de suite ? Cg5 : deux pièces visent f7.',
    exercices: ex('cf6', 1, 11),
  },
  {
    id: 'fc5', nom: 'Il joue Fc5', detail: 'c3, puis d4 quand il est lent',
    but: { dit: 'Deux pions au centre, et son fou a dû reculer.', cases: ['d4', 'e4'] },
    avant: FOU, reponse: 'Bc5',
    coups: [
      { san: 'c3', dit: 'Son fou regarde d4 et f2. Prépare ton pion d4.', fleches: ['c3d4'], reponse: 'd6' },
      { san: 'd4', dit: 'Il n’attaque pas e4 ? Avance : tu attaques son fou.', fleches: ['d4c5', 'd4e5'], reponse: 'exd4' },
      { san: 'cxd4', dit: 'Reprends avec le pion c : deux pions au centre.', cases: ['d4', 'e4'], fleches: ['d4c5'], reponse: 'Bb6' },
      { san: 'Nc3', dit: 'Sors ton cavalier : il soutient ton centre.', fleches: ['c3e4', 'c3d5'] },
    ],
    epilogue: {
      piege: true, avant: `${FOU} Bc5`, coups: ['Ng5', 'Qxg5'], cases: ['g5'],
      dit: 'Pas de cavalier noir en f6 ? Alors Cg5 donne ton cavalier.',
    },
    retenir: 'S’il joue d6, avance en d4. S’il joue Cf6, joue plutôt d3.',
    exercices: ex('fc5', 1, 10),
  },
  {
    id: 'h6', nom: 'Il joue h6', detail: 'Un coup lent : ouvre le centre',
    but: { dit: 'Tes pièces sont sorties, et ton roi est à l’abri.', cases: ['c3', 'c4', 'd4', 'g1'] },
    avant: FOU, reponse: 'h6',
    coups: [
      { san: 'd4', dit: 'Ce pion h6 ne sort aucune pièce. Ouvre le centre !', fleches: ['d4e5'], reponse: 'exd4' },
      { san: 'Nxd4', dit: 'Reprends : ton cavalier s’installe au centre.', cases: ['d4'], reponse: 'Nf6' },
      { san: 'Nc3', dit: 'Il attaque ton pion e4. Protège-le en sortant une pièce.', menace: ['f6e4'], fleches: ['c3e4'], reponse: 'Bb4' },
      { san: 'O-O', dit: 'Il cloue ton cavalier devant ton roi. Roque !', menace: ['b4c3'], cases: ['g1'] },
    ],
    epilogue: {
      avant: `${FOU} h6 d4 exd4 Nxd4 Nxd4`, coups: ['Qxd4'], fleches: ['d4g7'],
      dit: 'S’il échange les cavaliers, ta dame reprend et vise g7.',
    },
    retenir: 'Un coup lent, comme h6 ou Fe7 ? Ouvre le centre avec d4.',
    exercices: ex('h6', 1, 10),
  },
  {
    id: 'd6', nom: 'Il joue d6', detail: 'Son fou vient en g4, tu joues h3',
    but: { dit: 'Ton roi est à l’abri, et ta dame a remplacé ton cavalier.', cases: ['f3', 'g1'], fleches: ['c4f7'] },
    avant: FOU, reponse: 'd6',
    coups: [
      { san: 'Nc3', dit: 'Son pion protège e5. Sors ton autre cavalier.', fleches: ['c3d5'], reponse: 'Bg4' },
      { san: 'h3', dit: 'Son fou cloue ton cavalier. Oblige-le à choisir.', menace: ['g4f3'], fleches: ['h3g4'], reponse: 'Bxf3' },
      { san: 'Qxf3', dit: 'Reprends avec ta dame : elle vise f7, comme ton fou.', fleches: ['f3f7', 'c4f7'], reponse: 'Nf6' },
      { san: 'O-O', dit: 'Son cavalier cache f7 à ta dame. Mets ton roi à l’abri.', cases: ['g1'] },
    ],
    epilogue: {
      avant: `${F7} Bg4 h3 Bxf3 Qxf3 Nd4`, coups: ['Qxf7#'], cases: ['f7'],
      dit: 'S’il attaque ta dame et oublie f7, c’est mat.',
    },
    retenir: 'Son fou vient en g4 ? Joue h3, puis regarde f7.',
    exercices: ex('d6', 1, 11),
  },
  {
    id: 'cd4', nom: 'Il joue Cd4', detail: 'Un piège : ne prends pas e5',
    but: { dit: 'Échec, et ta dame vise aussi son fou c5.', cases: ['c5'], fleches: ['h5f7', 'h5c5'] },
    avant: FOU, reponse: 'Nd4',
    coups: [
      { san: 'Nxd4', dit: 'Il t’offre e5 : c’est un piège. Échange les cavaliers.', cases: ['d4'], reponse: 'exd4' },
      { san: 'O-O', dit: 'Son piège est fini. Mets ton roi à l’abri.', cases: ['g1'], reponse: 'Bc5' },
      { san: 'Bxf7+', dit: 'Rien ne garde son fou c5. Donne le tien en f7 !', cases: ['c5'], fleches: ['f7e8'], reponse: 'Kxf7' },
      { san: 'Qh5+', dit: 'Trouve l’échec qui attaque aussi son fou.', fleches: ['h5f7', 'h5c5'] },
    ],
    epilogue: {
      piege: true, avant: `${FOU} Nd4`, coups: ['Nxe5', 'Qg5'], fleches: ['g5e5', 'g5g2'],
      dit: 'Si tu prends e5, sa dame attaque ton cavalier et g2.',
    },
    retenir: 'Son cavalier saute en d4 ? Échange-le, sans prendre e5.',
    exercices: ex('cd4', 1, 10),
  },
  {
    id: 'partie', nom: 'Une partie complète', detail: 'Du premier coup au mat, sans flèche',
    but: { dit: 'Joue la partie du film, jusqu’au mat.', cases: ['e7', 'f7'] },
    avant: '', sansFleche: true,
    coups: [
      { san: 'e4', dit: 'Commence par le centre.', reponse: 'e5' },
      { san: 'Nf3', dit: 'Attaque son pion e5 avec une pièce.', reponse: 'Nc6' },
      { san: 'Bc4', dit: 'Quelle pièce peut viser f7 ?', reponse: 'd6' },
      { san: 'Nc3', dit: 'Sors ton autre cavalier.', reponse: 'Bg4' },
      { san: 'h3', dit: 'Son fou cloue ton cavalier. Chasse-le.', menace: ['g4f3'], reponse: 'Bh5' },
      { san: 'Nxe5', dit: 'Son fou n’a pas de gardien. Ose !', reponse: 'Bxd1' },
      { san: 'Bxf7+', dit: 'Il a pris ta dame. Frappe le point faible.', reponse: 'Ke7' },
      { san: 'Nd5#', dit: 'Mat en un coup. Trouve-le.', cases: ['e7'] },
    ],
    retenir: 'Tu viens de jouer une Italian Game au complet.',
    exercices: [],
  },
];
