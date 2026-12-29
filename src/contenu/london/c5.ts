import type { Lecon, Situation } from '../types.ts';

export const lecon: Lecon = {
  station: 'c5',
  etapes: [
    { avant: 'd4 d5 Bf4', coup: 'c5', titre: 'Il attaque ton centre', texte: 'Le pion c5 veut faire disparaître ton pion d4. C’est la réponse la plus directe.', fleches: ['c5d4'] },
    { avant: 'd4 d5 Bf4 c5', coup: 'e3', titre: 'Protège avec un pion', texte: 'Joue e3 ou c3. Comme ça, si ton pion d4 est pris, un autre pion prend sa place.', fleches: ['e3d4'] },
    { avant: 'd4 d5 Bf4 c5 e3 cxd4', coup: 'exd4', titre: 'Reprends avec ce pion-là', texte: 'Tu as joué e3 ? Reprends avec le pion e. Tu as joué c3 ? Reprends avec le pion c. Jamais avec la dame.' },
    { avant: 'd4 d5 Bf4 Nf6 e3 e6 Nd2 c5 c3 Nc6 Bd3 c4', coup: 'Bc2', titre: 'S’il pousse, glisse', texte: 'Le pion c4 chasse ton fou. Recule d’une seule case : il vise encore h7.', fleches: ['c2h7'] },
  ],
};

export const situations: Situation[] = [
  {
    id: 'london-c5-01', station: 'c5', avant: 'd4 d5 Bf4 c5', idee: ['e3', 'c3'],
    contexte: 'Les Noirs attaquent ton pion d4 tout de suite.',
    pourquoi: 'Un pion protège d4. S’il est pris, tu reprends avec un pion et tu gardes le centre.',
    aussi: { c3: 'Le pion c3 protège d4. Si les Noirs prennent, ton pion c reprend et tu gardes le centre.' },
    erreurs: { Bxb8: 'Tu échanges ton meilleur fou contre un cavalier qui n’avait pas encore bougé.' },
  },
  {
    id: 'london-c5-02', station: 'c5', avant: 'd4 d5 Bf4 c5 c3 cxd4', idee: ['cxd4'],
    contexte: 'Tu avais joué c3. Les Noirs prennent en d4.',
    pourquoi: 'Le pion c3 était là pour ça. Et la case c3 se libère pour ton cavalier.',
    erreurs: {
      Qxd4: 'Le cavalier noir sort en c6 et attaque ta dame. Elle doit fuir : tu perds un coup.',
      Bxb8: 'Tu donnes ton meilleur fou contre un cavalier qui n’avait pas encore bougé.',
    },
  },
  {
    id: 'london-c5-03', station: 'c5', avant: 'd4 d5 Bf4 c5 c3 cxd4 cxd4 Nc6', idee: ['Nc3'],
    contexte: 'Les pions c sont échangés. Quelle case s’est libérée pour toi ?',
    pourquoi: 'Le pion c n’est plus là, alors le cavalier peut aller en c3, sa meilleure case.',
    fleches: ['b1c3'],
  },
  {
    id: 'london-c5-04', station: 'c5', avant: 'd4 d5 Bf4 c5 e3 cxd4', idee: ['exd4'],
    contexte: 'Tu avais joué e3. Les Noirs prennent en d4.',
    pourquoi: 'Le pion e reprend. La colonne e s’ouvre pour ta dame et tes tours.',
    erreurs: { Qxd4: 'Le cavalier noir sort en c6 et attaque ta dame. Reprends avec le pion.' },
  },
  {
    id: 'london-c5-05', station: 'c5', avant: 'd4 d5 Bf4 c5 e3 cxd4 exd4 Nc6', idee: ['c3'],
    contexte: 'Le cavalier noir regarde ton pion d4.',
    pourquoi: 'Le pion c3 rend d4 solide. Il empêche aussi le cavalier noir de venir en b4.',
    fleches: ['c3d4'],
  },
  {
    id: 'london-c5-06', station: 'c5', avant: 'd4 d5 Bf4 c5 e3 cxd4 exd4 Nc6 c3 Nf6', idee: ['Bd3'],
    contexte: 'Ton centre est solide. Le fou noir voudrait aller en f5.',
    pourquoi: 'Ton fou prend la belle diagonale avant lui, et il vise déjà h7.',
    fleches: ['d3h7'],
  },
  {
    id: 'london-c5-07', station: 'c5', avant: 'd4 d5 Bf4 c5 e3 cxd4 exd4 Nc6 c3 Nf6 Bd3 Bg4', idee: ['Qb3'],
    contexte: 'Le fou noir attaque ta dame. Mais il a laissé un pion sans défense.',
    pourquoi: 'Ta dame s’échappe et attaque b7. C’était le fou parti en g4 qui le gardait.',
    erreurs: { f3: 'Le fou noir recule tranquillement, et f3 vole la case de ton cavalier.' },
    fleches: ['b3b7'],
  },
  {
    id: 'london-c5-08', station: 'c5', avant: 'd4 d5 Bf4 Nf6 e3 e6 Nd2 c5 c3 Nc6 Bd3 c4', idee: ['Bc2'],
    contexte: 'Le pion c4 chasse ton fou.',
    pourquoi: 'Une seule case en arrière, et ton fou vise toujours h7.',
    erreurs: {
      Bxc4: 'Le pion d5 reprend. Tu perds ton fou contre deux pions au mieux.',
      Nxc4: 'Le pion d5 reprend, et tu n’as que deux pions pour ton cavalier.',
      'Bxh7': 'La tour ou le cavalier noir prend ton fou. Le roi noir n’a même pas roqué.',
      Be2: 'Ton fou est à l’abri, mais il ne vise plus h7. Garde-le sur sa diagonale.',
    },
    fleches: ['c2h7'],
  },
  {
    id: 'london-c5-09', station: 'c5', avant: 'd4 d5 Bf4 Nf6 e3 c5 c3 Nc6 Nd2 e6 Ngf3 Be7 Bd3 O-O', idee: ['Ne5'],
    contexte: 'Les Noirs ont mis leur fou en e7. De là, il ne surveille pas e5.',
    pourquoi: 'La case e5 est libre et bien gardée par tes pièces : ton cavalier s’y installe.',
    fleches: ['f3e5'],
  },
  {
    id: 'london-c5-10', station: 'c5', avant: 'd4 Nf6 Bf4 c5', idee: ['e3'],
    contexte: 'Les Noirs jouent c5 sans avoir joué d5. As-tu besoin d’un autre plan ?',
    pourquoi: 'Même problème, même réponse : un pion protège d4.',
  },
  {
    id: 'london-c5-11', station: 'c5', avant: 'd4 d5 Bf4 c5 dxc5 e6', idee: ['e3', 'Nf3'],
    contexte: 'Attention, piège. Tu as pris en c5. Vas-tu t’accrocher à ce pion ?',
    pourquoi: 'Laisse les Noirs reprendre leur pion et sors tes pièces. La partie est égale.',
    aussi: { Nf3: 'Laisse les Noirs reprendre leur pion. Ton cavalier sort, et le pion e3 viendra ensuite.' },
    erreurs: { b4: 'C’est le piège. Df6 attaque ton fou en f4 et ta tour en a1 en même temps. Tu ne peux pas sauver les deux.' },
  },
];
