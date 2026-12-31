import type { Chapitre } from '../types.ts';

const ex = (groupe: string, ...n: number[]) => n.map((k) => `caro-kann-${groupe}-${String(k).padStart(2, '0')}`);
const D5 = 'e4 c6 d4 d5';
const FOU = `${D5} Nc3 dxe4 Nxe4 Bf5`;
const PORTE = `${FOU} Ng3 Bg6 h4 h6 h5 Bh7 Nf3 e6`;
/** La partie du film : elle finit en c2. */
const C2 = `${FOU} Ng3 Bg6 Be3 Nf6 Qd2 e6 N1e2 Nd5 O-O-O Na6`;

export const CHAPITRES_CARO_KANN: Chapitre[] = [
  {
    id: 'depart', nom: 'Les premiers coups', detail: 'Ton fou sort avant tout le monde',
    but: { dit: 'Un pion solide en c6, et ton fou déjà dehors.', cases: ['c6', 'f5'] },
    avant: '', reponse: 'e4',
    coups: [
      { san: 'c6', dit: 'Il prend le centre. Ce petit pion prépare ta réponse en d5.', fleches: ['c6d5'], reponse: 'd4' },
      { san: 'd5', dit: 'Maintenant, attaque son pion e4.', fleches: ['d5e4'], reponse: 'Nc3' },
      { san: 'dxe4', dit: 'Son cavalier garde e4. Prends quand même.', reponse: 'Nxe4' },
      { san: 'Bf5', dit: 'Sors ton fou tout de suite. Il attaque le cavalier.', fleches: ['f5e4'] },
    ],
    retenir: 'c6, puis d5, puis le fou. Le pion e6 vient après.',
    exercices: ex('bases', 1, 2, 3, 4, 5, 6),
  },
  {
    id: 'porte', nom: 'Le fou, puis la porte', detail: 'Une cachette pour ton fou, et e6',
    but: { dit: 'Ton fou est à l’abri, et la porte se ferme derrière lui.', cases: ['h7', 'e6'] },
    avant: FOU, reponse: 'Ng3',
    coups: [
      { san: 'Bg6', dit: 'Il attaque ton fou. Recule d’une case.', menace: ['g3f5'], reponse: 'h4' },
      { san: 'h6', dit: 'Son pion veut attraper ton fou. Prépare-lui une cachette.', menace: ['h4h5'], cases: ['h7'], reponse: 'h5' },
      { san: 'Bh7', dit: 'Va dans la cachette. De là, ton fou vise encore c2.', menace: ['h5g6'], fleches: ['h7c2'], reponse: 'Nf3' },
      { san: 'e6', dit: 'Ton fou est dehors. Maintenant, ferme la porte.', cases: ['e6'] },
    ],
    epilogue: {
      piege: true, avant: `${FOU} Ng3 Bg6 h4`, coups: ['e6', 'h5'], fleches: ['h5g6'],
      dit: 'Joue h6 avant e6. Sinon, ton fou n’a plus de bonne case.',
    },
    retenir: 'Le fou sort, puis e6. Fou en g6 et pion en h4 ? Joue h6.',
    exercices: ex('bases', 7, 8, 9, 10, 11),
  },
  {
    id: 'roque', nom: 'Le roi à l’abri', detail: 'Tes pièces sortent, puis tu roques',
    but: { dit: 'Ton roi est à l’abri, et ta position n’a pas de trou.', cases: ['g8'] },
    avant: PORTE, reponse: 'Bd3',
    coups: [
      { san: 'Bxd3', dit: 'Il propose d’échanger les fous. Accepte.', menace: ['d3h7'], reponse: 'Qxd3' },
      { san: 'Nf6', dit: 'Sors ton cavalier : il surveille le centre.', cases: ['d5', 'e4'], reponse: 'Bd2' },
      { san: 'Be7', dit: 'Ton autre fou sort. La place est libre pour roquer.', cases: ['f8', 'g8'], reponse: 'O-O-O' },
      { san: 'O-O', dit: 'Mets ton roi à l’abri.', cases: ['g8'] },
    ],
    retenir: 'Ton dernier cavalier ira en d7. Ensuite, tu pousseras c5.',
    exercices: ex('bases', 12, 13, 14, 15),
  },
  {
    id: 'attaque', nom: 'L’attaque', detail: 'Tout le monde vise c2',
    but: { dit: 'Échec et mat en c2. Tout est parti de ton fou.', cases: ['c1', 'c2'] },
    avant: C2, reponse: 'c3',
    coups: [
      { san: 'Nab4', dit: 'Son roi est en c1, juste à côté de c2. Lance ton cavalier !', menace: ['c3b4'], fleches: ['b4c2', 'g6c2'], reponse: 'Qe1' },
      { san: 'Qa5', dit: 'Il n’ose pas prendre. Amène ta dame.', menace: ['c3b4'], fleches: ['a5a2'], reponse: 'a3' },
      { san: 'Qa4', dit: 'Laisse ton cavalier là. Ta dame aussi peut viser c2.', menace: ['a3b4'], fleches: ['a4c2', 'b4c2', 'g6c2'], reponse: 'h3' },
      { san: 'Qc2#', dit: 'Fou, cavalier, dame : tout vise c2. Termine.', cases: ['c1'] },
    ],
    epilogue: {
      avant: `${C2} c3 Nab4 cxb4`, coups: ['Bxb4'], fleches: ['b4d2'],
      dit: 'S’il prend ton cavalier, ton fou reprend, et sa dame est perdue.',
    },
    retenir: 'Son roi est en c1 ? Regarde c2 : ton fou y est déjà.',
    exercices: ex('attaque', 1, 2, 3, 4, 5, 6, 7, 8, 9),
  },
  {
    id: 'e5', nom: 'Il avance en e5', detail: 'Ton fou sort, puis tu attaques d4',
    but: { dit: 'Ton fou est sorti, et tu vises son pion d4.', cases: ['d4', 'f5'], fleches: ['c5d4', 'c6d4'] },
    avant: D5, reponse: 'e5',
    coups: [
      { san: 'Bf5', dit: 'Il avance au lieu d’échanger. Ton fou sort quand même.', cases: ['f5'], reponse: 'Nf3' },
      { san: 'e6', dit: 'Ton fou est dehors : ferme la porte.', cases: ['e6'], reponse: 'Be2' },
      { san: 'c5', dit: 'Son pion e5 s’appuie sur d4. Attaque d4.', fleches: ['c5d4'], reponse: 'O-O' },
      { san: 'Nc6', dit: 'Ajoute ton cavalier : lui aussi vise d4.', fleches: ['c6d4', 'c5d4'] },
    ],
    epilogue: {
      piege: true, avant: `${D5} e5 Bf5 h4`, coups: ['e6', 'g4'], fleches: ['g4f5'],
      dit: 'Il joue h4 ? Réponds h5. Sinon, ses pions attrapent ton fou.',
    },
    retenir: 'S’il avance en e5 : le fou, e6, puis c5.',
    exercices: ex('e5', 1, 2, 3, 4, 5, 6, 7, 8, 9, 10),
  },
  {
    id: 'exd5', nom: 'Il échange en d5', detail: 'Tes pièces sortent sans effort',
    but: { dit: 'Trois pièces dehors, et rien ne te gêne.', cases: ['c6', 'f6', 'g4'] },
    avant: D5, reponse: 'exd5',
    coups: [
      { san: 'cxd5', dit: 'Reprends avec ton pion c, pas avec ta dame.', menace: ['d5c6'], reponse: 'Bd3' },
      { san: 'Nc6', dit: 'Ton cavalier sort et vise d4.', fleches: ['c6d4'], reponse: 'c3' },
      { san: 'Nf6', dit: 'L’autre cavalier sort et surveille e4.', fleches: ['f6e4'], reponse: 'Bf4' },
      { san: 'Bg4', dit: 'La porte est ouverte : ton fou attaque sa dame.', fleches: ['g4d1'] },
    ],
    epilogue: {
      avant: `${D5} exd5 cxd5 Bd3 Nc6 c3 Nf6 Bf4 Bg4`, coups: ['Qb3', 'Qd7'], fleches: ['d7b7'],
      dit: 'Sa dame vise ton pion b7 ? Protège-le avec la tienne.',
    },
    retenir: 'Reprends avec le pion c, puis sors tes cavaliers et ton fou.',
    exercices: ex('exd5', 1, 2, 3, 4, 5, 6, 7, 8, 9, 10),
  },
  {
    id: 'c4', nom: 'Il joue c4', detail: 'Il attaque d5, tu ajoutes des gardiens',
    but: { dit: 'Ton cavalier tient d5. Aucun pion ne peut aider son pion d4.', cases: ['d5', 'd4'] },
    avant: `${D5} exd5 cxd5`, reponse: 'c4',
    coups: [
      { san: 'Nf6', dit: 'Il attaque ton pion d5. Ton cavalier le protège.', menace: ['c4d5'], fleches: ['f6d5'], reponse: 'Nc3' },
      { san: 'e6', dit: 'Son cavalier vise d5 aussi. Ajoute un gardien.', menace: ['c3d5', 'c4d5'], fleches: ['e6d5', 'f6d5'], reponse: 'Nf3' },
      { san: 'Be7', dit: 'Tout tient. Sors ton fou, et ton roi pourra roquer.', cases: ['g8'], reponse: 'cxd5' },
      { san: 'Nxd5', dit: 'Reprends avec ton cavalier : il bloque son pion d4.', cases: ['d5'] },
    ],
    epilogue: {
      avant: `${D5} exd5 cxd5 c4 Nf6 Nc3 e6 c5`, coups: ['b6'], fleches: ['b6c5'],
      dit: 'Il passe à côté, en c5 ? Attaque ce pion avec b6.',
    },
    retenir: 'Un attaquant de plus sur d5 ? Un gardien de plus.',
    exercices: ex('c4', 1, 2, 3, 4, 5, 6, 7, 8, 9),
  },
  {
    id: 'f3', nom: 'Il joue f3', detail: 'Son roi se découvre, tu ouvres le centre',
    but: { dit: 'Ton pion e5 tient, et ton fou gêne son cavalier.', cases: ['e5', 'g4'] },
    avant: D5, reponse: 'f3',
    coups: [
      { san: 'dxe4', dit: 'Il protège e4 avec son pion f. Prends quand même en e4.', reponse: 'fxe4' },
      { san: 'e5', dit: 'Son pion f est parti : son roi a froid. Ouvre le centre !', fleches: ['e5d4'], reponse: 'Nf3' },
      { san: 'Bg4', dit: 'Ton fou sort et cloue son cavalier devant sa dame.', fleches: ['g4d1'], reponse: 'Bc4' },
      { san: 'Nd7', dit: 'Garde ton pion e5, sans te presser de prendre.', menace: ['d4e5'], fleches: ['d7e5'] },
    ],
    epilogue: {
      avant: `${D5} f3 dxe4 fxe4 e5 dxe5`, coups: ['Qh4+', 'g3', 'Qxe4+'], fleches: ['e4e1', 'e4h1'],
      dit: 'S’il prend e5, donne échec en h4. Ici, tu gagnes sa tour.',
    },
    retenir: 'S’il joue f3 : prends en e4, puis avance en e5.',
    exercices: ex('f3', 1, 2, 3, 4, 5, 6, 7, 8, 9, 10),
  },
  {
    id: 'cf3', nom: 'Il sort ses cavaliers', detail: 'Ton fou va en g4 et s’échange',
    but: { dit: 'Ton fou a fait son travail. Tes pions tiennent le centre.', cases: ['c6', 'd5', 'e6'] },
    avant: 'e4 c6', reponse: 'Nf3',
    coups: [
      { san: 'd5', dit: 'Il sort un cavalier. Ton plan reste le même : attaque e4.', fleches: ['d5e4'], reponse: 'Nc3' },
      { san: 'Bg4', dit: 'Cette fois, ton fou va plus loin. Il cloue le cavalier.', fleches: ['g4d1'], reponse: 'h3' },
      { san: 'Bxf3', dit: 'Il chasse ton fou. Échange-le contre le cavalier.', menace: ['h3g4'], reponse: 'Qxf3' },
      { san: 'e6', dit: 'Ton fou a servi : ferme la porte sans regret.', fleches: ['e6d5'] },
    ],
    epilogue: {
      piege: true, avant: 'e4 c6 Nf3 d5 Nc3 dxe4 Nxe4 Nf6 Qe2', coups: ['Nbd7', 'Nd6#'], cases: ['e8'],
      dit: 'Sa dame est en e2 ? Ne joue pas Cbd7 : ton roi est mat.',
    },
    retenir: 'Deux cavaliers dehors : ton fou va en g4, puis s’échange.',
    exercices: ex('cf3', 1, 2, 3, 4, 5, 6, 7, 8, 9, 10),
  },
  {
    id: 'partie', nom: 'Une partie complète', detail: 'Du premier coup au mat, sans flèche',
    but: { dit: 'Joue la partie du film, jusqu’au mat en c2.', cases: ['c1', 'c2'] },
    avant: '', reponse: 'e4', sansFleche: true,
    coups: [
      { san: 'c6', dit: 'Prépare ta réponse au centre.', reponse: 'd4' },
      { san: 'd5', dit: 'Attaque son pion.', reponse: 'Nc3' },
      { san: 'dxe4', dit: 'Prends au centre.', reponse: 'Nxe4' },
      { san: 'Bf5', dit: 'Quelle pièce sort avant e6 ?', reponse: 'Ng3' },
      { san: 'Bg6', dit: 'Il attaque ton fou.', menace: ['g3f5'], reponse: 'Be3' },
      { san: 'Nf6', dit: 'Sors un cavalier.', reponse: 'Qd2' },
      { san: 'e6', dit: 'Ton fou est dehors. Ferme la porte.', reponse: 'N1e2' },
      { san: 'Nd5', dit: 'Ton cavalier va au centre et attaque son fou.', reponse: 'O-O-O' },
      { san: 'Na6', dit: 'Son roi est en c1. Ton autre cavalier s’approche de b4.', reponse: 'c3' },
      { san: 'Nab4', dit: 'Saute à côté de c2.', reponse: 'Qe1' },
      { san: 'Qa5', dit: 'Amène ta pièce la plus forte.', menace: ['c3b4'], reponse: 'a3' },
      { san: 'Qa4', dit: 'Ta dame aussi peut viser c2.', menace: ['a3b4'], reponse: 'h3' },
      { san: 'Qc2#', dit: 'Mat en un coup. Trouve-le.', cases: ['c1'] },
    ],
    retenir: 'Tu viens de jouer une Caro-Kann au complet.',
    exercices: [],
  },
];
