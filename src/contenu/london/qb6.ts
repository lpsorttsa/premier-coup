import type { Lecon, Situation } from '../types.ts';

const D2 = 'd4 d5 Bf4 c5 e3 Nc6 c3 Nf6 Nd2 Qb6';

export const lecon: Lecon = {
  station: 'qb6',
  etapes: [
    { avant: 'd4 d5 Bf4 c5 e3 Nc6 c3', coup: 'Qb6', titre: 'Elle vise b2', texte: 'Ton fou est parti en f4, alors plus personne ne garde le pion b2. La dame noire l’a remarqué.', fleches: ['b6b2'], cases: ['b2'] },
    { avant: 'd4 d5 Bf4 c5 e3 Nc6 c3 Qb6', coup: 'Qb3', titre: 'Dame contre dame', texte: 'Tu protèges b2 et tu proposes l’échange. S’ils prennent, ton pion a reprend et ta tour s’ouvre.', fleches: ['a2b3'] },
    { avant: `${D2} Qb3 c4`, coup: 'Qc2', titre: 'S’il te chasse, recule en c2', texte: 'Le pion c4 est bien protégé : ne le prends pas. En c2, ta dame garde b2 et prépare e4.', fleches: ['c2b2'] },
    { avant: `${D2} Qb3 c4 Qc2 Bf5`, coup: 'Qxf5', titre: 'Où est ton cavalier ?', texte: 'Ton cavalier est en d2 ? Prends le fou, il est gratuit. Il est encore en b1 ? N’y touche pas, c’est un piège.', cases: ['d2', 'f5'] },
  ],
};

