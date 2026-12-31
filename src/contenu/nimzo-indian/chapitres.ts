import type { Chapitre } from '../types.ts';

const ex = (groupe: string, n: number) => Array.from({ length: n }, (_, k) => `nimzo-indian-${groupe}-${String(k + 1).padStart(2, '0')}`);
const D = 'd4 Nf6 c4 e6';
const N = `${D} Nc3 Bb4`;
const DEUX = `${N} e3 b6 Bd3 Bb7`;
const SAUT = `${DEUX} Nf3 Ne4`;

export const CHAPITRES_NIMZO_INDIAN: Chapitre[] = [
  {
    id: 'depart', nom: 'Les premiers coups', detail: 'Tu cloues le cavalier qui garde e4',
    but: { dit: 'Ton fou cloue le cavalier c3, qui ne peut plus aller en e4.', cases: ['e4'], fleches: ['b4e1'] },
    avant: '', reponse: 'd4',
    coups: [
      { san: 'Nf6', dit: 'Il prend le centre. Sors ton cavalier en f6 pour garder e4.', fleches: ['f6e4'], reponse: 'c4' },
      { san: 'e6', dit: 'Ouvre la route à ton fou f8.', fleches: ['f8b4'], reponse: 'Nc3' },
      { san: 'Bb4', dit: 'Son cavalier c3 garde e4. Cloue-le devant son roi.', menace: ['c3e4'], fleches: ['b4e1'] },
    ],
    epilogue: {
      avant: `${N} e4`, coups: ['Nxe4'], cases: ['e4'],
      dit: 'S’il joue e4, prends : son cavalier cloué ne peut pas reprendre.',
    },
    retenir: 'Contre d4 : Cf6, e6, puis fou en b4 quand il joue Cc3.',
    exercices: ex('bases', 7),
  },
  {
    id: 'e4', nom: 'La case e4', detail: 'b6, fou en b7, cavalier en e4',
    but: { dit: 'Ton cavalier e4 et ton fou b4 attaquent c3 ensemble.', cases: ['e4'], fleches: ['e4c3', 'b4c3'] },
    avant: N, reponse: 'e3',
    coups: [
      { san: 'b6', dit: 'Ton pion e6 enferme ton fou c8. Ouvre-lui une autre route.', fleches: ['c8b7'], reponse: 'Bd3' },
      { san: 'Bb7', dit: 'Sors ce fou en b7 : il visera e4 et, plus loin, g2.', fleches: ['b7g2'], reponse: 'Nf3' },
      { san: 'Ne4', dit: 'Pose ton cavalier en e4 : ton fou b7 le protège.', cases: ['e4'], fleches: ['b7e4'] },
    ],
    epilogue: {
      avant: `${DEUX} Nge2`, coups: ['Bxg2'], fleches: ['g2h1'],
      dit: 'S’il oublie g2, prends ce pion : ton fou attaque sa tour.',
    },
    retenir: 'Presque toujours le même plan : b6, fou en b7, cavalier en e4.',
    exercices: ex('bases', 13).slice(7),
  },
  {
    id: 'roque', nom: 'Le roi à l’abri', detail: 'Tu gardes e4, puis tu roques',
    but: { dit: 'Ton cavalier tient e4. Les pions c blancs sont doublés.', cases: ['e4', 'c3', 'c4', 'g8'] },
    avant: SAUT, reponse: 'O-O',
    coups: [
      { san: 'f5', dit: 'Il a roqué : son cavalier n’est plus cloué. Protège le tien avec f5.', menace: ['c3e4', 'd3e4'], fleches: ['f5e4', 'b7e4'], reponse: 'Qc2' },
      { san: 'Bxc3', dit: 'Sa dame vient aider contre e4. Prends le cavalier avec ton fou.', menace: ['c3e4', 'd3e4'], cases: ['c3'], reponse: 'bxc3' },
      { san: 'O-O', dit: 'Son pion a repris. Mets ton roi à l’abri.', cases: ['g8'] },
    ],
    epilogue: {
      avant: `${SAUT} O-O f5 Nxe4`, coups: ['fxe4'], fleches: ['e4d3', 'e4f3'],
      dit: 'Si son cavalier prend en e4, ton pion reprend et attaque deux pièces.',
    },
    retenir: 'Tu donnes ton fou contre un cavalier. Lui, il a des pions doublés.',
    exercices: ex('bases', 19).slice(13),
  },
  {
    id: 'attaque', nom: 'L’attaque', detail: 'Deux pièces contre c3',
    but: { dit: 'Ton cavalier et ton fou visaient c3. Sa tour est tombée.', cases: ['c3', 'a1'] },
    avant: DEUX, reponse: 'Nf3',
    coups: [
      { san: 'Ne4', dit: 'Son cavalier c3 est cloué. Attaque-le une deuxième fois.', fleches: ['e4c3', 'b4c3'], reponse: 'a3' },
      { san: 'Nxc3', dit: 'Il attaque ton fou. Ne recule pas : ton cavalier prend c3.', menace: ['a3b4'], fleches: ['c3d1'], reponse: 'bxc3' },
      { san: 'Bxc3+', dit: 'Son pion a repris. Ton fou prend, avec échec.', fleches: ['c3e1', 'c3a1'], reponse: 'Bd2' },
      { san: 'Bxa1', dit: 'Son fou couvre son roi, mais pas sa tour. Prends-la.', cases: ['a1'] },
    ],
    epilogue: {
      avant: `${SAUT} a3 Nxc3 Qb3`, coups: ['Bxa3', 'Qxa3', 'Ne4'], cases: ['e4'],
      dit: 'S’il joue Db3, ton fou prend a3, et ton cavalier rentre en e4.',
    },
    retenir: 'Fou en b4, cavalier en e4 : tous les deux visent c3.',
    exercices: ex('attaque', 14),
  },
  {
    id: 'fd2', nom: 'Il sort son fou', detail: 'En d2, ou en g5',
    but: { dit: 'Ton cavalier est en e4, et il attaque son fou c3.', cases: ['e4'], fleches: ['e4c3'] },
    avant: N, reponse: 'Bd2',
    coups: [
      { san: 'b6', dit: 'Avec Fd2, son cavalier n’est plus cloué. Garde quand même ton plan.', fleches: ['c8b7'], reponse: 'Nf3' },
      { san: 'Bb7', dit: 'Ton fou c8 a sa route. Sors-le pour viser e4.', fleches: ['b7e4'], reponse: 'e3' },
      { san: 'Bxc3', dit: 'Son cavalier c3 garde encore e4. Prends-le.', menace: ['c3e4'], cases: ['c3'], reponse: 'Bxc3' },
      { san: 'Ne4', dit: 'Plus personne ne garde e4. La case est à toi.', cases: ['e4'], fleches: ['e4c3'] },
    ],
    epilogue: {
      avant: `${N} Bg5 h6 Bh4 b6 e3 Bb7 Nf3`, coups: ['g5', 'Bg3', 'Ne4'], cases: ['e4'], fleches: ['e4c3', 'b4c3'],
      dit: 'Et Fg5 ? h6 puis g5 chassent son fou. Ton cavalier va en e4.',
    },
    retenir: 'Contre Fd2 : b6, fou en b7, prends c3, puis cavalier en e4.',
    exercices: ex('fd2', 13),
  },
  {
    id: 'dc2', nom: 'Sa dame garde e4', detail: 'Tu roques, puis tu reprends ton plan',
    but: { dit: 'Ton roi est à l’abri. Ton cavalier et ton fou b7 visent e4.', cases: ['g8'], fleches: ['f6e4', 'b7e4'] },
    avant: N, reponse: 'Qc2',
    coups: [
      { san: 'O-O', dit: 'Sa dame garde e4. Mets d’abord ton roi à l’abri.', menace: ['c2e4'], cases: ['g8'], reponse: 'a3' },
      { san: 'Bxc3+', dit: 'Il attaque ton fou. Prends le cavalier, avec échec.', menace: ['a3b4'], fleches: ['c3e1'], reponse: 'Qxc3' },
      { san: 'b6', dit: 'Sa dame a repris : elle ne vise plus e4. Reprends ton plan.', fleches: ['c8b7'], reponse: 'Nf3' },
      { san: 'Bb7', dit: 'Sors ton fou sur la grande diagonale.', fleches: ['b7e4'] },
    ],
    epilogue: {
      avant: `${N} Qc2 O-O e4`, coups: ['d5', 'e5', 'Ne4'], cases: ['e4'],
      dit: 'S’il joue e4, réponds d5. Après e5, ton cavalier saute en e4.',
    },
    retenir: 'Contre Dc2 : roque d’abord. Ensuite b6 et fou en b7.',
    exercices: ex('dc2', 10),
  },
  {
    id: 'a3', nom: 'Il attaque ton fou', detail: 'a3 : tu prends en c3',
    but: { dit: 'Ton cavalier est en e4, et il attaque le pion c3.', cases: ['e4'], fleches: ['e4c3'] },
    avant: N, reponse: 'a3',
    coups: [
      { san: 'Bxc3+', dit: 'Il attaque ton fou. Prends le cavalier, avec échec.', menace: ['a3b4'], fleches: ['c3e1'], reponse: 'bxc3' },
      { san: 'b6', dit: 'Ses pions c sont doublés. Toi, prépare fou en b7.', fleches: ['c8b7'], reponse: 'Nf3' },
      { san: 'Bb7', dit: 'Son cavalier c3 est parti. Vise e4 avec ton fou.', fleches: ['b7e4'], reponse: 'e3' },
      { san: 'Ne4', dit: 'Personne ne garde e4. Entre avec ton cavalier.', cases: ['e4'], fleches: ['e4c3'] },
    ],
    epilogue: {
      piege: true, avant: `${N} a3`, coups: ['Ba5', 'b4'], cases: ['a5'],
      dit: 'Ne recule pas en a5 : après b4 et c5, ton fou est pris au piège.',
    },
    retenir: 'Contre a3 : prends c3. Puis b6, fou en b7, cavalier en e4.',
    exercices: ex('a3', 10),
  },
  {
    id: 'cf3', nom: 'Il évite la Nimzo', detail: 'Cf3 d’abord : ton fou va quand même en b4',
    but: { dit: 'Tu retrouves ton plan : un fou en b4, un fou en b7.', cases: ['b4', 'b7'], fleches: ['b7e4'] },
    avant: D, reponse: 'Nf3',
    coups: [
      { san: 'Bb4+', dit: 'Rien en c3 cette fois. Va en b4 quand même : c’est échec.', fleches: ['b4e1'], reponse: 'Bd2' },
      { san: 'a5', dit: 'Son fou attaque le tien. Protège ton fou avec ton pion a.', menace: ['d2b4'], fleches: ['a5b4'], reponse: 'Nc3' },
      { san: 'b6', dit: 'Son cavalier arrive en c3. Tu connais la suite.', fleches: ['c8b7'], reponse: 'e3' },
      { san: 'Bb7', dit: 'Sors ton fou et vise e4.', fleches: ['b7e4'] },
    ],
    epilogue: {
      avant: `${D} Nf3 Bb4+ Nbd2 b6 a3`, coups: ['Bxd2+', 'Bxd2', 'Bb7'], fleches: ['b7e4'],
      dit: 'S’il joue Cbd2 puis a3, prends en d2, puis sors ton fou en b7.',
    },
    retenir: 'S’il joue Cf3 : échec en b4, puis b6 et fou en b7.',
    exercices: ex('cf3', 10),
  },
  {
    id: 'sansc4', nom: 'Il ne joue pas c4', detail: 'Le même fou en b7, la même case e4',
    but: { dit: 'Ton cavalier et ton fou b7 visent e4. Tu es prêt à roquer.', fleches: ['f6e4', 'b7e4'] },
    avant: 'd4 Nf6', reponse: 'Nf3',
    coups: [
      { san: 'e6', dit: 'Il ne joue pas c4. Commence comme d’habitude.', fleches: ['f8b4'], reponse: 'Bf4' },
      { san: 'b6', dit: 'Rien à clouer en c3. Prépare la sortie de ton autre fou.', fleches: ['c8b7'], reponse: 'e3' },
      { san: 'Bb7', dit: 'Sors ce fou en b7 : il visera e4, comme toujours.', fleches: ['b7e4'], reponse: 'Bd3' },
      { san: 'Be7', dit: 'Avance ton autre fou d’une case, pour pouvoir roquer.', cases: ['e7', 'g8'] },
    ],
    epilogue: {
      avant: 'd4 Nf6 Nf3 e6 Bf4 b6 Nc3', coups: ['Bb4'], fleches: ['b4e1'],
      dit: 'Son cavalier va en c3 ? Alors ton fou retrouve b4.',
    },
    retenir: 'Sans c4 : e6, b6, fou en b7, fou en e7, puis roque.',
    exercices: ex('sansc4', 9),
  },
  {
    id: 'partie', nom: 'Une partie complète', detail: 'Du premier coup au mat, sans flèche',
    but: { dit: 'Joue jusqu’au mat. C’est ta dame qui le donne, en g2.', cases: ['g2', 'g1'] },
    avant: '', reponse: 'd4', sansFleche: true,
    coups: [
      { san: 'Nf6', dit: 'Il joue d4. Sors le cavalier qui peut garder e4.', reponse: 'c4' },
      { san: 'e6', dit: 'Avance ton pion e d’une case. Ton fou f8 pourra sortir.', reponse: 'Nc3' },
      { san: 'Bb4', dit: 'Son cavalier c3 garde e4. Cloue-le.', menace: ['c3e4'], reponse: 'e3' },
      { san: 'b6', dit: 'Ton fou c8 ira en b7. Avance ton pion b d’une case.', reponse: 'Bd3' },
      { san: 'Bb7', dit: 'Sors ton fou c8 sur la grande diagonale.', reponse: 'Nf3' },
      { san: 'Ne4', dit: 'Quelle case est à toi dans la Nimzo ? Pose ton cavalier là.', reponse: 'a3' },
      { san: 'Nxc3', dit: 'Il attaque ton fou. Ne recule pas : prends en c3 avec ton cavalier.', menace: ['a3b4'], reponse: 'bxc3' },
      { san: 'Bxc3+', dit: 'Son pion a repris. Prends-le avec échec.', reponse: 'Bd2' },
      { san: 'Bxa1', dit: 'Ton fou attaque aussi une tour. Prends-la.', reponse: 'Qxa1' },
      { san: 'Qf6', dit: 'Sors ta dame. Sur une seule case, elle voit g7 et f3.', reponse: 'O-O' },
      { san: 'Bxf3', dit: 'Il a roqué. Prends le cavalier qui protège son roi, avec ton fou.', reponse: 'gxf3' },
      { san: 'Qxf3', dit: 'Son pion a repris. Prends-le avec ta dame.', reponse: 'Qb2' },
      { san: 'O-O', dit: 'Mets ton roi à l’abri. Ta tour entre en jeu.', reponse: 'Rb1' },
      { san: 'f5', dit: 'Ton pion f gêne ta tour f8. Avance-le de deux cases.', reponse: 'Bf1' },
      { san: 'Rf6', dit: 'Monte ta tour de deux cases. Elle ira ensuite en g6.', reponse: 'h3' },
      { san: 'Rg6+', dit: 'Donne échec avec ta tour.', reponse: 'Bg2' },
      { san: 'Qxg2#', dit: 'Mat en un coup. Trouve-le.', cases: ['g1'], fleches: ['g6g2'] },
    ],
    retenir: 'Tu viens de jouer une Nimzo-Indian au complet.',
    exercices: [],
  },
];
