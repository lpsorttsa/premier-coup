import type { Chapitre } from '../types.ts';

const ex = (groupe: string, n: number, de = 1) => Array.from({ length: n - de + 1 }, (_, k) => `english-${groupe}-${String(k + de).padStart(2, '0')}`);
const PLAN = 'c4 e5 Nc3 Nf6 g3';
const CALME = `${PLAN} Nc6 Bg2`;
const REPRIS = `${PLAN} d5 cxd5 Nxd5 Bg2`;
const ROQUE = `${REPRIS} Be6 Nf3 Nc6 O-O`;
const FC5 = 'c4 e5 Nc3 Nc6 g3 Bc5 Bg2 Nf6 e3 O-O Nge2 d6 d4';
const G6 = 'c4 Nf6 Nc3 g6 g3 Bg7 Bg2 O-O Nf3 d6 O-O e5 d3';

export const CHAPITRES_ENGLISH: Chapitre[] = [
  {
    id: 'depart', nom: 'Les premiers coups', detail: 'Trois pièces visent la même case, d5',
    but: { dit: 'Un pion, un cavalier et un fou visent tous la case d5.', cases: ['d5'], fleches: ['c4d5', 'c3d5', 'g2d5'] },
    avant: '',
    coups: [
      { san: 'c4', dit: 'Frappe la case d5 de côté. Tes pions du centre attendent.', fleches: ['c4d5'], reponse: 'e5' },
      { san: 'Nc3', dit: 'Vise d5 une deuxième fois, avec ce cavalier.', fleches: ['c4d5', 'c3d5'], reponse: 'Nf6' },
      { san: 'g3', dit: 'Avance ce pion d’une case : ton fou sortira en g2.', fleches: ['f1g2'], reponse: 'Nc6' },
      { san: 'Bg2', dit: 'Pose ton fou sur la grande diagonale : lui aussi vise d5.', cases: ['d5'], fleches: ['c4d5', 'c3d5', 'g2d5'] },
    ],
    epilogue: {
      avant: `${CALME} Be7 Nf3 e4`, coups: ['Ng5'], cases: ['e4'], fleches: ['c3e4', 'g5e4', 'g2e4'],
      dit: 'S’il pousse e4 trop tôt : Cg5, et trois pièces attaquent ce pion.',
    },
    retenir: 'c4, Cc3, g3, Fg2 : tout vise une seule case, d5.',
    exercices: ex('bases', 6),
  },
  {
    id: 'echange', nom: 'Il avance en d5', detail: 'Tu échanges, puis tu attaques d5',
    but: { dit: 'Tes deux cavaliers et un fou sont sortis. Ton roi est à l’abri.', cases: ['g1', 'g2', 'f3'] },
    avant: PLAN, reponse: 'd5',
    coups: [
      { san: 'cxd5', dit: 'Il occupe d5 et attaque ton pion. Prends.', menace: ['d5c4'], cases: ['d5'], reponse: 'Nxd5' },
      { san: 'Bg2', dit: 'Il a repris. Sors ton fou : tu attaques d5 deux fois.', fleches: ['c3d5', 'g2d5'], reponse: 'Be6' },
      { san: 'Nf3', dit: 'Son fou e6 aide à garder d5. Attaque son pion e5.', fleches: ['f3e5'], reponse: 'Nc6' },
      { san: 'O-O', dit: 'Son cavalier c6 garde e5. Mets ton roi à l’abri.', cases: ['g1'] },
    ],
    epilogue: {
      avant: `${REPRIS} Nc6`, coups: ['Bxd5', 'Qxd5', 'Nxd5'], cases: ['d5'],
      dit: 'Si sa dame est seule à garder d5, prends. Ici, elle reprend et tombe.',
    },
    retenir: 'S’il joue d5 : prends, fou en g2, cavalier en f3, puis roque.',
    exercices: ex('bases', 13, 7),
  },
  {
    id: 'saut', nom: 'Le saut en d5', detail: 'Ton cavalier va sur la case que tu vises',
    but: { dit: 'Ton pion est en d5, et ton cavalier attaque e5.', cases: ['d5'], fleches: ['f3e5'] },
    avant: CALME, reponse: 'Bb4',
    coups: [
      { san: 'Nd5', dit: 'Son fou attaque ton cavalier. Saute en d5, et attaque ce fou.', menace: ['b4c3'], cases: ['d5'], fleches: ['d5b4'], reponse: 'Nxd5' },
      { san: 'cxd5', dit: 'Il prend. Reprends avec ton pion : son cavalier c6 est attaqué.', fleches: ['d5c6'], reponse: 'Ne7' },
      { san: 'Nf3', dit: 'Attaque e5. S’il prend d5, ta dame ira en b3.', fleches: ['f3e5'] },
    ],
    epilogue: {
      avant: `${CALME} Bb4 Nd5 Nxd5 cxd5 Nd4`, coups: ['e3'], fleches: ['e3d4'],
      dit: 'Si son cavalier saute en d4, joue e3 : tu gagnes une pièce.',
    },
    retenir: 'Son fou vient en b4 ? Ton cavalier saute en d5.',
    exercices: ex('bases', 19, 14),
  },
  {
    id: 'attaque', nom: 'L’attaque', detail: 'Ton pion arrive en d5 et attaque deux pièces',
    but: { dit: 'En d5, ton pion a attaqué deux pièces. Tu en as gagné une.', cases: ['d5'] },
    avant: ROQUE, reponse: 'Nxc3',
    coups: [
      { san: 'bxc3', dit: 'Il prend ton cavalier. Reprends avec le pion b : tu prépares d4.', fleches: ['c3d4'], reponse: 'Bd6' },
      { san: 'd4', dit: 'Avance au centre. La prochaine case de ce pion, c’est d5.', fleches: ['d4e5'], reponse: 'O-O' },
      { san: 'd5', dit: 'Son fou d6 cache d5 à sa dame. Attaque deux pièces !', fleches: ['d5c6', 'd5e6'], reponse: 'Bxd5' },
      { san: 'Qxd5', dit: 'Il a pris ton pion avec son fou. Prends ce fou.', cases: ['d5'] },
    ],
    epilogue: {
      avant: `${ROQUE} Nxc3 bxc3 Bd6 d4 O-O d5 Bd7`, coups: ['dxc6'], cases: ['c6'],
      dit: 'S’il sauve son fou, prends son cavalier.',
    },
    retenir: 'Fou en e6, cavalier en c6 : ton pion en d5 attaque les deux.',
    exercices: ex('attaque', 15),
  },
  {
    id: 'fc5', nom: 'Il sort son fou en c5', detail: 'Tu joues e3, puis d4 attaque ce fou',
    but: { dit: 'Ton pion d4 attaque son fou et son pion e5.', cases: ['d4'], fleches: ['d4c5', 'd4e5'] },
    avant: 'c4 e5 Nc3 Nc6 g3', reponse: 'Bc5',
    coups: [
      { san: 'Bg2', dit: 'Son fou vise f2. Continue ton plan : sors ton fou.', menace: ['c5f2'], fleches: ['g2d5'], reponse: 'Nf6' },
      { san: 'e3', dit: 'Avec ce pion, coupe la route de son fou et prépare d4.', fleches: ['e3d4'], reponse: 'O-O' },
      { san: 'Nge2', dit: 'Sors ton cavalier en e2 : ton fou g2 voit encore d5.', fleches: ['e2d4', 'g2d5'], reponse: 'd6' },
      { san: 'd4', dit: 'Avance ton pion d de deux cases : attaque son fou.', fleches: ['d4c5', 'd4e5'] },
    ],
    epilogue: {
      avant: `${FC5} exd4`, coups: ['exd4'], fleches: ['d4c5'],
      dit: 'S’il prend, reprends avec ton pion e : son fou est encore attaqué.',
    },
    retenir: 'Fou en c5 ? Joue e3, cavalier en e2, puis d4.',
    exercices: ex('fc5', 9),
  },
  {
    id: 'c5', nom: 'Il répond c5', detail: 'Il copie tes coups, tu joues d4 le premier',
    but: { dit: 'Ton pion d4 est bien gardé, et ton roi est à l’abri.', cases: ['d4', 'g1'], fleches: ['e3d4', 'e2d4'] },
    avant: 'c4 c5 Nc3 Nc6 g3 g6 Bg2', reponse: 'Bg7',
    coups: [
      { san: 'e3', dit: 'Il copie tes coups. Avec ce pion, prépare d4.', fleches: ['e3d4'], reponse: 'Nf6' },
      { san: 'Nge2', dit: 'Ajoute un gardien à d4, sans boucher la vue de ton fou.', fleches: ['e2d4', 'g2d5'], reponse: 'O-O' },
      { san: 'O-O', dit: 'Mets ton roi à l’abri avant d’ouvrir le centre.', cases: ['g1'], reponse: 'd6' },
      { san: 'd4', dit: 'Tout est prêt. Avance au centre : ton pion attaque c5.', fleches: ['d4c5'] },
    ],
    epilogue: {
      avant: 'c4 c5 Nc3 Nf6 g3 d5', coups: ['cxd5', 'Nxd5', 'Bg2'], fleches: ['c3d5', 'g2d5'],
      dit: 'S’il avance en d5, tu connais la suite : prends, puis fou en g2.',
    },
    retenir: 'Contre c5 : ton plan, puis e3, cavalier en e2, roque et d4.',
    exercices: ex('c5', 9),
  },
  {
    id: 'e6', nom: 'Il joue e6, puis d5', detail: 'Ton fou sort d’abord, ton cavalier b1 attend',
    but: { dit: 'Ton roi est à l’abri, et ton pion c4 attaque d5.', cases: ['g1'], fleches: ['c4d5'] },
    avant: 'c4', reponse: 'e6',
    coups: [
      { san: 'g3', dit: 'Il prépare d5. Cette fois, commence par ouvrir g2 à ton fou.', fleches: ['f1g2'], reponse: 'd5' },
      { san: 'Bg2', dit: 'En c3, ton cavalier serait chassé par d4. Sors plutôt ton fou.', fleches: ['c4d5', 'g2d5'], reponse: 'Nf6' },
      { san: 'Nf3', dit: 'Sors ce cavalier : tu pourras roquer au prochain coup.', cases: ['f3'], reponse: 'Be7' },
      { san: 'O-O', dit: 'Mets ton roi à l’abri.', cases: ['g1'], fleches: ['c4d5'] },
    ],
    epilogue: {
      avant: 'c4 e6 g3 d5 Bg2 Nf6 Nf3 dxc4', coups: ['Qa4+', 'c6', 'Qxc4'], cases: ['c4'],
      dit: 'S’il prend c4, donne échec en a4, puis reprends ce pion.',
    },
    retenir: 'S’il joue e6 : g3, fou en g2, cavalier en f3, puis le roque.',
    exercices: ex('e6', 11),
  },
  {
    id: 'g6', nom: 'Il joue Cf6, puis g6', detail: 'Ton pion b chasse son cavalier c6',
    but: { dit: 'La diagonale est ouverte : ton fou voit jusqu’en b7.', cases: ['b7'], fleches: ['g2b7'] },
    avant: G6, reponse: 'Nc6',
    coups: [
      { san: 'Rb1', dit: 'Vos rois sont à l’abri. Mets ta tour derrière ton pion b.', fleches: ['b2b4'], reponse: 'h6' },
      { san: 'b4', dit: 'Avance ce pion de deux cases : ta tour le garde.', fleches: ['b4b5'], reponse: 'Be6' },
      { san: 'b5', dit: 'Avance encore : ton pion chasse son cavalier.', fleches: ['b5c6'], reponse: 'Ne7' },
      { san: 'Nd2', dit: 'Ton cavalier f3 bouche la vue de ton fou. Recule-le en d2.', fleches: ['g2b7'] },
    ],
    epilogue: {
      avant: `${G6} Nc6 Rb1 a5`, coups: ['a3'], fleches: ['a3b4'],
      dit: 'S’il joue a5, prépare b4 avec a3.',
    },
    retenir: 'Contre g6 : roque, tour en b1, puis avance ton pion b.',
    exercices: ex('g6', 12),
  },
  {
    id: 'd5', nom: 'Il répond d5 tout de suite', detail: 'Tu prends, et sa dame sort trop tôt',
    but: { dit: 'Ton pion est au centre, et tes deux cavaliers sont sortis.', cases: ['d4', 'c3', 'f3'] },
    avant: 'c4', reponse: 'd5',
    coups: [
      { san: 'cxd5', dit: 'Il attaque ton pion c4. Prends d5.', menace: ['d5c4'], cases: ['d5'], reponse: 'Qxd5' },
      { san: 'Nc3', dit: 'Sa dame est sortie tôt. Attaque-la avec un cavalier.', fleches: ['c3d5'], reponse: 'Qa5' },
      { san: 'Nf3', dit: 'Sa dame a déjà joué deux fois. Sors ton autre cavalier.', fleches: ['f3d4', 'f3e5'], reponse: 'Nf6' },
      { san: 'd4', dit: 'Il n’a plus de pion d. Prends le centre avec le tien.', cases: ['d4'] },
    ],
    epilogue: {
      avant: 'c4 d5 cxd5 Nf6', coups: ['Nf3', 'Nxd5', 'e4'], fleches: ['e4d5'],
      dit: 'S’il joue Cf6 : sors ton cavalier, puis chasse le sien avec e4.',
    },
    retenir: 'S’il joue d5 tout de suite : prends, puis attaque sa dame.',
    exercices: ex('d5', 10),
  },
  {
    id: 'partie', nom: 'Une partie complète', detail: 'Du premier coup au mat, sans flèche',
    but: { dit: 'Joue jusqu’au mat. C’est ta dame qui le donne, en h8.', cases: ['h8', 'f8'] },
    avant: '', sansFleche: true,
    coups: [
      { san: 'c4', dit: 'Avec ton pion c, frappe la case d5 de côté.', reponse: 'e5' },
      { san: 'Nc3', dit: 'Vise d5 avec une pièce de plus.', reponse: 'Nf6' },
      { san: 'g3', dit: 'Ton fou f1 ira en g2. Ouvre-lui la route.', reponse: 'd5' },
      { san: 'cxd5', dit: 'Il occupe d5. Que fais-tu ?', menace: ['d5c4'], reponse: 'Nxd5' },
      { san: 'Bg2', dit: 'Sors ton fou : il attaque d5, lui aussi.', reponse: 'Be6' },
      { san: 'Nf3', dit: 'Sors une pièce qui attaque e5.', reponse: 'Nc6' },
      { san: 'O-O', dit: 'Mets ton roi à l’abri.', reponse: 'Nxc3' },
      { san: 'bxc3', dit: 'Il a pris ton cavalier. Reprends en préparant d4.', reponse: 'Bd6' },
      { san: 'd4', dit: 'Ton pion c3 a préparé ce coup : avance au centre.', reponse: 'O-O' },
      { san: 'd5', dit: 'Un pion peut attaquer deux pièces. Trouve ce coup.', reponse: 'Bxd5' },
      { san: 'Qxd5', dit: 'Prends ta récompense.', reponse: 'Qe7' },
      { san: 'Ng5', dit: 'Avec ton cavalier, vise h7, à côté de son roi.', reponse: 'Rad8' },
      { san: 'Qe4', dit: 'Quitte la colonne de sa tour : ta dame doit viser h7, elle aussi.', reponse: 'Rfe8' },
      { san: 'Qxh7+', dit: 'Il n’a pas vu ta menace. Donne échec.', reponse: 'Kf8' },
      { san: 'Qh8#', dit: 'Mat en un coup. Trouve-le.', cases: ['f8'] },
    ],
    retenir: 'Tu viens de jouer une English Opening au complet.',
    exercices: [],
  },
];
