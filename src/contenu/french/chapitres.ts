import type { Chapitre } from '../types.ts';

const ex = (groupe: string, ...n: number[]) => n.map((k) => `french-${groupe}-${String(k).padStart(2, '0')}`);
const D5 = 'e4 e6 d4 d5';
const CHAINE = `${D5} e5 c5 c3`;
/** La partie du film : elle finit en g2. */
const PRISE = `${CHAINE} Nc6 Nf3 Qb6 Bd3 cxd4 cxd4`;
const G2 = `${PRISE} Bd7 O-O Nxd4 Nxd4 Qxd4 g3 Qxe5`;

export const CHAPITRES_FRENCH: Chapitre[] = [
  {
    id: 'depart', nom: 'Les premiers coups', detail: 'e6, d5, puis tu frappes d4',
    but: { dit: 'Ses pions s’appuient sur d4. Tu vises d4 deux fois.', cases: ['d4'], fleches: ['c5d4', 'c6d4'] },
    avant: '', reponse: 'e4',
    coups: [
      { san: 'e6', dit: 'Il prend le centre. Ce petit pion prépare ta réponse en d5.', fleches: ['e6d5'], reponse: 'd4' },
      { san: 'd5', dit: 'Attaque son pion e4. Ton pion e6 te soutient.', fleches: ['d5e4'], reponse: 'e5' },
      { san: 'c5', dit: 'Il avance. Son pion e5 tient grâce à d4 : frappe d4.', fleches: ['c5d4'], reponse: 'c3' },
      { san: 'Nc6', dit: 'Il ajoute un gardien. Ajoute un attaquant.', fleches: ['c6d4', 'c5d4'] },
    ],
    retenir: 'e6, d5, puis c5 : tout tombe sur d4.',
    exercices: ex('bases', 1, 2, 3, 4, 5, 6, 7, 8),
  },
  {
    id: 'chaine', nom: 'Tout sur d4', detail: 'Dame, cavalier, cavalier : trois attaquants',
    but: { dit: 'Trois attaquants sur d4, et seulement deux gardiens.', cases: ['d4'], fleches: ['b6d4', 'c6d4', 'f5d4'] },
    avant: `${CHAINE} Nc6`, reponse: 'Nf3',
    coups: [
      { san: 'Qb6', dit: 'Ta dame vise b2, et d4 derrière ton pion c5.', fleches: ['b6b2'], reponse: 'Be2' },
      { san: 'cxd4', dit: 'Échange en d4. Il va reprendre avec son pion c.', cases: ['d4'], reponse: 'cxd4' },
      { san: 'Nge7', dit: 'Ton autre cavalier passe par e7 pour aller en f5.', fleches: ['e7f5'], reponse: 'O-O' },
      { san: 'Nf5', dit: 'Il a roqué trop vite. Vise d4 une troisième fois.', fleches: ['f5d4', 'c6d4', 'b6d4'] },
    ],
    retenir: 'Sur d4 : ta dame en b6, un cavalier en c6, un autre en f5.',
    exercices: ex('bases', 9, 10, 11, 12, 13, 14, 15, 16),
  },
  {
    id: 'fou', nom: 'Le fou enfermé', detail: 'Le prix de e6, et comment le payer',
    but: { dit: 'Ton fou enfermé est sorti, et il s’échange contre le sien.', cases: ['e2'] },
    avant: `${D5} e5 c5`, reponse: 'c3',
    coups: [
      { san: 'Qb6', dit: 'Ton pion e6 enferme ton fou. Ta dame garde sa sortie, en b5.', cases: ['c8'], fleches: ['c8d7'], reponse: 'Nf3' },
      { san: 'Bd7', dit: 'Ton cavalier attend en b8 : la route passe par c6.', fleches: ['d7b5'], reponse: 'Be2' },
      { san: 'Bb5', dit: 'Voilà la sortie ! Propose l’échange des fous.', fleches: ['b5e2'], reponse: 'O-O' },
      { san: 'Bxe2', dit: 'Échange ton mauvais fou contre son bon fou.', cases: ['e2'] },
    ],
    retenir: 'Dame b6, fou d7, fou b5 : le fou enfermé s’échange.',
    exercices: ex('bases', 17, 18, 19, 20, 21),
  },
  {
    id: 'attaque', nom: 'L’attaque', detail: 'Le fou enfermé donne le mat',
    but: { dit: 'Échec et mat en g2, soutenu par le fou qui était enfermé.', cases: ['g1', 'g2'], fleches: ['c6g2'] },
    avant: G2, reponse: 'Nc3',
    coups: [
      { san: 'd4', dit: 'Ses pions d4 et e5 sont tombés. Avance : tu chasses le cavalier.', fleches: ['d4c3'], reponse: 'Ne2' },
      { san: 'Bc6', dit: 'La diagonale est ouverte. Ton fou vise g2.', fleches: ['c6g2'], reponse: 'Bf4' },
      { san: 'Qd5', dit: 'Il attaque ta dame. Place-la devant ton fou.', menace: ['f4e5'], fleches: ['d5g2'], reponse: 'Rc1' },
      { san: 'Qg2#', dit: 'Dame et fou visent g2. Il n’a rien vu : termine.', cases: ['g1'] },
    ],
    epilogue: {
      piege: true, avant: PRISE, coups: ['Nxd4', 'Nxd4', 'Qxd4', 'Bb5+'], fleches: ['b5e8', 'd1d4'],
      dit: 'Joue Fd7 avant de prendre d4. Sinon, un échec te coûte ta dame.',
    },
    retenir: 'Fais tomber d4 et e5, et ton fou se réveille en c6.',
    exercices: ex('attaque', 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12),
  },
  {
    id: 'exd5', nom: 'Il échange en d5', detail: 'Ton fou de c8 est libre',
    but: { dit: 'Ton roi est à l’abri, et ton fou de c8 a la route libre.', cases: ['g8'], fleches: ['c8g4'] },
    avant: D5, reponse: 'exd5',
    coups: [
      { san: 'exd5', dit: 'Reprends avec ton pion : la porte de ton fou s’ouvre.', fleches: ['c8g4'], reponse: 'Nf3' },
      { san: 'Nf6', dit: 'Sors ton cavalier. Il surveille e4.', fleches: ['f6e4'], reponse: 'Bd3' },
      { san: 'Bd6', dit: 'Ton fou fait comme le sien. Tu peux roquer.', cases: ['d6'], reponse: 'O-O' },
      { san: 'O-O', dit: 'Mets ton roi à l’abri.', cases: ['g8'] },
    ],
    epilogue: {
      avant: `${D5} exd5 exd5 Nf3 Nf6 Bd3 Bd6 O-O O-O Bg5`, coups: ['Bg4'], fleches: ['g4d1'],
      dit: 'Il cloue ton cavalier ? Ton fou libre peut clouer le sien.',
    },
    retenir: 'S’il échange, reprends avec le pion e : ton fou est libre.',
    exercices: ex('exd5', 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12),
  },
  {
    id: 'cc3', nom: 'Il joue Cc3', detail: 'Ton fou sort par d7 et c6',
    but: { dit: 'Ton fou est dehors, en c6, sur la grande diagonale.', cases: ['c6'], fleches: ['c6e4'] },
    avant: D5, reponse: 'Nc3',
    coups: [
      { san: 'dxe4', dit: 'Son cavalier garde e4. Prends quand même : d5 se libère.', reponse: 'Nxe4' },
      { san: 'Bd7', dit: 'Ton fou enfermé sort par la petite porte.', fleches: ['d7c6'], reponse: 'Nf3' },
      { san: 'Bc6', dit: 'De c6, il vise le cavalier e4.', fleches: ['c6e4'], reponse: 'Bd3' },
      { san: 'Nd7', dit: 'Ce cavalier soutiendra l’autre, qui ira en f6.', fleches: ['d7f6'] },
    ],
    epilogue: {
      avant: `${D5} Nc3 dxe4 Nxe4 Bd7 Nf3 Bc6 Bd3 Nd7 O-O`, coups: ['Ngf6', 'Nxf6+', 'Qxf6'], cases: ['f6'],
      dit: 'Sors l’autre cavalier. S’il échange, reprends avec ta dame.',
    },
    retenir: 'Cavalier en c3 ? Prends en e4, puis fou d7, fou c6.',
    exercices: ex('cc3', 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11),
  },
  {
    id: 'cd2', nom: 'Il joue Cd2', detail: 'Son cavalier gêne sa dame : frappe d4',
    but: { dit: 'Tes pièces sortent vite, et ton fou de c8 est libre.', cases: ['c6', 'd6'], fleches: ['c8g4'] },
    avant: D5, reponse: 'Nd2',
    coups: [
      { san: 'c5', dit: 'Son cavalier cache d4 à sa dame. Frappe tout de suite.', fleches: ['c5d4'], reponse: 'exd5' },
      { san: 'exd5', dit: 'Reprends avec ton pion : ton fou de c8 est libre.', fleches: ['c8g4'], reponse: 'Ngf3' },
      { san: 'Nc6', dit: 'Un attaquant de plus sur d4.', fleches: ['c6d4', 'c5d4'], reponse: 'Bb5' },
      { san: 'Bd6', dit: 'Son fou cloue ton cavalier. Continue : sors ton fou.', menace: ['b5c6'], cases: ['d6'] },
    ],
    epilogue: {
      avant: `${D5} Nd2 c5 dxc5`, coups: ['Bxc5'], fleches: ['c5f2'],
      dit: 'S’il prend en c5, ton fou reprend et vise f2.',
    },
    retenir: 'Cavalier en d2 ? Joue c5 sans attendre.',
    exercices: ex('cd2', 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12),
  },
  {
    id: 'fd3', nom: 'Il joue Fd3', detail: 'Tu gagnes un coup sur son fou',
    but: { dit: 'Son fou a bougé trois fois. Toi, tu attaques déjà d4.', cases: ['d3', 'd4'], fleches: ['c5d4', 'c6d4'] },
    avant: D5, reponse: 'Bd3',
    coups: [
      { san: 'dxe4', dit: 'Prends. C’est son fou qui devra reprendre.', reponse: 'Bxe4' },
      { san: 'Nf6', dit: 'Ton cavalier sort en attaquant le fou.', fleches: ['f6e4'], reponse: 'Bd3' },
      { san: 'c5', dit: 'Il recule. Frappe d4, comme d’habitude.', fleches: ['c5d4'], reponse: 'Nf3' },
      { san: 'Nc6', dit: 'Ajoute un attaquant sur d4.', fleches: ['c6d4', 'c5d4'] },
    ],
    epilogue: {
      avant: `${D5} Bd3 dxe4 Bxe4 Nf6 Bg5`, coups: ['Be7'], cases: ['e7'],
      dit: 'Il cloue ton cavalier ? Glisse ton fou en e7.',
    },
    retenir: 'Fou en d3 ? Prends en e4, puis chasse le fou.',
    exercices: ex('fd3', 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11),
  },
  {
    id: 'cf3', nom: 'Il joue Cf3', detail: 'Ton plan ne change pas',
    but: { dit: 'Tu connais cette position : tout vise d4.', cases: ['d4'], fleches: ['c5d4', 'c6d4'] },
    avant: 'e4 e6', reponse: 'Nf3',
    coups: [
      { san: 'd5', dit: 'Il sort un cavalier avant d4. Joue ton coup quand même.', fleches: ['d5e4'], reponse: 'e5' },
      { san: 'c5', dit: 'Il avance. Prends de la place et surveille d4.', fleches: ['c5d4'], reponse: 'd4' },
      { san: 'Nc6', dit: 'Te revoilà chez toi : ajoute un attaquant.', fleches: ['c6d4', 'c5d4'], reponse: 'c3' },
      { san: 'Qb6', dit: 'Et ta dame va en b6, comme toujours.', fleches: ['b6b2'] },
    ],
    epilogue: {
      avant: 'e4 e6 Nf3 d5 Nc3', coups: ['d4'], fleches: ['d4c3'],
      dit: 'Il sort son autre cavalier en c3 ? Avance en d4 : tu le chasses.',
    },
    retenir: 'Même sans d4, réponds d5. S’il avance en e5, joue c5.',
    exercices: ex('cf3', 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11),
  },
  {
    id: 'partie', nom: 'Une partie complète', detail: 'Du premier coup au mat, sans flèche',
    but: { dit: 'Joue la partie du film, jusqu’au mat en g2.', cases: ['g1', 'g2'] },
    avant: '', reponse: 'e4', sansFleche: true,
    coups: [
      { san: 'e6', dit: 'Prépare ta réponse au centre.', reponse: 'd4' },
      { san: 'd5', dit: 'Attaque son pion.', reponse: 'e5' },
      { san: 'c5', dit: 'Frappe la base de sa chaîne.', reponse: 'c3' },
      { san: 'Nc6', dit: 'Ajoute un attaquant.', reponse: 'Nf3' },
      { san: 'Qb6', dit: 'Ta dame vient aider.', reponse: 'Bd3' },
      { san: 'cxd4', dit: 'Échange au centre.', reponse: 'cxd4' },
      { san: 'Bd7', dit: 'Avant de prendre d4, évite l’échec en b5.', menace: ['d3b5'], reponse: 'O-O' },
      { san: 'Nxd4', dit: 'Maintenant, d4 est à toi.', reponse: 'Nxd4' },
      { san: 'Qxd4', dit: 'Reprends avec ta dame.', reponse: 'g3' },
      { san: 'Qxe5', dit: 'Un autre pion a perdu son gardien.', reponse: 'Nc3' },
      { san: 'd4', dit: 'Avance, et ouvre la route de ton fou.', reponse: 'Ne2' },
      { san: 'Bc6', dit: 'Le fou enfermé se réveille.', reponse: 'Bf4' },
      { san: 'Qd5', dit: 'Ta dame est attaquée. Vise g2 à deux.', menace: ['f4e5'], reponse: 'Rc1' },
      { san: 'Qg2#', dit: 'Mat en un coup. Trouve-le.', cases: ['g1'] },
    ],
    retenir: 'Tu viens de jouer une French au complet.',
    exercices: [],
  },
];
