import type { Lecon, Situation } from '../types.ts';

const D5 = 'd4 Nf6 Bf4 g6 Nc3 d5';
const E4 = 'd4 Nf6 Bf4 g6 Nc3 Bg7';

export const lecon: Lecon = {
  station: 'g6',
  etapes: [
    { avant: 'd4 Nf6 Bf4', coup: 'g6', titre: 'Il cache son fou', texte: 'Le fou noir ira en g7, bien à l’abri devant son roi. La pyramide ne lui ferait pas peur.', cases: ['g7'] },
    { avant: 'd4 Nf6 Bf4 g6', coup: 'Nc3', titre: 'Change de plan', texte: 'Cette fois, ton cavalier va en c3. Il prépare le pion en e4.', fleches: ['c3e4'] },
    { avant: E4, coup: 'e4', titre: 'Prends tout le centre', texte: 'Les Noirs n’ont pas joué d5 ? Avance en e4. Tu as deux pions au milieu, ils n’en ont aucun.', cases: ['d4', 'e4'] },
    { avant: `${E4} e4 d6 Qd2 O-O`, coup: 'O-O-O', titre: 'Dame, roque, attaque', texte: 'Dame en d2, grand roque, puis Fh6 pour échanger le gardien du roi. Le pion h suit.', fleches: ['d2h6', 'h2h4'] },
  ],
};

export const situations: Situation[] = [
  {
    id: 'london-g6-01', station: 'g6', avant: 'd4 Nf6 Bf4 g6', idee: ['Nc3'],
    contexte: 'Avec g6, le fou noir ira en g7. Quel cavalier sort, et où ?',
    pourquoi: 'En c3, ton cavalier prépare e4. Contre g6, on attaque au lieu de bâtir la pyramide.',
    fleches: ['c3e4'],
  },
  {
    id: 'london-g6-02', station: 'g6', avant: D5, idee: ['Qd2'],
    contexte: 'Les Noirs empêchent e4 avec d5. Prépare l’attaque du roi.',
    pourquoi: 'La dame se place derrière le fou. Ensemble, ils visent h6.',
    fleches: ['d2h6'],
  },
  {
    id: 'london-g6-03', station: 'g6', avant: `${D5} Qd2 Bg7`, idee: ['Bh6'],
    contexte: 'Le fou noir est en g7. C’est le gardien du roi.',
    pourquoi: 'Tu proposes l’échange. Sans ce fou, le roi noir perd son meilleur défenseur.',
    erreurs: {
      'O-O-O': 'Les Noirs jouent c6, puis b5 : c’est ton roi qui est attaqué en premier.',
      Be5: 'Les Noirs roquent tranquillement. Ton fou en e5 ne menace rien, et leur gardien est toujours là.',
    },
    fleches: ['h6g7'],
  },
  {
    id: 'london-g6-04', station: 'g6', avant: `${D5} Qd2 Bg7 Bh6 O-O`, idee: ['Bxg7'],
    contexte: 'Les Noirs ont roqué. Ton fou est en h6.',
    pourquoi: 'Le gardien disparaît. Autour du roi noir, les cases noires sont faibles.',
    fleches: ['d2h6'],
  },
  {
    id: 'london-g6-05', station: 'g6', avant: `${D5} Qd2 Bg7 Bh6 O-O Bxg7 Kxg7`, idee: ['O-O-O'],
    contexte: 'Les fous sont échangés. Où mets-tu ton roi ?',
    pourquoi: 'Grand roque : ton roi est loin, et ton pion h peut avancer contre le roi noir.',
    erreurs: { e4: 'Trop tôt : après l’échange des cavaliers en e4, ton pion est perdu.' },
    fleches: ['h2h4'],
  },
  {
    id: 'london-g6-06', station: 'g6', avant: `${D5} Qd2 Bg7 Bh6 Bxh6`, idee: ['Qxh6'],
    contexte: 'Les Noirs prennent ton fou avant de roquer.',
    pourquoi: 'Ta dame en h6 surveille f8 et g7 : le roi noir ne peut plus faire le petit roque.',
    fleches: ['h6f8'],
  },
  {
    id: 'london-g6-07', station: 'g6', avant: E4, idee: ['e4'],
    contexte: 'Les Noirs n’ont pas joué d5. Que te laissent-ils faire ?',
    pourquoi: 'Deux pions côte à côte au centre : tes pièces ont toute la place.',
    erreurs: {
      e3: 'Trop timide : tu avais la place pour deux pions au centre. Les Noirs attaquent d4 avec c5.',
      Nf3: 'Les Noirs répondent d5, et ton pion ne peut plus avancer en e4.',
    },
  },
  {
    id: 'london-g6-08', station: 'g6', avant: `${E4} e4 d6`, idee: ['Qd2'],
    contexte: 'Tu as le centre. Prépare l’attaque.',
    pourquoi: 'La dame se place derrière le fou pour jouer Fh6, et elle libère le grand roque.',
    erreurs: { e5: 'Trop tôt : le cavalier noir va en h5 et attaque ton fou, puis ils prennent en e5.' },
    fleches: ['d2h6'],
  },
  {
    id: 'london-g6-09', station: 'g6', avant: `${E4} e4 d6 Qd2 O-O`, idee: ['O-O-O'],
    contexte: 'Le roi noir est à droite. Mets le tien de l’autre côté.',
    pourquoi: 'Ton roi est à l’abri, ta tour arrive en d1, et tes pions de droite peuvent foncer.',
    erreurs: { Bh6: 'Bonne idée, mais ton roi est encore au centre. Roque d’abord, Fh6 viendra juste après.' },
  },
  {
    id: 'london-g6-10', station: 'g6', avant: `${E4} e4 d6 Qd2 O-O O-O-O c6`, idee: ['Bh6'],
    contexte: 'Les Noirs préparent b5. Sois plus rapide.',
    pourquoi: 'Tu élimines le gardien du roi. Ensuite, le pion h avance.',
    erreurs: {
      e5: 'Les pions et les dames s’échangent, et ton attaque est finie.',
      d5: 'Les Noirs jouent b5, puis b4 : ton cavalier est chassé.',
    },
    fleches: ['h6g7'],
  },
  {
    id: 'london-g6-11', station: 'g6', avant: `${E4} e4 d6 Qd2 O-O O-O-O Nbd7`, idee: ['e5', 'Bh6'],
    contexte: 'Le cavalier noir en d7 prend la case de recul de l’autre cavalier.',
    pourquoi: 'Le pion e5 chasse le cavalier de f6, le défenseur du roi.',
    aussi: { Bh6: 'Tu proposes d’échanger le fou en g7, le gardien du roi. Le pion e5 reste possible ensuite.' },
    erreurs: { d5: 'Le cavalier noir saute en c5 et attaque ton pion e4.' },
    fleches: ['e5f6'],
  },
];
