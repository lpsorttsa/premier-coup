import type { Situation } from '../types.ts';

const PLAN = 'c4 e5 Nc3 Nf6 g3';
const CALME = `${PLAN} Nc6 Bg2`;
const REPRIS = `${PLAN} d5 cxd5 Nxd5 Bg2`;
const SAUT = `${CALME} Bb4 Nd5`;
const TIENT = `${SAUT} Nxd5 cxd5 Ne7 Nf3`;
const ROQUE = `${REPRIS} Be6 Nf3 Nc6 O-O`;
const D4 = `${ROQUE} Nxc3 bxc3 Bd6 d4`;
const GAGNE = `${D4} O-O d5 Bxd5 Qxd5`;
const MENACE = `${GAGNE} Qe7 Ng5 Rad8 Qe4`;
const FC5 = 'c4 e5 Nc3 Nc6 g3 Bc5';
const E3 = `${FC5} Bg2 Nf6 e3`;
const CE2 = `${E3} O-O Nge2`;
const COPIE = 'c4 c5 Nc3 Nc6 g3 g6 Bg2 Bg7';
const C5D5 = 'c4 c5 Nc3 Nf6 g3 d5';
const E6 = 'c4 e6 g3 d5 Bg2';
const E6F3 = `${E6} Nf6 Nf3`;
const G6 = 'c4 Nf6 Nc3 g6 g3 Bg7 Bg2 O-O';
const G6TOUR = `${G6} Nf3 d6 O-O e5 d3 Nc6 Rb1`;
const G6B4 = `${G6TOUR} h6 b4`;
const D5 = 'c4 d5 cxd5';
const DAME = `${D5} Qxd5 Nc3`;

const s = (station: string, n: number, x: Omit<Situation, 'id' | 'station'>): Situation => ({ id: `english-${station}-${String(n).padStart(2, '0')}`, station, ...x });

