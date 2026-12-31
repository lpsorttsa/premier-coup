import type { Situation } from '../types.ts';

const D = 'd4 f5 Nf3 Nf6 e3 e6';
const DEUX = `${D} Bd3 b6 O-O Bb7`;
const BATI = `${DEUX} c4 Bd6`;
const PRET = `${BATI} b3 O-O Bb2`;
const SAUT = `${PRET} Ne4`;
const VISE = `${SAUT} Qc2 Qe8 Nbd2`;
const H5 = `${VISE} Qh5`;
/** La partie complète, à partir du fou venu en d2. */
const PARTIE = `${BATI} Nc3 O-O b3 Ne4 Bd2`;
const OUVERT = `${PARTIE} Nxd2 Qxd2 Bxf3 gxf3`;
const CHASSE = `${OUVERT} Bxh2+ Kxh2 Qh4+ Kg2`;
const C4 = 'd4 f5 c4 Nf6 Nc3 e6';
const C4B = `${C4} Nf3 b6 e3 Bb7`;
const C4R = `${C4B} Bd3 Bd6 O-O O-O`;
const G3 = 'd4 f5 g3 Nf6 Bg2';
const G3D = `${G3} e6 Nf3 d5 O-O Bd6`;
const G3M = `${G3D} c4 c6`;
const FG5 = 'd4 f5 Bg5 Nf6';
const FG5P = `${FG5} Bxf6 exf6 e3 d5`;
const FF4 = 'd4 f5 Bf4 Nf6 e3 e6 Nf3';
const FF4B = `${FF4} b6 Bd3 Bb7 Nbd2`;
const CC3 = 'd4 f5 Nc3 d5';
const CC3B = `${CC3} Nf3 Nf6 Bf4 e6`;
const E4 = 'd4 f5 e4 fxe4';
const E4B = `${E4} Nc3 Nf6 Bg5 g6`;

const s = (station: string, n: number, x: Omit<Situation, 'id' | 'station'>): Situation => ({ id: `dutch-${station}-${String(n).padStart(2, '0')}`, station, ...x });

