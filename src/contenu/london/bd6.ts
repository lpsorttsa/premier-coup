import type { Lecon, Situation } from '../types.ts';

const F3 = 'd4 d5 Bf4 Nf6 e3 e6 Nf3 Bd6';
const D2 = 'd4 d5 Bf4 Nf6 e3 e6 Nd2 Bd6 Ngf3 Bxf4';

export const lecon: Lecon = {
  station: 'bd6',
  etapes: [
    { avant: 'd4 d5 Bf4 Nf6 e3 e6 Nf3', coup: 'Bd6', titre: 'Il veut échanger ton bon fou', texte: 'Ton fou en f4 est ta meilleure pièce. Les Noirs aimeraient bien s’en débarrasser.', fleches: ['d6f4'] },
    { avant: F3, coup: 'Bg3', titre: 'Recule et attends', texte: 'Laisse-les prendre. L’échange en g3 est un cadeau pour toi.' },
    { avant: `${F3} Bg3 Bxg3`, coup: 'hxg3', titre: 'La colonne h s’ouvre', texte: 'Reprends avec le pion h. Ta tour, sans bouger, vise maintenant h7. Si le roi noir roque de ce côté, il l’aura en face.', fleches: ['h1h7'], cases: ['h7'] },
    { avant: D2, coup: 'exf4', titre: 'S’il prend en f4', texte: 'Reprends avec le pion e. Il garde la case e5 pour ton cavalier.', cases: ['e5'], fleches: ['f4e5'] },
  ],
};

export const situations: Situation[] = [
  {
    id: 'london-bd6-01', station: 'bd6', avant: F3, idee: ['Bg3'],
    contexte: 'Le fou noir propose l’échange. Ton cavalier est en f3.',
    pourquoi: 'Si les Noirs prennent, ton pion h reprend et ouvre la colonne à ta tour.',
    fleches: ['h2g3'],
  },
  {
    id: 'london-bd6-02', station: 'bd6', avant: `${F3} Bg3 Bxg3`, idee: ['hxg3'],
    contexte: 'Les Noirs prennent en g3. Avec quel pion reprends-tu ?',
    pourquoi: 'Le pion h reprend : ta tour h1 vise tout de suite h7.',
    erreurs: { fxg3: 'Ton pion e3 n’a plus de soutien, et ta tour h1 reste enfermée.' },
    fleches: ['h1h7'],
  },
  {
    id: 'london-bd6-03', station: 'bd6', avant: `${F3} Bg3 Bxg3 hxg3 O-O`, idee: ['Bd3', 'Nbd2'],
    contexte: 'Le roi noir roque en face de ta tour. Ajoute une pièce à l’attaque.',
    pourquoi: 'Ton fou et ta tour visent maintenant h7 ensemble.',
    aussi: { Nbd2: 'Ton cavalier sort et soutient le centre. Ton fou ira en d3 juste après, pour viser h7.' },
    erreurs: { Be2: 'Ton fou est sorti, mais il ne vise pas h7. En d3, il travaille avec ta tour.' },
    fleches: ['d3h7', 'h1h7'],
  },
  {
    id: 'london-bd6-04', station: 'bd6', avant: `${F3} Bg3 Bxg3 hxg3 O-O Bd3 c5`, idee: ['c3'],
    contexte: 'Les Noirs attaquent ton centre avec c5.',
    pourquoi: 'La pyramide tient le centre. Ton fou garde aussi une case de recul en c2.',
    erreurs: { 'O-O': 'Ta tour était parfaite en h1, sur la colonne ouverte. Ne roque pas de ce côté.' },
    fleches: ['c3d4'],
  },
  {
    id: 'london-bd6-05', station: 'bd6', avant: D2, idee: ['exf4'],
    contexte: 'Cette fois, les Noirs prennent ton fou en f4.',
    pourquoi: 'Tu reprends ta pièce, et le pion f4 garde la case e5.',
    fleches: ['f4e5'],
  },
  {
    id: 'london-bd6-06', station: 'bd6', avant: `${D2} exf4 Qd6`, idee: ['g3'],
    contexte: 'La dame noire attaque ton pion f4.',
    pourquoi: 'Le pion g3 protège f4 une fois pour toutes. La dame noire est sortie pour rien.',
    erreurs: {
      Ne5: 'La dame noire va en b4 et attaque b2 et d4 en même temps. Tu perds un pion.',
      Bd3: 'La dame noire prend ton pion en f4.',
    },
    fleches: ['g3f4'],
  },
  {
    id: 'london-bd6-07', station: 'bd6', avant: `${D2} exf4 O-O Bd3 c5`, idee: ['dxc5'],
    contexte: 'Les Noirs jouent c5. Ils menacent c4 pour chasser ton fou.',
    pourquoi: 'Ici, tu prends. Ton fou reste en d3, et tes pièces ont de la place.',
    erreurs: { 'O-O': 'Les Noirs jouent c4 et ton fou doit quitter sa belle diagonale.' },
    fleches: ['c5c4'],
  },
  {
    id: 'london-bd6-08', station: 'bd6', avant: `${D2} exf4 O-O Bd3 c5 dxc5 Qa5`, idee: ['O-O', 'c3'],
    contexte: 'La dame noire cloue ton cavalier d2 devant ton roi et vise c5.',
    pourquoi: 'Ton roi se met à l’abri et ton cavalier est libre. Laisse-les reprendre c5.',
    aussi: { c3: 'Le pion c3 coupe la diagonale : ton cavalier n’est plus cloué. Laisse-les reprendre c5.' },
    erreurs: { b4: 'La dame noire prend ce pion. Tu voulais garder c5, et tu perds b4.' },
  },
  {
    id: 'london-bd6-09', station: 'bd6', avant: `${F3} Bg3 O-O Bd3 Nc6 Ne5 Nxe5`, idee: ['dxe5'],
    contexte: 'Les Noirs prennent ton cavalier en e5. Avec quoi reprends-tu ?',
    pourquoi: 'Ton pion attaque le fou en d6 et le cavalier en f6 en même temps. Une des deux pièces est perdue.',
    erreurs: { Bxe5: 'Tu reprends ta pièce, mais tu rates mieux : le pion en e5 attaquait deux pièces d’un coup.' },
    fleches: ['e5d6', 'e5f6'],
  },
  {
    id: 'london-bd6-10', station: 'bd6', avant: `${F3} Bg3 O-O Bd3 b6`, idee: ['Ne5', 'Nbd2'],
    contexte: 'Les Noirs n’ont pas échangé en g3 et jouent b6. Continue ton plan.',
    pourquoi: 'Ton cavalier s’installe en e5, protégé par le pion d4 et le fou en g3.',
    aussi: { Nbd2: 'Ton deuxième cavalier sort et soutient l’autre. Le saut en e5 viendra ensuite.' },
    fleches: ['d4e5', 'g3e5'],
  },
];
