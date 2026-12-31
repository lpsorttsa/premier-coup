import type { Situation } from '../types.ts';

const FOU = 'd4 Nf6 c4 g6 Nc3 Bg7';
const D6 = `${FOU} e4 d6`;
const CF3 = `${D6} Nf3 O-O`;
const E5 = `${CF3} Be2 e5`;
const PRIS = `${E5} dxe5 dxe5 Qxd8 Rxd8 Nxe5`;
const F5 = `${E5} d5 a5 O-O Ne8 Ne1 f5`;
const G5 = `${F5} f3 f4 b3 g5`;
const G3 = `${G5} a3 h5 b4 g4 bxa5 g3`;
const H3 = `${G3} h3 Qh4 c5 Bxh3`;
const E7 = `${E5} O-O Nc6 d5 Ne7`;
const D7 = `${E7} Ne1 Nd7`;
const F3 = `${D6} f3 O-O`;
const F3C5 = `${F3} Be3 c5`;
const F4 = `${D6} f4 O-O`;
const F4C5 = `${F4} Nf3 c5`;
const CHASSE = `${CF3} Bg5 h6`;
const SANS = 'd4 Nf6 Nf3 g6 Bf4 Bg7 e3';
const SANSC5 = `${SANS} d6 h3 O-O Be2 c5`;

const s = (station: string, n: number, x: Omit<Situation, 'id' | 'station'>): Situation => ({ id: `kings-indian-${station}-${String(n).padStart(2, '0')}`, station, ...x });

