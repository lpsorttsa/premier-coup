import type { Chapitre } from '../types.ts';

const ex = (groupe: string, n: number) => Array.from({ length: n }, (_, k) => `dutch-${groupe}-${String(k + 1).padStart(2, '0')}`);
const D = 'd4 f5 Nf3 Nf6 e3 e6';
const DEUX = `${D} Bd3 b6 O-O Bb7`;
const BATI = `${DEUX} c4 Bd6`;
const SAUT = `${BATI} b3 O-O Bb2 Ne4`;
const VISE = `${SAUT} Qc2 Qe8`;
const C4 = 'd4 f5 c4 Nf6 Nc3 e6 Nf3 b6 e3 Bb7';

export const CHAPITRES_DUTCH: Chapitre[] = [
  {
    id: 'depart', nom: 'Les premiers coups', detail: 'Ton pion f5 garde la case e4',
    but: { dit: 'Ton pion f5 et ton cavalier f6 gardent e4 ensemble.', cases: ['e4'], fleches: ['f5e4', 'f6e4'] },
    avant: '', reponse: 'd4',
    coups: [
      { san: 'f5', dit: 'Il prend le centre. Réponds f5 : ton pion garde la case e4.', fleches: ['f5e4'], reponse: 'Nf3' },
      { san: 'Nf6', dit: 'Sors ton cavalier en f6 : il garde e4, lui aussi.', fleches: ['f6e4'], reponse: 'e3' },
      { san: 'e6', dit: 'Protège ton pion f5, et ouvre la route à ton fou f8.', fleches: ['e6f5', 'f8d6'] },
    ],
    epilogue: {
      piege: true, avant: 'd4 f5 Bg5 h6 Bh4 g5 e3', coups: ['gxh4', 'Qh5#'], fleches: ['h5e8'],
      dit: 'f5 ouvre cette ligne vers ton roi. Si tu prends le fou h4, c’est mat.',
    },
    retenir: 'f5, Cf6, e6. Roque vite, et ne joue pas g5 à la légère.',
    exercices: ex('bases', 6),
  },
  {
    id: 'fous', nom: 'Les deux fous', detail: 'b6, fou en b7, fou en d6',
    but: { dit: 'Un fou vise e4. L’autre vise h2, près de son roi.', cases: ['e4', 'h2'], fleches: ['b7e4', 'd6h2'] },
    avant: D, reponse: 'Bd3',
    coups: [
      { san: 'b6', dit: 'Son fou vise e4. Ouvre la route au tien : ton fou c8 ira en b7.', menace: ['d3e4'], fleches: ['c8b7'], reponse: 'O-O' },
      { san: 'Bb7', dit: 'Sors ce fou en b7 : e4 aura un gardien de plus.', fleches: ['b7e4'], reponse: 'c4' },
      { san: 'Bd6', dit: 'Sors ton autre fou en d6. De là, ce fou vise h2.', fleches: ['d6h2'] },
    ],
    epilogue: {
      avant: `${DEUX} Nbd2 Bd6 e4`, coups: ['fxe4', 'Nxe4', 'Bxe4', 'Bxe4', 'Nxe4'], cases: ['e4'],
      dit: 'S’il pousse e4, prends : tu vises cette case trois fois, lui deux.',
    },
    retenir: 'b6, fou en b7, fou en d6 : tes deux fous sont prêts.',
    exercices: ex('bases', 12).slice(6),
  },
  {
    id: 'roque', nom: 'Le cavalier en e4', detail: 'Tu roques, puis ton cavalier s’installe',
    but: { dit: 'Ton cavalier est chez lui en e4. Ta dame peut aller en h5.', cases: ['e4', 'g8'], fleches: ['e8h5'] },
    avant: BATI, reponse: 'b3',
    coups: [
      { san: 'O-O', dit: 'Tes deux fous sont sortis. Mets vite ton roi à l’abri.', cases: ['g8'], reponse: 'Bb2' },
      { san: 'Ne4', dit: 'Ton pion f5 et ton fou b7 gardent e4. Pose ton cavalier là.', cases: ['e4'], fleches: ['f5e4', 'b7e4'], reponse: 'Qc2' },
      { san: 'Qe8', dit: 'Ton cavalier a deux gardiens. Mets ta dame en e8 : elle ira en h5.', fleches: ['e8h5'] },
    ],
    epilogue: {
      avant: `${SAUT} Bxe4`, coups: ['fxe4'], fleches: ['e4f3', 'f8f3'],
      dit: 'S’il prend en e4, ton pion reprend et ouvre la colonne à ta tour.',
    },
    retenir: 'Roque, cavalier en e4, puis dame en e8 pour aller en h5.',
    exercices: ex('bases', 18).slice(12),
  },
  {
    id: 'attaque', nom: 'L’attaque', detail: 'Ta dame et ton fou contre h2',
    but: { dit: 'Mat en h2. Tout est parti de ton cavalier en e4.', cases: ['h2'], fleches: ['d6h2'] },
    avant: VISE, reponse: 'Nbd2',
    coups: [
      { san: 'Qh5', dit: 'Ton fou d6 vise h2. Vise cette case avec ta dame aussi.', fleches: ['h5h2', 'd6h2'], reponse: 'a3' },
      { san: 'Nxd2', dit: 'Son cavalier f3 garde h2. Prends en d2 : ton fou b7 verra f3.', menace: ['f3h2'], fleches: ['b7f3'], reponse: 'Qxd2' },
      { san: 'Bxf3', dit: 'Sa dame a repris. Prends maintenant le cavalier qui garde h2.', menace: ['f3h2'], cases: ['f3'], reponse: 'gxf3' },
      { san: 'Qxh2#', dit: 'Le cavalier f3 n’est plus là. Ta dame prend en h2 : mat.', fleches: ['d6h2'] },
    ],
    epilogue: {
      avant: `${VISE} Nbd2 Qh5 a3 Nxd2 Nxd2`, coups: ['Qxh2#'], cases: ['h2'],
      dit: 'Si son cavalier f3 reprend en d2, ce cavalier ne garde plus h2 : mat.',
    },
    retenir: 'Dame en h5, fou en d6. Puis enlève le cavalier f3.',
    exercices: ex('attaque', 14),
  },
  {
    id: 'c4', nom: 'Il joue c4 et Cc3', detail: 'Son cavalier c3 vise e4, ton plan reste le même',
    but: { dit: 'Ton cavalier a pris en c3 : e4 a perdu un attaquant.', cases: ['c3', 'e4'] },
    avant: C4, reponse: 'Bd3',
    coups: [
      { san: 'Bd6', dit: 'Tu as déjà fait f5, Cf6, e6, b6 et Fb7. Sors ton autre fou.', fleches: ['d6h2'], reponse: 'O-O' },
      { san: 'O-O', dit: 'Son roi est à l’abri. Mets le tien à l’abri aussi.', cases: ['g8'], reponse: 'b3' },
      { san: 'Ne4', dit: 'Il vise e4 deux fois, mais tu as deux gardiens. Pose ton cavalier là.', menace: ['c3e4', 'd3e4'], fleches: ['f5e4', 'b7e4'], reponse: 'Bb2' },
      { san: 'Nxc3', dit: 'Deux pièces attaquent ton cavalier. Prends celle qui est en c3.', menace: ['c3e4', 'd3e4'], cases: ['c3'] },
    ],
    epilogue: {
      avant: `${C4} Bd3 Bd6 Nb5`, coups: ['Be7'], cases: ['e7'], fleches: ['b7e4'],
      dit: 'Si son cavalier attaque ton fou d6 depuis b5, recule ce fou en e7.',
    },
    retenir: 'Contre c4 et Cc3 : même plan. Puis échange le cavalier c3.',
    exercices: ex('c4', 11),
  },
  {
    id: 'g3', nom: 'Son fou va en g2', detail: 'Ici, d5 remplace b6',
    but: { dit: 'Tes pions d5 et f5 gardent e4, même contre son fou g2.', cases: ['e4'], fleches: ['d5e4', 'f5e4'] },
    avant: 'd4 f5 g3 Nf6', reponse: 'Bg2',
    coups: [
      { san: 'e6', dit: 'Son fou vise e4, et plus loin b7. Commence par e6.', menace: ['g2e4'], fleches: ['f8d6'], reponse: 'Nf3' },
      { san: 'd5', dit: 'Pas de b6 contre ce fou. Garde e4 avec ton pion d.', fleches: ['d5e4', 'f5e4'], reponse: 'O-O' },
      { san: 'Bd6', dit: 'Ton fou f8 va en d6, comme d’habitude.', cases: ['d6'], reponse: 'c4' },
      { san: 'c6', dit: 'Son pion c4 attaque d5. Soutiens ton pion avec c6.', menace: ['c4d5'], fleches: ['c6d5', 'e6d5'] },
    ],
    epilogue: {
      piege: true, avant: 'd4 f5 g3 Nf6 Bg2 e6 c4', coups: ['b6', 'Bxa8'], cases: ['a8'],
      dit: 'Ne joue pas b6 ici : son fou g2 prendrait ta tour a8.',
    },
    retenir: 'Contre g3 : e6, d5, fou en d6. Puis roque et cavalier en e4.',
    exercices: ex('g3', 11),
  },
  {
    id: 'fg5', nom: 'Il sort son fou', detail: 'En g5, ou en f4',
    but: { dit: 'Tes pions d5 et f5 gardent e4, et tu es prêt à roquer.', cases: ['e4', 'g8'], fleches: ['d5e4', 'f5e4'] },
    avant: 'd4 f5', reponse: 'Bg5',
    coups: [
      { san: 'Nf6', dit: 'Son fou sort très tôt. Sors ton cavalier comme d’habitude.', fleches: ['f6e4'], reponse: 'Bxf6' },
      { san: 'exf6', dit: 'Il a pris ton cavalier. Reprends avec le pion e, pas avec le pion g.', cases: ['g7'], reponse: 'e3' },
      { san: 'd5', dit: 'Ton cavalier f6 a disparu. Garde e4 avec ton pion d.', fleches: ['d5e4', 'f5e4'], reponse: 'Bd3' },
      { san: 'Bd6', dit: 'Ton fou f8 va en d6. Tu pourras roquer juste après.', cases: ['g8'], fleches: ['d6h2'] },
    ],
    epilogue: {
      avant: 'd4 f5 Bf4 Nf6 e3 e6 Nf3 b6 Bd3 Bb7 Nbd2', coups: ['Bd6'], fleches: ['d6f4'],
      dit: 'Et Ff4 ? Même plan que d’habitude : ton fou d6 attaque le sien.',
    },
    retenir: 'Contre Fg5 : Cf6, le pion e reprend, puis d5 et fou en d6.',
    exercices: ex('fg5', 11),
  },
  {
    id: 'cc3', nom: 'Il joue Cc3', detail: 'Il prépare e4, tu réponds d5',
    but: { dit: 'Tu gardes e4 trois fois. Ton fou d6 fait face au sien.', cases: ['e4'], fleches: ['d5e4', 'f5e4', 'f6e4'] },
    avant: 'd4 f5', reponse: 'Nc3',
    coups: [
      { san: 'd5', dit: 'Son cavalier prépare e4. Garde cette case avec ton pion d.', menace: ['c3e4'], fleches: ['d5e4', 'f5e4'], reponse: 'Nf3' },
      { san: 'Nf6', dit: 'Sors ton cavalier : encore un gardien pour e4.', fleches: ['f6e4'], reponse: 'Bf4' },
      { san: 'e6', dit: 'Protège d5, et ouvre la route à ton fou f8.', fleches: ['e6d5', 'f8d6'], reponse: 'e3' },
      { san: 'Bd6', dit: 'Mets ton fou en d6, face à son fou f4.', fleches: ['d6f4'] },
    ],
    epilogue: {
      piege: true, avant: 'd4 f5 Nc3 d5 e4', coups: ['fxe4', 'Qh5+'], fleches: ['h5e8'],
      dit: 'S’il pousse e4, prends avec le pion d. Avec le pion f, Dh5 fait échec.',
    },
    retenir: 'Contre Cc3 : d5 tout de suite, puis Cf6, e6 et fou en d6.',
    exercices: ex('cc3', 10),
  },
  {
    id: 'gambit', nom: 'Il offre un pion', detail: 'Il joue e4 dès son deuxième coup',
    but: { dit: 'Ton pion e4 a deux gardiens. Ton pion g6 ferme la ligne vers ton roi.', cases: ['e4', 'g6'], fleches: ['d5e4', 'f6e4'] },
    avant: 'd4 f5', reponse: 'e4',
    coups: [
      { san: 'fxe4', dit: 'Il t’offre le pion e4. Prends-le.', cases: ['e4'], reponse: 'Nc3' },
      { san: 'Nf6', dit: 'Son cavalier attaque ton pion e4. Protège-le avec ton cavalier.', menace: ['c3e4'], fleches: ['f6e4'], reponse: 'Bg5' },
      { san: 'g6', dit: 'Son fou attaque f6. Joue g6 : sa dame ne fera pas échec en h5.', menace: ['g5f6'], cases: ['g6', 'h5'], reponse: 'f3' },
      { san: 'd5', dit: 'Son pion f3 attaque e4. Soutiens ton pion avec d5.', menace: ['f3e4'], fleches: ['d5e4'] },
    ],
    epilogue: {
      avant: 'd4 f5 e4 fxe4 Nc3 Nf6 Bg5 g6 Bxf6 exf6 Nxe4', coups: ['d5'], fleches: ['d5e4'],
      dit: 'S’il échange en f6 puis reprend e4, chasse son cavalier avec d5.',
    },
    retenir: 'Contre e4 : prends, puis Cf6, g6 et d5.',
    exercices: ex('gambit', 10),
  },
  {
    id: 'partie', nom: 'Une partie complète', detail: 'Du premier coup au mat, sans flèche',
    but: { dit: 'Joue jusqu’au mat. C’est ta tour qui le donne, en h6.', cases: ['h6', 'h1'] },
    avant: '', reponse: 'd4', sansFleche: true,
    coups: [
      { san: 'f5', dit: 'Il joue d4. Réponds avec le coup de la Dutch Defense.', reponse: 'Nf3' },
      { san: 'Nf6', dit: 'Sors le cavalier qui peut garder e4.', reponse: 'e3' },
      { san: 'e6', dit: 'Protège ton pion f5 avec ton pion e.', reponse: 'Bd3' },
      { san: 'b6', dit: 'Ton fou c8 ira en b7. Avance ton pion b d’une case.', reponse: 'O-O' },
      { san: 'Bb7', dit: 'Sors ton fou c8 sur la grande diagonale.', reponse: 'c4' },
      { san: 'Bd6', dit: 'Sors ton autre fou sur la case d’où ce fou vise h2.', reponse: 'Nc3' },
      { san: 'O-O', dit: 'Mets ton roi à l’abri.', reponse: 'b3' },
      { san: 'Ne4', dit: 'Quelle case est à toi dans la Dutch ? Pose ton cavalier là.', reponse: 'Bd2' },
      { san: 'Nxd2', dit: 'Son fou vient en d2. Prends-le avec ton cavalier.', reponse: 'Qxd2' },
      { san: 'Bxf3', dit: 'Sa dame a repris. Prends le cavalier qui garde h2, avec ton fou.', reponse: 'gxf3' },
      { san: 'Bxh2+', dit: 'Son pion a repris. Donne ton autre fou en h2, avec échec.', reponse: 'Kxh2' },
      { san: 'Qh4+', dit: 'Son roi a pris ton fou. Fais échec avec ta dame.', reponse: 'Kg2' },
      { san: 'Qg5+', dit: 'Fais échec sur la colonne g, sur une case où ta dame est en sécurité.', reponse: 'Kh1' },
      { san: 'Rf6', dit: 'Ta tour f8 ira sur la colonne h. Avance-la d’abord de deux cases.', reponse: 'Rg1' },
      { san: 'Rh6#', dit: 'Il attaque ta dame, mais tu as mat en un coup. Trouve-le.', menace: ['g1g5'], cases: ['h1'], fleches: ['h6h1'] },
    ],
    retenir: 'Tu viens de jouer une Dutch Defense au complet.',
    exercices: [],
  },
];