export const SITUATIONS: Situation[] = [
  // Les premiers coups
  s('bases', 1, {
    avant: 'd4', idee: ['f5'],
    contexte: 'Les Blancs commencent par d4. Quel coup joues-tu dans la Dutch Defense ?',
    pourquoi: 'Ton pion f5 garde la case e4. Le prix : ton roi est un peu moins couvert. Tu roqueras vite.',
    fleches: ['f5e4'],
  }),
  s('bases', 2, {
    avant: 'd4 f5 Nf3', idee: ['Nf6', 'e6'],
    contexte: 'Ton pion f5 garde e4. Quelle pièce peut l’aider ?',
    pourquoi: 'Ton cavalier garde e4, avec ton pion f5.',
    aussi: { e6: 'Ton pion e6 protège f5. C’est bon aussi. Ton cavalier sortira juste après.' },
    fleches: ['f6e4', 'f5e4'],
  }),
  s('bases', 3, {
    avant: 'd4 f5 Nf3 Nf6 e3', idee: ['e6', 'b6'],
    contexte: 'Ton pion f5 et ton cavalier gardent e4. Mais tes deux fous sont encore enfermés. Que fais-tu ?',
    pourquoi: 'Ton pion protège f5 et ouvre la route à ton fou f8.',
    aussi: { b6: 'Tu ouvres d’abord la route à ton fou c8. C’est bon aussi. Le pion e6 viendra ensuite.' },
    fleches: ['e6f5', 'f8d6'],
  }),
  s('bases', 4, {
    avant: 'd4 f5 h3', idee: ['Nf6', 'e6'],
    contexte: 'Les Blancs jouent un petit coup lent au bord. Que fais-tu ?',
    pourquoi: 'Tu suis ton plan : ton cavalier sort et garde e4.',
    aussi: { e6: 'Ton pion e6 protège f5. C’est bon aussi. Ton cavalier sortira juste après.' },
    fleches: ['f6e4'],
  }),
  s('bases', 5, {
    avant: 'd4 f5 g4', idee: ['fxg4'],
    contexte: 'Leur pion g attaque ton pion f5. Est-ce que ce pion g4 est protégé ?',
    pourquoi: 'Non : leur pion e2 bouche la vue de leur dame. Tu prends donc en g4. Ensuite, joue d5 pour tenir le centre.',
  }),
  s('bases', 6, {
    avant: 'd4 f5 Bg5 h6 Bh4 g5 e3', idee: ['Nf6', 'Bg7'],
    contexte: 'Ton pion g5 attaque leur fou h4. Mais leur pion e3 vient d’ouvrir la route à leur dame. Prends-tu le fou ?',
    pourquoi: 'Pas tout de suite ! Ton cavalier garde d’abord h5 : leur dame ne peut plus y faire échec. Et leur fou h4 est toujours attaqué.',
    aussi: { Bg7: 'Ton roi pourra aller en f8 si leur dame fait échec. C’est bon aussi, et leur fou h4 est toujours attaqué.' },
    erreurs: { gxh4: 'Leur dame va en h5 : échec et mat. C’est la ligne que f5 a ouverte vers ton roi.' },
    fleches: ['f6h5'],
  }),
  // Les deux fous
  s('bases', 7, {
    avant: `${D} Bd3`, idee: ['b6'],
    contexte: 'Leur fou vise e4. Ton fou c8 est enfermé derrière tes pions. Comment lui donner un rôle ?',
    pourquoi: 'Ton fou c8 pourra aller en b7. De là, il gardera e4, lui aussi.',
    fleches: ['c8b7'],
  }),
  s('bases', 8, {
    avant: `${D} Bd3 b6 O-O`, idee: ['Bb7'],
    contexte: 'Leur roi est à l’abri. Ton pion b6 a préparé un coup. Lequel ?',
    pourquoi: 'Ton fou garde e4 de loin. Avec ton pion f5 et ton cavalier, cela fait trois gardiens.',
    fleches: ['b7e4', 'f5e4', 'f6e4'],
  }),
  s('bases', 9, {
    avant: `${DEUX} c4`, idee: ['Bd6', 'Be7'],
    contexte: 'Il te reste un fou à sortir. Quelle case le tourne vers leur roi ?',
    pourquoi: 'En d6, ton fou vise h2, juste à côté de leur roi.',
    aussi: { Be7: 'Ton fou sort et tu peux roquer. C’est solide, mais de e7, ton fou ne vise pas h2.' },
    fleches: ['d6h2'],
  }),
  s('bases', 10, {
    avant: `${BATI} c5`, idee: ['bxc5'],
    contexte: 'Leur pion c5 attaque ton fou d6. Faut-il reculer ?',
    pourquoi: 'Non : ton pion b6 prend ce pion. Si leur pion d reprend, ton fou reprend à son tour. Tu as un pion de plus.',
  }),
  s('bases', 11, {
    avant: `${DEUX} Nbd2 Bd6 e4`, idee: ['fxe4'],
    contexte: 'Les Blancs poussent e4. Compte ce qui vise cette case, de chaque côté. Que fais-tu ?',
    pourquoi: 'Tu prends. Tu vises e4 trois fois, les Blancs seulement deux. Après tous les échanges, tu as une pièce de plus.',
    fleches: ['f6e4', 'b7e4'],
  }),
  s('bases', 12, {
    avant: `${DEUX} Ne5`, idee: ['Bd6'],
    contexte: 'Leur cavalier s’installe en e5. Quelle pièce peut l’attaquer, et te laisser roquer juste après ?',
    pourquoi: 'Ton fou sort et attaque le cavalier e5. Tu pourras roquer juste après.',
    fleches: ['d6e5'],
  }),
  // Le cavalier en e4
  s('bases', 13, {
    avant: `${BATI} b3`, idee: ['O-O'],
    contexte: 'Tes deux fous sont sortis. Que manque-t-il avant d’attaquer ?',
    pourquoi: 'Ton roi à l’abri. C’est important ici : ton pion f5 a ouvert la ligne de h5 à ton roi. Et ta tour soutient ton pion f5.',
    fleches: ['f8f5'],
  }),
  s('bases', 14, {
    avant: PRET, idee: ['Ne4'],
    contexte: 'Tes fous sont sortis et ton roi est à l’abri. Quelle case attend ton cavalier ?',
    pourquoi: 'La case e4, bien sûr. Ton pion f5 et ton fou b7 y protègent ton cavalier.',
    fleches: ['f5e4', 'b7e4'],
  }),
  s('bases', 15, {
    avant: `${SAUT} Qc2`, idee: ['Qe8'],
    contexte: 'Ton cavalier e4 a deux gardiens. Par quel chemin ta dame peut-elle approcher de leur roi ?',
    pourquoi: 'De e8, ta dame peut aller en h5. Là, elle visera h2 avec ton fou d6.',
    erreurs: { Qh4: 'Leur cavalier f3 garde cette case : tu perds ta dame.' },
    fleches: ['e8h5', 'd6h2'],
  }),
  s('bases', 16, {
    avant: `${SAUT} Bxe4`, idee: ['fxe4'],
    contexte: 'Leur fou a pris ton cavalier e4. Avec quoi reprends-tu ?',
    pourquoi: 'Ton pion reprend et attaque leur cavalier f3. La colonne f s’ouvre aussi pour ta tour.',
    fleches: ['e4f3', 'f8f3'],
  }),
  s('bases', 17, {
    avant: `${DEUX} b3 Bd6 Bb2 O-O Nbd2 Ne4 Nxe4`, idee: ['fxe4'],
    contexte: 'Leur cavalier a pris le tien en e4. Avec quoi reprends-tu ?',
    pourquoi: 'Ton pion reprend et attaque deux pièces à la fois : le fou d3 et le cavalier f3.',
    fleches: ['e4d3', 'e4f3'],
  }),
  s('bases', 18, {
    avant: `${DEUX} Re1`, idee: ['Ne4'],
    contexte: 'Leur tour vient en e1 pour aider le pion e à avancer. Comment garder e4 pour toi ?',
    pourquoi: 'Ton cavalier se pose sur la case et barre la route. Ton pion f5 et ton fou b7 le protègent.',
    fleches: ['f5e4', 'b7e4'],
  }),
  // L'attaque
  s('attaque', 1, {
    avant: VISE, idee: ['Qh5', 'Qg6'],
    contexte: 'Ton fou d6 vise h2. Comment ta dame peut-elle l’aider ?',
    pourquoi: 'Ta dame et ton fou visent h2 ensemble. Seuls leur roi et leur cavalier f3 gardent cette case.',
    aussi: { Qg6: 'Ta dame vise g2. C’est bon aussi, mais en h5, elle vise h2 avec ton fou.' },
    fleches: ['h5h2', 'd6h2'],
  }),
  s('attaque', 2, {
    avant: `${H5} a3`, idee: ['Nxd2'],
    contexte: 'Les Blancs jouent un coup lent. Leur cavalier f3 garde h2. Comment attaquer ce cavalier une fois de plus ?',
    pourquoi: 'Ton cavalier s’échange, et ton fou b7 voit maintenant f3. Si leur cavalier f3 reprend en d2, ta dame fait mat en h2.',
    fleches: ['b7f3', 'h5h2'],
  }),
  s('attaque', 3, {
    avant: `${H5} a3 Nxd2 Qxd2`, idee: ['Bxf3'],
    contexte: 'Leur dame a repris en d2. Quelle pièce aide encore leur roi à garder h2 ?',
    pourquoi: 'Le cavalier f3. Ton fou le prend. Si leur pion reprend, ta dame fait mat en h2.',
    fleches: ['h5h2', 'd6h2'],
  }),
  s('attaque', 4, {
    avant: `${H5} a3 Nxd2 Qxd2 Bxf3 gxf3`, idee: ['Qxh2#'],
    contexte: 'Leur pion a repris en f3. Combien de tes pièces visent h2 ?',
    pourquoi: 'Deux. Ta dame prend, et ton fou d6 la protège : échec et mat.',
    fleches: ['d6h2'],
  }),
  s('attaque', 5, {
    avant: `${H5} a3 Nxd2 Nxd2`, idee: ['Qxh2#'],
    contexte: 'Leur cavalier a quitté f3 pour reprendre en d2. Qu’est-ce que cela change ?',
    pourquoi: 'Ce cavalier ne garde plus h2. Ta dame prend, protégée par ton fou d6 : échec et mat.',
    fleches: ['d6h2'],
  }),
  s('attaque', 6, {
    avant: `${H5} Rfe1`, idee: ['Nxd2'],
    contexte: 'Leur tour a libéré f1 pour leur roi. Ton idée contre le cavalier f3 marche-t-elle encore ?',
    pourquoi: 'Oui. Ton cavalier s’échange, et ton fou b7 voit f3. Si leur cavalier f3 reprend, ta dame entre en h2 avec échec.',
    fleches: ['b7f3', 'h5h2'],
  }),
  s('attaque', 7, {
    avant: `${SAUT} Nbd2`, idee: ['Nxd2'],
    contexte: 'Leur cavalier sort en d2 et attaque ton cavalier e4. Que fais-tu ?',
    pourquoi: 'Tu prends. Si leur dame reprend, ton fou b7 prend le cavalier f3. Si leur cavalier reprend, ton fou d6 prend h2 avec échec.',
    fleches: ['b7f3', 'd6h2'],
  }),
  s('attaque', 8, {
    avant: `${SAUT} Nbd2 Nxd2 Qxd2`, idee: ['Bxf3'],
    contexte: 'Leur dame a repris en d2. Leur cavalier f3 est-il vraiment protégé par le pion g2 ?',
    pourquoi: 'Non. Si ce pion reprend, ta dame va en h4 et menace mat en h2.',
    fleches: ['d6h2'],
  }),
  s('attaque', 9, {
    avant: PARTIE, idee: ['Nxd2'],
    contexte: 'Leur fou vient en d2, à portée de ton cavalier. Que fais-tu ?',
    pourquoi: 'Tu prends ce fou et tu attaques la tour f1. Si leur dame reprend, elle ne garde plus le cavalier f3.',
    fleches: ['d2f1', 'b7f3'],
  }),
  s('attaque', 10, {
    avant: OUVERT, idee: ['Bxh2+'],
    contexte: 'Leur cavalier f3 a disparu, et leur pion g a quitté le roi. Vois-tu un échec fort ?',
    pourquoi: 'Tu donnes ton fou pour faire sortir leur roi. Si leur roi prend, ta dame fait échec en h4, puis ta tour f8 arrive.',
    fleches: ['d8h4', 'f8f6'],
  }),
  s('attaque', 11, {
    avant: `${OUVERT} Bxh2+ Kxh2`, idee: ['Qh4+'],
    contexte: 'Leur roi a pris ton fou. Il est tout seul en h2. Comment continuer ?',
    pourquoi: 'Échec. Leur roi n’a que deux cases, g1 et g2, et ta tour f8 est prête à venir.',
    fleches: ['h4h2', 'f8f6'],
  }),
  s('attaque', 12, {
    avant: CHASSE, idee: ['Qg5+'],
    contexte: 'Leur roi est en g2. Ta tour veut l’attaquer sur la colonne h. Comment l’y renvoyer ?',
    pourquoi: 'Échec sur la colonne g. Leur roi doit retourner sur la colonne h, et ta tour pourra l’y attaquer.',
    fleches: ['g5g2'],
  }),
  s('attaque', 13, {
    avant: `${CHASSE} Qg5+ Kh1`, idee: ['Rf6'],
    contexte: 'Ta dame garde toute la colonne g. Quelle pièce peut attaquer leur roi sur la colonne h ?',
    pourquoi: 'Ta tour f8. De f6, elle menace d’aller en h6 : ce serait mat.',
    fleches: ['f6h6'],
  }),
  s('attaque', 14, {
    avant: `${CHASSE} Qg5+ Kh1 Rf6 Rg1`, idee: ['Rh6#'],
    contexte: 'Leur tour attaque ta dame. Dois-tu la bouger ?',
    pourquoi: 'Non : ta tour fait échec et mat. Ta dame garde g2, et leur propre tour bouche g1.',
    fleches: ['h6h1'],
  }),
  // Il joue c4 et Cc3
  s('c4', 1, {
    avant: 'd4 f5 c4', idee: ['Nf6', 'e6'],
    contexte: 'Les Blancs avancent aussi leur pion c. Faut-il changer de plan ?',
    pourquoi: 'Non. Ton cavalier sort et garde e4, avec ton pion f5.',
    aussi: { e6: 'Ton pion e6 protège f5. C’est bon aussi. Ton cavalier sortira juste après.' },
    fleches: ['f6e4', 'f5e4'],
  }),
  s('c4', 2, {
    avant: 'd4 f5 c4 Nf6 Nc3', idee: ['e6'],
    contexte: 'Leur cavalier c3 vise e4. Ton pion f5 et ton cavalier gardent déjà cette case. Comment continuer ?',
    pourquoi: 'Ton pion e6 protège f5 et ouvre la route à ton fou f8.',
    fleches: ['e6f5', 'f8d6'],
  }),
  s('c4', 3, {
    avant: `${C4} Nf3`, idee: ['b6'],
    contexte: 'Ton pion e6 enferme ton fou c8. Par où peut-il sortir ?',
    pourquoi: 'Par b7. De là, ton fou gardera e4.',
    fleches: ['c8b7'],
  }),
  s('c4', 4, {
    avant: `${C4} Nf3 b6 e3`, idee: ['Bb7'],
    contexte: 'Leur cavalier c3 vise toujours e4. Quelle pièce peut encore garder cette case ?',
    pourquoi: 'Ton fou c8, sur la grande diagonale. Avec ton pion f5 et ton cavalier, cela fait trois gardiens.',
    fleches: ['b7e4', 'f5e4', 'f6e4'],
  }),
  s('c4', 5, {
    avant: `${C4B} Bd3`, idee: ['Bd6'],
    contexte: 'Ton fou b7 est bien placé. Où ton autre fou serait-il utile pour l’attaque ?',
    pourquoi: 'En d6, ton fou vise h2. Et tu pourras roquer juste après.',
    fleches: ['d6h2'],
  }),
  s('c4', 6, {
    avant: `${C4B} Bd3 Bd6 Nb5`, idee: ['Be7', 'Bb4+'],
    contexte: 'Leur cavalier saute en b5 et attaque ton fou d6. Que fais-tu ?',
    pourquoi: 'Tu recules ton fou d’une case. Leur cavalier a quitté c3 : il ne garde plus e4.',
    aussi: { 'Bb4+': 'Ton fou part avec échec. C’est très bon aussi.' },
    erreurs: { 'O-O': 'Leur cavalier prend ton fou d6. Ton pion c reprend, et tes pions d sont doublés.' },
    fleches: ['b7e4'],
  }),
  s('c4', 7, {
    avant: `${C4B} Bd3 Bd6 e4`, idee: ['fxe4'],
    contexte: 'Les Blancs poussent e4. Qui vise cette case le plus souvent, eux ou toi ?',
    pourquoi: 'Toi : trois fois contre deux. Tu prends, et tu gagnes une pièce dans les échanges.',
    fleches: ['f6e4', 'b7e4'],
  }),
  s('c4', 8, {
    avant: `${C4R} b3`, idee: ['Ne4'],
    contexte: 'Leur cavalier c3 et leur fou d3 visent e4. Ton cavalier peut-il y aller quand même ?',
    pourquoi: 'Oui : ton pion f5 et ton fou b7 le protègent. Si les Blancs prennent, tu reprends avec ton pion.',
    fleches: ['f5e4', 'b7e4'],
  }),
  s('c4', 9, {
    avant: `${C4R} b3 Ne4 Bb2`, idee: ['Nxc3'],
    contexte: 'Leur cavalier c3 et leur fou d3 attaquent ton cavalier e4. Comment enlever un attaquant ?',
    pourquoi: 'Tu échanges ton cavalier contre celui de c3. Il ne reste que leur fou d3 pour viser e4.',
  }),
  s('c4', 10, {
    avant: `${C4R} b3 Ne4 Nxe4`, idee: ['fxe4'],
    contexte: 'Leur cavalier a pris ton cavalier e4. Quelle reprise attaque deux pièces ?',
    pourquoi: 'Celle du pion : il attaque le fou d3 et le cavalier f3 en même temps. Tu vas gagner une pièce.',
    fleches: ['e4d3', 'e4f3'],
  }),
  s('c4', 11, {
    avant: `${C4} e3 b6 Qf3`, idee: ['Nc6', 'd5'],
    contexte: 'Ton pion b a bougé. Leur dame voit maintenant ta tour a8. Que fais-tu ?',
    pourquoi: 'Ton cavalier sort et bouche la diagonale : leur dame ne voit plus ta tour.',
    aussi: { d5: 'Ton pion bouche la diagonale et garde e4.' },
    erreurs: { Bb4: 'Leur dame prend ta tour en a8.' },
  }),
  // Son fou va en g2
  s('g3', 1, {
    avant: 'd4 f5 g3', idee: ['Nf6', 'e6'],
    contexte: 'Leur fou veut aller en g2 pour viser e4. Que fais-tu ?',
    pourquoi: 'Ton cavalier sort et garde e4, avec ton pion f5.',
    aussi: { e6: 'Ton pion e6 protège f5. C’est bon aussi. Ton cavalier sortira juste après.' },
    fleches: ['f6e4', 'f5e4'],
  }),
  s('g3', 2, {
    avant: G3, idee: ['e6', 'd5'],
    contexte: 'Leur fou g2 vise e4 et, plus loin, ton pion b7. Que joues-tu ?',
    pourquoi: 'Ton pion e6 protège f5 et ouvre la route à ton fou f8. Cette fois, laisse ton pion b7 chez lui.',
    aussi: { d5: 'Ton pion d garde e4 tout de suite. C’est bon aussi. Le pion e6 viendra ensuite.' },
    fleches: ['e6f5', 'f8d6'],
  }),
  s('g3', 3, {
    avant: `${G3} e6 Nf3`, idee: ['d5', 'Be7'],
    contexte: 'Contre leur fou g2, le coup b6 est risqué. Comment garder e4 autrement ?',
    pourquoi: 'Ton pion d5 garde e4 avec ton pion f5. Et ton pion d5 ferme la grande diagonale du fou g2.',
    aussi: { Be7: 'Ton fou sort et tu peux roquer. C’est solide. Ton pion d avancera ensuite.' },
    fleches: ['d5e4', 'f5e4'],
  }),
  s('g3', 4, {
    avant: `${G3} e6 c4`, idee: ['d5', 'Be7'],
    contexte: 'Rien ne bouche la vue de leur fou g2. Quel coup garde e4 sans mettre ta tour en danger ?',
    pourquoi: 'Ton pion d garde e4 et ferme la diagonale du fou g2.',
    aussi: { Be7: 'Ton fou sort et tu peux roquer. C’est solide. Ton pion d avancera ensuite.' },
    erreurs: { b6: 'Tu ouvres la diagonale : leur fou g2 prend ta tour a8.' },
    fleches: ['d5e4', 'f5e4'],
  }),
  s('g3', 5, {
    avant: `${G3} e6 Nf3 d5 O-O`, idee: ['Bd6'],
    contexte: 'Tes pions d5 et f5 tiennent le centre. Où va ton fou f8 ?',
    pourquoi: 'En d6, comme d’habitude. Ton fou est tourné vers leur roi, et tu pourras roquer.',
    fleches: ['d6g3'],
  }),
  s('g3', 6, {
    avant: `${G3D} c4`, idee: ['c6', 'O-O'],
    contexte: 'Leur pion c4 attaque ton pion d5. Comment renforcer ton centre ?',
    pourquoi: 'Ton pion c6 soutient d5. Tes pions c6, d5, e6 et f5 forment un mur.',
    aussi: { 'O-O': 'Ton roi est à l’abri, et ton pion e6 protège déjà d5. C’est très bon aussi.' },
    fleches: ['c6d5', 'e6d5'],
  }),
  s('g3', 7, {
    avant: `${G3M} Nc3`, idee: ['O-O'],
    contexte: 'Ton mur de pions est solide. Que fais-tu avant d’envoyer ton cavalier en e4 ?',
    pourquoi: 'Ton roi se met à l’abri : il quitte la ligne que f5 a ouverte.',
  }),
  s('g3', 8, {
    avant: `${G3M} Nc3 O-O Qc2`, idee: ['Ne4'],
    contexte: 'Leur dame et leur cavalier c3 visent e4. Ton cavalier peut-il quand même y aller ?',
    pourquoi: 'Oui : tes pions d5 et f5 le protègent. Si les Blancs prennent, un pion reprend.',
    fleches: ['d5e4', 'f5e4'],
  }),
  s('g3', 9, {
    avant: `${G3M} c5`, idee: ['Bc7'],
    contexte: 'Leur pion c5 attaque ton fou d6. Où ce fou reste-t-il utile ?',
    pourquoi: 'En c7, ton fou reste sur la même diagonale, tourné vers leur roi.',
    fleches: ['c7g3'],
  }),
  s('g3', 10, {
    avant: `${G3D} Bf4`, idee: ['Bxf4', 'O-O'],
    contexte: 'Leur fou se place face au tien. Que fais-tu ?',
    pourquoi: 'Tu échanges. Leur pion g reprend, et leur roi est moins bien couvert.',
    aussi: { 'O-O': 'Ton roi est à l’abri, et ton fou d6 est bien protégé. C’est très bon aussi.' },
  }),
  s('g3', 11, {
    avant: `${G3M} b3 O-O Ba3`, idee: ['Bxa3'],
    contexte: 'Leur fou propose un échange depuis a3. Acceptes-tu ?',
    pourquoi: 'Oui. Leur cavalier reprend au bord de l’échiquier, loin de e4.',
  }),
  // Il sort son fou (Fg5 ou Ff4)
  s('fg5', 1, {
    avant: 'd4 f5 Bg5', idee: ['Nf6', 'h6', 'g6'],
    contexte: 'Leur fou sort très tôt en g5. Comment suivre ton plan ?',
    pourquoi: 'Ton cavalier sort et garde e4, comme d’habitude. Si leur fou prend, tu reprends avec ton pion e.',
    aussi: {
      h6: 'Tu attaques leur fou. C’est bon aussi, mais ensuite, méfie-toi de leur dame en h5.',
      g6: 'Tu fermes la ligne de h5 à ton roi, et ton fou f8 ira en g7. C’est très bon aussi.',
    },
    fleches: ['f6e4'],
  }),
  s('fg5', 2, {
    avant: `${FG5} Bxf6`, idee: ['exf6'],
    contexte: 'Leur fou a pris ton cavalier. Avec quel pion reprends-tu ?',
    pourquoi: 'Avec le pion e : ton fou f8 a une route. Et ton pion g reste là pour bloquer un échec en h5.',
    erreurs: { gxf6: 'Les Blancs jouent e4. Ton pion g n’est plus là pour bloquer un échec de leur dame en h5.' },
    fleches: ['f8d6'],
  }),
  s('fg5', 3, {
    avant: `${FG5} Bxf6 exf6 e3`, idee: ['d5'],
    contexte: 'Ton cavalier n’est plus là pour garder e4. Qui peut le remplacer ?',
    pourquoi: 'Ton pion d. En d5, il garde e4 avec ton pion f5.',
    fleches: ['d5e4', 'f5e4'],
  }),
  s('fg5', 4, {
    avant: `${FG5P} Bd3`, idee: ['Bd6', 'Be6'],
    contexte: 'Tes pions gardent e4. Quelle pièce sors-tu pour pouvoir roquer bientôt ?',
    pourquoi: 'Ton fou f8 sort en d6 et vise h2. La place est libre pour roquer.',
    aussi: { Be6: 'Ton autre fou sort et protège d5. C’est très bon aussi. Le fou f8 sortira ensuite.' },
    fleches: ['d6h2'],
  }),
  s('fg5', 5, {
    avant: `${FG5P} Bd3 Bd6 Ne2`, idee: ['O-O'],
    contexte: 'Ton centre est solide. Ton roi est encore en e8. Que fais-tu ?',
    pourquoi: 'Ton roi se met à l’abri : un échec en h5 n’est plus possible.',
  }),
  s('fg5', 6, {
    avant: `${FG5} e3 e6 Nf3 Be7 Bd3`, idee: ['O-O', 'b6'],
    contexte: 'Cette fois, leur fou n’a pas pris. Ton fou e7 protège ton cavalier f6. Que fais-tu ?',
    pourquoi: 'Ton roi se met à l’abri. Ensuite, tu joueras b6 et ton fou c8 ira en b7.',
    aussi: { b6: 'Ton fou c8 ira en b7 pour garder e4. C’est bon aussi. Pense à roquer juste après.' },
  }),
  s('fg5', 7, {
    avant: 'd4 f5 Bf4', idee: ['Nf6', 'e6'],
    contexte: 'Leur fou sort en f4. Ton plan change-t-il ?',
    pourquoi: 'Non. Ton cavalier sort et garde e4, avec ton pion f5.',
    aussi: { e6: 'Ton pion e6 protège f5. C’est bon aussi. Ton cavalier sortira juste après.' },
    fleches: ['f6e4', 'f5e4'],
  }),
  s('fg5', 8, {
    avant: FF4, idee: ['b6'],
    contexte: 'Les Blancs sortent leurs pièces tranquillement. Quelle route ouvres-tu à ton fou c8 ?',
    pourquoi: 'Celle de b7. De là, ton fou gardera e4.',
    fleches: ['c8b7'],
  }),
  s('fg5', 9, {
    avant: FF4B, idee: ['Bd6'],
    contexte: 'Leur fou f4 vise la case d6. Ton fou f8 peut-il y aller quand même ?',
    pourquoi: 'Oui : ton pion c7 le protège. Tu proposes l’échange des fous, et tu pourras roquer.',
    fleches: ['d6f4', 'c7d6'],
  }),
  s('fg5', 10, {
    avant: `${FF4B} Bd6 Bg3`, idee: ['O-O', 'Bxg3'],
    contexte: 'Leur fou recule en g3. Tes deux fous sont sortis. Que fais-tu ?',
    pourquoi: 'Ton roi se met à l’abri. Ton cavalier pourra ensuite penser à e4.',
    aussi: { Bxg3: 'Tu échanges d’abord les fous. C’est bon aussi. Pense à roquer juste après.' },
  }),
  s('fg5', 11, {
    avant: `${FF4B} Bd6 Bxd6`, idee: ['cxd6'],
    contexte: 'Leur fou a pris le tien. Avec quoi reprends-tu ?',
    pourquoi: 'Ton pion c reprend. En d6, il garde la case e5 contre leur cavalier f3.',
    fleches: ['d6e5'],
  }),
  // Il joue Cc3
  s('cc3', 1, {
    avant: 'd4 f5 Nc3', idee: ['d5', 'Nf6'],
    contexte: 'Leur cavalier c3 aide leur pion e à avancer en e4. Comment l’arrêter pour longtemps ?',
    pourquoi: 'Ton pion d5 garde e4 avec ton pion f5. Deux pions, c’est solide.',
    aussi: { Nf6: 'Ton cavalier garde e4. C’est très bon aussi. Joue d5 au coup suivant.' },
    fleches: ['d5e4', 'f5e4'],
  }),
  s('cc3', 2, {
    avant: `${CC3} Nf3`, idee: ['Nf6', 'e6'],
    contexte: 'Tes deux pions gardent e4. Quelle pièce sors-tu ?',
    pourquoi: 'Ton cavalier. Il garde e4, lui aussi.',
    aussi: { e6: 'Ton pion e6 protège d5 et f5. C’est bon aussi. Ton cavalier sortira juste après.' },
    fleches: ['f6e4'],
  }),
  s('cc3', 3, {
    avant: `${CC3} Nf3 Nf6 Bf4`, idee: ['e6'],
    contexte: 'Leur fou f4 vise c7, et leur cavalier c3 peut sauter en b5. Comment te préparer ?',
    pourquoi: 'Ton pion e6 ouvre la route à ton fou f8. Si leur cavalier va en b5, ton fou ira en d6 pour couvrir c7.',
    fleches: ['f8d6', 'e6d5'],
  }),
  s('cc3', 4, {
    avant: `${CC3B} e3`, idee: ['Bd6', 'a6'],
    contexte: 'Leur fou f4 est bien placé. Comment lui faire face ?',
    pourquoi: 'Ton fou se met en face du leur. Et tu pourras roquer juste après.',
    aussi: { a6: 'Tu empêches leur cavalier de venir en b5. C’est bon aussi.' },
    fleches: ['d6f4'],
  }),
  s('cc3', 5, {
    avant: `${CC3B} Nb5`, idee: ['Bd6', 'Bb4+'],
    contexte: 'Leur cavalier b5 et leur fou f4 visent c7 ensemble. Comment te défendre ?',
    pourquoi: 'Ton fou bouche la vue du fou f4. Leur cavalier est seul contre c7, et ta dame garde cette case.',
    aussi: { 'Bb4+': 'Tu commences par un échec. Si les Blancs jouent c3, ton fou revient en d6.' },
    fleches: ['d6f4', 'd8c7'],
  }),
  s('cc3', 6, {
    avant: `${CC3} e4`, idee: ['dxe4'],
    contexte: 'Les Blancs poussent e4 quand même. Avec quel pion prends-tu ?',
    pourquoi: 'Avec le pion d. Ton pion f5 reste en place et protège celui de e4.',
    erreurs: { fxe4: 'Leur dame va en h5 avec échec, puis elle prend ton pion d5.' },
    fleches: ['f5e4'],
  }),
  s('cc3', 7, {
    avant: `${CC3} Bg5`, idee: ['Nf6'],
    contexte: 'Leur fou sort en g5. Ton centre est déjà solide. Que fais-tu ?',
    pourquoi: 'Ton cavalier sort et garde e4. Si leur fou prend, tu reprends avec ton pion e.',
    fleches: ['f6e4', 'e7f6'],
  }),
  s('cc3', 8, {
    avant: `${CC3} Bg5 Nf6 Bxf6`, idee: ['exf6'],
    contexte: 'Leur fou a pris ton cavalier. Lequel de tes deux pions reprend ?',
    pourquoi: 'Le pion e. Tes pions d5 et f5 gardent toujours e4, et ton fou f8 peut sortir.',
    erreurs: { gxf6: 'Les Blancs jouent e4, et ton roi est mal protégé : ton pion g ne le couvre plus.' },
    fleches: ['d5e4', 'f5e4'],
  }),
  s('cc3', 9, {
    avant: `${CC3B} e3 Bd6 Bd3`, idee: ['O-O'],
    contexte: 'Ton cavalier f6 et ton fou d6 sont sortis. Que manque-t-il ?',
    pourquoi: 'Ton roi à l’abri. Ensuite, ton cavalier pourra aller en e4.',
  }),
  s('cc3', 10, {
    avant: `${CC3B} e3 Bd6 Bd3 O-O O-O`, idee: ['Ne4', 'Bxf4'],
    contexte: 'Les deux rois sont à l’abri. Quelle case attend ton cavalier ?',
    pourquoi: 'La case e4. Tes pions d5 et f5 y protègent ton cavalier. Si les Blancs prennent, un pion reprend.',
    aussi: { Bxf4: 'Tu échanges d’abord les fous. C’est bon aussi. La case e4 t’attend encore.' },
    fleches: ['d5e4', 'f5e4'],
  }),
  // Il offre un pion avec e4
  s('gambit', 1, {
    avant: 'd4 f5 e4', idee: ['fxe4'],
    contexte: 'Les Blancs avancent leur pion en e4, une case que tu gardes. Que fais-tu ?',
    pourquoi: 'Tu prends : tu as un pion de plus. Les Blancs vont essayer de le reprendre.',
  }),
  s('gambit', 2, {
    avant: `${E4} Nc3`, idee: ['Nf6'],
    contexte: 'Leur cavalier attaque ton pion e4. Comment le protéger en sortant une pièce ?',
    pourquoi: 'Ton cavalier sort et protège e4.',
    fleches: ['f6e4'],
  }),
  s('gambit', 3, {
    avant: `${E4} Nc3 Nf6 Bg5`, idee: ['g6'],
    contexte: 'Leur fou attaque ton cavalier f6. Et la ligne de h5 à ton roi est ouverte. Quel petit coup la ferme ?',
    pourquoi: 'Ton pion g6 garde h5 et couvre ton roi. Si leur fou prend en f6, ton pion e reprend sans danger.',
    fleches: ['g6h5', 'e7f6'],
  }),
  s('gambit', 4, {
    avant: `${E4B} f3`, idee: ['d5'],
    contexte: 'Leur pion f3 attaque ton pion e4. Comment le soutenir ?',
    pourquoi: 'Ton pion d5 protège e4 avec ton cavalier, et ouvre la route à ton fou c8.',
    fleches: ['d5e4', 'f6e4'],
  }),
  s('gambit', 5, {
    avant: `${E4B} Bxf6`, idee: ['exf6'],
    contexte: 'Leur fou a pris ton cavalier. Avec quoi reprends-tu ?',
    pourquoi: 'Ton pion e reprend, et ton fou f8 peut sortir. Ton pion g6 empêche toujours leur dame de venir en h5.',
    fleches: ['g6h5'],
  }),
  s('gambit', 6, {
    avant: `${E4B} Bxf6 exf6 Nxe4`, idee: ['d5'],
    contexte: 'Leur cavalier a repris le pion e4. Peux-tu l’attaquer en prenant le centre ?',
    pourquoi: 'Ton pion d5 attaque leur cavalier, qui doit repartir. Et ton fou c8 a une route.',
    fleches: ['d5e4'],
  }),
  s('gambit', 7, {
    avant: `${E4} f3`, idee: ['d5', 'Nf6'],
    contexte: 'Leur pion f3 attaque ton pion e4. Vaut-il mieux prendre, ou tenir le centre ?',
    pourquoi: 'Tenir le centre. Ton pion d5 protège e4. Si leur pion f prend, ton pion d reprend.',
    aussi: { Nf6: 'Ton cavalier protège e4. C’est bon aussi, mais d5 tient mieux le centre.' },
    fleches: ['d5e4'],
  }),
  s('gambit', 8, {
    avant: `${E4} Qh5+`, idee: ['g6'],
    contexte: 'Leur dame profite de la ligne que f5 a ouverte. Comment répondre à l’échec ?',
    pourquoi: 'Ton pion bloque l’échec et attaque leur dame. Elle doit repartir, et tu gardes ton pion de plus.',
    fleches: ['g6h5'],
  }),
  s('gambit', 9, {
    avant: `${E4} Nc3 Nf6 Nxe4`, idee: ['Nxe4'],
    contexte: 'Leur cavalier prend ton pion e4. Est-ce que ce cavalier est protégé ?',
    pourquoi: 'Non, rien ne le garde. Ton cavalier le prend : tu gagnes une pièce.',
  }),
  s('gambit', 10, {
    avant: `${E4} Nc3 Nf6 Nxe4 Nxe4 Qh5+`, idee: ['g6'],
    contexte: 'Tu as un cavalier de plus, mais leur dame fait échec. Que réponds-tu ?',
    pourquoi: 'Ton pion bloque et attaque leur dame. Si elle va en e5, ton cavalier revient en f6 : il se sauve et couvre ta tour h8.',
    fleches: ['g6h5'],
  }),
];