export const SITUATIONS: Situation[] = [
  // Les premiers coups
  s('bases', 1, {
    avant: 'd4', idee: ['Nf6'],
    contexte: 'Les Blancs jouent d4. Quelle pièce sort en premier ?',
    pourquoi: 'Ton cavalier surveille e4 et d5. Et la place se libère pour ton roque.',
    fleches: ['f6e4', 'f6d5'],
  }),
  s('bases', 2, {
    avant: 'd4 Nf6 c4', idee: ['g6'],
    contexte: 'Les Blancs prennent de la place. Prépare la sortie de ton fou.',
    pourquoi: 'La case g7 est libre : ton fou va s’y installer.',
    fleches: ['f8g7'],
  }),
  s('bases', 3, {
    avant: 'd4 Nf6 c4 g6 Nc3', idee: ['Bg7'],
    contexte: 'La place de ton fou est prête.',
    pourquoi: 'Ton fou est bien rangé, et il ne reste rien entre ton roi et ta tour.',
  }),
  s('bases', 4, {
    avant: `${FOU} e4`, idee: ['d6', 'O-O'],
    contexte: 'Les Blancs ont trois pions au centre. Que fais-tu ?',
    pourquoi: 'Ton pion garde la case e5 et ouvre la route à ton fou de c8.',
    aussi: { 'O-O': 'Ton roi se met à l’abri tout de suite. Le pion d6 viendra juste après.' },
    fleches: ['d6e5'],
  }),
  s('bases', 5, {
    avant: 'd4 Nf6 c4 g6 Nf3 Bg7 g3', idee: ['O-O'],
    contexte: 'Les Blancs préparent leur fou en g2. Et toi ?',
    pourquoi: 'Ton plan ne change pas : ton roi se met à l’abri derrière ton fou.',
  }),
  // Le roi à l'abri, puis e5
  s('bases', 6, {
    avant: `${D6} Be2`, idee: ['O-O', 'e5'],
    contexte: 'Leur fou sort en e2. Tout est prêt pour un coup important.',
    pourquoi: 'Ton roi est à l’abri. Tu pourras frapper au centre sans crainte.',
    aussi: { e5: 'Tu frappes d4 tout de suite. Le roque viendra juste après.' },
  }),
  s('bases', 7, {
    avant: `${D6} Nf3`, idee: ['O-O'],
    contexte: 'Leur cavalier sort en f3. Et ton roi ?',
    pourquoi: 'Ton roi se cache derrière ton fou, et ta tour entre en jeu.',
  }),
  s('bases', 8, {
    avant: `${CF3} Be2`, idee: ['e5', 'Nbd7'],
    contexte: 'Ton roi est à l’abri. C’est le moment de frapper leur centre.',
    pourquoi: 'Ton pion attaque d4. Les Blancs doivent choisir : avancer, échanger ou défendre.',
    aussi: { Nbd7: 'Ton cavalier prépare e5, qui viendra au prochain coup.' },
    fleches: ['e5d4'],
  }),
  s('bases', 9, {
    avant: `${CF3} h3`, idee: ['e5'],
    contexte: 'Les Blancs jouent un petit coup, h3. Ton plan change-t-il ?',
    pourquoi: 'Non : ton pion frappe d4, comme d’habitude.',
    fleches: ['e5d4'],
  }),
  s('bases', 10, {
    avant: `${CF3} Bd3`, idee: ['e5', 'Nc6'],
    contexte: 'Leur fou en d3 cache le pion d4 à leur dame.',
    pourquoi: 'Ton pion attaque d4, que leur dame ne protège plus.',
    aussi: { Nc6: 'Ton cavalier attaque d4, que leur dame ne protège plus.' },
    fleches: ['e5d4'],
  }),
  s('bases', 11, {
    avant: `${E5} dxe5`, idee: ['dxe5'],
    contexte: 'Les Blancs prennent en e5.',
    pourquoi: 'Ton pion reprend. S’ils échangent les dames, ta tour reprendra en d8.',
  }),
  s('bases', 12, {
    avant: `${E5} dxe5 dxe5 Qxd8`, idee: ['Rxd8'],
    contexte: 'Leur dame a pris la tienne.',
    pourquoi: 'Ta tour reprend et arrive sur la colonne d, qui est ouverte.',
  }),
  s('bases', 13, {
    avant: PRIS, idee: ['Nxe4', 'Re8'],
    contexte: 'Leur cavalier a pris ton pion e5. Regarde leur pion e4.',
    pourquoi: 'Tu reprends un pion, et ton fou de g7 attaque maintenant leur cavalier.',
    aussi: { Re8: 'Ta tour attaque leur cavalier. Tu pourras prendre en e4 ensuite.' },
    fleches: ['g7e5'],
  }),
  s('bases', 14, {
    avant: `${PRIS} Nxe4 Nxe4`, idee: ['Bxe5'],
    contexte: 'Ils ont pris ton cavalier. Que prends-tu à ton tour ?',
    pourquoi: 'Ton fou prend leur cavalier. Tout est égal : pièces et pions.',
  }),
  s('bases', 15, {
    avant: `${E5} d5`, idee: ['a5', 'Na6', 'Nbd7'],
    contexte: 'Le centre est fermé. Les Blancs vont vouloir avancer leur pion b, loin de ton roi.',
    pourquoi: 'Ton pion surveille b4 : leur attaque sera plus lente que la tienne.',
    aussi: {
      Na6: 'Ton cavalier sort. Il pourra s’installer en c5.',
      Nbd7: 'Ton cavalier sort. Il pourra s’installer en c5.',
    },
    fleches: ['a5b4'],
  }),
  // La tempête de pions
  s('bases', 16, {
    avant: `${E5} d5 a5 O-O`, idee: ['Ne8', 'Na6', 'Nbd7'],
    contexte: 'Leur roi est en g1. Tu veux lancer ton pion f. Qu’est-ce qui le bloque ?',
    pourquoi: 'Ton cavalier était devant ton pion f. Maintenant, la route est libre.',
    aussi: {
      Na6: 'Ton cavalier sort et ira en c5. L’autre libérera ton pion f ensuite.',
      Nbd7: 'Ton cavalier sort et ira en c5. L’autre libérera ton pion f ensuite.',
    },
    fleches: ['f7f5'],
  }),
  s('bases', 17, {
    avant: `${E5} d5 a5 O-O Ne8 Ne1`, idee: ['f5'],
    contexte: 'La route de ton pion f est libre.',
    pourquoi: 'Ton pion attaque e4. C’est le début de la tempête.',
    fleches: ['f5e4'],
  }),
  s('bases', 18, {
    avant: `${F5} f3`, idee: ['f4', 'Nd7'],
    contexte: 'Les Blancs protègent e4 avec leur pion f. Continue.',
    pourquoi: 'Ton pion gagne de la place près de leur roi. Le pion g suivra.',
    aussi: { Nd7: 'Ton cavalier sort et soutient e5. Ton pion f avancera ensuite.' },
    fleches: ['g6g5'],
  }),
  s('bases', 19, {
    avant: `${F5} exf5`, idee: ['gxf5', 'Bxf5'],
    contexte: 'Les Blancs prennent ton pion f5. Avec quoi reprends-tu ?',
    pourquoi: 'Tes pions e5 et f5 restent côte à côte et tiennent le centre.',
    aussi: { Bxf5: 'Ton fou reprend et sort du même coup.' },
  }),
  s('bases', 20, {
    avant: `${F5} f3 f4 b3`, idee: ['g5', 'Nd7', 'h5'],
    contexte: 'Ton pion est en f4. Qui part ensuite ?',
    pourquoi: 'Ton pion soutient f4 et se prépare à avancer en g4.',
    aussi: {
      Nd7: 'Ton cavalier sort d’abord. La tempête continuera juste après.',
      h5: 'Ton pion h part le premier : il soutiendra g4 plus tard.',
    },
    fleches: ['g5g4'],
  }),
  // L'attaque
  s('attaque', 1, {
    avant: `${G5} a3`, idee: ['h5', 'Nd7'],
    contexte: 'Tu veux avancer en g4, mais leur pion f3 garde cette case.',
    pourquoi: 'Ton pion h garde g4 lui aussi. Tu peux avancer au prochain coup.',
    aussi: { Nd7: 'Ton cavalier sort et rejoint la partie. Ton pion h partira ensuite.' },
    fleches: ['h5g4'],
  }),
  s('attaque', 2, {
    avant: `${G5} a3 h5 b4`, idee: ['g4', 'axb4'],
    contexte: 'Les Blancs attaquent de l’autre côté. Faut-il répondre là-bas ?',
    pourquoi: 'Ton pion attaque f3 et s’approche du roi. Ton attaque va plus vite que la leur.',
    aussi: { axb4: 'Tu gagnes un pion : si leur pion a reprend, ta tour prend la leur en a1.' },
    fleches: ['g4f3'],
  }),
  s('attaque', 3, {
    avant: `${G5} a3 h5 b4 g4 bxa5`, idee: ['g3'],
    contexte: 'Ils prennent un pion loin de leur roi. Où va ton pion g ?',
    pourquoi: 'Ton pion garde f2 et h2 : leur roi n’a presque plus de place.',
    fleches: ['g3f2', 'g3h2'],
  }),
  s('attaque', 4, {
    avant: `${G3} h3`, idee: ['Qh4', 'Rxa5'],
    contexte: 'Ton pion g3 est planté devant leur roi. Quelle pièce amènes-tu ?',
    pourquoi: 'Ta dame vise h3, et ton fou de c8 aussi.',
    aussi: { Rxa5: 'Tu reprends un pion. Ta dame ira en h4 ensuite.' },
    fleches: ['h4h3', 'c8h3'],
  }),
  s('attaque', 5, {
    avant: `${G3} h3 Qh4 c5`, idee: ['Bxh3'],
    contexte: 'Ta dame et ton fou visent h3. Les Blancs regardent ailleurs.',
    pourquoi: 'Tu donnes ton fou. S’ils le prennent, ta dame arrive en h3 et vise h2.',
    fleches: ['h4h3'],
  }),
  s('attaque', 6, {
    avant: `${H3} gxh3`, idee: ['Qxh3'],
    contexte: 'Ils ont pris ton fou. Continue.',
    pourquoi: 'Ta dame vise h2, que ton pion g3 protège. Tu menaces mat.',
    fleches: ['h3h2', 'g3h2'],
  }),
  s('attaque', 7, {
    avant: `${H3} gxh3 Qxh3 cxd6`, idee: ['Qh2#'],
    contexte: 'Mat en un coup. Quelle case ton pion g3 garde-t-il ?',
    pourquoi: 'Échec et mat. Ton pion protège ta dame et garde f2.',
    fleches: ['g3h2', 'g3f2'],
  }),
  s('attaque', 8, {
    avant: `${G3} hxg3`, idee: ['fxg3'],
    contexte: 'Cette fois, ils prennent ton pion g3.',
    pourquoi: 'Un autre pion prend sa place. Et ta dame va pouvoir venir en h4.',
    fleches: ['d8h4', 'g3h2'],
  }),
  s('attaque', 9, {
    avant: `${G3} hxg3 fxg3 Nd3`, idee: ['Qh4'],
    contexte: 'La colonne h est ouverte de leur côté. Amène ta pièce la plus forte.',
    pourquoi: 'Ta dame vise h2, et ton pion g3 protège cette case. Tu menaces mat.',
    fleches: ['h4h2', 'g3h2'],
  }),
  s('attaque', 10, {
    avant: `${H3} Nd3`, idee: ['Bxg2'],
    contexte: 'Ils n’ont pas pris ton fou. Va plus loin.',
    pourquoi: 'Ton fou ouvre la colonne h : ta dame menace mat en h2 et en h1.',
    fleches: ['h4h2', 'h4h1'],
  }),
  s('attaque', 11, {
    avant: `${G5} g3`, idee: ['Bh3', 'Nd7'],
    contexte: 'Les Blancs avancent leur pion g. Quelle case ne garde-t-il plus ?',
    pourquoi: 'Ton fou s’installe en h3 et attaque leur tour.',
    aussi: { Nd7: 'Ton cavalier sort et soutient e5. Ton fou pourra venir en h3 plus tard.' },
    fleches: ['h3f1'],
  }),
  // Il roque sans fermer
  s('cf3', 1, {
    avant: `${E5} O-O`, idee: ['Nc6', 'exd4'],
    contexte: 'Les Blancs roquent et laissent leur pion d4 en place. Que fais-tu ?',
    pourquoi: 'Ton cavalier et ton pion attaquent d4 ensemble.',
    aussi: { exd4: 'Tu échanges au centre. Ensuite, ton cavalier ira en c6 attaquer d4.' },
    fleches: ['c6d4', 'e5d4'],
  }),
  s('cf3', 2, {
    avant: `${E5} O-O Nc6 d5`, idee: ['Ne7'],
    contexte: 'Leur pion attaque ton cavalier. Où va-t-il ?',
    pourquoi: 'Ton cavalier se rapproche de ton roi. Il aidera ton attaque de ce côté.',
    erreurs: { Nb4: 'Un petit pion en a3 va chasser ton cavalier, et il finira au bord.' },
  }),
  s('cf3', 3, {
    avant: `${E7} Ne1`, idee: ['Nd7', 'Ne8', 'a5'],
    contexte: 'Le centre est fermé. Prépare l’avance de ton pion f.',
    pourquoi: 'Ton cavalier libère la route de ton pion f et soutient e5.',
    aussi: {
      Ne8: 'Ton cavalier libère la route de ton pion f et protège d6.',
      a5: 'Tu freines d’abord leur pion b. Ton cavalier libérera ton pion f ensuite.',
    },
    fleches: ['f7f5'],
  }),
  s('cf3', 4, {
    avant: `${D7} Be3`, idee: ['f5'],
    contexte: 'La route de ton pion f est libre.',
    pourquoi: 'Ton pion attaque e4. La tempête commence.',
    fleches: ['f5e4'],
  }),
  s('cf3', 5, {
    avant: `${D7} Nd3 f5 exf5`, idee: ['gxf5', 'Nxf5'],
    contexte: 'Ils prennent ton pion f5. Avec quoi reprends-tu ?',
    pourquoi: 'Tes pions e5 et f5 restent côte à côte.',
    aussi: { Nxf5: 'Ton cavalier reprend et regarde la case d4.' },
  }),
  s('cf3', 6, {
    avant: `${D7} Be3 f5 f3`, idee: ['f4'],
    contexte: 'Leur fou est en e3, juste devant tes pions.',
    pourquoi: 'Ton pion avance et attaque leur fou, qui doit reculer.',
    fleches: ['f4e3'],
  }),
  s('cf3', 7, {
    avant: `${D7} Be3 f5 f3 f4 Bf2`, idee: ['g5', 'h5'],
    contexte: 'Leur fou a reculé. Quel pion part maintenant ?',
    pourquoi: 'Ton pion g avance vers leur roi et soutient f4.',
    aussi: { h5: 'Ton pion h part le premier : il aidera ton pion g à avancer.' },
    fleches: ['g5g4'],
  }),
  s('cf3', 8, {
    avant: `${E7} b4`, idee: ['a5', 'Nh5'],
    contexte: 'Les Blancs avancent déjà en b4, loin de ton roi.',
    pourquoi: 'Ton pion attaque b4 et freine leur avance.',
    aussi: { Nh5: 'Ton cavalier vise f4 et libère la route de ton pion f.' },
    fleches: ['a5b4'],
  }),
  s('cf3', 9, {
    avant: `${E7} Bg5`, idee: ['h6', 'Nh5'],
    contexte: 'Leur fou attaque ton cavalier de f6.',
    pourquoi: 'Ton pion attaque leur fou : il doit prendre ou partir.',
    aussi: { Nh5: 'Ton cavalier vise f4 et libère la route de ton pion f.' },
    fleches: ['h6g5'],
  }),
  s('cf3', 10, {
    avant: `${E5} O-O Nc6 dxe5`, idee: ['dxe5', 'Nxe5'],
    contexte: 'Les Blancs échangent en e5.',
    pourquoi: 'Ton pion reprend et garde une place au centre.',
    aussi: { Nxe5: 'Ton cavalier reprend. S’ils l’échangent, ton pion d reprendra.' },
  }),
  s('cf3', 11, {
    avant: `${E5} O-O Nc6 Be3`, idee: ['Ng4', 'Bg4'],
    contexte: 'Leur fou protège d4. Peux-tu l’attaquer ?',
    pourquoi: 'Ton cavalier attaque ce fou, qui doit bouger.',
    aussi: { Bg4: 'Ton fou attaque leur cavalier, qui protège d4.' },
    fleches: ['g4e3'],
  }),
  s('cf3', 12, {
    avant: `${E7} Nd2`, idee: ['a5'],
    contexte: 'Leur cavalier part en d2. Leur pion b veut avancer en b4.',
    pourquoi: 'Ton pion surveille b4. Leur attaque de ce côté ralentit.',
    fleches: ['a5b4'],
  }),
  // Il joue f3
  s('f3', 1, {
    avant: `${D6} f3`, idee: ['O-O'],
    contexte: 'Les Blancs renforcent e4 avec f3. Quel coup utile joues-tu ?',
    pourquoi: 'Ton roi se met à l’abri. Ensuite, tu frapperas d4.',
  }),
  s('f3', 2, {
    avant: `${F3} Be3`, idee: ['c5'],
    contexte: 'Leur fou protège d4. Avec quel pion frappes-tu ?',
    pourquoi: 'Ton pion c attaque d4 par le côté.',
    fleches: ['c5d4'],
  }),
  s('f3', 3, {
    avant: `${F3C5} Nge2`, idee: ['Nc6', 'cxd4'],
    contexte: 'Un autre gardien pour d4. Ajoute une pièce.',
    pourquoi: 'Ton cavalier et ton pion attaquent d4 ensemble.',
    aussi: { cxd4: 'Tu échanges en d4. Ton cavalier ira ensuite en c6.' },
    fleches: ['c6d4', 'c5d4'],
  }),
  s('f3', 4, {
    avant: `${F3C5} Nge2 Nc6 d5`, idee: ['Ne5'],
    contexte: 'Leur pion chasse ton cavalier. Trouve-lui une case active.',
    pourquoi: 'Ton cavalier s’installe au centre et attaque leur pion c4.',
    fleches: ['e5c4'],
  }),
  s('f3', 5, {
    avant: `${F3C5} d5`, idee: ['e6', 'a6'],
    contexte: 'Leur pion passe à côté et va en d5.',
    pourquoi: 'Ton pion attaque d5. La colonne e va s’ouvrir pour ta tour.',
    aussi: { a6: 'Ton pion prépare b5, pour attaquer leur pion c4.' },
    fleches: ['e6d5'],
  }),
  s('f3', 6, {
    avant: `${F3C5} d5 e6 Qd2`, idee: ['exd5', 'Re8', 'a6'],
    contexte: 'Ton pion e6 attaque d5. Que fais-tu ?',
    pourquoi: 'Tu échanges, et la colonne e se libère pour ta tour.',
    aussi: {
      Re8: 'Ta tour se place sur la colonne e avant l’échange.',
      a6: 'Ton pion prépare b5. L’échange en d5 peut attendre.',
    },
    fleches: ['f8e8'],
  }),
  s('f3', 7, {
    avant: `${F3C5} d5 e6 Qd2 exd5 cxd5`, idee: ['Re8', 'a6'],
    contexte: 'Ton pion e est parti. Quelle pièce en profite ?',
    pourquoi: 'Ta tour regarde toute la colonne e, jusqu’à leur pion e4.',
    aussi: { a6: 'Ton pion prépare b5, pour avancer de l’autre côté.' },
    fleches: ['e8e4'],
  }),
  s('f3', 8, {
    avant: `${F3C5} dxc5`, idee: ['dxc5'],
    contexte: 'Les Blancs prennent ton pion c5.',
    pourquoi: 'Ton pion reprend. S’ils échangent les dames, ta tour reprendra en d8.',
  }),
  s('f3', 9, {
    avant: `${F3C5} dxc5 dxc5 Qxd8`, idee: ['Rxd8'],
    contexte: 'Leur dame a pris la tienne.',
    pourquoi: 'Ta tour reprend et arrive sur la colonne d, qui est ouverte.',
  }),
  s('f3', 10, {
    avant: `${F3C5} dxc5 dxc5 Qxd8 Rxd8 Bxc5`, idee: ['Nc6'],
    contexte: 'Leur fou a pris un pion. Ne t’inquiète pas : sors une pièce.',
    pourquoi: 'Ton cavalier sort sur sa meilleure case. Un pion de moins, mais tes pièces vont plus vite.',
  }),
  s('f3', 11, {
    avant: `${F3} Bg5`, idee: ['c5', 'a6', 'h6'],
    contexte: 'Leur fou va en g5 au lieu de e3. Qui protège bien d4 ?',
    pourquoi: 'Seule leur dame garde d4. Ton pion c l’attaque.',
    aussi: {
      a6: 'Ton pion prépare b5. Le coup c5 viendra bientôt.',
      h6: 'Tu attaques leur fou, qui doit choisir une autre case.',
    },
    fleches: ['c5d4'],
  }),
  s('f3', 12, {
    avant: `${F3C5} d5 e6 dxe6`, idee: ['Bxe6'],
    contexte: 'Ils prennent ton pion e6. Avec quoi reprends-tu ?',
    pourquoi: 'Ton fou reprend, sort, et vise leur pion c4.',
    fleches: ['e6c4'],
  }),
  s('f3', 13, {
    avant: `${F3} Bd3`, idee: ['c5', 'Nc6'],
    contexte: 'Leur fou en d3 cache le pion d4 à leur dame.',
    pourquoi: 'Ton pion attaque d4, que personne ne protège.',
    aussi: { Nc6: 'Ton cavalier attaque d4, que personne ne protège.' },
    fleches: ['c5d4'],
  }),
  // Il avance quatre pions
  s('f4', 1, {
    avant: `${D6} f4`, idee: ['O-O', 'c5'],
    contexte: 'Quatre pions blancs au centre. Par quoi commences-tu ?',
    pourquoi: 'Ton roi se met à l’abri. Leur centre a l’air fort, mais il faut le défendre.',
    aussi: { c5: 'Tu frappes d4 tout de suite. Le roque viendra juste après.' },
  }),
  s('f4', 2, {
    avant: `${F4} Nf3`, idee: ['c5'],
    contexte: 'Ton roi est à l’abri. Où frappes-tu ?',
    pourquoi: 'Ton pion attaque d4, au milieu de leur grand centre.',
    fleches: ['c5d4'],
  }),
  s('f4', 3, {
    avant: `${F4C5} d5`, idee: ['e6'],
    contexte: 'Leur pion est passé en d5. Frappe encore.',
    pourquoi: 'Ton pion attaque d5. La colonne e va s’ouvrir pour ta tour.',
    fleches: ['e6d5'],
  }),
  s('f4', 4, {
    avant: `${F4C5} d5 e6 Be2`, idee: ['exd5'],
    contexte: 'Leur roi est encore en e1. Ouvre la colonne e.',
    pourquoi: 'Ton pion e disparaît, et ta tour pourra venir en e8.',
    fleches: ['f8e8'],
  }),
  s('f4', 5, {
    avant: `${F4C5} d5 e6 Be2 exd5 cxd5`, idee: ['Re8', 'Nbd7'],
    contexte: 'La colonne e est libre de ton côté.',
    pourquoi: 'Ta tour vise leur pion e4, sur la même colonne que leur roi.',
    aussi: { Nbd7: 'Ton cavalier sort et surveille la case e5.' },
    fleches: ['e8e4'],
  }),
  s('f4', 6, {
    avant: `${F4C5} d5 e6 Be2 exd5 e5`, idee: ['Ne4'],
    contexte: 'Leur pion e5 attaque ton cavalier. Où peut-il sauter ?',
    pourquoi: 'Ton cavalier saute au centre, et ton pion d5 le protège.',
    fleches: ['d5e4'],
  }),
  s('f4', 7, {
    avant: `${F4C5} d5 e6 Be2 exd5 exd5`, idee: ['Bf5', 'Re8'],
    contexte: 'Il n’y a plus de pion sur la colonne e. Sors une pièce.',
    pourquoi: 'Ton fou sort et surveille e4 : ton cavalier pourra y sauter.',
    aussi: { Re8: 'Ta tour prend la colonne ouverte, celle de leur roi.' },
    fleches: ['f5e4'],
  }),
  s('f4', 8, {
    avant: `${F4C5} e5`, idee: ['Nfd7'],
    contexte: 'Leur pion attaque ton cavalier. Recule-le utilement.',
    pourquoi: 'Ton cavalier attaque e5 à son tour. Ton pion d6 et ton fou l’aident.',
    fleches: ['d7e5', 'd6e5', 'g7e5'],
  }),
  s('f4', 9, {
    avant: `${F4} e5`, idee: ['dxe5', 'Nfd7'],
    contexte: 'Leur pion avance tout de suite en e5.',
    pourquoi: 'Tu casses leur centre avant qu’il avance encore.',
    aussi: { Nfd7: 'Ton cavalier recule et attaque e5 avec ton pion d6.' },
  }),
  s('f4', 10, {
    avant: `${F4C5} d5 e6 dxe6`, idee: ['fxe6'],
    contexte: 'Ils prennent ton pion e6. Avec quoi reprends-tu ?',
    pourquoi: 'Ton pion reprend et garde la case d5 : leur cavalier ne s’y installera pas.',
    fleches: ['e6d5'],
  }),
  s('f4', 11, {
    avant: `${F4C5} Be3`, idee: ['Ng4', 'cxd4'],
    contexte: 'Leur fou protège d4. Attaque ce gardien.',
    pourquoi: 'Ton cavalier attaque le fou, et ton propre fou de g7 voit maintenant d4.',
    aussi: { cxd4: 'Tu échanges d’abord en d4. Ton cavalier ira en g4 ensuite.' },
    fleches: ['g4e3', 'g7d4'],
  }),
  // Il joue Fg5
  s('fg5', 1, {
    avant: `${CF3} Bg5`, idee: ['h6'],
    contexte: 'Leur fou vient en g5. Comment lui répondre ?',
    pourquoi: 'Ton pion attaque le fou : il doit reculer ou prendre.',
    erreurs: { e5: 'Trop tôt : ton cavalier est cloué. Après les échanges, leur cavalier arrive en d5, et tu perds du matériel.' },
    fleches: ['h6g5'],
  }),
  s('fg5', 2, {
    avant: `${CHASSE} Bh4`, idee: ['g5', 'c5'],
    contexte: 'Leur fou a reculé d’une seule case.',
    pourquoi: 'Tu le chasses encore. Il n’a plus qu’une case, en g3.',
    aussi: { c5: 'Tu frappes d4 d’abord. Ton pion g pourra chasser le fou ensuite.' },
    fleches: ['g5h4'],
  }),
  s('fg5', 3, {
    avant: `${CHASSE} Bh4 g5 Bg3`, idee: ['Nh5'],
    contexte: 'Leur fou est en g3. Va le chercher.',
    pourquoi: 'Ton cavalier attaque le fou, et ton fou de g7 voit de nouveau d4.',
    fleches: ['h5g3', 'g7d4'],
  }),
  s('fg5', 4, {
    avant: `${CHASSE} Bh4 g5 Bg3 Nh5 Be2`, idee: ['Nxg3'],
    contexte: 'Attention : si leur cavalier de f3 bouge, leur fou de e2 attaquera ton cavalier de h5.',
    pourquoi: 'Tu échanges tout de suite. Ton fou de g7 n’a plus de rival.',
    fleches: ['g7d4'],
  }),
  s('fg5', 5, {
    avant: `${CHASSE} Bh4 g5 Bg3 Nh5 h3`, idee: ['Nxg3'],
    contexte: 'Leur pion h est en h3. Qui peut reprendre en g3 ?',
    pourquoi: 'Seul leur pion f peut reprendre, et leur roi perd un gardien.',
  }),
  s('fg5', 6, {
    avant: `${CHASSE} Bxf6`, idee: ['Bxf6'],
    contexte: 'Leur fou prend ton cavalier.',
    pourquoi: 'Ton fou reprend et vise d4. Tu as tes deux fous, eux un seul.',
    fleches: ['f6d4'],
  }),
  s('fg5', 7, {
    avant: `${CHASSE} Be3`, idee: ['Ng4', 'e5'],
    contexte: 'Leur fou recule en e3. Laisse-le tranquille, ou attaque-le encore ?',
    pourquoi: 'Ton cavalier l’attaque : il doit bouger une troisième fois.',
    aussi: { e5: 'Leur fou n’est plus en g5, alors e5 redevient un bon coup.' },
    fleches: ['g4e3'],
  }),
  s('fg5', 8, {
    avant: `${D6} Be2 O-O Bg5`, idee: ['h6', 'c5'],
    contexte: 'Leur fou est en g5, et leur cavalier de g1 n’est pas encore sorti. Que fais-tu ?',
    pourquoi: 'Tu attaques d’abord le fou. Tu frapperas le centre quand il sera parti.',
    aussi: { c5: 'Tu frappes d4 avec ton pion c. Le pion h6 chassera le fou ensuite.' },
    fleches: ['h6g5'],
  }),
  s('fg5', 9, {
    avant: `${D6} Be2 O-O Bg5 h6 Be3`, idee: ['c5', 'e5'],
    contexte: 'Leur fou est parti de g5. Frappe leur centre.',
    pourquoi: 'Ton pion attaque d4 par le côté.',
    aussi: { e5: 'Leur fou n’est plus en g5, alors tu peux frapper avec ton pion e.' },
    fleches: ['c5d4'],
  }),
  s('fg5', 10, {
    avant: `${D6} Bg5`, idee: ['h6', 'O-O', 'Nbd7'],
    contexte: 'Leur fou sort en g5 avant même leur cavalier.',
    pourquoi: 'Même réponse : ton pion attaque le fou tout de suite.',
    aussi: {
      'O-O': 'Ton roi se met à l’abri. Ton pion h6 chassera le fou ensuite.',
      Nbd7: 'Ton cavalier sort et protège celui de f6.',
    },
    fleches: ['h6g5'],
  }),
  // Il ne joue pas c4
  s('sansc4', 1, {
    avant: 'd4 Nf6 Nf3', idee: ['g6'],
    contexte: 'Les Blancs sortent un cavalier au lieu de jouer c4. Ton plan change-t-il ?',
    pourquoi: 'Non : tu prépares la même maison, avec ton fou en g7.',
    fleches: ['f8g7'],
  }),
  s('sansc4', 2, {
    avant: 'd4 Nf6 Nf3 g6 Bf4', idee: ['Bg7'],
    contexte: 'Leur fou sort en f4 : c’est le London. Que fais-tu ?',
    pourquoi: 'Ton fou se range en g7, et tu peux déjà roquer.',
  }),
  s('sansc4', 3, {
    avant: SANS, idee: ['d6', 'O-O'],
    contexte: 'Leur cavalier et leur fou visent la même case. Laquelle ?',
    pourquoi: 'La case e5 ! Ton pion la garde : leur cavalier n’y sautera pas tranquillement.',
    aussi: { 'O-O': 'Ton roi se met à l’abri. Le pion d6 viendra garder e5 ensuite.' },
    fleches: ['d6e5'],
  }),
  s('sansc4', 4, {
    avant: `${SANS} d6 h3`, idee: ['O-O', 'c5', 'Nbd7'],
    contexte: 'Avec h3, ils gardent une cachette pour leur fou. Et toi ?',
    pourquoi: 'Ton roi se met à l’abri. Ta maison est prête.',
    aussi: {
      c5: 'Tu frappes d4 tout de suite. Le roque viendra juste après.',
      Nbd7: 'Ton cavalier sort et garde e5, avec ton pion d6.',
    },
  }),
  s('sansc4', 5, {
    avant: `${SANS} d6 h3 O-O Be2`, idee: ['c5', 'Nbd7', 'b6'],
    contexte: 'Ton roi est à l’abri. Comment frapper leur centre ?',
    pourquoi: 'Ton pion attaque d4, et ta dame pourra sortir en b6.',
    aussi: {
      Nbd7: 'Ton cavalier sort et garde e5. Le coup c5 viendra ensuite.',
      b6: 'Ton fou de c8 pourra sortir en b7. Le coup c5 viendra ensuite.',
    },
    fleches: ['c5d4'],
  }),
  s('sansc4', 6, {
    avant: `${SANSC5} c3`, idee: ['Qb6', 'cxd4'],
    contexte: 'Leur fou est loin, en f4. Quel pion a-t-il laissé sans gardien ?',
    pourquoi: 'Le pion b2 ! Ta dame le vise.',
    aussi: { cxd4: 'Tu échanges au centre. Ta dame pourra ensuite viser b2.' },
    fleches: ['b6b2'],
  }),
  s('sansc4', 7, {
    avant: `${SANSC5} dxc5`, idee: ['Ne4', 'Qa5+'],
    contexte: 'Ils prennent ton pion c5. Regarde ce que ton fou de g7 verrait sans ton cavalier.',
    pourquoi: 'Ton cavalier attaque c5, et ton fou vise maintenant leur pion b2.',
    aussi: { 'Qa5+': 'Échec ! Ta dame reprendra ensuite en c5.' },
    fleches: ['e4c5', 'g7b2'],
  }),
  s('sansc4', 8, {
    avant: `${SANSC5} O-O`, idee: ['Nc6', 'cxd4', 'Qb6'],
    contexte: 'Leur roi est à l’abri lui aussi. Ajoute une pièce contre d4.',
    pourquoi: 'Ton cavalier et ton pion attaquent d4 ensemble.',
    aussi: {
      cxd4: 'Tu échanges au centre. Ton cavalier ira ensuite en c6 viser d4.',
      Qb6: 'Ta dame vise b2, que leur fou ne garde plus.',
    },
    fleches: ['c6d4', 'c5d4'],
  }),
  s('sansc4', 9, {
    avant: `${SANS} d6 Be2 O-O O-O Nh5 Bg5`, idee: ['h6', 'c5'],
    contexte: 'Ton cavalier a chassé leur fou, qui vient en g5.',
    pourquoi: 'Ton pion l’attaque encore : il doit bouger une autre fois.',
    aussi: { c5: 'Tu frappes d4. Ton pion h6 chassera le fou ensuite.' },
    fleches: ['h6g5'],
  }),
  s('sansc4', 10, {
    avant: `${SANS} d6 Be2 O-O O-O Nh5 Bg3`, idee: ['Nxg3'],
    contexte: 'Leur fou recule en g3. Est-il en sécurité ?',
    pourquoi: 'Tu échanges ton cavalier contre leur fou. Ton fou de g7 n’a plus de rival.',
  }),
  s('sansc4', 11, {
    avant: 'd4 Nf6 Bf4', idee: ['g6'],
    contexte: 'Leur fou sort dès le deuxième coup.',
    pourquoi: 'Ton plan reste le même : ton fou ira en g7.',
    fleches: ['f8g7'],
  }),
  s('sansc4', 12, {
    avant: 'd4 Nf6 Bf4 g6 Nc3', idee: ['d5'],
    contexte: 'Attention, exception. Leur cavalier en c3 prépare e4. Peux-tu l’empêcher ?',
    pourquoi: 'Ton pion et ton cavalier gardent e4 : ils n’auront pas tout le centre gratuitement.',
    fleches: ['d5e4', 'f6e4'],
  }),
  s('sansc4', 13, {
    avant: `${SANS} d6 Bd3`, idee: ['O-O', 'c5'],
    contexte: 'Leur fou sort en d3. Continue ta maison.',
    pourquoi: 'Ton roi se met à l’abri. Ensuite, tu frapperas d4 avec c5.',
    aussi: { c5: 'Tu frappes d4 tout de suite. Le roque viendra juste après.' },
  }),
];
