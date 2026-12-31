import type { Chapitre } from '../types.ts';

const ex = (groupe: string, n: number) => Array.from({ length: n }, (_, k) => `scandinavian-${groupe}-${String(k + 1).padStart(2, '0')}`);
const DAME = 'e4 d5 exd5 Qxd5';
const A5 = `${DAME} Nc3 Qa5`;
const FOU = `${A5} d4 Nf6 Nf3 Bf5`;
const BATI = `${FOU} Be2 c6 O-O e6`;
/** Le film pose la même question en c3 : la dame en a5 et le fou en b4 contre un cavalier cloué. */
const CLOU = `${FOU} Bf4 e6`;

export const CHAPITRES_SCANDINAVIAN: Chapitre[] = [
  {
    id: 'depart', nom: 'Les premiers coups', detail: 'Ta dame sort tôt, puis va en a5',
    but: { dit: 'Ta dame est tranquille en a5, tournée vers le roi blanc.', cases: ['a5', 'e1'], fleches: ['a5e1'] },
    avant: '', reponse: 'e4',
    coups: [
      { san: 'd5', dit: 'Il prend le centre. Attaque son pion e4 tout de suite.', fleches: ['d5e4'], signature: true, reponse: 'exd5' },
      { san: 'Qxd5', dit: 'Il prend ton pion. Reprends avec ta dame.', cases: ['d5'], reponse: 'Nc3' },
      { san: 'Qa5', dit: 'Il attaque ta dame, sortie tôt. En a5, elle est tranquille.', menace: ['c3d5'], cases: ['a5'], reponse: 'd4' },
      { san: 'Nf6', dit: 'Ta dame a pris du temps. Sors vite tes autres pièces.', cases: ['f6'] },
    ],
    epilogue: {
      avant: `${A5} b4`, coups: ['Qxb4', 'Rb1', 'Qd6'], cases: ['d6'],
      dit: 'S’il joue b4, prends ce pion. Puis ramène ta dame en d6.',
    },
    retenir: 'Contre e4 : d5, ta dame reprend, puis va en a5.',
    exercices: ['scandinavian-bases-17', ...ex('bases', 16).slice(0, 8)],
  },
  {
    id: 'fou', nom: 'Le fou d’abord', detail: 'Ton fou sort, puis c6, puis e6',
    but: { dit: 'Ton fou est dehors, et ta dame peut rentrer par c7.', cases: ['f5', 'c6', 'e6'], fleches: ['a5d8'] },
    avant: `${A5} d4 Nf6`, reponse: 'Nf3',
    coups: [
      { san: 'Bf5', dit: 'Ton fou de c8 sort maintenant, avant ton pion e6.', fleches: ['f5c2'], reponse: 'Be2' },
      { san: 'c6', dit: 'Ce petit pion ouvre à ta dame le chemin du retour.', fleches: ['a5d8'], reponse: 'O-O' },
      { san: 'e6', dit: 'Ton fou est dehors : le pion e6 ne l’enferme pas.', cases: ['e6'] },
    ],
    epilogue: {
      piege: true, avant: `${FOU} Ne5`, coups: ['e6', 'g4'], fleches: ['g4f5'],
      dit: 'Son cavalier est en e5 ? Joue c6. Si tu joues e6, g4 te fait mal.',
    },
    retenir: 'Le fou sort, puis c6 pour la dame, puis e6.',
    exercices: ex('bases', 16).slice(8, 12),
  },
  {
    id: 'roque', nom: 'Le roi à l’abri', detail: 'Tes dernières pièces sortent, puis tu roques',
    but: { dit: 'Ton roi est à l’abri. Cavaliers et fous sont tous sortis.', cases: ['g8'] },
    avant: BATI, reponse: 'Bf4',
    coups: [
      { san: 'Nbd7', dit: 'Ton deuxième cavalier sort et soutient le premier.', fleches: ['d7f6'], reponse: 'h3' },
      { san: 'Be7', dit: 'Ton autre fou sort. La place est libre pour roquer.', cases: ['f8', 'g8'], reponse: 'Re1' },
      { san: 'O-O', dit: 'Mets ton roi à l’abri.', cases: ['g8'] },
    ],
    retenir: 'Après e6 : l’autre cavalier, l’autre fou, puis le roque.',
    exercices: ex('bases', 16).slice(12),
  },
  {
    id: 'attaque', nom: 'L’attaque', detail: 'Tout le monde vise le cavalier c3',
    but: { dit: 'Un échec qui gagne la tour. Tout est parti de ta dame en a5.', cases: ['e1', 'a1'], fleches: ['c3e1', 'c3a1'] },
    avant: CLOU, reponse: 'Be2',
    coups: [
      { san: 'Bb4', dit: 'Rien en d2 : son cavalier c3 est cloué. Attaque-le encore.', fleches: ['b4c3', 'a5b4'], reponse: 'Qd2' },
      { san: 'Ne4', dit: 'Ton cavalier peut attaquer sa dame et c3 en même temps.', fleches: ['e4d2', 'e4c3'], reponse: 'Qe3' },
      { san: 'Nxc3', dit: 'Sa dame se sauve. Prends son cavalier.', cases: ['c3'], reponse: 'bxc3' },
      { san: 'Bxc3+', dit: 'Reprends en c3 : ton fou attaque le roi et la tour a1.', fleches: ['c3e1', 'c3a1'] },
    ],
    epilogue: {
      avant: `${CLOU} Be2 Bb4 Qd2 Ne4 Nxe4`, coups: ['Bxd2+'], fleches: ['d2e1'],
      dit: 'S’il prend ton cavalier, ton fou prend sa dame avec échec.',
    },
    retenir: 'Rien en d2 ? Son cavalier c3 est cloué : joue Fb4.',
    exercices: ex('attaque', 14),
  },
  {
    id: 'fd2', nom: 'Il met un fou en d2', detail: 'Le pion c6 donne une sortie à ta dame',
    but: { dit: 'Son cavalier a sauté, et ta dame est rentrée à temps.', cases: ['c6', 'f6'] },
    avant: FOU, reponse: 'Bc4',
    coups: [
      { san: 'c6', dit: 'Son autre fou ira en d2. Prépare la sortie de ta dame.', fleches: ['a5d8'], reponse: 'Bd2' },
      { san: 'e6', dit: 'Son fou d2 attend derrière son cavalier. Tu es prêt : joue e6.', cases: ['c7', 'd8'], reponse: 'Nd5' },
      { san: 'Qd8', dit: 'Son cavalier saute : son fou attaque ta dame. Rentre !', menace: ['d2a5'], fleches: ['c6d5', 'e6d5'], reponse: 'Nxf6+' },
      { san: 'Qxf6', dit: 'Son cavalier prend et fait échec. Reprends avec ta dame.', menace: ['f6e8'], cases: ['f6'] },
    ],
    epilogue: {
      piege: true, avant: `${FOU} Bc4 e6 Bd2`, coups: ['Be7', 'Nd5'], fleches: ['d2a5'],
      dit: 'Sans c6, ta dame n’a plus de bonne sortie : elle est perdue.',
    },
    retenir: 'Son fou va venir en d2 ? Joue c6 : ta dame pourra rentrer.',
    exercices: ex('fd2', 11),
  },
  {
    id: 'cf3', nom: 'Il ne chasse pas ta dame', detail: 'Ta dame reste en d5, et tu fais le grand roque',
    but: { dit: 'Ton roi est à l’abri, et ta dame domine au centre.', cases: ['c8', 'd5', 'e5'] },
    avant: DAME, reponse: 'Nf3',
    coups: [
      { san: 'Bg4', dit: 'Personne n’attaque ta dame : elle reste. Cloue son cavalier.', fleches: ['g4d1'], reponse: 'Be2' },
      { san: 'Nc6', dit: 'Ton cavalier sort. Il n’y a plus rien entre ton roi et ta tour.', cases: ['b8', 'c8', 'd8'], reponse: 'O-O' },
      { san: 'O-O-O', dit: 'Fais le grand roque : ta tour arrive derrière ta dame.', cases: ['c8', 'd8'], reponse: 'd3' },
      { san: 'e5', dit: 'Prends ta place au centre.', cases: ['e5'] },
    ],
    epilogue: {
      avant: `${DAME} Nf3 Bg4 Be2 Nc6 O-O O-O-O d4`, coups: ['Bxf3', 'Bxf3', 'Qxd4'], fleches: ['d4d1'],
      dit: 'S’il joue d4 : prends son cavalier, puis son pion d4.',
    },
    retenir: 'Ta dame est tranquille ? Fou g4, cavalier c6, grand roque.',
    exercices: ex('cf3', 10),
  },
  {
    id: 'd4', nom: 'Il joue d4 tout de suite', detail: 'Tu échanges les dames, son roi reste au milieu',
    but: { dit: 'Son roi ne peut plus roquer, et tu attaques son pion e5.', cases: ['d1', 'e5'], fleches: ['c6e5', 'g4f3'] },
    avant: DAME, reponse: 'd4',
    coups: [
      { san: 'e5', dit: 'Personne n’attaque ta dame. Frappe au centre !', fleches: ['e5d4'], reponse: 'dxe5' },
      { san: 'Qxd1+', dit: 'Échange les dames : son roi devra reprendre.', cases: ['d1'], reponse: 'Kxd1' },
      { san: 'Nc6', dit: 'Son roi ne peut plus roquer. Attaque son pion e5.', fleches: ['c6e5'], reponse: 'Nf3' },
      { san: 'Bg4', dit: 'Son cavalier protège e5. Cloue-le devant son roi.', fleches: ['g4d1', 'c6e5'] },
    ],
    epilogue: {
      avant: `${DAME} d4 e5 dxe5 Qxd1+ Kxd1 Nc6 Nf3 Bg4 Be2`, coups: ['O-O-O+'], fleches: ['d8d1'],
      dit: 'Et ensuite, ton grand roque donne échec à son roi.',
    },
    retenir: 'S’il joue d4 : e5, puis échange les dames. Son roi reste au milieu.',
    exercices: ex('d4', 10),
  },
  {
    id: 'e5', nom: 'Il avance en e5', detail: 'Ton fou sort, puis tu attaques d4',
    but: { dit: 'Ton fou est dehors, et tu vises son pion d4.', cases: ['f5', 'd4'], fleches: ['c5d4', 'c6d4'] },
    avant: 'e4 d5', reponse: 'e5',
    coups: [
      { san: 'Bf5', dit: 'Il avance au lieu de prendre. Ta dame reste, ton fou sort.', cases: ['f5'], reponse: 'd4' },
      { san: 'e6', dit: 'Ton fou est dehors : protège ton pion d5.', fleches: ['e6d5'], reponse: 'Nf3' },
      { san: 'c5', dit: 'Son pion d4 protège son pion e5. Attaque d4.', fleches: ['c5d4'], reponse: 'c3' },
      { san: 'Nc6', dit: 'Ajoute un attaquant contre d4.', fleches: ['c6d4', 'c5d4'] },
    ],
    epilogue: {
      avant: 'e4 d5 e5 Bf5 d4 e6 g4', coups: ['Be4'], fleches: ['e4h1'],
      dit: 'S’il joue g4, va en e4 : ton fou attaque sa tour.',
    },
    retenir: 'S’il avance en e5 : le fou, e6, puis c5.',
    exercices: ex('e5', 11),
  },
  {
    id: 'cc3', nom: 'Il joue Cc3 sans prendre', detail: 'Cette fois, c’est toi qui le chasses',
    but: { dit: 'Tes trois pions prennent la place, et son cavalier a reculé.', cases: ['c5', 'd4', 'e5'] },
    avant: 'e4 d5', reponse: 'Nc3',
    coups: [
      { san: 'd4', dit: 'Il protège e4 au lieu de prendre. Chasse ce cavalier.', fleches: ['d4c3'], reponse: 'Nce2' },
      { san: 'e5', dit: 'Son cavalier a reculé. Avance un deuxième pion.', fleches: ['e5d4'], reponse: 'd3' },
      { san: 'Bd6', dit: 'Ton fou sort et protège e5.', fleches: ['d6e5'], reponse: 'Nf3' },
      { san: 'c5', dit: 'Ajoute un gardien à ton pion d4.', fleches: ['c5d4', 'e5d4'] },
    ],
    epilogue: {
      avant: 'e4 d5 Nc3 d4 Nb5', coups: ['a6', 'Na3', 'e5'], cases: ['d4', 'e5'],
      dit: 'S’il va en b5, chasse-le encore avec a6. Puis joue e5.',
    },
    retenir: 'Cavalier en c3 avant l’échange ? Avance en d4, puis e5 et c5.',
    exercices: ex('cc3', 10),
  },
  {
    id: 'partie', nom: 'Une partie complète', detail: 'Du premier coup au mat, sans flèche',
    but: { dit: 'Joue jusqu’au mat. C’est ta dame qui le donne, en d5.', cases: ['d5', 'e4'] },
    avant: '', reponse: 'e4', sansFleche: true,
    coups: [
      { san: 'd5', dit: 'Il joue e4. Attaque ce pion avec le coup de la Scandinavian.', signature: true, reponse: 'exd5' },
      { san: 'Qxd5', dit: 'Il a pris ton pion d5. Reprends.', reponse: 'Nc3' },
      { san: 'Qa5', dit: 'Il attaque ta dame. Où est-elle tranquille ?', menace: ['c3d5'], reponse: 'd4' },
      { san: 'Nf6', dit: 'Sors un cavalier.', reponse: 'Nf3' },
      { san: 'Bf5', dit: 'Quelle pièce sort avant e6 ?', reponse: 'Bf4' },
      { san: 'e6', dit: 'Ouvre la route à ton autre fou.', reponse: 'Be2' },
      { san: 'Bb4', dit: 'Rien en d2 : son cavalier c3 est cloué.', reponse: 'Qd2' },
      { san: 'Ne4', dit: 'Attaque sa dame et son cavalier.', reponse: 'Qe3' },
      { san: 'Nxc3', dit: 'Prends son cavalier.', reponse: 'bxc3' },
      { san: 'Bxc3+', dit: 'Trouve l’échec qui attaque aussi sa tour.', reponse: 'Kd1' },
      { san: 'Bxa1', dit: 'Prends ta récompense.', reponse: 'g4' },
      { san: 'Bxc2+', dit: 'Son pion attaque ton fou f5. Prends un pion avec échec.', menace: ['g4f5'], reponse: 'Kxc2' },
      { san: 'Qxa2+', dit: 'Son roi est sorti. Ta dame entre avec échec.', reponse: 'Kd3' },
      { san: 'Nc6', dit: 'Amène ton cavalier vers son roi.', reponse: 'Re1' },
      { san: 'Nb4+', dit: 'Continue la chasse avec un échec.', reponse: 'Ke4' },
      { san: 'Qd5#', dit: 'Mat en un coup. Trouve-le.', cases: ['e4'] },
    ],
    retenir: 'Tu viens de jouer une Scandinavian au complet.',
    exercices: [],
  },
];
