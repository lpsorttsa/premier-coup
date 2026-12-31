import type { Situation } from '../types.ts';

export const situations: Situation[] = [
  {
    id: 'london-bf5-01', station: 'bf5', avant: 'd4 d5 Bf4 Nf6 e3 Bf5', idee: ['c4'],
    contexte: 'Le fou noir est sorti en f5. Il ne garde plus b7.',
    pourquoi: 'Le pion c4 attaque d5 et ouvre la route de ta dame vers b3, face à b7.',
    fleches: ['d1b3', 'c4d5'],
  },
  {
    id: 'london-bf5-02', station: 'bf5', avant: 'd4 d5 Bf4 Nf6 e3 Bf5 c4 e6', idee: ['Qb3'],
    contexte: 'Les Noirs protègent d5. Où est leur point faible ?',
    pourquoi: 'Ta dame attaque b7, le pion que le fou a abandonné.',
    erreurs: {
      cxd5: 'Le cavalier noir reprend en d5 et attaque ton fou. Tu l’as aidé à bien se placer.',
      Bd3: 'Les Noirs échangent les fous, et leur problème disparaît.',
    },
    fleches: ['b3b7'],
  },
  {
    id: 'london-bf5-03', station: 'bf5', avant: 'd4 d5 Bf4 Nf6 e3 Bf5 c4 e6 Qb3 Qc8', idee: ['Nc3'],
    contexte: 'La dame noire recule en c8 pour garder b7.',
    pourquoi: 'Leur dame est coincée à défendre un pion. Toi, tu sors une pièce de plus.',
    erreurs: { Qxb7: 'La dame noire protège b7 : elle prend la tienne.' },
  },
  {
    id: 'london-bf5-04', station: 'bf5', avant: 'd4 d5 Bf4 Nf6 e3 Bf5 c4 c6', idee: ['Qb3'],
    contexte: 'Les Noirs protègent d5 avec c6, pas avec e6. Même idée ?',
    pourquoi: 'Oui : b7 est toujours faible, et ta dame l’attaque.',
    erreurs: {
      cxd5: 'Le cavalier noir reprend en d5 et attaque ton fou en f4.',
      c5: 'Trop tôt : sans ta dame en b3, ce pion ne gêne personne.',
    },
    fleches: ['b3b7'],
  },
  {
    id: 'london-bf5-05', station: 'bf5', avant: 'd4 d5 Bf4 Nf6 e3 Bf5 c4 c6 Qb3 Qb6', idee: ['c5'],
    contexte: 'La dame noire vient en b6 face à la tienne.',
    pourquoi: 'Ton pion attaque leur dame. Si elle prend en b3, ton pion a reprend et ta tour s’ouvre.',
    erreurs: {
      Qxb6: 'Le pion a reprend en b6 : tu ouvres la colonne pour leur tour, pas pour la tienne.',
      cxd5: 'Le cavalier noir reprend en d5 et attaque ton fou en f4.',
    },
    fleches: ['c5b6'],
  },
  {
    id: 'london-bf5-06', station: 'bf5', avant: 'd4 d5 Bf4 Nf6 e3 Bf5 c4 e6 Qb3 Bd6', idee: ['Bxd6'],
    contexte: 'Les Noirs oublient b7 et proposent l’échange des fous. Que fais-tu d’abord ?',
    pourquoi: 'Tu échanges, leur dame reprend en d6, et b7 reste sans défense.',
    erreurs: {
      Bg3: 'Les Noirs sortent leur cavalier en c6. L’échange en d6 attirait leur dame loin de b7 : l’occasion est passée.',
      c5: 'Les Noirs prennent ton fou en f4, et tes pions sont abîmés.',
    },
  },
  {
    id: 'london-bf5-07', station: 'bf5', avant: 'd4 d5 Bf4 Nf6 e3 Bf5 c4 e6 Qb3 Bd6 Bxd6 Qxd6', idee: ['Qxb7'],
    contexte: 'La dame noire a repris en d6. Regarde bien b7.',
    pourquoi: 'Un pion gratuit. Mais laisse la tour a8 : ta dame y serait enfermée.',
    erreurs: { Nc3: 'Le pion b7 était gratuit : plus aucune pièce noire ne le gardait.' },
  },
  {
    id: 'london-bf5-08', station: 'bf5', avant: 'd4 d5 Bf4 Bf5 c4 e6', idee: ['Nc3', 'e3'],
    contexte: 'Attention : le cavalier noir n’est pas encore en f6. La dame va-t-elle tout de suite en b3 ?',
    pourquoi: 'Pas encore. Sors d’abord une pièce : ta dame ira en b3 au coup suivant.',
    aussi: { e3: 'Pas encore. Le pion e3 ouvre la route à ton fou, qui protège c4. Ta dame ira en b3 ensuite.' },
    erreurs: { Qb3: 'Trop tôt : le cavalier noir sort en c6, attaque d4 et se prépare à sauter en b4.' },
  },
  {
    id: 'london-bf5-09', station: 'bf5', avant: 'd4 d5 Bf4 Bf5 c4 dxc4', idee: ['e3'],
    contexte: 'Les Noirs prennent ton pion c4.',
    pourquoi: 'Ton fou voit maintenant c4 et va reprendre le pion.',
    erreurs: {
      'Qa4+': 'Les Noirs bloquent avec Cc6. Ta dame reprendra le pion, mais elle aura joué deux fois pour ça.',
      e4: 'Le fou noir prend ce pion.',
    },
    fleches: ['f1c4'],
  },
  {
    id: 'london-bf5-10', station: 'bf5', avant: 'd4 d5 Bf4 Bf5 c4 dxc4 e3 b5', idee: ['Qf3'],
    contexte: 'Les Noirs s’accrochent au pion avec b5. Ils viennent d’ouvrir une diagonale.',
    pourquoi: 'Ta dame attaque la tour en a8 et le fou en f5 en même temps. Ils ne peuvent pas sauver les deux.',
    erreurs: { a4: 'Bonne idée d’habitude, mais ici Df3 gagne une pièce tout de suite.' },
    fleches: ['f3a8', 'f3f5'],
  },
  {
    id: 'london-bf5-11', station: 'bf5', avant: 'd4 d5 Bf4 Nf6 e3 Bf5 c4 e6 Qb3 Nc6', idee: ['a3', 'Nc3'],
    contexte: 'Attention, piège. Le cavalier noir sort en c6 et laisse b7. Le pion est-il gratuit ?',
    pourquoi: 'Non : si tu prends b7, ce cavalier saute en b4 et vise c2. Le pion a3 l’en empêche.',
    aussi: { Nc3: 'Non : si tu prends b7, le cavalier noir saute en b4. Toi, tu sors une pièce de plus.' },
    erreurs: { Qxb7: 'Le cavalier noir saute en b4 et menace c2. Ta dame est loin, et ton roi est tout seul.' },
    fleches: ['a3b4'],
  },
];
