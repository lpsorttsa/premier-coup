import type { Situation } from '../types.ts';

const F4 = 'e4 e5 f4';
const G = `${F4} exf4 Nf3`;
const G5 = `${G} g5 d4`;
const ROQUE = `${G5} h6 Bc4 g4 O-O`;
const COLONNE = `${ROQUE} gxf3 Qxf3`;
const MANGE = `${COLONNE} Nc6 Bxf4 Nxd4`;
const CHASSE = `${MANGE} Bxf7+ Kxf7 Qh5+`;
const H4 = `${G5} Bg7 h4`;
const TOURS = `${H4} h6 hxg5 hxg5 Rxh8 Bxh8`;
const D6 = `${G} d6 d4`;
const E5 = `${G} Nf6 e5`;
const FC5 = `${F4} Bc5 Nf3`;
const CC6 = `${F4} Nc6 Nf3`;
const D5 = `${F4} d5 exd5`;

const s = (station: string, n: number, x: Omit<Situation, 'id' | 'station'>): Situation => ({ id: `kings-gambit-${station}-${String(n).padStart(2, '0')}`, station, ...x });

export const SITUATIONS: Situation[] = [
  // Les premiers coups
  s('bases', 1, {
    avant: '', idee: ['e4'],
    contexte: 'La partie commence. Quel coup joues-tu pour aller vers le King’s Gambit ?',
    pourquoi: 'Ton pion prend le centre. Et il ouvre la route à ton fou de f1, qui ira viser f7.',
    fleches: ['f1c4'],
  }),
  s('bases', 2, {
    avant: 'e4 e5', idee: ['f4'], signature: true,
    contexte: 'Les Noirs répondent e5. Quel est le coup du King’s Gambit ?',
    pourquoi: 'C’est un pari : tu donnes un pion, et ton roi se découvre un peu. Si les Noirs se défendent bien, ils sont un peu mieux. En échange, tu veux la colonne f pour ta tour.',
    fleches: ['f4e5'],
  }),
  s('bases', 3, {
    avant: `${F4} exf4`, idee: ['Nf3', 'Bc4'],
    contexte: 'Ils ont pris ton pion f. Leur dame regarde h4. Que joues-tu ?',
    pourquoi: 'Ton cavalier garde h4 : leur dame ne peut plus y donner échec. Il sort, et ton roque approche.',
    aussi: { Bc4: 'Ton fou vise f7. Mais leur dame peut donner échec en h4, et ton roi ira en f1.' },
    erreurs: { d4: 'Leur dame donne échec en h4, et ton roi sort de chez lui. Garde h4 d’abord.' },
    fleches: ['f3h4'],
  }),
  s('bases', 4, {
    avant: `${F4} Qh4+`, idee: ['g3'],
    contexte: 'Leur dame donne échec tout de suite. Avec quoi réponds-tu ?',
    pourquoi: 'Ton pion bloque l’échec et attaque leur dame. Elle doit repartir, et tu as gagné du temps.',
    fleches: ['g3h4'],
  }),
  // Roque quand même
  s('bases', 5, {
    avant: `${G} g5`, idee: ['d4', 'Nc3', 'h4'],
    contexte: 'Leur pion g5 garde f4. Comment ajouter un attaquant sur f4 ?',
    pourquoi: 'Ton pion prend le centre, et la route de ton fou de c1 s’ouvre jusqu’à f4.',
    aussi: {
      Nc3: 'Tu sors une pièce, et c’est bon aussi. Mais ton fou de c1 reste enfermé pour l’instant.',
      h4: 'Tu attaques g5 tout de suite. Si leur pion va en g4, ton cavalier saute en e5.',
    },
    fleches: ['c1f4'],
  }),
  s('bases', 6, {
    avant: `${G5} h6 Bc4 Bg7`, idee: ['h4', 'Nc3'],
    contexte: 'Ton fou vise f7. Ils préfèrent soutenir leurs pions. Lequel attaques-tu ?',
    pourquoi: 'Ton pion h attaque g5, le seul gardien de f4. Et ta tour de h1 attend derrière.',
    aussi: { Nc3: 'Tu sors une pièce et tu gardes e4. Le pion h4 pourra venir ensuite.' },
    fleches: ['h4g5'],
  }),
  s('bases', 7, {
    avant: `${G5} h6 Bc4 g4`, idee: ['O-O'],
    contexte: 'Leur pion attaque ton cavalier. Faut-il le sauver ?',
    pourquoi: 'Non ! S’ils le prennent, ta dame reprend, avec ta tour derrière elle sur la colonne f.',
    erreurs: { Ng1: 'Ton cavalier rentre chez lui, et ton attaque s’arrête. Offre-le, et roque.' },
    fleches: ['f1f3'],
  }),
  s('bases', 8, {
    avant: `${G5} g4`, idee: ['Ne5'],
    contexte: 'Leur pion attaque déjà ton cavalier, et ton fou de f1 n’est pas sorti. Que joues-tu ?',
    pourquoi: 'Ton cavalier s’installe au centre, gardé par ton pion d4. Avec ta dame, il attaque g4.',
    erreurs: { Ng1: 'Ton cavalier rentre chez lui, et leur dame donne quand même échec en h4.' },
    fleches: ['e5g4', 'd4e5'],
  }),
  s('bases', 9, {
    avant: `${G5} g4 Ne5 Qh4+`, idee: ['g3'],
    contexte: 'Ton cavalier ne garde plus h4, et leur dame en profite. Comment répondre à l’échec ?',
    pourquoi: 'Ton pion bloque l’échec et attaque leur dame. S’ils le prennent, ta dame prendra g4.',
    erreurs: { Ke2: 'Ton roi bouche la route de ta dame et de ton fou. Bloque avec ton pion g.' },
    fleches: ['g3h4'],
  }),
  s('bases', 10, {
    avant: `${G5} g4 Ne5 Qh4+ g3 fxg3`, idee: ['Qxg4'],
    contexte: 'Leur pion est arrivé en g3. Faut-il le reprendre tout de suite ?',
    pourquoi: 'Non : ta dame prend g4 et attaque la leur. Une fois les dames échangées, ton roi est tranquille.',
    erreurs: { hxg3: 'Ton pion h s’en va, et leur dame prend ta tour en h1.' },
    fleches: ['g4h4'],
  }),
  // La colonne f s'ouvre
  s('bases', 11, {
    avant: `${ROQUE} gxf3`, idee: ['Qxf3'],
    contexte: 'Ils ont pris ton cavalier. Avec quoi reprends-tu ?',
    pourquoi: 'Ta dame et ta tour sont ensemble sur la colonne f. Il reste un pion à enlever, en f4, puis f7 à viser.',
    fleches: ['f3f4'],
  }),
  s('bases', 12, {
    avant: `${COLONNE} Nc6`, idee: ['Bxf4'],
    contexte: 'Leur cavalier attaque ton pion d4. Que fais-tu ?',
    pourquoi: 'Laisse d4, et attaque. Ton fou entre en jeu, et il est prêt à s’écarter de la colonne f.',
    fleches: ['c4f7'],
  }),
  s('bases', 13, {
    avant: `${COLONNE} d6`, idee: ['Bxf4'],
    contexte: 'Leur pion f4 bouche la colonne f. Avec quelle pièce le prends-tu ?',
    pourquoi: 'Ton fou de c1 entre dans l’attaque. Tes deux fous, ta dame et ta tour jouent ensemble.',
    erreurs: { Qxf4: 'C’est bon aussi, mais ton fou de c1 reste chez lui. Prends avec lui : une pièce de plus attaque.' },
    fleches: ['c4f7'],
  }),
  s('bases', 14, {
    avant: `${COLONNE} Bg7`, idee: ['Bxf4'],
    contexte: 'Leur fou vise ton pion d4. Faut-il le garder ?',
    pourquoi: 'Non. Prends f4 avec ton fou. S’ils prennent d4 avec échec, ton roi va dans le coin.',
    fleches: ['f4c7', 'c4f7'],
  }),
  s('bases', 15, {
    avant: `${COLONNE} d5`, idee: ['exd5'],
    contexte: 'Leur pion attaque ton fou et ton pion e4. Que prends-tu ?',
    pourquoi: 'Ton pion e prend d5 : ton fou n’est plus attaqué, et la colonne e s’ouvre aussi vers leur roi.',
  }),
  // L'attaque
  s('attaque', 1, {
    avant: MANGE, idee: ['Bxf7+'],
    contexte: 'Leur cavalier a mangé d4 et attaque ta dame. Peux-tu faire mieux que la sauver ?',
    pourquoi: 'Échec ! Ils n’ont pas le temps de prendre ta dame. Si leur roi prend ton fou, il sort à découvert.',
    fleches: ['f7e8'],
  }),
  s('attaque', 2, {
    avant: `${MANGE} Bxf7+ Kxf7`, idee: ['Qh5+'],
    contexte: 'Leur roi a pris ton fou, et ta dame est toujours attaquée. Comment la sauver sans laisser leur roi respirer ?',
    pourquoi: 'Ta dame échappe au cavalier en donnant échec. Leur roi n’a aucune bonne case.',
    fleches: ['h5f7'],
  }),
  s('attaque', 3, {
    avant: `${CHASSE} Ke6`, idee: ['Qd5+'],
    contexte: 'Leur roi est sorti jusqu’en e6. Donne l’échec le plus fort.',
    pourquoi: 'Ton pion e4 garde ta dame : le roi ne peut pas la prendre. Il doit repartir, et ton attaque continue avec échec.',
    fleches: ['d5e6', 'e4d5'],
  }),
  s('attaque', 4, {
    avant: `${CHASSE} Ke6 Qd5+ Ke7`, idee: ['Bd6+'],
    contexte: 'Ta dame veut aller en f7. Quelle pièce empêche ta tour de la garder ?',
    pourquoi: 'C’était ton fou de f4. Il s’écarte avec échec, et la colonne f est ouverte : Df7 sera mat.',
    fleches: ['d6e7', 'f1f7'],
  }),
  s('attaque', 5, {
    avant: `${CHASSE} Ke6 Qd5+ Ke7 Bd6+ cxd6`, idee: ['Qf7#'],
    contexte: 'Ils ont pris ton fou. La colonne f est ouverte. Mat en un coup.',
    pourquoi: 'Échec et mat. Ta tour de f1 garde ta dame, et leurs propres pièces bloquent leur roi.',
    fleches: ['f1f7'],
  }),
  s('attaque', 6, {
    avant: `${CHASSE} Ke6 Qd5+ Ke7 Bd6+ Ke8`, idee: ['Qf7#', 'Rxf8#', 'Qh5#'],
    contexte: 'Leur roi a reculé au lieu de prendre ton fou. Mat en un coup.',
    pourquoi: 'Échec et mat. Ta tour garde f7, et ton fou de d6 garde e7.',
    aussi: {
      'Rxf8#': 'Échec et mat aussi ! Ton fou de d6 garde ta tour en f8, et ta dame garde f7.',
      'Qh5#': 'Échec et mat aussi ! Ta tour garde f7, et ton fou de d6 garde e7.',
    },
    fleches: ['f1f7', 'd6e7'],
  }),
  s('attaque', 7, {
    avant: `${CHASSE} Ke6 Qd5+ Kf6`, idee: ['Bg3+'],
    contexte: 'Leur roi est en f6, ton fou en f4 et ta tour en f1. Que fais-tu ?',
    pourquoi: 'Ton fou s’écarte, et c’est ta tour qui donne échec. Le mat arrive en quelques coups.',
    fleches: ['f1f6'],
  }),
  s('attaque', 8, {
    avant: `${CHASSE} Kg7`, idee: ['Be5+'],
    contexte: 'Leur roi s’est caché en g7. Quelle grande diagonale mène jusqu’à lui ?',
    pourquoi: 'Ton fou donne échec, et ta tour voit maintenant toute la colonne f. S’ils bloquent en f6, tu prends.',
    fleches: ['e5g7', 'f1f6'],
  }),
  s('attaque', 9, {
    avant: `${CHASSE} Kg7 Be5+ Nf6`, idee: ['Bxf6+', 'Rxf6'],
    contexte: 'Leur cavalier bloque en f6. Compte tes attaquants sur cette case.',
    pourquoi: 'Ton fou prend avec échec. Si leur dame reprend, ta tour la prend.',
    aussi: { Rxf6: 'Ta tour prend. Si leur dame reprend, ton fou la prend, avec échec.' },
    fleches: ['f6g7', 'f1f6'],
  }),
  s('attaque', 10, {
    avant: `${COLONNE} d6 Bxf4 Nc6`, idee: ['Bxf7+'],
    contexte: 'Leur cavalier vise d4. Leur roi est encore au centre. Où frappes-tu ?',
    pourquoi: 'Si leur roi prend ton fou, il arrive sur la colonne f, et ton autre fou s’écartera avec échec.',
    fleches: ['f7e8'],
  }),
  s('attaque', 11, {
    avant: `${COLONNE} Bg7 Bxf4 d6`, idee: ['Bxf7+'],
    contexte: 'Leur roi est encore en e8, et presque rien ne le protège. Où frappes-tu ?',
    pourquoi: 'Encore en f7 ! Si leur roi prend ton fou, ta dame donne échec en h5, et il n’a plus d’abri.',
    fleches: ['f7e8'],
  }),
  s('attaque', 12, {
    avant: `${CHASSE} Ke6 Qd5+ Kf6 Bg3+ Kg7`, idee: ['Qf7#'],
    contexte: 'Leur roi a fui en g7. La colonne f est ouverte. Mat en un coup.',
    pourquoi: 'Échec et mat. C’est toujours la même image : ta dame en f7, gardée par ta tour de f1.',
    fleches: ['f1f7'],
  }),
  // Il garde son pion
  s('g5', 1, {
    avant: `${G5} Bg7`, idee: ['h4', 'Nc3', 'Bc4'],
    contexte: 'Leur pion g5 garde f4. Comment attaquer ce gardien ?',
    pourquoi: 'Ton pion h attaque g5. Si g5 tombe, f4 n’a plus de gardien.',
    aussi: {
      Nc3: 'Tu sors une pièce et tu gardes e4. Tu pourras attaquer g5 au prochain coup.',
      Bc4: 'Ton fou vise f7. C’est bon aussi, mais leur pion g5 garde encore f4.',
    },
    fleches: ['h4g5'],
  }),
  s('g5', 2, {
    avant: `${H4} h6`, idee: ['hxg5', 'Nc3', 'Bc4'],
    contexte: 'Ils ont soutenu g5 avec leur pion h. Que peux-tu ouvrir ?',
    pourquoi: 'Tu échanges les pions, et la colonne h s’ouvre pour ta tour.',
    aussi: {
      Nc3: 'Tu sors une pièce d’abord. Tu pourras prendre g5 plus tard.',
      Bc4: 'Ton fou sort et vise f7. Tu pourras prendre g5 plus tard.',
    },
    fleches: ['h1h6'],
  }),
  s('g5', 3, {
    avant: `${H4} h6 hxg5 hxg5`, idee: ['Rxh8'],
    contexte: 'La colonne h est ouverte. Regarde ta tour et la leur.',
    pourquoi: 'Tu prends leur tour. Leur fou reprend, et il est maintenant loin, dans le coin.',
  }),
  s('g5', 4, {
    avant: TOURS, idee: ['g3', 'Nc3'],
    contexte: 'Les tours sont échangées. Leur pion f4 est gardé par g5. Comment l’attaquer encore ?',
    pourquoi: 'Ton pion g attaque f4, et ton cavalier attaque g5.',
    aussi: { Nc3: 'Tu sors une pièce et tu gardes e4. Le pion g3 pourra suivre.' },
    fleches: ['g3f4', 'f3g5'],
  }),
  s('g5', 5, {
    avant: `${TOURS} g3 fxg3`, idee: ['Nxg5', 'Bxg5'],
    contexte: 'Ils ont pris g3. Que prends-tu à ton tour ?',
    pourquoi: 'Ton cavalier prend g5, gardé par ton fou de c1. Il vise f7, et ta dame peut sortir vers h5.',
    aussi: { Bxg5: 'Ton fou prend g5 et attaque leur dame.' },
    fleches: ['g5f7', 'd1h5'],
  }),
  s('g5', 6, {
    avant: `${TOURS} g3 g4`, idee: ['Nh2'],
    contexte: 'Leur pion attaque ton cavalier. Comment attaquer ce pion à ton tour ?',
    pourquoi: 'En h2, ton cavalier attaque g4, et ta dame aussi. Ce pion est en danger.',
    erreurs: { Ne5: 'Leur pion viendra en d6 le chasser encore. En h2, ton cavalier attaque g4 sans être dérangé.' },
    fleches: ['h2g4', 'd1g4'],
  }),
  s('g5', 7, {
    avant: `${H4} g4`, idee: ['Ne5'],
    contexte: 'Au lieu de soutenir g5, ils l’avancent contre ton cavalier. Que fais-tu ?',
    pourquoi: 'En e5, ton cavalier attaque g4, avec l’aide de ta dame. Leur pion est allé trop loin.',
    erreurs: { Ng5: 'Leur pion h avance d’une case et attaque ton cavalier, qui n’a plus de bonne case.' },
    fleches: ['e5g4', 'd1g4'],
  }),
  s('g5', 8, {
    avant: `${H4} g4 Ne5 d6`, idee: ['Nxg4'],
    contexte: 'Leur pion d6 attaque ton cavalier. Que peux-tu prendre ?',
    pourquoi: 'Ton cavalier prend g4, et tu as regagné ton pion. Il reste f4, que ton fou de c1 attaque.',
    fleches: ['c1f4'],
  }),
  s('g5', 9, {
    avant: `${H4} g4 Ne5 Bxe5`, idee: ['dxe5'],
    contexte: 'Leur fou a pris ton cavalier en e5. Que fais-tu ?',
    pourquoi: 'Tu reprends. Ta dame attaque g4, ton fou de c1 attaque f4, et ils n’ont plus leur fou de g7.',
    fleches: ['d1g4', 'c1f4'],
  }),
  s('g5', 10, {
    avant: `${G5} d6`, idee: ['Nc3', 'g3', 'h4'],
    contexte: 'Leur pion d6 empêche ton cavalier d’aller en e5. Quelle pièce sors-tu ?',
    pourquoi: 'Ton cavalier garde e4 et vise d5. S’ils jouent g4, ton fou prend f4 : tu donnes ton cavalier pour attaquer.',
    aussi: {
      g3: 'Tu attaques f4 tout de suite avec ton pion g.',
      h4: 'Tu attaques g5. Mais si leur pion va en g4, ton cavalier devra rentrer en g1.',
    },
    fleches: ['c3e4', 'c3d5'],
  }),
  s('g5', 11, {
    avant: `${G5} Nc6`, idee: ['d5'],
    contexte: 'Leur cavalier sort en c6 et regarde d4. Comment gagner du temps ?',
    pourquoi: 'Ton pion attaque ce cavalier. S’ils jouent g4 en réponse, prends leur cavalier.',
    fleches: ['d5c6'],
  }),
  // Il laisse f4
  s('d6', 1, {
    avant: `${G} d6`, idee: ['d4', 'Bc4', 'Nc3'],
    contexte: 'Ils n’ont pas encore gardé f4. Comment ouvrir la route à ton fou de c1 ?',
    pourquoi: 'Ton pion prend le centre, et ton fou de c1 vise maintenant f4.',
    aussi: {
      Bc4: 'Ton fou vise f7, et tu pourras bientôt roquer. Le pion d4 viendra ensuite.',
      Nc3: 'Ton cavalier sort et garde e4. Le pion d4 viendra ensuite.',
    },
    fleches: ['c1f4'],
  }),
  s('d6', 2, {
    avant: `${D6} Be7`, idee: ['Bxf4'],
    contexte: 'Leur fou est sorti en e7. Qui garde leur pion f4 ?',
    pourquoi: 'Personne. Tu reprends ton pion en sortant une pièce, et tu as le centre.',
  }),
  s('d6', 3, {
    avant: `${D6} Be7 Bxf4 Nf6`, idee: ['Nc3'],
    contexte: 'Leur cavalier attaque ton pion e4. Comment le garder en sortant une pièce ?',
    pourquoi: 'Ton cavalier sort et garde e4. Tes deux pions restent côte à côte au centre.',
    fleches: ['c3e4'],
  }),
  s('d6', 4, {
    avant: `${D6} Be7 Bxf4 Nf6 Nc3 O-O`, idee: ['Bd3', 'Be2', 'Qd2'],
    contexte: 'Leur roi a roqué. Le tien est encore au centre. Que prépares-tu ?',
    pourquoi: 'Ton dernier fou sort et garde e4. Tu peux roquer au prochain coup.',
    aussi: {
      Be2: 'Ton dernier fou sort, et tu peux roquer au prochain coup.',
      Qd2: 'Ta dame libère d1. Tu pourras roquer du côté de la dame.',
    },
    fleches: ['d3e4'],
  }),
  s('d6', 5, {
    avant: `${D6} Bg4`, idee: ['Bxf4'],
    contexte: 'Leur fou cloue ton cavalier devant ta dame. Est-ce grave ?',
    pourquoi: 'Non. Tu reprends ton pion f4 tranquillement. S’ils prennent ton cavalier, ta dame reprend.',
  }),
  s('d6', 6, {
    avant: `${D6} Bg4 Bxf4 Bxf3`, idee: ['Qxf3'],
    contexte: 'Leur fou a pris ton cavalier. Avec quoi reprends-tu ?',
    pourquoi: 'Ta dame reprend et sort sur la colonne f. Tes pions g et h restent à leur place.',
    erreurs: { gxf3: 'Tes pions se défont, et ta dame reste chez elle. Reprends plutôt avec elle.' },
  }),
  s('d6', 7, {
    avant: `${D6} Bg4 Bxf4 Bxf3 Qxf3 Qf6`, idee: ['e5'],
    contexte: 'Leur dame vise ton fou f4 et ton pion d4. Peux-tu l’attaquer ?',
    pourquoi: 'Ton pion attaque leur dame et ouvre la diagonale de la tienne. S’ils prennent e5, ta dame prend b7.',
    fleches: ['e5f6', 'f3b7'],
  }),
  s('d6', 8, {
    avant: `${G} Nf6`, idee: ['e5', 'Nc3'],
    contexte: 'Leur cavalier attaque ton pion e4. Que fais-tu ?',
    pourquoi: 'Ton pion avance et attaque leur cavalier, qui doit bouger une deuxième fois.',
    aussi: { Nc3: 'Ton cavalier garde e4. C’est solide, mais leur cavalier reste bien placé.' },
    fleches: ['e5f6'],
  }),
  s('d6', 9, {
    avant: `${E5} Nh5`, idee: ['Be2', 'd4'],
    contexte: 'Leur cavalier est allé au bord pour garder f4. Quelle pièce te rapproche du roque ?',
    pourquoi: 'Ton fou sort, et tu peux roquer. Si ton cavalier s’en va de f3, ton fou attaquera h5.',
    aussi: { d4: 'Ton pion garde e5, et ton fou de c1 vise f4.' },
  }),
  s('d6', 10, {
    avant: `${E5} Ng8`, idee: ['d4'],
    contexte: 'Leur cavalier est rentré chez lui. Profite du temps gagné.',
    pourquoi: 'Ton pion garde e5, et ton fou de c1 vise f4. Tu as tout le centre.',
    fleches: ['d4e5', 'c1f4'],
  }),
  s('d6', 11, {
    avant: `${E5} Ng4`, idee: ['h3'],
    contexte: 'Leur cavalier s’est avancé en g4. Comment le chasser encore ?',
    pourquoi: 'Ton pion l’attaque. Il doit fuir au bord, en h6, et tu pourras jouer d4.',
    fleches: ['h3g4'],
  }),
  s('d6', 12, {
    avant: `${G} Nc6`, idee: ['d4'],
    contexte: 'Ils sortent un cavalier et laissent f4 sans gardien. Comment en profiter ?',
    pourquoi: 'Ton pion prend le centre, et ton fou de c1 vise f4. S’ils jouent g5, ton pion d ira chasser leur cavalier.',
    fleches: ['c1f4'],
  }),
  s('d6', 13, {
    avant: `${G} d5`, idee: ['exd5'],
    contexte: 'Ils ont pris f4, puis ils attaquent e4. Que prends-tu ?',
    pourquoi: 'Tu prends d5, et vous avez de nouveau le même nombre de pions. Si leur dame reprend, Cc3 l’attaquera.',
    fleches: ['b1c3'],
  }),
  // Il refuse avec Fc5
  s('fc5', 1, {
    avant: `${F4} Bc5`, idee: ['Nf3', 'Nc3'],
    contexte: 'Leur fou sort au lieu de prendre f4. Ton pion peut prendre e5. Est-ce une bonne idée ?',
    pourquoi: 'Non, pas encore : leur dame viendrait en h4. Ton cavalier garde cette case et attaque e5.',
    aussi: { Nc3: 'Tu sors un cavalier, et c’est bon aussi. Mais h4 n’est pas encore gardée.' },
    erreurs: { fxe5: 'Leur dame donne échec en h4, puis elle prend e4. Le cavalier en f3 d’abord.' },
    fleches: ['f3h4', 'f3e5'],
  }),
  s('fc5', 2, {
    avant: `${FC5} d6`, idee: ['c3', 'Nc3', 'Bc4'],
    contexte: 'Leur fou regarde g1 : tu ne peux pas roquer. Comment préparer d4 pour le chasser ?',
    pourquoi: 'Ton pion c soutient d4. S’ils prennent en d4, ton pion c reprendra.',
    aussi: {
      Nc3: 'Ton cavalier sort et garde e4. Mais ton pion c ne pourra plus soutenir d4.',
      Bc4: 'Ton fou vise f7. Mais tu ne peux pas encore roquer, à cause de leur fou.',
    },
    fleches: ['c3d4'],
  }),
  s('fc5', 3, {
    avant: `${FC5} d6 c3 Nf6`, idee: ['d4', 'fxe5'],
    contexte: 'Leur cavalier attaque e4. As-tu un coup qui attaque plus fort ?',
    pourquoi: 'Ton pion attaque leur fou et leur pion e5 en même temps.',
    aussi: { fxe5: 'Maintenant, c’est bon : ton cavalier garde h4. S’ils reprennent, il peut prendre e5.' },
    fleches: ['d4c5', 'd4e5'],
  }),
  s('fc5', 4, {
    avant: `${FC5} d6 c3 Nf6 d4 exd4`, idee: ['cxd4'],
    contexte: 'Ils ont pris en d4. Avec quoi reprends-tu ?',
    pourquoi: 'Avec ton pion c : tu as deux pions au centre, et leur fou est encore attaqué.',
    fleches: ['d4c5'],
  }),
  s('fc5', 5, {
    avant: `${FC5} d6 c3 Nf6 d4 exd4 cxd4 Bb4+`, idee: ['Bd2'],
    contexte: 'Leur fou se sauve en donnant échec. Comment bloquer ?',
    pourquoi: 'Ton fou bloque et attaque le leur. S’ils échangent, ton cavalier reprend et garde e4.',
    fleches: ['d2b4'],
  }),
  s('fc5', 6, {
    avant: `${FC5} d6 c3 Nf6 d4 exd4 cxd4 Bb6`, idee: ['Nc3', 'e5'],
    contexte: 'Leur fou a reculé. Leur cavalier attaque encore e4. Que joues-tu ?',
    pourquoi: 'Ton cavalier garde e4, et ton grand centre tient bon.',
    aussi: { e5: 'Ton pion attaque leur cavalier. C’est bon aussi, mais Cc3 garde ton centre plus solide.' },
    fleches: ['c3e4'],
  }),
  s('fc5', 7, {
    avant: `${FC5} exf4`, idee: ['d4'],
    contexte: 'Ils prennent f4 un coup plus tard. Leur fou est en c5. Quel coup l’attaque ?',
    pourquoi: 'Ton pion chasse leur fou et prend le centre. Et ton fou de c1 vise f4.',
    fleches: ['d4c5', 'c1f4'],
  }),
  s('fc5', 8, {
    avant: `${FC5} Nf6`, idee: ['fxe5'],
    contexte: 'Ils attaquent e4 et oublient e5. Leur dame peut-elle encore venir en h4 ?',
    pourquoi: 'Non : leur cavalier lui bouche la route, et le tien garde h4. Tu prends e5, et ton pion attaque leur cavalier.',
    fleches: ['e5f6', 'f3h4'],
  }),
  s('fc5', 9, {
    avant: `${FC5} Nc6`, idee: ['Nxe5', 'fxe5'],
    contexte: 'Leur cavalier garde e5. Et si tu prenais quand même ?',
    pourquoi: 'Si leur cavalier reprend, ton pion ira en d4 attaquer deux pièces. Tu regagnes la tienne.',
    aussi: { fxe5: 'Tu prends un pion. Leur cavalier peut le reprendre, et c’est à peu près égal.' },
    fleches: ['d2d4'],
  }),
  s('fc5', 10, {
    avant: `${FC5} Nc6 Nxe5 Nxe5`, idee: ['d4'],
    contexte: 'Ils ont pris ton cavalier. Un coup attaque deux pièces à la fois. Lequel ?',
    pourquoi: 'Ton pion attaque leur fou et leur cavalier. Ils ne peuvent pas sauver les deux.',
    fleches: ['d4c5', 'd4e5'],
  }),
  s('fc5', 11, {
    avant: `${FC5} d6 c3 Bg4`, idee: ['h3', 'fxe5', 'Bc4', 'Be2'],
    contexte: 'Leur fou cloue ton cavalier devant ta dame. Que lui demandes-tu ?',
    pourquoi: 'Il doit choisir. S’il prend ton cavalier, ta dame reprend et se place bien.',
    aussi: {
      fxe5: 'Tu prends e5. S’ils reprennent, ta dame donne échec en a4, et ton cavalier n’est plus cloué.',
      Bc4: 'Ton fou sort et vise f7. Mais ton cavalier reste cloué.',
      Be2: 'Ton fou se place entre les deux : ton cavalier n’est plus cloué.',
    },
    fleches: ['h3g4'],
  }),
  // Il garde e5
  s('cc6', 1, {
    avant: `${F4} Nc6`, idee: ['Nf3'],
    contexte: 'Leur cavalier garde e5. Quelle pièce sors-tu ?',
    pourquoi: 'Ton cavalier attaque e5 avec ton pion f4. Et il garde h4.',
    fleches: ['f3e5', 'f3h4'],
  }),
  s('cc6', 2, {
    avant: `${CC6} d6`, idee: ['Bc4', 'Nc3', 'd4', 'd3'],
    contexte: 'Ils gardent e5 deux fois. Comment viser plutôt leur point faible ?',
    pourquoi: 'En c4, ton fou vise f7. Et tu pourras roquer, avec ta tour sur la colonne f.',
    aussi: {
      Nc3: 'Ton autre cavalier sort et garde e4. Ton fou pourra venir ensuite.',
      d4: 'Tu attaques e5 encore une fois. Le centre va s’ouvrir.',
      d3: 'Ce pion garde e4, et ton fou de c1 garde maintenant f4.',
    },
    fleches: ['c4f7'],
  }),
  s('cc6', 3, {
    avant: `${CC6} d6 Bc4 Nf6`, idee: ['d3', 'Nc3'],
    contexte: 'Leur cavalier attaque e4. Garde ce pion sans bloquer une pièce.',
    pourquoi: 'Ce pion garde e4, et la route de ton fou de c1 s’ouvre : il garde f4.',
    aussi: { Nc3: 'Ton cavalier garde e4 en sortant. C’est bon aussi.' },
    fleches: ['d3e4', 'c1f4'],
  }),
  s('cc6', 4, {
    avant: `${CC6} d6 Bc4 Nf6 d3 Be7`, idee: ['O-O', 'Nc3', 'fxe5'],
    contexte: 'Ton fou et ton cavalier sont sortis. Que te manque-t-il pour attaquer sur la colonne f ?',
    pourquoi: 'Le roque : ton roi est à l’abri, et ta tour arrive sur la colonne f, prête pour le jour où elle s’ouvrira.',
    aussi: {
      Nc3: 'Tu sors ton deuxième cavalier. Le roque viendra ensuite.',
      fxe5: 'Tu ouvres la colonne f tout de suite. Ta tour y viendra avec le roque.',
    },
  }),
  s('cc6', 5, {
    avant: `${CC6} d6 Bc4 Bg4`, idee: ['h3', 'd3', 'fxe5'],
    contexte: 'Leur fou cloue ton cavalier devant ta dame. Que lui demandes-tu ?',
    pourquoi: 'Il doit choisir : prendre ton cavalier ou reculer. S’il prend, ta dame reprend.',
    aussi: {
      d3: 'Tu gardes e4 et f4. Leur fou reste là, mais ta position est solide.',
      fxe5: 'Tu ouvres la colonne f. Leur cavalier peut reprendre en e5.',
    },
    fleches: ['h3g4'],
  }),
  s('cc6', 6, {
    avant: `${CC6} d6 Bc4 Bg4 h3 Bxf3`, idee: ['Qxf3'],
    contexte: 'Leur fou a pris ton cavalier. Avec quoi reprends-tu ?',
    pourquoi: 'Ta dame sort sur la colonne f. Si leur cavalier saute en d4, elle ira en d3.',
    erreurs: { gxf3: 'Ton roi se découvre : leur dame peut venir en h4 donner échec.' },
  }),
  s('cc6', 7, {
    avant: `${CC6} d6 Bc4 exf4`, idee: ['d4'],
    contexte: 'Ils prennent f4 plus tard. Que fais-tu au centre ?',
    pourquoi: 'Tes deux pions tiennent le centre, et ton fou de c1 vise f4.',
    fleches: ['c1f4'],
  }),
  s('cc6', 8, {
    avant: `${CC6} Nf6`, idee: ['fxe5'],
    contexte: 'Leur deuxième cavalier attaque e4. As-tu mieux que défendre ?',
    pourquoi: 'Tu prends e5, et ton pion attaque ce cavalier. Leur dame ne peut pas venir en h4.',
    fleches: ['e5f6', 'f3h4'],
  }),
  s('cc6', 9, {
    avant: `${CC6} Nf6 fxe5 Nxe4`, idee: ['d3'],
    contexte: 'Leur cavalier a pris e4. Il est seul au milieu. Comment le chasser ?',
    pourquoi: 'Ton pion l’attaque. S’il va en c5, ton pion ira en d4 l’attaquer encore.',
    fleches: ['d3e4'],
  }),
  s('cc6', 10, {
    avant: `${F4} d6`, idee: ['Nc3', 'd3'],
    contexte: 'Ils gardent e5 avec un pion. Leur cavalier viendra bientôt attaquer e4. Que joues-tu ?',
    pourquoi: 'Ton cavalier garde e4. L’autre viendra ensuite en f3 attaquer e5.',
    aussi: { d3: 'Ce pion garde e4, et ton fou de c1 garde maintenant f4.' },
    fleches: ['c3e4', 'g1f3'],
  }),
  s('cc6', 11, {
    avant: `${F4} d6 Nc3 Nf6`, idee: ['Nf3', 'Be2', 'Bb5+', 'd3'],
    contexte: 'Ton pion e4 est gardé. Quelle pièce sors-tu maintenant ?',
    pourquoi: 'Ton deuxième cavalier attaque e5 avec ton pion f4, et il garde h4.',
    aussi: {
      Be2: 'Ton fou sort. Ton cavalier viendra en f3, puis tu pourras roquer.',
      'Bb5+': 'Tu donnes échec. S’ils bloquent avec c6, ton fou devra reculer.',
      d3: 'C’est solide : ce pion garde e4, et ton fou de c1 garde f4.',
    },
    fleches: ['f3e5', 'f4e5'],
  }),
  // Il répond d5
  s('d5', 1, {
    avant: `${F4} d5`, idee: ['exd5'],
    contexte: 'Ils attaquent e4 et te laissent choisir : e5 ou d5. Que prends-tu ?',
    pourquoi: 'Tu prends d5 avec ton pion e. Si leur dame reprend, ton cavalier l’attaquera.',
    erreurs: { fxe5: 'Leur dame donne échec en h4 et vise aussi e4. Prends plutôt d5.' },
    fleches: ['b1c3'],
  }),
  s('d5', 2, {
    avant: `${D5} Qxd5`, idee: ['Nc3'],
    contexte: 'Leur dame est déjà au centre. Comment en profiter ?',
    pourquoi: 'Ton cavalier sort en attaquant leur dame. Elle doit bouger encore.',
    fleches: ['c3d5'],
  }),
  s('d5', 3, {
    avant: `${D5} Qxd5 Nc3 Qe6`, idee: ['fxe5'],
    contexte: 'Leur dame garde e5. Peux-tu prendre ce pion quand même ?',
    pourquoi: 'Oui. Leur dame reprendra avec échec, mais elle devra encore bouger. Toi, tu sortiras tes pièces.',
  }),
  s('d5', 4, {
    avant: `${D5} Qxd5 Nc3 Qe6 fxe5 Qxe5+`, idee: ['Be2', 'Qe2'],
    contexte: 'Leur dame donne échec sur la colonne e. Comment bloquer en sortant une pièce ?',
    pourquoi: 'Ton fou bloque l’échec. Au prochain coup, ton cavalier sortira en f3 et attaquera leur dame.',
    aussi: { Qe2: 'Ta dame bloque et propose un échange. C’est plus calme.' },
    fleches: ['g1f3'],
  }),
  s('d5', 5, {
    avant: `${D5} Qxd5 Nc3 Qd8`, idee: ['fxe5'],
    contexte: 'Leur dame est rentrée. Qui garde leur pion e5 ?',
    pourquoi: 'Personne. Tu gagnes un pion. Si leur dame vient en h4 donner échec, g3 la chasse.',
  }),
  s('d5', 6, {
    avant: `${D5} e4`, idee: ['d3'],
    contexte: 'Leur pion e4 gêne ton cavalier, qui veut sortir en f3. Comment l’attaquer ?',
    pourquoi: 'Ton pion attaque e4. Tu veux ouvrir le centre et sortir tes pièces.',
    fleches: ['d3e4'],
  }),
  s('d5', 7, {
    avant: `${D5} e4 d3 Nf6`, idee: ['dxe4'],
    contexte: 'Ils gardent e4 avec leur cavalier. Que fais-tu au centre ?',
    pourquoi: 'Tu prends e4. Leur cavalier reprendra, et la case f3 sera libre pour le tien.',
    fleches: ['g1f3'],
  }),
  s('d5', 8, {
    avant: `${D5} e4 d3 Nf6 dxe4 Nxe4`, idee: ['Nf3', 'Be3'],
    contexte: 'Leur dame peut venir en h4. Quelle pièce l’en empêche ?',
    pourquoi: 'Ton cavalier garde h4 et sort enfin en f3.',
    aussi: { Be3: 'Ton fou sort et garde la case f2. Mais leur dame peut encore venir en h4.' },
    fleches: ['f3h4'],
  }),
  s('d5', 9, {
    avant: `${D5} e4 d3 Nf6 dxe4 Nxe4 Nf3 Bc5`, idee: ['Qe2'],
    contexte: 'Leur fou et leur cavalier visent f2. Mais leur roi est encore en e8. Que joues-tu ?',
    pourquoi: 'Ta dame garde f2 et cloue leur cavalier devant leur roi.',
    fleches: ['e2e4'],
  }),
  s('d5', 10, {
    avant: `${D5} exf4`, idee: ['Nf3'],
    contexte: 'Ils prennent f4 à leur tour. Quelle case dois-tu garder ?',
    pourquoi: 'La case h4 : ton cavalier empêche leur dame d’y donner échec.',
    erreurs: { d4: 'Leur dame donne échec en h4, et ton roi sort de chez lui. Garde h4 d’abord.' },
    fleches: ['f3h4'],
  }),
  s('d5', 11, {
    avant: `${D5} Nf6`, idee: ['fxe5'],
    contexte: 'Leur cavalier vise d5. Et leur pion e5, qui le garde ?',
    pourquoi: 'Personne. Tu le prends, et ton pion attaque leur cavalier.',
    fleches: ['e5f6'],
  }),
  s('d5', 12, {
    avant: `${D5} Bd6`, idee: ['fxe5'],
    contexte: 'Leur fou garde e5. Que se passe-t-il si tu prends ?',
    pourquoi: 'Leur fou reprend, et ta dame ira en e2 le clouer devant leur roi.',
    fleches: ['d1e2'],
  }),
];
