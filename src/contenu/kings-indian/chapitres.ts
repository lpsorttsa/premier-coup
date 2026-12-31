import type { Chapitre } from '../types.ts';

const ex = (groupe: string, ...n: number[]) => n.map((k) => `kings-indian-${groupe}-${String(k).padStart(2, '0')}`);
const FOU = 'd4 Nf6 c4 g6 Nc3 Bg7';
const D6 = `${FOU} e4 d6`;
const E5 = `${D6} Nf3 O-O Be2 e5`;
const FERME = `${E5} d5 a5`;
/** Comme dans le film : le pion g3 garde f2 et h2, et tout finit en h2. */
const G3 = `${FERME} O-O Ne8 Ne1 f5 f3 f4 b3 g5 a3 h5 b4 g4 bxa5 g3`;

export const CHAPITRES_KINGS_INDIAN: Chapitre[] = [
  {
    id: 'depart', nom: 'Les premiers coups', detail: 'Tu prépares une maison pour ton roi',
    but: { dit: 'Cavalier f6, pion g6, fou g7 : ton roi aura une maison solide.', cases: ['f6', 'g6', 'g7'] },
    avant: '', reponse: 'd4',
    coups: [
      { san: 'Nf6', dit: 'Il prend le centre. Ton cavalier surveille déjà e4.', fleches: ['f6e4'], reponse: 'c4' },
      { san: 'g6', dit: 'Laisse-lui le centre. Prépare une place pour ton fou.', cases: ['g7'], reponse: 'Nc3' },
      { san: 'Bg7', dit: 'Ton fou se range ici, à côté de la future place du roi.', cases: ['g7', 'g8'] },
    ],
    retenir: 'Cavalier f6, pion g6, fou g7. Le centre, ce sera pour plus tard.',
    exercices: ex('bases', 1, 2, 3, 4, 5),
  },
  {
    id: 'roque', nom: 'Le roi à l’abri, puis e5', detail: 'Tu roques, et tu frappes son centre',
    but: { dit: 'Ton roi est à l’abri, et le centre est fermé.', cases: ['g8', 'e5', 'd5'] },
    avant: FOU, reponse: 'e4',
    coups: [
      { san: 'd6', dit: 'Il a trois pions au centre. Surveille la case e5.', fleches: ['d6e5'], reponse: 'Nf3' },
      { san: 'O-O', dit: 'Mets ton roi à l’abri, derrière ton fou.', cases: ['g8'], reponse: 'Be2' },
      { san: 'e5', dit: 'Ton roi est prêt. Maintenant, frappe son centre !', fleches: ['e5d4'], reponse: 'd5' },
      { san: 'a5', dit: 'Il ferme le centre. Empêche son pion b d’aller en b4.', fleches: ['a5b4'] },
    ],
    epilogue: {
      avant: E5, coups: ['dxe5', 'dxe5', 'Qxd8', 'Rxd8', 'Nxe5', 'Nxe4'], fleches: ['g7e5'], cases: ['e4'],
      dit: 'S’il prend tout en e5, ton cavalier prend son pion e4.',
    },
    retenir: 'd6, le roque, puis e5 : ton pion frappe d4.',
    exercices: ex('bases', 6, 7, 8, 9, 10, 11, 12, 13, 14, 15),
  },
  {
    id: 'tempete', nom: 'La tempête de pions', detail: 'Tes pions foncent vers son roi',
    but: { dit: 'Tes pions f et g marchent vers son roi.', cases: ['f4', 'g5', 'g1'] },
    avant: FERME, reponse: 'O-O',
    coups: [
      { san: 'Ne8', dit: 'Ton cavalier bloque ton pion f. Retire-le.', fleches: ['f7f5'], reponse: 'Ne1' },
      { san: 'f5', dit: 'Lance ton premier pion : il attaque e4.', fleches: ['f5e4'], reponse: 'f3' },
      { san: 'f4', dit: 'Avance encore. Ton pion s’approche de son roi.', fleches: ['f4f3'], reponse: 'b3' },
      { san: 'g5', dit: 'Au suivant ! Ton pion g part lui aussi.', fleches: ['g5g4'] },
    ],
    epilogue: {
      avant: `${FERME} O-O Ne8 Ne1 f5`, coups: ['exf5', 'gxf5'], cases: ['e5', 'f5'],
      dit: 'S’il prend en f5, reprends avec ton pion g.',
    },
    retenir: 'Centre fermé ? Retire ton cavalier, puis f5, f4 et g5.',
    exercices: ex('bases', 16, 17, 18, 19, 20),
  },
  {
    id: 'attaque', nom: 'L’attaque', detail: 'Donne ton fou, gagne la partie',
    but: { dit: 'Échec et mat en h2. Ton petit pion g3 a tout préparé.', cases: ['g1', 'h2'], fleches: ['g3h2'] },
    avant: G3, reponse: 'h3',
    coups: [
      { san: 'Qh4', dit: 'Ton pion g3 garde f2 et h2. Amène ta dame.', fleches: ['g3f2', 'g3h2'], reponse: 'c5' },
      { san: 'Bxh3', dit: 'Ta dame et ton fou visent h3. Donne ton fou !', cases: ['h3'], reponse: 'gxh3' },
      { san: 'Qxh3', dit: 'Il a pris. Reprends avec ta dame : elle vise h2.', fleches: ['h3h2', 'g3h2'], reponse: 'cxd6' },
      { san: 'Qh2#', dit: 'Ton pion g3 protège h2. Termine.', cases: ['g1'] },
    ],
    epilogue: {
      avant: G3, coups: ['hxg3', 'fxg3'], fleches: ['d8h4'],
      dit: 'S’il prend ton pion, reprends : ta dame va venir en h4.',
    },
    retenir: 'Pion en g3, dame en h4, fou en h3 : regarde h2.',
    exercices: ex('attaque', 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11),
  },
  {
    id: 'cf3', nom: 'Il roque sans fermer', detail: 'Ton cavalier attaque d4, puis recule',
    but: { dit: 'Le centre est fermé, et ta tempête commence.', cases: ['f5'], fleches: ['f5e4'] },
    avant: E5, reponse: 'O-O',
    coups: [
      { san: 'Nc6', dit: 'Il ne ferme pas encore. Ajoute une pièce contre d4.', fleches: ['c6d4', 'e5d4'], reponse: 'd5' },
      { san: 'Ne7', dit: 'Il chasse ton cavalier. Ramène-le vers ton roi.', menace: ['d5c6'], cases: ['g8'], reponse: 'Ne1' },
      { san: 'Nd7', dit: 'Le centre est fermé. Libère la route de ton pion f.', fleches: ['f7f5'], reponse: 'Be3' },
      { san: 'f5', dit: 'Et voilà la tempête, comme d’habitude.', fleches: ['f5e4'] },
    ],
    epilogue: {
      avant: `${E5} O-O Nc6`, coups: ['Be3', 'Ng4'], fleches: ['g4e3'],
      dit: 'S’il protège d4 avec son fou, attaque ce fou depuis g4.',
    },
    retenir: 'Il roque ? Cavalier c6, puis e7, et ensuite f5.',
    exercices: ex('cf3', 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12),
  },
  {
    id: 'f3', nom: 'Il joue f3', detail: 'Tu frappes par le côté, avec c5',
    but: { dit: 'Ton cavalier est au centre, et il vise c4.', cases: ['e5'], fleches: ['e5c4'] },
    avant: D6, reponse: 'f3',
    coups: [
      { san: 'O-O', dit: 'Il renforce e4 avec un pion. Mets ton roi à l’abri.', cases: ['g8'], reponse: 'Be3' },
      { san: 'c5', dit: 'Cette fois, frappe d4 avec ton pion c.', fleches: ['c5d4'], reponse: 'Nge2' },
      { san: 'Nc6', dit: 'Ajoute ton cavalier : lui aussi vise d4.', fleches: ['c6d4', 'c5d4'], reponse: 'd5' },
      { san: 'Ne5', dit: 'Il te chasse. Saute au centre et attaque son pion c4.', menace: ['d5c6'], fleches: ['e5c4'] },
    ],
    epilogue: {
      avant: `${D6} f3 O-O Be3 c5`, coups: ['dxc5', 'dxc5', 'Qxd8', 'Rxd8', 'Bxc5', 'Nc6'], cases: ['c6', 'd8'],
      dit: 'S’il gagne ton pion, tes pièces sortent plus vite que les siennes.',
    },
    retenir: 'Contre f3 : le roque, c5, puis le cavalier en c6.',
    exercices: ex('f3', 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13),
  },
  {
    id: 'f4', nom: 'Il avance quatre pions', detail: 'Un grand centre, donc une grande cible',
    but: { dit: 'La colonne e est libre de ton côté : ta tour ira en e8.', cases: ['e8'], fleches: ['f8e8'] },
    avant: D6, reponse: 'f4',
    coups: [
      { san: 'O-O', dit: 'Quatre pions au centre ! Reste calme, et roque.', cases: ['g8'], reponse: 'Nf3' },
      { san: 'c5', dit: 'Un grand centre est une grande cible. Frappe d4.', fleches: ['c5d4'], reponse: 'd5' },
      { san: 'e6', dit: 'Il passe à côté. Frappe encore, avec ton pion e.', fleches: ['e6d5'], reponse: 'Be2' },
      { san: 'exd5', dit: 'Échange : la colonne e s’ouvre pour ta tour.', cases: ['e8'] },
    ],
    epilogue: {
      avant: `${D6} f4 O-O Nf3 c5`, coups: ['e5', 'Nfd7'], fleches: ['d7e5', 'd6e5', 'c5d4'],
      dit: 'S’il avance en e5, recule en d7 : tu attaques ses pions avancés.',
    },
    retenir: 'Contre quatre pions : le roque, c5, puis e6.',
    exercices: ex('f4', 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11),
  },
  {
    id: 'fg5', nom: 'Il joue Fg5', detail: 'Tu chasses son fou, puis tu l’attrapes',
    but: { dit: 'Son fou est parti, et le tien voit loin.', cases: ['g7'], fleches: ['g7d4'] },
    avant: `${D6} Nf3 O-O`, reponse: 'Bg5',
    coups: [
      { san: 'h6', dit: 'Son fou vient te gêner. Attaque-le avec ce pion.', fleches: ['h6g5'], reponse: 'Bh4' },
      { san: 'g5', dit: 'Il reste tout près ? Chasse-le encore.', fleches: ['g5h4'], reponse: 'Bg3' },
      { san: 'Nh5', dit: 'Va le chercher avec ton cavalier.', fleches: ['h5g3'], reponse: 'Be2' },
      { san: 'Nxg3', dit: 'Prends-le. Ton fou de g7 n’a plus de rival.', fleches: ['g7d4'] },
    ],
    epilogue: {
      piege: true, avant: `${D6} Nf3 O-O Bg5`, coups: ['e5', 'dxe5'], fleches: ['g5d8'],
      dit: 'Pas de e5 ici : son fou clouerait ton cavalier devant ta dame.',
    },
    retenir: 'Fou en g5 ? Joue h6, g5, puis le cavalier en h5.',
    exercices: ex('fg5', 1, 2, 3, 4, 5, 6, 7, 8, 9, 10),
  },
  {
    id: 'sansc4', nom: 'Il ne joue pas c4', detail: 'Cavalier f3, fou f4 : même maison, puis c5',
    but: { dit: 'Ton roi est à l’abri, et tu attaques d4.', cases: ['g8'], fleches: ['c5d4'] },
    avant: 'd4 Nf6 Nf3 g6', reponse: 'Bf4',
    coups: [
      { san: 'Bg7', dit: 'Il garde son pion c chez lui. Toi, ne change rien.', cases: ['g7'], reponse: 'e3' },
      { san: 'd6', dit: 'Son cavalier et son fou visent e5. Garde cette case.', fleches: ['d6e5'], reponse: 'h3' },
      { san: 'O-O', dit: 'Mets ton roi à l’abri.', cases: ['g8'], reponse: 'Be2' },
      { san: 'c5', dit: 'Ta maison est prête. Frappe son pion d4.', fleches: ['c5d4'] },
    ],
    epilogue: {
      avant: 'd4 Nf6 Nf3 g6 Bf4 Bg7 e3 d6 Be2 O-O', coups: ['O-O', 'Nh5'], fleches: ['h5f4'],
      dit: 'S’il oublie h3, ton cavalier va en h5 et attaque son fou.',
    },
    retenir: 'Sans c4, même maison : fou g7, d6, le roque, puis c5.',
    exercices: ex('sansc4', 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13),
  },
  {
    id: 'partie', nom: 'Une partie complète', detail: 'Du premier coup au mat, sans flèche',
    but: { dit: 'Laisse-lui le centre, puis va chercher son roi en h2.', cases: ['g1', 'h2'] },
    avant: '', reponse: 'd4', sansFleche: true,
    coups: [
      { san: 'Nf6', dit: 'Sors ton cavalier du côté du roi.', reponse: 'c4' },
      { san: 'g6', dit: 'Prépare la place de ton fou.', reponse: 'Nc3' },
      { san: 'Bg7', dit: 'Range ton fou.', reponse: 'e4' },
      { san: 'd6', dit: 'Surveille la case e5.', reponse: 'Nf3' },
      { san: 'O-O', dit: 'Mets ton roi à l’abri.', reponse: 'Be2' },
      { san: 'e5', dit: 'Frappe son centre.', reponse: 'd5' },
      { san: 'a5', dit: 'Le centre est fermé. Freine son pion b.', reponse: 'O-O' },
      { san: 'Ne8', dit: 'Quelle pièce bloque ton pion f ?', reponse: 'Ne1' },
      { san: 'f5', dit: 'Lance la tempête.', reponse: 'f3' },
      { san: 'f4', dit: 'Le même pion avance encore.', reponse: 'b3' },
      { san: 'g5', dit: 'Au tour du pion g.', reponse: 'a3' },
      { san: 'h5', dit: 'Le pion h vient aider.', reponse: 'b4' },
      { san: 'g4', dit: 'Il attaque de l’autre côté. Continue vers son roi.', menace: ['b4a5'], reponse: 'bxa5' },
      { san: 'g3', dit: 'Plante ton pion devant son roi.', reponse: 'h3' },
      { san: 'Qh4', dit: 'Amène ta pièce la plus forte.', reponse: 'c5' },
      { san: 'Bxh3', dit: 'Ta dame et ton fou visent la même case. Frappe !', reponse: 'gxh3' },
      { san: 'Qxh3', dit: 'Reprends.', reponse: 'cxd6' },
      { san: 'Qh2#', dit: 'Mat en un coup. Trouve-le.', cases: ['g1'] },
    ],
    retenir: 'Tu viens de jouer une King’s Indian au complet.',
    exercices: [],
  },
];