export const SITUATIONS: Situation[] = [
  // Les premiers coups
  s('bases', 1, {
    avant: '', idee: ['c4'],
    contexte: 'La partie commence. Quel coup donne son nom à l’English Opening ?',
    pourquoi: 'Ton pion frappe d5 de côté. Tes pions d et e restent chez eux : tu choisiras plus tard où les mettre.',
    fleches: ['c4d5'],
  }),
  s('bases', 2, {
    avant: 'c4 e5', idee: ['Nc3', 'g3'],
    contexte: 'Les Noirs répondent e5. Que joues-tu ?',
    pourquoi: 'Ton cavalier vise d5, comme ton pion c4. Tu commences à tenir cette case.',
    aussi: { g3: 'Tu prépares d’abord ton fou, qui ira en g2. Ton cavalier ira en c3 ensuite.' },
    fleches: ['c4d5', 'c3d5'],
  }),
  s('bases', 3, {
    avant: 'c4 e5 Nc3 Nf6', idee: ['g3', 'Nf3'],
    contexte: 'Leur cavalier f6 garde d5. Comment préparer un attaquant de plus ?',
    pourquoi: 'Tu ouvres g2 à ton fou. De là, il visera d5 de loin.',
    aussi: { Nf3: 'Ton cavalier attaque e5. C’est bon aussi, mais il bouchera la vue de ton fou en g2.' },
    fleches: ['f1g2'],
  }),
  s('bases', 4, {
    avant: `${PLAN} Nc6`, idee: ['Bg2'],
    contexte: 'Leurs deux cavaliers sont sortis. Comment finis-tu ton plan ?',
    pourquoi: 'Ton fou est sur la grande diagonale. Avec ton pion c4 et ton cavalier c3, il vise d5.',
    fleches: ['c4d5', 'c3d5', 'g2d5'],
  }),
  s('bases', 5, {
    avant: `${CALME} Be7`, idee: ['Nf3', 'd3'],
    contexte: 'Leur fou est sorti en e7. Que te manque-t-il pour roquer ?',
    pourquoi: 'Ton cavalier sort et attaque e5. Tu peux roquer au prochain coup.',
    aussi: { d3: 'Tu ouvres la route à ton fou de c1. Ton cavalier g1 sortira ensuite.' },
    fleches: ['f3e5'],
  }),
  s('bases', 6, {
    avant: `${CALME} Be7 Nf3 e4`, idee: ['Ng5'],
    contexte: 'Leur pion e4 attaque ton cavalier f3. Que fais-tu ?',
    pourquoi: 'Ton cavalier s’écarte, et ton fou g2 voit e4. Avec ton cavalier c3, ça fait trois attaquants sur ce pion.',
    erreurs: { Ng1: 'Ton cavalier est sauvé, mais il rentre chez lui. En g5, il attaque e4.' },
    fleches: ['c3e4', 'g5e4', 'g2e4'],
  }),
  // Il avance en d5
  s('bases', 7, {
    avant: `${PLAN} d5`, idee: ['cxd5'],
    contexte: 'Leur pion avance en d5 et attaque ton pion c4. Que fais-tu ?',
    pourquoi: 'Tu prends. Quand leur cavalier reprendra, ton cavalier c3 l’attaquera, et ton fou aussi une fois en g2.',
    erreurs: { d3: 'Leur pion prend c4, tu reprends, puis leur dame prend la tienne. Ton roi la reprend et ne peut plus roquer. Prends d5 d’abord.' },
  }),
  s('bases', 8, {
    avant: `${PLAN} d5 cxd5 Nxd5`, idee: ['Bg2', 'Nf3'],
    contexte: 'Leur cavalier a repris en d5. Ton cavalier c3 l’attaque déjà. Que fais-tu ?',
    pourquoi: 'Ton fou et ton cavalier attaquent d5 ensemble. Les Noirs doivent s’en occuper.',
    aussi: { Nf3: 'Ton cavalier attaque e5. Ton fou ira en g2 au prochain coup.' },
    fleches: ['c3d5', 'g2d5'],
  }),
  s('bases', 9, {
    avant: `${REPRIS} Nc6`, idee: ['Bxd5', 'Nxd5'],
    contexte: 'Leur autre cavalier sort en c6. Compte les attaquants et les gardiens de d5.',
    pourquoi: 'Tu gagnes un cavalier. Leur dame est seule à garder d5 : si elle reprend, ton cavalier c3 la prend.',
    aussi: { Nxd5: 'Tu gagnes un cavalier aussi. Si leur dame reprend, ton fou g2 la prend.' },
    fleches: ['c3d5'],
  }),
  s('bases', 10, {
    avant: `${REPRIS} Be6`, idee: ['Nf3'],
    contexte: 'Leur fou et leur dame gardent d5. Que peux-tu attaquer d’autre ?',
    pourquoi: 'Ton cavalier attaque e5, qui n’a encore aucun gardien. Et tu peux roquer au prochain coup.',
    fleches: ['f3e5'],
  }),
  s('bases', 11, {
    avant: `${REPRIS} Nb6`, idee: ['Nf3', 'd3'],
    contexte: 'Leur cavalier a reculé en b6. Que fais-tu ?',
    pourquoi: 'Ton cavalier sort et attaque e5. Tu peux roquer au prochain coup.',
    aussi: { d3: 'Tu ouvres la route à ton fou de c1. Ton cavalier g1 sortira ensuite.' },
    fleches: ['f3e5'],
  }),
  s('bases', 12, {
    avant: `${REPRIS} Be6 Nf3 Nc6`, idee: ['O-O'],
    contexte: 'Leur cavalier c6 garde e5. Que fais-tu avant d’ouvrir le centre ?',
    pourquoi: 'Ton roi est à l’abri. Tu pourras avancer en d4 sans craindre un échec sur la colonne e.',
  }),
  s('bases', 13, {
    avant: `${PLAN} c6`, idee: ['Nf3', 'Bg2'],
    contexte: 'Leur pion c6 prépare d5. Que fais-tu ?',
    pourquoi: 'Tu attaques e5 tout de suite. Si leur pion avance en e4, ton cavalier va en d4.',
    aussi: { Bg2: 'Tu suis ton plan. Les Noirs pourront avancer en d5 et bien tenir le centre, mais c’est jouable.' },
    fleches: ['f3e5'],
  }),
  // Le saut en d5
  s('bases', 14, {
    avant: `${CALME} Bb4`, idee: ['Nd5', 'Nf3', 'a3'],
    contexte: 'Leur fou b4 attaque ton cavalier c3. Que fais-tu ?',
    pourquoi: 'Ton cavalier échappe à leur fou et l’attaque à son tour. Et il arrive sur la case que tu vises depuis le début.',
    aussi: {
      Nf3: 'Tu sors une pièce et tu attaques e5. Ton cavalier c3 pourra encore aller en d5.',
      a3: 'Leur fou doit choisir : prendre ou reculer. S’il prend, tu reprends avec un pion.',
    },
    fleches: ['d5b4'],
  }),
  s('bases', 15, {
    avant: `${SAUT} Nxd5`, idee: ['cxd5'],
    contexte: 'Leur cavalier a pris le tien en d5. Avec quoi reprends-tu ?',
    pourquoi: 'Ton pion reprend et attaque leur cavalier c6, qui doit partir.',
    erreurs: { Bxd5: 'Ton fou reprend, mais il quitte g2. Avec ton pion c4, tu chasses leur cavalier c6.' },
    fleches: ['d5c6'],
  }),
  s('bases', 16, {
    avant: `${SAUT} Nxd5 cxd5 Nd4`, idee: ['e3'],
    contexte: 'Leur cavalier saute en d4. Peut-il repartir sans danger ?',
    pourquoi: 'Non. Ton pion l’attaque. En b5 ou en f5, ta dame l’attaquera en même temps que leur fou b4.',
    fleches: ['e3d4'],
  }),
  s('bases', 17, {
    avant: `${SAUT} Nxd5 cxd5 Ne7`, idee: ['Nf3'],
    contexte: 'Leur cavalier recule en e7 et attaque ton pion d5. Que fais-tu ?',
    pourquoi: 'Tu attaques e5 à ton tour. Si leur cavalier prend d5, ta dame va en b3 et attaque deux pièces.',
    erreurs: { e4: 'Ton pion garde d5, mais il bouche la vue de ton fou g2. En f3, ton cavalier attaque e5.' },
    fleches: ['f3e5'],
  }),
  s('bases', 18, {
    avant: `${TIENT} Nxd5`, idee: ['Qb3', 'Nxe5'],
    contexte: 'Leur cavalier a pris ton pion d5. Que peux-tu attaquer ?',
    pourquoi: 'Ta dame attaque leur cavalier d5 et leur fou b4 en même temps. C’est toi qui mènes le jeu.',
    aussi: { Nxe5: 'Tu reprends un pion au centre. C’est bon aussi, mais ta dame pouvait attaquer deux pièces.' },
    fleches: ['b3d5', 'b3b4'],
  }),
  s('bases', 19, {
    avant: `${TIENT} d6`, idee: ['Qa4+'],
    contexte: 'Leur pion d6 garde e5. Quelle pièce peux-tu attaquer avec échec ?',
    pourquoi: 'Leur fou b4, que personne ne garde. Les Noirs doivent d’abord répondre à l’échec : tu gagnes une pièce.',
    fleches: ['a4e8', 'a4b4'],
  }),
  // L'attaque
  s('attaque', 1, {
    avant: `${ROQUE} Nxc3`, idee: ['bxc3'],
    contexte: 'Leur cavalier a pris le tien en c3. Avec quoi reprends-tu ?',
    pourquoi: 'Ton pion b va vers le centre : en c3, il soutiendra d4. Et la colonne b s’ouvre pour ta tour.',
    erreurs: { dxc3: 'Les dames s’échangent, et tu n’as plus de pion d pour attaquer en d5.' },
    fleches: ['c3d4'],
  }),
  s('attaque', 2, {
    avant: `${ROQUE} Nxc3 bxc3 Bd6`, idee: ['d4', 'Rb1'],
    contexte: 'Leur fou d6 garde e5, mais il est placé devant leur dame. Que joues-tu ?',
    pourquoi: 'Ton pion attaque e5. Surtout, il pourra aller en d5 attaquer leur fou e6 et leur cavalier c6.',
    aussi: { Rb1: 'Ta tour attaque b7. C’est bon aussi, mais d4 prépare une menace plus forte.' },
    fleches: ['d4e5'],
  }),
  s('attaque', 3, {
    avant: `${D4} O-O`, idee: ['d5'],
    contexte: 'Les Noirs ont roqué. Leur fou d6 empêche leur dame de voir d5. Que joues-tu ?',
    pourquoi: 'Fourchette ! Ton pion attaque leur fou e6 et leur cavalier c6, et ta dame garde ce pion. Tu gagnes une pièce.',
    fleches: ['d5c6', 'd5e6', 'd1d5'],
  }),
  s('attaque', 4, {
    avant: `${D4} O-O d5 Bxd5`, idee: ['Qxd5'],
    contexte: 'Leur fou a pris ton pion d5. Que fais-tu ?',
    pourquoi: 'Ta dame reprend. Tu as gagné un fou contre un pion.',
  }),
  s('attaque', 5, {
    avant: `${D4} O-O d5 Bd7`, idee: ['dxc6'],
    contexte: 'Leur fou s’est sauvé en d7. Que fais-tu ?',
    pourquoi: 'Ton pion prend le cavalier. Même s’ils reprennent, tu as gagné un cavalier contre un pion.',
  }),
  s('attaque', 6, {
    avant: `${D4} exd4`, idee: ['cxd4'],
    contexte: 'Leur pion a pris d4. Avec quoi reprends-tu ?',
    pourquoi: 'Ton pion c reprend, et la menace reste la même : avancer en d5.',
    erreurs: { Nxd4: 'Ton cavalier reprend, mais ton pion reste en c3 : il n’ira pas en d5 attaquer deux pièces.' },
  }),
  s('attaque', 7, {
    avant: `${D4} exd4 cxd4 O-O`, idee: ['d5'],
    contexte: 'Les pions sont échangés, et les Noirs viennent de roquer. Que joues-tu ?',
    pourquoi: 'Encore la fourchette : ton pion attaque leur fou e6 et leur cavalier c6 en même temps.',
    fleches: ['d5c6', 'd5e6'],
  }),
  s('attaque', 8, {
    avant: `${D4} e4`, idee: ['Ng5', 'Nh4'],
    contexte: 'Leur pion avance en e4 et attaque ton cavalier. Que fais-tu ?',
    pourquoi: 'Ton cavalier attaque leur fou e6 et leur pion e4. Ton fou g2 voit e4, lui aussi.',
    aussi: { Nh4: 'Ton cavalier s’écarte, et ton fou g2 attaque e4. En g5, ton cavalier attaquerait aussi ce pion, et leur fou e6.' },
    fleches: ['g5e6', 'g5e4', 'g2e4'],
  }),
  s('attaque', 9, {
    avant: `${GAGNE} Qe7`, idee: ['Ng5', 'Nd2'],
    contexte: 'Tu as une pièce de plus. Comment commences-tu à attaquer leur roi ?',
    pourquoi: 'Ton cavalier vise h7 et f7. Ton fou de c1 garde ce cavalier, et ta dame viendra l’aider.',
    aussi: { Nd2: 'Ton cavalier pourra aller en e4 ou en c4. C’est bon, mais en g5 il viserait h7, à côté de leur roi.' },
    fleches: ['g5h7', 'g5f7'],
  }),
  s('attaque', 10, {
    avant: `${GAGNE} Qe7 Ng5 Rad8`, idee: ['Qe4', 'Rb1'],
    contexte: 'Leur tour d8 est sur la même colonne que ta dame. Que fais-tu ?',
    pourquoi: 'Ta dame quitte la colonne d et vise h7 avec ton cavalier. Tu menaces mat.',
    aussi: { Rb1: 'Ta tour attaque b7. C’est bon aussi, mais ta dame en e4 menacerait mat.' },
    fleches: ['e4h7', 'g5h7'],
  }),
  s('attaque', 11, {
    avant: `${MENACE} Rfe8`, idee: ['Qxh7+'],
    contexte: 'Leur tour a quitté f8. Leur roi est seul à garder h7. Que joues-tu ?',
    pourquoi: 'Échec ! Ton cavalier garde ta dame. Leur roi ne peut aller qu’en f8, et le mat suit.',
    fleches: ['h7g8', 'g5h7'],
  }),
  s('attaque', 12, {
    avant: `${MENACE} Rfe8 Qxh7+ Kf8`, idee: ['Qh8#'],
    contexte: 'Leur roi a fui en f8. Mat en un coup.',
    pourquoi: 'Échec et mat. Ta dame garde g8, et leurs propres pièces occupent toutes les autres cases autour du roi.',
    fleches: ['h8f8'],
  }),
  s('attaque', 13, {
    avant: `${MENACE} h6`, idee: ['Qh7#'],
    contexte: 'Leur pion h6 attaque ton cavalier. Faut-il le sauver ?',
    pourquoi: 'Non : c’est mat ! Ton cavalier garde ta dame, et leur roi n’a aucune case.',
    fleches: ['g5h7'],
  }),
  s('attaque', 14, {
    avant: `${MENACE} f5`, idee: ['Qd5+', 'Qh4'],
    contexte: 'Leur pion f5 arrête le mat et attaque ta dame. Que fais-tu ?',
    pourquoi: 'Échec ! Si leur roi va dans le coin, ton cavalier ira en e6 attaquer leurs deux tours.',
    aussi: { Qh4: 'Ta dame vise encore h7 avec ton cavalier : tu menaces mat de nouveau.' },
    fleches: ['d5g8'],
  }),
  s('attaque', 15, {
    avant: `${MENACE} f5 Qd5+ Kh8`, idee: ['Ne6'],
    contexte: 'Leur roi est dans le coin, et leurs tours sont en d8 et en f8. Que joues-tu ?',
    pourquoi: 'Ton cavalier attaque les deux tours à la fois, et ta dame le garde.',
    fleches: ['e6d8', 'e6f8', 'd5e6'],
  }),
  // Il sort son fou en c5
  s('fc5', 1, {
    avant: FC5, idee: ['Bg2', 'e3', 'Nf3'],
    contexte: 'Leur fou sort en c5 et vise f2. Faut-il changer de plan ?',
    pourquoi: 'Non. Ton fou sort et vise d5. Le pion e3 viendra ensuite couper la route de leur fou.',
    aussi: {
      e3: 'Tu coupes tout de suite la route de leur fou. Ton fou ira en g2 ensuite.',
      Nf3: 'Ton cavalier attaque e5. C’est bon aussi, mais il bouchera la vue de ton fou en g2.',
    },
    fleches: ['g2d5'],
  }),
  s('fc5', 2, {
    avant: `${FC5} Bg2 Nf6`, idee: ['e3', 'Nf3', 'a3'],
    contexte: 'Leur fou vise toujours f2. Comment lui couper la route ?',
    pourquoi: 'Ton pion ferme la diagonale de leur fou. Ensuite, ce pion soutiendra d4.',
    aussi: {
      Nf3: 'Ton cavalier attaque e5, et tu pourras roquer. Mais leur fou vise encore f2.',
      a3: 'Tu prépares b4 pour chasser leur fou. C’est bon aussi.',
    },
    fleches: ['e3d4'],
  }),
  s('fc5', 3, {
    avant: `${E3} O-O`, idee: ['Nge2', 'a3'],
    contexte: 'Les Noirs ont roqué. Quelle pièce sors-tu pour roquer à ton tour ?',
    pourquoi: 'En e2, ton cavalier soutient d4, et ton fou g2 voit encore d5.',
    aussi: { a3: 'Tu prépares b4 pour chasser leur fou. Ton cavalier g1 sortira ensuite.' },
    fleches: ['e2d4', 'g2d5'],
  }),
  s('fc5', 4, {
    avant: `${CE2} d6`, idee: ['d4', 'O-O'],
    contexte: 'Leur pion d6 garde e5 et leur fou c5. Que peux-tu avancer ?',
    pourquoi: 'Ton pion d attaque leur fou et leur pion e5. Ton pion e3 et ton cavalier e2 gardent d4.',
    aussi: { 'O-O': 'Ton roi se met à l’abri. Ton pion pourra avancer en d4 au prochain coup.' },
    fleches: ['d4c5', 'd4e5'],
  }),
  s('fc5', 5, {
    avant: `${CE2} d6 d4 exd4`, idee: ['exd4'],
    contexte: 'Leur pion a pris d4. Avec quoi reprends-tu ?',
    pourquoi: 'Ton pion reprend et attaque encore leur fou, qui doit bouger.',
    erreurs: { Nxd4: 'Ton cavalier reprend, mais leur fou c5 n’est plus attaqué. Avec ton pion, tu le chasses.' },
    fleches: ['d4c5'],
  }),
  s('fc5', 6, {
    avant: `${CE2} d6 d4 Bb4`, idee: ['O-O'],
    contexte: 'Leur fou est allé en b4, contre ton cavalier c3. Que fais-tu ?',
    pourquoi: 'Ton roi se met à l’abri. S’ils prennent en c3, ton cavalier e2 reprend, et tu gardes tes deux fous.',
    fleches: ['e2c3'],
  }),
  s('fc5', 7, {
    avant: `${E3} d5`, idee: ['cxd5', 'Nxd5'],
    contexte: 'Les Noirs avancent quand même en d5. Que fais-tu ?',
    pourquoi: 'Tu prends, comme d’habitude. Si leur cavalier f6 reprend, ton fou et ton cavalier attaquent d5, et tu gagnes une pièce.',
    aussi: { Nxd5: 'Tu échanges un cavalier, puis ton pion c4 reprendra en d5. C’est bon aussi.' },
  }),
  s('fc5', 8, {
    avant: `${E3} d5 cxd5 Nxd5`, idee: ['Bxd5'],
    contexte: 'Leur cavalier a repris en d5. Compte les gardiens de cette case.',
    pourquoi: 'Leur dame est seule. Si elle reprend, ton cavalier c3 la prend.',
    erreurs: { Nxd5: 'Tu gagnes un cavalier aussi. Mais leur fou sort en e6 et attaque le cavalier que tu as mis en d5.' },
    fleches: ['c3d5'],
  }),
  s('fc5', 9, {
    avant: `${CE2} Re8`, idee: ['O-O', 'a3'],
    contexte: 'Leur tour est venue sur la colonne e, celle de ton roi. Que fais-tu avant d4 ?',
    pourquoi: 'Ton roi quitte la colonne e. Si elle s’ouvre après d4, il sera à l’abri.',
    aussi: { a3: 'Tu prépares b4 contre leur fou. Mais ton roi reste sur la colonne e.' },
  }),
  // Il répond c5
  s('c5', 1, {
    avant: 'c4 c5', idee: ['Nc3', 'g3', 'Nf3'],
    contexte: 'Les Noirs font comme toi, avec leur pion c. Que joues-tu ?',
    pourquoi: 'Ton plan ne change pas : ton cavalier vise d5, comme ton pion c4.',
    aussi: {
      g3: 'Tu prépares ton fou, qui ira en g2. Ton cavalier ira en c3 ensuite.',
      Nf3: 'Ton cavalier sort vers le centre. C’est bon aussi.',
    },
    fleches: ['c4d5', 'c3d5'],
  }),
  s('c5', 2, {
    avant: 'c4 c5 Nc3 Nc6', idee: ['g3', 'Nf3'],
    contexte: 'Leur cavalier copie le tien. Que prépares-tu ?',
    pourquoi: 'Tu ouvres g2 à ton fou, qui visera d5.',
    aussi: { Nf3: 'Ton cavalier sort. C’est bon aussi, mais il bouchera la vue de ton fou en g2.' },
    fleches: ['f1g2'],
  }),
  s('c5', 3, {
    avant: COPIE, idee: ['e3', 'Nf3'],
    contexte: 'Tout est pareil des deux côtés. Comment préparer d4 ?',
    pourquoi: 'Ton pion e soutiendra d4, et ton cavalier g1 pourra sortir en e2.',
    aussi: { Nf3: 'Ton cavalier soutient d4 aussi, mais il bouche la vue de ton fou g2.' },
    fleches: ['e3d4'],
  }),
  s('c5', 4, {
    avant: `${COPIE} e3 Nf6`, idee: ['Nge2', 'd4'],
    contexte: 'Ton pion e3 soutient d4. Que fais-tu maintenant ?',
    pourquoi: 'Ton cavalier soutient d4 aussi, et ton fou g2 voit toujours d5.',
    aussi: { d4: 'Tu avances déjà, et c’est bon aussi. Ton cavalier viendra en e2 ensuite.' },
    fleches: ['e2d4', 'g2d5'],
  }),
  s('c5', 5, {
    avant: `${COPIE} e3 Nf6 Nge2 O-O O-O d6`, idee: ['d4', 'b3'],
    contexte: 'Ton roi est à l’abri. Comment prendre de la place au centre ?',
    pourquoi: 'Tu avances le premier. Ton pion d attaque c5, et il est bien gardé.',
    aussi: { b3: 'Tu prépares ton fou de c1, qui ira en b2. L’avance en d4 peut attendre.' },
    fleches: ['d4c5', 'e3d4', 'e2d4'],
  }),
  s('c5', 6, {
    avant: `${COPIE} e3 Nf6 Nge2 O-O O-O d6 d4 cxd4`, idee: ['exd4'],
    contexte: 'Leur pion a pris d4. Avec quoi reprends-tu ?',
    pourquoi: 'Ton pion e reprend. Tes pions c4 et d4 sont côte à côte, et la route de ton fou de c1 est ouverte.',
  }),
  s('c5', 7, {
    avant: C5D5, idee: ['cxd5', 'Nxd5'],
    contexte: 'Leur pion avance en d5. Que fais-tu ?',
    pourquoi: 'Tu prends. Leur cavalier reprendra, et ton fou ira en g2 l’attaquer.',
    aussi: { Nxd5: 'Tu échanges un cavalier. C’est jouable, mais leur dame arrivera au centre sans être attaquée tout de suite.' },
  }),
  s('c5', 8, {
    avant: `${C5D5} cxd5 Nxd5`, idee: ['Bg2', 'Nf3'],
    contexte: 'Leur cavalier a repris en d5. Que fais-tu ?',
    pourquoi: 'Ton fou et ton cavalier c3 attaquent d5 ensemble, comme toujours.',
    aussi: { Nf3: 'Ton cavalier sort. Ton fou ira en g2 juste après.' },
    fleches: ['c3d5', 'g2d5'],
  }),
  s('c5', 9, {
    avant: `${C5D5} cxd5 Nxd5 Bg2 Nc6`, idee: ['Bxd5', 'Nxd5'],
    contexte: 'Leur cavalier b8 est sorti en c6. Qui garde d5 ?',
    pourquoi: 'Leur dame, et personne d’autre. Tu gagnes un cavalier : si elle reprend, ton cavalier c3 la prend.',
    aussi: { Nxd5: 'Tu gagnes un cavalier aussi. Si leur dame reprend, ton fou g2 la prend.' },
    fleches: ['c3d5'],
  }),
  // Il joue e6, puis d5
  s('e6', 1, {
    avant: 'c4 e6', idee: ['g3', 'Nf3', 'Nc3'],
    contexte: 'Leur pion e6 prépare d5. Par quoi commences-tu ?',
    pourquoi: 'Tu ouvres g2 à ton fou. Ton cavalier b1 attend : en c3, il pourrait être chassé par un pion noir en d4.',
    aussi: {
      Nf3: 'Ton cavalier sort et surveille d4. Ton fou ira en g2 ensuite.',
      Nc3: 'C’est jouable. Mais après d5, leur pion pourra aller en d4 chasser ce cavalier.',
    },
    fleches: ['f1g2'],
  }),
  s('e6', 2, {
    avant: 'c4 e6 g3 d5', idee: ['Bg2', 'Nf3'],
    contexte: 'Leur pion est en d5. Comment l’attaquer une fois de plus ?',
    pourquoi: 'Ton fou et ton pion c4 attaquent d5 ensemble.',
    aussi: { Nf3: 'Ton cavalier sort d’abord. Ton fou ira en g2 juste après.' },
    fleches: ['c4d5', 'g2d5'],
  }),
  s('e6', 3, {
    avant: `${E6} Nf6`, idee: ['Nf3'],
    contexte: 'Leur cavalier garde d5. Que te manque-t-il pour roquer ?',
    pourquoi: 'Ton cavalier a quitté g1 : la route du roque est libre. En f3, il surveille aussi d4 et e5.',
    fleches: ['f3d4', 'f3e5'],
  }),
  s('e6', 4, {
    avant: `${E6F3} Be7`, idee: ['O-O'],
    contexte: 'Leur fou est sorti en e7. Que fais-tu ?',
    pourquoi: 'Ton roi est à l’abri, et ton pion c4 attaque toujours d5.',
    fleches: ['c4d5'],
  }),
  s('e6', 5, {
    avant: `${E6F3} Be7 O-O O-O`, idee: ['b3', 'd4'],
    contexte: 'Les deux rois sont à l’abri. Comment sortir ton fou de c1 en gardant c4 ?',
    pourquoi: 'Ton pion b garde c4 et ouvre b2 à ton fou.',
    aussi: { d4: 'Tu prends de la place au centre, et ton fou peut sortir. Mais les Noirs peuvent prendre c4.' },
    fleches: ['b3c4', 'c1b2'],
  }),
  s('e6', 6, {
    avant: `${E6F3} Be7 O-O O-O b3 d4`, idee: ['e3', 'Bb2'],
    contexte: 'Leur pion avance en d4. Ton cavalier f3 l’attaque déjà. Que fais-tu ?',
    pourquoi: 'Ton pion attaque d4 à son tour. Tu ne laisses pas leur pion s’installer.',
    aussi: { Bb2: 'Ton fou attaque d4, lui aussi. Ton pion e pourra venir l’aider en e3.' },
    fleches: ['e3d4', 'f3d4'],
  }),
  s('e6', 7, {
    avant: `${E6F3} dxc4`, idee: ['Qa4+'],
    contexte: 'Leur pion a pris c4. Comment reprendre ce pion ?',
    pourquoi: 'Échec ! Ta dame attaque aussi c4. Une fois l’échec réglé, elle reprend le pion.',
    fleches: ['a4e8', 'a4c4'],
  }),
  s('e6', 8, {
    avant: `${E6F3} dxc4 Qa4+ c6`, idee: ['Qxc4'],
    contexte: 'Leur pion c6 bloque l’échec. Que fais-tu ?',
    pourquoi: 'Tu reprends ton pion. Si leur pion vient en b5 attaquer ta dame, elle recule en b3.',
  }),
  s('e6', 9, {
    avant: `${E6} d4`, idee: ['Nf3', 'e3', 'd3'],
    contexte: 'Leur pion avance tout de suite en d4. Que fais-tu ?',
    pourquoi: 'En f3, ton cavalier attaque d4. Et ton cavalier b1 est resté chez lui : leur pion n’a chassé personne.',
    aussi: {
      e3: 'Ton pion attaque d4 tout de suite. Ton cavalier viendra l’aider en f3.',
      d3: 'Tu bloques leur pion, et ton fou de c1 peut sortir.',
    },
    fleches: ['f3d4'],
  }),
  s('e6', 10, {
    avant: 'c4 Nf6 Nc3 e6', idee: ['e4'],
    contexte: 'Cette fois, ton cavalier est déjà en c3 quand leur pion e6 prépare d5. Que joues-tu ?',
    pourquoi: 'Ton pion e frappe d5, lui aussi. Si leur pion avance quand même en d5, ton pion e ira en e5 attaquer leur cavalier.',
    fleches: ['c4d5', 'c3d5', 'e4d5'],
  }),
  s('e6', 11, {
    avant: 'c4 Nf6 Nc3 e6 e4 d5', idee: ['e5', 'cxd5'],
    contexte: 'Leur pion va quand même en d5. Que fais-tu ?',
    pourquoi: 'Ton pion attaque leur cavalier f6. S’ils répondent d4, prends ce cavalier.',
    aussi: { cxd5: 'Tu échanges d’abord. Ensuite, ton pion ira en e5 attaquer leur cavalier.' },
    fleches: ['e5f6'],
  }),
  // Il joue Cf6, puis g6
  s('g6', 1, {
    avant: 'c4 Nf6', idee: ['Nc3', 'g3', 'Nf3'],
    contexte: 'Leur cavalier garde d5. Que joues-tu ?',
    pourquoi: 'Ton cavalier vise d5, comme ton pion c4 : deux attaquants contre un gardien.',
    aussi: {
      g3: 'Tu prépares ton fou, qui ira en g2. Ton cavalier ira en c3 ensuite.',
      Nf3: 'Ton cavalier sort vers le centre. C’est bon aussi.',
    },
    fleches: ['c4d5', 'c3d5'],
  }),
  s('g6', 2, {
    avant: 'c4 Nf6 Nc3 g6', idee: ['g3', 'e4', 'Nf3'],
    contexte: 'Leur fou va sortir en g7. Que fais-tu ?',
    pourquoi: 'Ton plan ne change pas : ton fou ira en g2 et visera d5.',
    aussi: {
      e4: 'Tu prends beaucoup de place au centre. C’est bon aussi, mais ce pion bouchera la vue de ton fou en g2.',
      Nf3: 'Ton cavalier sort. C’est bon aussi, et ton fou pourra aller en g2 ensuite.',
    },
    fleches: ['f1g2'],
  }),
  s('g6', 3, {
    avant: G6, idee: ['Nf3', 'd3'],
    contexte: 'Les Noirs ont roqué. Que te manque-t-il pour faire pareil ?',
    pourquoi: 'Ton cavalier a quitté g1 : tu peux roquer au prochain coup.',
    aussi: { d3: 'Tu ouvres la route à ton fou de c1. Ton cavalier g1 sortira ensuite.' },
  }),
  s('g6', 4, {
    avant: `${G6} Nf3 d5`, idee: ['cxd5'],
    contexte: 'Leur pion va en d5. Que fais-tu ?',
    pourquoi: 'Tu prends. Leur cavalier reprendra en d5, et ton cavalier c3 l’attaquera.',
    erreurs: { 'O-O': 'Leur pion avance encore, en d4, et chasse ton cavalier c3. Prends d5 d’abord.' },
  }),
  s('g6', 5, {
    avant: `${G6} Nf3 d6 O-O e5`, idee: ['d3', 'Rb1'],
    contexte: 'Leur pion e5 peut avancer contre ton cavalier f3. Que joues-tu ?',
    pourquoi: 'Ton pion garde e4 et ouvre la route à ton fou de c1.',
    aussi: { Rb1: 'Ta tour se place derrière ton pion b, qui ira en b4. Le pion d3 suivra.' },
    fleches: ['d3e4'],
  }),
  s('g6', 6, {
    avant: `${G6} Nf3 d6 O-O e5 d3 Nc6`, idee: ['Rb1'],
    contexte: 'Les rois sont à l’abri, et le centre est calme. Comment préparer b4 ?',
    pourquoi: 'Ta tour se place derrière ton pion b. Il ira en b4, puis en b5 contre leur cavalier.',
    fleches: ['b2b4'],
  }),
  s('g6', 7, {
    avant: `${G6TOUR} a5`, idee: ['a3'],
    contexte: 'Leur pion a5 surveille b4. Que fais-tu ?',
    pourquoi: 'Ton pion a soutient b4, comme ta tour. Ton pion b pourra avancer au prochain coup.',
    fleches: ['a3b4', 'b1b2'],
  }),
  s('g6', 8, {
    avant: `${G6TOUR} h6`, idee: ['b4'],
    contexte: 'Leur cavalier c6 surveille b4. Peux-tu y aller quand même ?',
    pourquoi: 'Oui : ta tour garde ce pion. Il ira ensuite en b5 chasser leur cavalier.',
    fleches: ['b1b4', 'b4b5'],
  }),
  s('g6', 9, {
    avant: `${G6B4} a6`, idee: ['a4', 'a3'],
    contexte: 'Leur pion a6 surveille b5. Comment aider ton pion b ?',
    pourquoi: 'Ton pion a soutient b5. Ton pion b pourra avancer.',
    aussi: { a3: 'Tu gardes b4 une fois de plus. C’est solide, mais ton pion a n’aide pas encore b5.' },
    fleches: ['a4b5'],
  }),
  s('g6', 10, {
    avant: `${G6B4} Be6`, idee: ['b5'],
    contexte: 'Leur cavalier c6 bouche ta grande diagonale. Que joues-tu ?',
    pourquoi: 'Ton pion chasse leur cavalier. Il faudra ensuite écarter ton cavalier f3.',
    fleches: ['b5c6'],
  }),
  s('g6', 11, {
    avant: `${G6B4} Be6 b5 Ne7`, idee: ['Nd2', 'a4', 'Qc2'],
    contexte: 'Leur cavalier a quitté c6. Qu’est-ce qui bouche encore la vue de ton fou g2 ?',
    pourquoi: 'C’était ton cavalier f3. Maintenant, ton fou attaque b7, et ton cavalier garde c4.',
    aussi: {
      a4: 'Tu soutiens b5. C’est bon aussi, mais ton cavalier f3 bouche encore la vue de ton fou.',
      Qc2: 'Ta dame sort. C’est bon aussi, mais ton cavalier f3 bouche encore la vue de ton fou.',
    },
    fleches: ['g2b7', 'd2c4'],
  }),
  s('g6', 12, {
    avant: `${G6B4} Be6 b5 Na5`, idee: ['Qa4'],
    contexte: 'Leur cavalier s’est sauvé au bord, en a5. Que fais-tu ?',
    pourquoi: 'Ta dame attaque ce cavalier, qui n’a aucune case sûre. Un cavalier au bord est souvent en danger.',
    fleches: ['a4a5'],
  }),
  // Il répond d5 tout de suite
  s('d5', 1, {
    avant: 'c4 d5', idee: ['cxd5'],
    contexte: 'Leur pion attaque le tien dès le premier coup. Que fais-tu ?',
    pourquoi: 'Tu prends. Si leur dame reprend, ton cavalier l’attaquera au prochain coup.',
    erreurs: { g3: 'Leur pion avance en d4 et prend de la place. Prends d5 d’abord.' },
  }),
  s('d5', 2, {
    avant: `${D5} Qxd5`, idee: ['Nc3', 'Nf3'],
    contexte: 'Leur dame est déjà au milieu. Comment en profiter ?',
    pourquoi: 'Ton cavalier sort en attaquant leur dame : elle doit bouger encore.',
    aussi: { Nf3: 'Ton cavalier sort, mais il n’attaque pas leur dame. En c3, l’autre cavalier la chasserait.' },
    fleches: ['c3d5'],
  }),
  s('d5', 3, {
    avant: `${DAME} Qa5`, idee: ['Nf3', 'd4'],
    contexte: 'Leur dame s’est sauvée en a5. Que fais-tu ?',
    pourquoi: 'Tes deux cavaliers sont sortis, et les Noirs n’ont que leur dame dehors.',
    aussi: { d4: 'Tu prends le centre tout de suite. Ton cavalier g1 sortira ensuite.' },
    fleches: ['f3d4', 'f3e5'],
  }),
  s('d5', 4, {
    avant: `${DAME} Qd8`, idee: ['Nf3', 'e4', 'd4'],
    contexte: 'Leur dame est rentrée chez elle. Comment utilises-tu le temps gagné ?',
    pourquoi: 'Tu sors une deuxième pièce. Les Noirs n’en ont encore aucune dehors.',
    aussi: {
      e4: 'Tu prends le centre avec ton pion e. Ton cavalier c3 le garde.',
      d4: 'Tu prends le centre avec ton pion d. Ta dame le garde.',
    },
  }),
  s('d5', 5, {
    avant: `${DAME} Qa5 Nf3 Nf6`, idee: ['d4'],
    contexte: 'Les Noirs n’ont plus de pion d. Que fais-tu ?',
    pourquoi: 'Ton pion prend le centre, et ton fou de c1 peut sortir.',
    fleches: ['f3d4'],
  }),
  s('d5', 6, {
    avant: `${DAME} Qd8 Nf3 Nf6`, idee: ['d4', 'e4'],
    contexte: 'Aucun pion n’est au centre. Que fais-tu ?',
    pourquoi: 'Ton pion d prend sa place. Bientôt, ton pion e viendra à côté de lui.',
    aussi: { e4: 'Ton pion e prend sa place. Bientôt, ton pion d viendra à côté de lui.' },
  }),
  s('d5', 7, {
    avant: `${DAME} Qd8 Nf3 Nf6 d4 e6`, idee: ['e4'],
    contexte: 'Leur pion e6 enferme leur fou de c8. Que fais-tu ?',
    pourquoi: 'Tes deux pions sont côte à côte au centre, et ton cavalier c3 garde e4.',
    fleches: ['c3e4'],
  }),
  s('d5', 8, {
    avant: `${D5} Nf6`, idee: ['Nf3', 'd4'],
    contexte: 'Leur cavalier attaque d5. Faut-il s’accrocher à ce pion ?',
    pourquoi: 'Non. Sors une pièce. Si leur cavalier prend d5, ton pion e ira en e4 le chasser.',
    aussi: { d4: 'Tu prends de la place au centre. Ton cavalier ira en f3 ensuite.' },
  }),
  s('d5', 9, {
    avant: `${D5} Nf6 Nf3 Nxd5`, idee: ['e4', 'd4'],
    contexte: 'Leur cavalier est arrivé en d5. Que fais-tu ?',
    pourquoi: 'Ton pion attaque leur cavalier, qui doit repartir. Et tu prends le centre.',
    aussi: { d4: 'Tu prends le centre. Ton pion e pourra chasser leur cavalier ensuite, en e4.' },
    fleches: ['e4d5'],
  }),
  s('d5', 10, {
    avant: `${D5} Nf6 Nf3 Nxd5 e4 Nf6`, idee: ['Nc3'],
    contexte: 'Leur cavalier recule en f6 et attaque e4. Que fais-tu ?',
    pourquoi: 'Ton cavalier sort et garde e4 en même temps.',
    erreurs: { e5: 'Leur cavalier revient en d5, et ton pion ne le chasse plus. Garde e4 plutôt.' },
    fleches: ['c3e4'],
  }),
];
