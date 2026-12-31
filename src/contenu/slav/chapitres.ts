import type { Chapitre } from '../types.ts';

const ex = (groupe: string, n: number) => Array.from({ length: n }, (_, k) => `slav-${groupe}-${String(k + 1).padStart(2, '0')}`);
const D = 'd4 d5 c4 c6';
const N = `${D} Nf3 Nf6`;
const PRIS = `${N} Nc3 dxc4`;
const FOU = `${PRIS} a4 Bf5`;
/** La partie du film passe aussi par h3, puis le cavalier en b4. */
const SAUT = `${FOU} h3 Na6 e3 Nb4 Bxc4`;

export const CHAPITRES_SLAV: Chapitre[] = [
  {
    id: 'depart', nom: 'Les premiers coups', detail: 'Tu gardes d5, puis tu prends c4',
    but: { dit: 'Tu as pris c4, et la route de ton fou c8 est libre.', cases: ['c4', 'f5'], fleches: ['c8f5'] },
    avant: '', reponse: 'd4',
    coups: [
      { san: 'd5', dit: 'Il prend le centre. Pose un pion en face du sien.', cases: ['d5'], reponse: 'c4' },
      { san: 'c6', dit: 'Il attaque ton pion d5. Protège-le sans enfermer ton fou c8.', menace: ['c4d5'], fleches: ['c6d5'], reponse: 'Nf3' },
      { san: 'Nf6', dit: 'Sors un cavalier : il garde d5, lui aussi.', fleches: ['f6d5'], reponse: 'Nc3' },
      { san: 'dxc4', dit: 'Ses deux cavaliers sont sortis. C’est le moment : prends c4.', cases: ['c4'] },
    ],
    epilogue: {
      avant: `${PRIS} e3`, coups: ['b5'], fleches: ['b5c4'],
      dit: 'S’il joue e3 maintenant, garde ton pion c4 avec b5.',
    },
    retenir: 'Contre d4 : d5, c6, le cavalier en f6. Puis tu prends c4.',
    exercices: ex('bases', 9),
  },
  {
    id: 'fou', nom: 'Le fou d’abord', detail: 'Ton fou sort, puis e6, puis l’autre fou',
    but: { dit: 'Tes deux fous sont dehors, un de chaque côté.', cases: ['f5', 'b4'] },
    avant: PRIS, reponse: 'a4',
    coups: [
      { san: 'Bf5', dit: 'Son pion a4 surveille b5. Oublie c4, et sors ton fou.', menace: ['a4b5'], cases: ['f5'], reponse: 'e3' },
      { san: 'e6', dit: 'Ton fou est dehors : le pion e6 ne l’enferme pas.', cases: ['e6'], reponse: 'Bxc4' },
      { san: 'Bb4', dit: 'Son pion a4 ne peut plus garder b4. Mets-y ton autre fou.', cases: ['b4'], fleches: ['b4c3'] },
    ],
    epilogue: {
      piege: true, avant: `${PRIS} a4`, coups: ['b5', 'axb5'], cases: ['b5'],
      dit: 'Après a4, ne joue plus b5 : son pion et son cavalier visent b5.',
    },
    retenir: 'Le fou sort en f5, puis e6, puis l’autre fou en b4.',
    exercices: ex('bases', 13).slice(9),
  },
  {
    id: 'roque', nom: 'Le roi à l’abri', detail: 'Tu roques et tu sors ton dernier cavalier',
    but: { dit: 'Ton roi est à l’abri. Cavaliers et fous sont tous sortis.', cases: ['g8', 'g6'] },
    avant: `${FOU} e3 e6 Bxc4 Bb4`, reponse: 'O-O',
    coups: [
      { san: 'O-O', dit: 'Il a mis son roi à l’abri. Fais pareil.', cases: ['g8'], reponse: 'Qe2' },
      { san: 'Nbd7', dit: 'Sors ton dernier cavalier. Il soutient celui de f6.', fleches: ['d7f6'], reponse: 'e4' },
      { san: 'Bg6', dit: 'Son pion attaque ton fou. Recule d’une case.', menace: ['e4f5'], cases: ['g6'] },
    ],
    retenir: 'Roque, cavalier en d7. Si son pion vient en e4, fou en g6.',
    exercices: ex('bases', 17).slice(13),
  },
  {
    id: 'attaque', nom: 'L’attaque', detail: 'Ton cavalier entre par b4',
    but: { dit: 'Un échec en c2 a gagné sa tour. Tout est passé par b4.', cases: ['b4', 'c2', 'a1'] },
    avant: FOU, reponse: 'h3',
    coups: [
      { san: 'Na6', dit: 'Il perd du temps avec h3. Envoie ton cavalier vers b4.', fleches: ['a6b4'], reponse: 'e3' },
      { san: 'Nb4', dit: 'Saute en b4 : aucun pion ne t’en chasse, et tu vises c2.', fleches: ['b4c2', 'f5c2'], reponse: 'Bxc4' },
      { san: 'Nc2+', dit: 'Attaque son roi et sa tour en même temps.', fleches: ['c2e1', 'c2a1'], reponse: 'Ke2' },
      { san: 'Nxa1', dit: 'Son roi s’est sauvé. Prends la tour.', cases: ['a1'] },
    ],
    epilogue: {
      avant: `${SAUT} Nc2+ Qxc2`, coups: ['Bxc2'], cases: ['c2'],
      dit: 'Si sa dame prend ton cavalier, ton fou prend sa dame.',
    },
    retenir: 'Il a joué a4 ? Aucun pion ne chassera ton cavalier de b4.',
    exercices: ex('attaque', 14),
  },
  {
    id: 'echange', nom: 'Il échange en d5', detail: 'Tu reprends, et tes pièces sortent',
    but: { dit: 'Tes deux cavaliers et ton fou sont dehors. Tout est en ordre.', cases: ['c6', 'f6', 'f5'] },
    avant: D, reponse: 'cxd5',
    coups: [
      { san: 'cxd5', dit: 'Il prend ton pion. Reprends avec ton pion c6.', cases: ['d5'], reponse: 'Nc3' },
      { san: 'Nf6', dit: 'Son cavalier attaque ton pion d5. Sors une pièce qui le garde.', menace: ['c3d5'], fleches: ['f6d5'], reponse: 'Nf3' },
      { san: 'Nc6', dit: 'Sors ton autre cavalier. En c6, il visera d4.', fleches: ['c6d4'], reponse: 'Bf4' },
      { san: 'Bf5', dit: 'Il a sorti son fou. Sors le tien avant de jouer e6.', cases: ['f5'] },
    ],
    epilogue: {
      avant: `${D} cxd5 cxd5 Nc3 Nf6 Nf3 Nc6 Bf4 Bf5 e3 e6 Qb3`, coups: ['Qb6'], fleches: ['b6b7', 'b6b3'],
      dit: 'Sa dame vise ton pion b7 ? Mets la tienne en b6.',
    },
    retenir: 'S’il échange : reprends, sors tes deux cavaliers, puis ton fou.',
    exercices: ex('echange', 12),
  },
  {
    id: 'e3', nom: 'Il joue e3 d’abord', detail: 'Son fou est enfermé, le tien sort',
    but: { dit: 'Tes pions tiennent d5, et tes pièces sortent facilement.', cases: ['c6', 'd5', 'e6'], fleches: ['c6d5', 'e6d5'] },
    avant: N, reponse: 'e3',
    coups: [
      { san: 'Bf5', dit: 'Son pion e3 enferme son fou c1. Ton fou, lui, peut sortir.', cases: ['f5'], reponse: 'Nc3' },
      { san: 'e6', dit: 'Ton fou est dehors. Donne un gardien de plus à d5.', fleches: ['e6d5', 'c6d5'], reponse: 'Bd3' },
      { san: 'Bxd3', dit: 'Il propose d’échanger les fous. Accepte.', menace: ['d3f5'], cases: ['d3'], reponse: 'Qxd3' },
      { san: 'Nbd7', dit: 'Sors ton cavalier b8. Il te restera un fou, puis le roque.', cases: ['d7'] },
    ],
    epilogue: {
      avant: `${N} e3 Bf5 Nc3 e6 Nh4`, coups: ['Bg6', 'Nxg6', 'hxg6'], fleches: ['h8h2'],
      dit: 'S’il joue Ch4, ton fou va en g6. S’il prend, la colonne h s’ouvre.',
    },
    retenir: 'S’il joue e3 : fou f5, puis e6, puis le cavalier en d7.',
    exercices: ex('e3', 11),
  },
  {
    id: 'ce5', nom: 'Son cavalier va en e5', detail: 'Il reprend c4, et tu attaques ce cavalier',
    but: { dit: 'Son cavalier a déjà joué quatre fois, et tu l’attaques encore.', cases: ['e5'], fleches: ['d7e5'] },
    avant: FOU, reponse: 'Ne5',
    coups: [
      { san: 'Nbd7', dit: 'Son cavalier e5 vise ton pion c4. Attaque ce cavalier.', menace: ['e5c4'], fleches: ['d7e5'], reponse: 'Nxc4' },
      { san: 'Nb6', dit: 'Son cavalier a repris le pion c4. Attaque-le encore.', fleches: ['b6c4'], reponse: 'Ne5' },
      { san: 'a5', dit: 'Son pion veut aller en a5 chasser ton cavalier b6. Bloque ce pion.', menace: ['a4a5'], cases: ['a5'], reponse: 'f3' },
      { san: 'Nfd7', dit: 'Il veut chasser ton fou avec e4. Attaque d’abord son cavalier e5.', menace: ['e2e4'], fleches: ['d7e5'] },
    ],
    epilogue: {
      avant: `${FOU} Ne5 Nbd7 Nxd7`, coups: ['Qxd7', 'e3', 'e5'], fleches: ['e5d4'],
      dit: 'S’il échange en d7, reprends avec ta dame, puis joue e5.',
    },
    retenir: 'Son cavalier va en e5 ? Attaque-le : cavalier en d7, puis en b6.',
    exercices: ex('ce5', 10),
  },
  {
    id: 'dame', nom: 'Sa dame garde c4', detail: 'Tu prends quand même, et sa dame sort tôt',
    but: { dit: 'Tes pièces sortent, et sa dame doit encore bouger.', cases: ['f5', 'b6'], fleches: ['b6c4'] },
    avant: N, reponse: 'Qb3',
    coups: [
      { san: 'dxc4', dit: 'Sa dame garde c4. Prends quand même : elle viendra reprendre.', cases: ['c4'], reponse: 'Qxc4' },
      { san: 'Bf5', dit: 'Sa dame est sortie tôt. Toi, sors ton fou.', cases: ['f5', 'e4'], reponse: 'Nc3' },
      { san: 'Nbd7', dit: 'Sors ton cavalier b8. Bientôt, il sautera en b6.', fleches: ['d7b6'], reponse: 'e3' },
      { san: 'Nb6', dit: 'Attaque sa dame : elle doit bouger une troisième fois.', fleches: ['b6c4'] },
    ],
    epilogue: {
      avant: `${N} Qc2`, coups: ['dxc4', 'Qxc4', 'Bf5'], cases: ['f5'],
      dit: 'Sa dame va en c2 ? C’est pareil : prends c4, puis sors ton fou.',
    },
    retenir: 'Sa dame garde c4 ? Prends, sors ton fou, puis vise sa dame.',
    exercices: ex('dame', 10),
  },
  {
    id: 'cc3', nom: 'Il joue Cc3, puis e3', detail: 'a6, puis b5, et ton fou sort en g4',
    but: { dit: 'Ton fou est dehors avant e6, et tu attaques c4.', cases: ['g4'], fleches: ['b5c4', 'd5c4'] },
    avant: D, reponse: 'Nc3',
    coups: [
      { san: 'Nf6', dit: 'Son pion et son cavalier attaquent d5. Ajoute un gardien.', menace: ['c3d5', 'c4d5'], fleches: ['f6d5'], reponse: 'e3' },
      { san: 'a6', dit: 'Si ton fou sort, sa dame visera b7. Prépare d’abord b5.', menace: ['d1b3'], fleches: ['a6b5'], reponse: 'Nf3' },
      { san: 'b5', dit: 'Avance ton pion en b5 : il attaque c4.', fleches: ['b5c4'], reponse: 'b3' },
      { san: 'Bg4', dit: 'Il protège c4. Cloue son cavalier f3 devant sa dame.', fleches: ['g4d1'] },
    ],
    epilogue: {
      piege: true, avant: `${D} Nc3 Nf6 e3 Bf5 cxd5 cxd5 Qb3`, coups: ['Qc7', 'Nxd5'], fleches: ['d5c7'],
      dit: 'Fou en f5 ? Sa dame vise b7 et d5. Après Dc7, d5 tombe.',
    },
    retenir: 'S’il joue Cc3 puis e3 : a6, b5, et ton fou va en g4.',
    exercices: ex('cc3', 11),
  },
  {
    id: 'partie', nom: 'Une partie complète', detail: 'Du premier coup au mat, sans flèche',
    but: { dit: 'Joue jusqu’au mat. C’est ta dame qui le donne, en c2.', cases: ['c2', 'c1'] },
    avant: '', reponse: 'd4', sansFleche: true,
    coups: [
      { san: 'd5', dit: 'Il joue d4. Prends ta place au centre.', reponse: 'c4' },
      { san: 'c6', dit: 'Protège d5 sans enfermer ton fou c8.', menace: ['c4d5'], reponse: 'Nf3' },
      { san: 'Nf6', dit: 'Sors un cavalier.', reponse: 'Nc3' },
      { san: 'dxc4', dit: 'Ses deux cavaliers sont sortis. Que prends-tu ?', reponse: 'a4' },
      { san: 'Bf5', dit: 'Son pion surveille b5. Quelle pièce sort avant e6 ?', menace: ['a4b5'], reponse: 'h3' },
      { san: 'Na6', dit: 'Son pion a4 ne peut plus garder b4. Envoie un cavalier vers cette case.', reponse: 'e3' },
      { san: 'Nb4', dit: 'Va là où aucun pion ne peut te chasser.', reponse: 'Bxc4' },
      { san: 'Nc2+', dit: 'Trouve l’échec qui attaque aussi sa tour.', reponse: 'Ke2' },
      { san: 'Nxa1', dit: 'Prends ta récompense.', reponse: 'Bd2' },
      { san: 'Nc2', dit: 'Sa dame attaque ton cavalier a1. Sors-le de là.', menace: ['d1a1'], reponse: 'Nh4' },
      { san: 'Nxd4+', dit: 'Il attaque ton fou f5, le gardien de c2. Prends un pion avec échec.', menace: ['h4f5'], reponse: 'exd4' },
      { san: 'Qxd4', dit: 'Il a pris ton cavalier. Reprends avec ta dame.', reponse: 'Qb3' },
      { san: 'O-O-O', dit: 'Un seul coup met ton roi à l’abri et ta tour en jeu.', reponse: 'Bg5' },
      { san: 'Bd3+', dit: 'Donne échec avec ton fou, en attaquant aussi le sien en c4.', reponse: 'Kd1' },
      { san: 'Bxc4+', dit: 'Si ton fou s’en va, ta dame fait échec. Que peut-il prendre ?', reponse: 'Kc1' },
      { san: 'Bxb3', dit: 'Regarde ce que ton fou attaque maintenant.', reponse: 'Be3' },
      { san: 'Qd3', dit: 'Son fou attaque ta dame. Vise la case c2, à côté de son roi.', menace: ['e3d4'], reponse: 'g3' },
      { san: 'Qc2#', dit: 'Mat en un coup. Trouve-le.', cases: ['c1'] },
    ],
    retenir: 'Tu viens de jouer une Slav au complet.',
    exercices: [],
  },
];