export const situations: Situation[] = [
  {
    id: 'london-qb6-01', station: 'qb6', avant: 'd4 d5 Bf4 c5 e3 Nc6 c3 Qb6', idee: ['Qb3'],
    contexte: 'La dame noire vise ton pion b2.',
    pourquoi: 'Ta dame protège b2 et propose l’échange, qui serait bon pour toi.',
    erreurs: { dxc5: 'La dame noire prend en b2. De là, elle attaque ta tour, ton cavalier et ton pion c3.' },
    fleches: ['b3b2', 'b3b6'],
  },
  {
    id: 'london-qb6-02', station: 'qb6', avant: 'd4 d5 Bf4 c5 e3 Nc6 c3 Qb6 Qb3 c4', idee: ['Qc2'],
    contexte: 'Le pion c4 attaque ta dame.',
    pourquoi: 'En c2, ta dame est à l’abri et garde encore b2.',
    erreurs: {
      Qxc4: 'Le pion d5 prend ta dame. Le pion c4 était protégé.',
      Bxc4: 'Le pion d5 reprend et attaque encore ta dame. Tu perds un fou contre un pion.',
      Qxb6: 'Le pion a reprend, et c’est la tour noire qui gagne une colonne ouverte.',
    },
    fleches: ['c2b2'],
  },
  {
    id: 'london-qb6-03', station: 'qb6', avant: `${D2} Qb3 c4 Qc2 e6`, idee: ['e4'],
    contexte: 'Le pion noir est passé en c4 : il n’attaque plus ton centre.',
    pourquoi: 'C’est le bon moment pour ouvrir le milieu. Ta dame et ton cavalier soutiennent e4.',
    fleches: ['c2e4', 'd2e4'],
  },
  {
    id: 'london-qb6-04', station: 'qb6', avant: `${D2} Qb3 c4 Qc2 g6`, idee: ['e4'],
    contexte: 'Avec g6, les Noirs préparent Ff5 pour attaquer ta dame.',
    pourquoi: 'Le pion e4 prend la case f5 au fou et ouvre le centre en même temps.',
    erreurs: { Ngf3: 'Les Noirs jouent Ff5 et ta dame doit reculer. Il fallait les en empêcher.' },
    fleches: ['e4f5'],
  },
  {
    id: 'london-qb6-05', station: 'qb6', avant: `${D2} Qb3 Qxb3`, idee: ['axb3'],
    contexte: 'Les Noirs ont pris ta dame en b3.',
    pourquoi: 'Le pion a reprend, et ta tour a1 a maintenant une colonne ouverte.',
    erreurs: { Nxb3: 'Le pion c4 chasse ton cavalier, et ta tour a1 reste enfermée.' },
    fleches: ['a1a7'],
  },
  {
    id: 'london-qb6-06', station: 'qb6', avant: `${D2} Qb3 Qxb3 axb3 cxd4`, idee: ['exd4'],
    contexte: 'Les Noirs prennent en d4. Avec quel pion reprends-tu ?',
    pourquoi: 'Le pion e reprend et c3 reste en place. Le cavalier noir ne peut pas sauter en b4.',
    erreurs: {
      cxd4: 'Sans ton pion en c3, le cavalier noir peut sauter en b4 et menacer c2.',
      Rxa7: 'La tour noire prend ta tour. Le pion a7 était protégé.',
    },
    fleches: ['c3b4'],
  },
  {
    id: 'london-qb6-07', station: 'qb6', avant: `${D2} Qb3 Qxb3 axb3 cxd4 exd4 Bf5`, idee: ['b4', 'Ngf3'],
    contexte: 'Les dames sont parties. Ta tour a une colonne ouverte. Comment en profiter ?',
    pourquoi: 'Ton pion avance en b4 et menace d’aller en b5 pour chasser le cavalier.',
    aussi: { Ngf3: 'Ton dernier cavalier sort. Ensuite, ton pion pourra avancer en b4, puis en b5.' },
    fleches: ['b4b5'],
  },
  {
    id: 'london-qb6-08', station: 'qb6', avant: `${D2} Qb3 c4 Qc2 Bf5`, idee: ['Qxf5'],
    contexte: 'Le fou noir attaque ta dame. Ton cavalier est en d2.',
    pourquoi: 'Personne ne protège ce fou. Ton cavalier n’est plus en b1, alors ta tour a1 n’est pas enfermée.',
    erreurs: { Qc1: 'Tu recules, mais le fou était gratuit : aucune pièce noire ne le protégeait.' },
    fleches: ['c2f5'],
  },
  {
    id: 'london-qb6-09', station: 'qb6', avant: `${D2} Qb3 c4 Qc2 Bf5 Qxf5 Qxb2`, idee: ['Qb1'],
    contexte: 'Tu as gagné un fou. La dame noire prend en b2 et attaque ta tour a1.',
    pourquoi: 'Ta dame revient protéger la tour et attaque la dame noire. Tu gardes ton fou d’avance.',
    erreurs: {
      Rb1: 'La dame noire prend en c3 et attaque ton cavalier en d2. Ton avantage disparaît.',
      Rd1: 'La dame noire prend encore un pion en c3. Ton avantage fond de moitié.',
    },
    fleches: ['b1a1', 'b1b2'],
  },
  {
    id: 'london-qb6-10', station: 'qb6', avant: 'd4 d5 Bf4 c5 e3 Nc6 c3 Nf6 Nf3 Qb6 Qb3 c4 Qc2 Bf5', idee: ['Qc1'],
    contexte: 'Presque la même position. Mais cette fois, ton cavalier est encore en b1.',
    pourquoi: 'Ta dame recule en c1 et garde b2. Le fou en f5 était un piège.',
    erreurs: {
      Qxf5: 'C’est le piège. La dame noire prend en b2 et attaque ta tour a1. Ton cavalier en b1 l’enferme : elle est perdue.',
      Qd1: 'Plus personne ne garde b2. La dame noire le prend et attaque ta tour a1.',
      Qd2: 'Le cavalier noir saute en e4 et attaque encore ta dame.',
    },
    fleches: ['c1b2'],
  },
];
