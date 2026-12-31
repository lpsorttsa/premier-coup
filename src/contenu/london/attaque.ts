import type { Situation } from '../types.ts';

const M = 'd4 d5 Bf4 Nf6 e3 e6 Nf3 Bd6 Bg3 Bxg3 hxg3 O-O Bd3 c5 c3 Nc6 Nbd2 b6';
const E = 'd4 d5 Bf4 Nf6 e3 e6 Nf3 Bd6 Bg3 Bxg3 hxg3 O-O Bd3 Nc6 Nbd2 e5';
const H = 'd4 g6 Bf4 Bg7 Nc3 d6 e4 Nf6 Qd2 O-O Bh6 c6 h4 b5';

export const situations: Situation[] = [
  {
    id: 'london-attaque-01', station: 'attaque', avant: M, idee: ['Ne5'],
    contexte: 'La colonne h est ouverte et ton fou vise h7. Il manque une pièce.',
    pourquoi: 'Le cavalier attaque c6 et ouvre la route à ta dame. Au prochain coup, ton fou pourra frapper en h7.',
    erreurs: {
      'O-O': 'Ta tour quitte la colonne h : tu enlèves toi-même ta meilleure pièce d’attaque.',
      'Bxh7+': 'Presque ! Sans ton cavalier en e5, l’attaque est moins forte. Joue Ce5 d’abord.',
    },
    fleches: ['e5c6', 'd3h7'],
  },
  {
    id: 'london-attaque-02', station: 'attaque', avant: `${M} Ne5 Bb7`, idee: ['Bxh7+'],
    contexte: 'Tour, fou, cavalier, dame : tout est prêt. Frappe.',
    pourquoi: 'Tu donnes le fou pour ouvrir la porte. Ta dame et ta tour entrent par la colonne h.',
    erreurs: {
      f4: 'Les Noirs jouent h6 : ton fou ne peut plus frapper en h7. Il fallait y aller tout de suite.',
      'O-O': 'Ta tour quitte la colonne h, et l’attaque s’arrête.',
    },
    fleches: ['d3h7', 'h1h7'],
  },
  {
    id: 'london-attaque-03', station: 'attaque', avant: `${M} Ne5 Bb7 Bxh7+ Nxh7`, idee: ['Qh5'],
    contexte: 'Les Noirs ont pris ton fou. Amène la pièce la plus forte.',
    pourquoi: 'Ta dame menace h7 et f7 en même temps. Il n’y a plus de bonne défense.',
    erreurs: { Rxh7: 'Le roi prend ta tour, et ta dame toute seule ne suffit plus. Garde la tour derrière elle.' },
    fleches: ['h5h7', 'h5f7'],
  },
  {
    id: 'london-attaque-04', station: 'attaque', avant: `${M} Ne5 Bb7 Bxh7+ Nxh7 Qh5 Re8`, idee: ['Qxf7+'],
    contexte: 'Le roi noir voudrait s’enfuir par f8. Ferme-lui la route.',
    pourquoi: 'Ta dame, protégée par le cavalier, enferme le roi. Il ne lui reste que h8.',
    erreurs: { 'Qxh7+': 'Le roi se sauve en f8. Tu gagnes encore, mais tu avais un mat.' },
    fleches: ['e5f7'],
  },
  {
    id: 'london-attaque-05', station: 'attaque', avant: `${M} Ne5 Bb7 Bxh7+ Nxh7 Qh5 Re8 Qxf7+ Kh8`, idee: ['Ng6#'],
    contexte: 'Le roi est dans le coin. Mat en un coup.',
    pourquoi: 'Échec et mat. Le cavalier attaque le roi, et ta dame garde toutes les sorties.',
    erreurs: { 'Qxe8+': 'La dame noire reprend. Tu avais un mat en un coup.' },
    fleches: ['g6h8'],
  },
  {
    id: 'london-attaque-11', station: 'attaque', avant: 'd4 d5 Bf4 Nf6 e3 e6 Nd2 c5 c3 Nc6 Ngf3 Bd6 Bg3 Bxg3 hxg3 O-O Bd3 b6 Ne5 Bb7 Bxh7+ Kh8', idee: ['Bd3+'],
    contexte: 'Cette fois, le roi noir ne prend pas ton fou : il se cache en h8. Que fais-tu ?',
    pourquoi: 'Ton fou recule, et c’est ta tour qui fait échec. Tu as gagné un pion, et l’attaque continue.',
    erreurs: { Qh5: 'Le cavalier noir en f6 est encore là : il prend ta dame.' },
    fleches: ['h1h8'],
  },
  {
    id: 'london-attaque-06', station: 'attaque', avant: E, idee: ['dxe5'],
    contexte: 'Les Noirs poussent e5. Ils menacent e4, qui attaquerait ton fou et ton cavalier.',
    pourquoi: 'Tu prends le pion et tu attaques le cavalier en f6. Les Noirs perdent une pièce.',
    erreurs: {
      'O-O': 'Les Noirs jouent e4 et attaquent ton fou et ton cavalier en même temps.',
      Nxe5: 'C’est bon pour toi, mais prendre avec le pion attaquait aussi le cavalier en f6.',
    },
    fleches: ['e5f6'],
  },
  {
    id: 'london-attaque-07', station: 'attaque', avant: `${E} dxe5 Nxe5`, idee: ['Nxe5'],
    contexte: 'Le cavalier noir a repris en e5. Est-il protégé ?',
    pourquoi: 'Non : tu gagnes un cavalier entier.',
    erreurs: {
      'O-O': 'Les Noirs protègent leur cavalier avec De7. Il était gratuit, et l’occasion est passée.',
      'Bxh7+': 'Tu gagnes quelque chose, mais le cavalier en e5 était gratuit.',
    },
    fleches: ['f3e5'],
  },
  {
    id: 'london-attaque-08', station: 'attaque', avant: 'd4 d5 Bf4 Nf6 e3 e6 Nf3 Bd6 Bg3 O-O Bd3 b6 Ne5 Bb7', idee: ['Nd2', 'O-O'],
    contexte: 'Attention, piège. Peux-tu sacrifier ton fou en h7 ? Regarde ton pion h.',
    pourquoi: 'Pas ici : ton pion h2 bloque ta tour. Continue de sortir tes pièces.',
    aussi: { 'O-O': 'Pas de sacrifice ici : ton pion h2 bloque ta tour. Alors tu roques, et ton roi est à l’abri.' },
    erreurs: { 'Bxh7+': 'Ton pion est encore en h2, alors ta tour ne participe pas. Les Noirs prennent et gardent un fou de plus.' },
  },
  {
    id: 'london-attaque-09', station: 'attaque', avant: H, idee: ['Bxg7'],
    contexte: 'Ton fou est en h6 et ton pion h est prêt. Les Noirs attaquent de l’autre côté avec b5.',
    pourquoi: 'Tu enlèves d’abord le gardien du roi. Le roi doit reprendre, et ton pion avance en h5.',
    erreurs: {
      h5: 'Bien vu, mais dans le mauvais ordre. Enlève d’abord le gardien avec Fxg7, puis joue h5.',
      'O-O-O': 'Les Noirs jouent b4 et attaquent ton cavalier avant que ton attaque commence.',
    },
    fleches: ['h6g7', 'h4h5'],
  },
  {
    id: 'london-attaque-10', station: 'attaque', avant: `${H} h5 Nxh5`, idee: ['Rxh5'],
    contexte: 'Le cavalier noir a pris ton pion en h5. Ta tour le regarde.',
    pourquoi: 'Prends. Si le pion g reprend, il n’y a plus de mur devant le roi, et ta dame arrive en g5.',
    erreurs: { Bxg7: 'C’est bon, mais tu laisses le cavalier en vie. La tour gagnait beaucoup plus.' },
    fleches: ['h1h5', 'd2g5'],
  },
];
