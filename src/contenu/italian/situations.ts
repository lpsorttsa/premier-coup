import type { Situation } from '../types.ts';

const FOU = 'e4 e5 Nf3 Nc6 Bc4';
const CALME = `${FOU} Bc5 c3 Nf6 d3`;
const ROQUE = `${CALME} d6 O-O O-O`;
const F7 = `${FOU} d6 Nc3`;
const LEGAL = `${F7} Bg4 h3 Bh5`;
const SAUT = `${FOU} Nf6 Ng5`;
const CENTRE = `${FOU} Bc5 c3 d6 d4 exd4 cxd4`;
const LENT = `${FOU} h6 d4`;
const PIEGE = `${FOU} Nd4 Nxd4 exd4`;

const s = (station: string, n: number, x: Omit<Situation, 'id' | 'station'>): Situation => ({ id: `italian-${station}-${String(n).padStart(2, '0')}`, station, ...x });

export const SITUATIONS: Situation[] = [
  // Les premiers coups
  s('bases', 1, {
    avant: '', idee: ['e4'],
    contexte: 'La partie commence. Quel est le premier coup de l’Italian Game ?',
    pourquoi: 'Ton pion prend le centre. Il ouvre la route à ton fou de f1 et à ta dame.',
  }),
  s('bases', 2, {
    avant: 'e4 e5', idee: ['Nf3'],
    contexte: 'Les Noirs répondent e5. Quelle pièce sort en premier ?',
    pourquoi: 'Ton cavalier sort vers le centre et attaque le pion e5.',
    erreurs: { Qh5: 'Ta dame sort trop tôt. Les Noirs vont la chasser en sortant leurs pièces.' },
    fleches: ['f3e5'],
  }),
  s('bases', 3, {
    avant: 'e4 e5 Nf3 Nc6', idee: ['Bc4'],
    contexte: 'Leur cavalier protège e5. Où va ton fou ?',
    pourquoi: 'Ton fou vise f7. Seul le roi noir garde cette case.',
    erreurs: { Nxe5: 'Leur cavalier reprend en e5. Tu as donné un cavalier pour un pion.' },
    fleches: ['c4f7'],
  }),
  s('bases', 4, {
    avant: 'e4 e5 Nf3 d6', idee: ['d4'],
    contexte: 'Les Noirs protègent e5 avec un pion. Attaque e5 une deuxième fois.',
    pourquoi: 'Ton pion ouvre le centre, et ton fou de c1 a la route libre. Ton autre fou pourra sortir en c4 ensuite.',
    erreurs: { Bc4: 'C’est jouable, et ton fou vise f7. Mais ouvrir le centre tout de suite est plus fort.' },
    fleches: ['d4e5', 'f3e5'],
  }),
  s('bases', 5, {
    avant: 'e4 e5 Nf3 Nf6', idee: ['Nxe5', 'd4'],
    contexte: 'Les Noirs attaquent ton pion e4 au lieu de protéger e5.',
    pourquoi: 'Le pion e5 n’a pas de gardien. S’ils prennent e4 tout de suite, ta dame viendra en e2.',
    aussi: { d4: 'Tu ouvres le centre, et tu attaques e5 une deuxième fois.' },
  }),
  s('bases', 6, {
    avant: 'e4 e5 Nf3 Bc5', idee: ['Nxe5'],
    contexte: 'Les Noirs sortent leur fou. Qui protège le pion e5 ?',
    pourquoi: 'Personne : tu gagnes un pion, et ton cavalier arrive au centre.',
  }),
  s('bases', 7, {
    avant: 'e4 e5 Nf3 f6', idee: ['Bc4', 'd4', 'Nxe5'],
    contexte: 'Les Noirs protègent e5 avec leur pion f. Leur roi se découvre.',
    pourquoi: 'Ton fou voit jusqu’en g8. Tant qu’il est là, le roi noir ne peut pas roquer de ce côté.',
    aussi: {
      d4: 'Tu ouvres le centre pendant que le roi noir est mal protégé.',
      Nxe5: 'C’est fort aussi : si leur pion reprend, ta dame donne échec en h5, puis prend en e5.',
    },
    fleches: ['c4g8'],
  }),
  // Le centre solide
  s('bases', 8, {
    avant: `${FOU} Bc5`, idee: ['c3', 'd3', 'O-O'],
    contexte: 'Les Noirs sortent aussi leur fou. Comment renforces-tu ton centre ?',
    pourquoi: 'Ton pion garde la case d4, et il prépare ton avance au centre.',
    aussi: {
      d3: 'Tu protèges e4 et tu ouvres la route à ton fou de c1. Le pion c3 viendra ensuite.',
      'O-O': 'Ton roi se met à l’abri tout de suite. Les pions c3 et d3 viendront ensuite.',
    },
    erreurs: { Ng5: 'Leur dame prend ton cavalier en g5. Ce saut marche seulement quand un cavalier noir est en f6.' },
    fleches: ['c3d4'],
  }),
  s('bases', 9, {
    avant: `${FOU} Bc5 c3 Nf6`, idee: ['d3', 'd4'],
    contexte: 'Leur cavalier attaque ton pion e4.',
    pourquoi: 'Ton pion d3 protège e4. Ton centre est solide.',
    aussi: { d4: 'Tu réponds en attaquant leur fou et le pion e5. C’est plus vif, et c’est bon aussi.' },
    erreurs: { 'O-O': 'Ton pion e4 n’a pas de gardien : leur cavalier le prend.' },
    fleches: ['d3e4'],
  }),
  s('bases', 10, {
    avant: `${CALME} Ng4`, idee: ['d4'],
    contexte: 'Leur cavalier et leur fou visent f2. Coupe une des deux routes.',
    pourquoi: 'Ton pion ferme la route du fou vers f2, et il l’attaque.',
    erreurs: { 'O-O': 'C’est solide, mais il y a mieux : ton pion d4 attaquait leur fou et lui fermait la route.' },
    fleches: ['d4c5'],
  }),
  // Le roi à l'abri
  s('bases', 11, {
    avant: `${CALME} d6`, idee: ['O-O', 'Nbd2'],
    contexte: 'Ton centre tient. Il n’y a plus rien entre ton roi et ta tour.',
    pourquoi: 'Tu roques : ton roi quitte le centre, et ta tour entre en jeu.',
    aussi: { Nbd2: 'Ton cavalier de b1 sort et protège e4. Le roque viendra juste après.' },
  }),
  s('bases', 12, {
    avant: ROQUE, idee: ['Re1', 'h3', 'Nbd2'],
    contexte: 'Les deux rois sont à l’abri. Améliore ta position.',
    pourquoi: 'Ta tour soutient e4. Et la case f1 se libère pour ton cavalier de b1, qui passera par d2.',
    aussi: {
      h3: 'Ton pion garde g4 : leur fou et leur cavalier ne pourront pas s’y installer.',
      Nbd2: 'Ton cavalier sort et protège e4. Ta tour ira en e1 ensuite.',
    },
    fleches: ['e1e4'],
  }),
  s('bases', 13, {
    avant: `${ROQUE} Re1 a6`, idee: ['Bb3', 'h3', 'a4'],
    contexte: 'Leur pion a6 prépare b5, pour chasser ton fou.',
    pourquoi: 'Ton fou recule avant d’être attaqué, et il vise toujours f7.',
    aussi: {
      h3: 'Ton pion garde g4. Si les Noirs jouent b5, ton fou ira en b3.',
      a4: 'Ton pion surveille b5 : ton fou reste tranquille en c4.',
    },
    fleches: ['b3f7'],
  }),
  s('bases', 14, {
    avant: `${ROQUE} Re1 Ng4`, idee: ['Re2', 'Rf1'],
    contexte: 'Attention : leur cavalier et leur fou visent f2. Seul ton roi garde cette case.',
    pourquoi: 'Ta tour protège f2 elle aussi. Au prochain coup, h3 pourra chasser le cavalier.',
    aussi: { Rf1: 'Ta tour revient garder f2. Au prochain coup, h3 pourra chasser le cavalier.' },
    fleches: ['e2f2'],
  }),
  s('bases', 15, {
    avant: `${ROQUE} Re1 a6 Bb3 Bg4`, idee: ['h3'],
    contexte: 'Leur fou cloue ton cavalier devant ta dame.',
    pourquoi: 'Ton pion attaque le fou. S’il prend ton cavalier, ta dame reprend.',
    fleches: ['h3g4'],
  }),
  s('bases', 16, {
    avant: `${ROQUE} Re1 a6 Bb3 Ba7 h3 h6`, idee: ['Nbd2'],
    contexte: 'Il te reste un cavalier à sortir. Par quelle case passe-t-il ?',
    pourquoi: 'Il passe par d2, puis par f1, et il arrivera en g3, près du roi noir.',
    fleches: ['d2f1'],
  }),
  s('bases', 17, {
    avant: `${ROQUE} Re1 a6 Bb3 Ba7 h3 h6 Nbd2 Be6`, idee: ['Nf1', 'Bc2'],
    contexte: 'Leur fou propose l’échange en b3. Faut-il changer de plan ?',
    pourquoi: 'Non : ton cavalier va vers g3. S’ils prennent en b3, ton pion a reprend et ta tour s’ouvre.',
    aussi: { Bc2: 'Tu gardes ton fou. En c2, il protège ton pion d3.' },
    fleches: ['f1g3'],
  }),
  // L'attaque
  s('attaque', 1, {
    avant: LEGAL, idee: ['Nxe5'],
    contexte: 'Leur fou est en h5, sans gardien. Ton cavalier a l’air cloué. L’est-il vraiment ?',
    pourquoi: 'S’ils prennent ta dame, tu fais mat en deux coups. S’ils prennent ton cavalier, ta dame prend le fou.',
    erreurs: { g4: 'C’est bon, mais tu ratais un cadeau : tu pouvais prendre le pion e5 et viser f7.' },
    fleches: ['e5f7', 'c4f7'],
  }),
  s('attaque', 2, {
    avant: `${LEGAL} Nxe5 Bxd1`, idee: ['Bxf7+'],
    contexte: 'Ils ont pris ta dame. Pas de panique : regarde f7.',
    pourquoi: 'Échec ! Ton cavalier protège ton fou, et le roi noir n’a qu’une case : e7.',
    erreurs: { Nxd1: 'Tu prends le fou, mais ta dame valait bien plus. Et tu avais un mat.' },
    fleches: ['f7e8', 'e5f7'],
  }),
  s('attaque', 3, {
    avant: `${LEGAL} Nxe5 Bxd1 Bxf7+ Ke7`, idee: ['Nd5#'],
    contexte: 'Le roi noir n’a plus qu’une sortie : f6. Mat en un coup.',
    pourquoi: 'Échec et mat. Ton cavalier attaque le roi et garde f6. Tes deux autres pièces gardent le reste.',
    fleches: ['d5e7', 'd5f6'],
  }),
  s('attaque', 4, {
    avant: `${LEGAL} Nxe5 Nxe5`, idee: ['Qxh5'],
    contexte: 'Cette fois, ils ont pris ton cavalier, pas ta dame.',
    pourquoi: 'Leur fou n’avait pas de gardien. Ta dame le prend, et elle attaque aussi le cavalier e5.',
    fleches: ['h5e5'],
  }),
  s('attaque', 5, {
    avant: `${LEGAL} Nxe5 Nxe5 Qxh5 Nxc4`, idee: ['Qb5+'],
    contexte: 'Leur cavalier a pris ton fou en c4. Comment regagner ta pièce ?',
    pourquoi: 'Échec au roi, et ta dame attaque aussi le cavalier c4. Tu le prendras au prochain coup.',
    fleches: ['b5e8', 'b5c4'],
  }),
  s('attaque', 6, {
    avant: `${LEGAL} Nxe5 Nxe5 Qxh5 Nxc4 Qb5+ c6`, idee: ['Qxc4'],
    contexte: 'Leur pion bloque l’échec et attaque ta dame.',
    pourquoi: 'Tu prends le cavalier. Compte les pièces : tu as un pion de plus.',
    erreurs: { Qxb7: 'Tu prends un pion, mais un cavalier t’attendait en c4.' },
  }),
  s('attaque', 7, {
    avant: `${LEGAL} Nxe5 dxe5`, idee: ['Qxh5'],
    contexte: 'Ils ont pris ton cavalier avec leur pion.',
    pourquoi: 'Tu prends le fou. Et ta dame vise f7 avec ton fou : tu menaces mat.',
    fleches: ['h5f7', 'c4f7'],
  }),
  s('attaque', 8, {
    avant: `${LEGAL} Nxe5 Nxe5 Qxh5 Nf6`, idee: ['Qe2'],
    contexte: 'Un cavalier noir attaque ta dame, l’autre attaque ton fou.',
    pourquoi: 'Ta dame se sauve et protège ton fou en même temps. Tu as un pion de plus.',
    fleches: ['e2c4'],
  }),
  s('attaque', 9, {
    avant: 'e4 e5 Nf3 d6 Bc4 Bg4 Nc3 g6', idee: ['Nxe5'],
    contexte: 'Ici, leur cavalier est encore en b8. Personne ne garde leur fou en g4.',
    pourquoi: 'S’ils prennent ta dame, tu fais mat en deux coups. S’ils prennent ton cavalier, ta dame prend le fou.',
    fleches: ['e5f7', 'c4f7'],
  }),
  // Il joue Cf6
  s('cf6', 1, {
    avant: `${FOU} Nf6`, idee: ['Ng5', 'd3'],
    contexte: 'Leur cavalier en f6 bouche la route de leur dame vers g5.',
    pourquoi: 'Ton cavalier et ton fou visent f7 ensemble. Seul le roi noir garde cette case.',
    aussi: { d3: 'Tu protèges e4. C’est plus calme, et c’est solide.' },
    fleches: ['g5f7', 'c4f7'],
  }),
  s('cf6', 2, {
    avant: `${SAUT} d5`, idee: ['exd5'],
    contexte: 'Leur pion coupe la route de ton fou, et il l’attaque.',
    pourquoi: 'Tu prends le pion. Le tien attaque maintenant leur cavalier c6.',
    fleches: ['d5c6'],
  }),
  s('cf6', 3, {
    avant: `${SAUT} d5 exd5 Nxd5`, idee: ['Nxf7'],
    contexte: 'Les Noirs ont repris avec leur cavalier. Leur roi est encore au centre.',
    pourquoi: 'Tu attaques la dame et la tour. Si le roi prend ton cavalier, il sort à découvert.',
    fleches: ['f7d8', 'f7h8'],
  }),
  s('cf6', 4, {
    avant: `${SAUT} d5 exd5 Nxd5 Nxf7 Kxf7`, idee: ['Qf3+'],
    contexte: 'Le roi noir a pris ton cavalier. Profites-en.',
    pourquoi: 'Échec, et ta dame attaque aussi le cavalier d5, que ton fou vise déjà.',
    fleches: ['f3f7', 'f3d5'],
  }),
  s('cf6', 5, {
    avant: `${SAUT} d5 exd5 Nxd5 Nxf7 Kxf7 Qf3+ Ke6`, idee: ['Nc3'],
    contexte: 'Le roi noir protège son cavalier d5, que ton fou cloue.',
    pourquoi: 'Trois de tes pièces attaquent le cavalier d5. Il ne peut pas fuir : son roi est derrière.',
    fleches: ['c3d5', 'c4d5', 'f3d5'],
  }),
  s('cf6', 6, {
    avant: `${SAUT} d5 exd5 Nxd5 Nxf7 Kxf7 Qf3+ Ke8`, idee: ['Bxd5'],
    contexte: 'Le roi noir recule en e8. Avec quoi prends-tu en d5 ?',
    pourquoi: 'Ton fou prend le cavalier, et ta dame menace mat en f7.',
    erreurs: { Qxd5: 'Tu reprends ta pièce, mais les Noirs respirent. Avec ton fou, tu menaçais mat en f7.' },
    fleches: ['f3f7', 'd5f7'],
  }),
  s('cf6', 7, {
    avant: `${SAUT} d5 exd5 Na5`, idee: ['Bb5+'],
    contexte: 'Leur cavalier attaque ton fou.',
    pourquoi: 'Ton fou se sauve en donnant échec. Tu gardes ton pion de plus.',
    fleches: ['b5e8'],
  }),
  s('cf6', 8, {
    avant: `${SAUT} d5 exd5 Na5 Bb5+ c6`, idee: ['dxc6'],
    contexte: 'Leur pion bloque l’échec et attaque ton fou.',
    pourquoi: 'Tu prends ce pion. S’ils reprennent, ton fou se sauvera, et tu as encore un pion de plus.',
  }),
  s('cf6', 9, {
    avant: `${SAUT} d5 exd5 Na5 Bb5+ c6 dxc6 bxc6`, idee: ['Bd3', 'Be2'],
    contexte: 'Leur pion attaque ton fou. Où le mets-tu ?',
    pourquoi: 'Ton fou se sauve et surveille e4, où les Noirs voudraient avancer leur pion.',
    aussi: { Be2: 'Ton fou se sauve, et il ne reste rien entre ton roi et ta tour : tu pourras roquer.' },
    fleches: ['d3e4'],
  }),
  s('cf6', 10, {
    avant: `${SAUT} h6`, idee: ['Nxf7'],
    contexte: 'Les Noirs attaquent ton cavalier, mais ils ont oublié une case.',
    pourquoi: 'Ton cavalier attaque la dame et la tour. Et ton fou le protège : le roi ne peut pas le prendre.',
    erreurs: { Nf3: 'Tu recules, et une belle occasion passe : tu pouvais prendre en f7.' },
    fleches: ['f7d8', 'f7h8'],
  }),
  s('cf6', 11, {
    avant: `${SAUT} Nxe4`, idee: ['Bxf7+'],
    contexte: 'Les Noirs prennent ton pion e4 au lieu de protéger f7.',
    pourquoi: 'Échec ! Ton cavalier protège ton fou : le roi noir doit bouger, et il ne pourra plus roquer.',
    erreurs: { Nxe4: 'Les Noirs jouent d5 : leur pion attaque ton fou et ton cavalier en même temps.' },
    fleches: ['f7e8', 'g5f7'],
  }),
  // Il joue Fc5
  s('fc5', 1, {
    avant: `${FOU} Bc5 c3 d6`, idee: ['d4'],
    contexte: 'Les Noirs jouent d6. À quoi sert ton pion c3 ?',
    pourquoi: 'À jouer d4 ! Tu attaques le fou et le pion e5. S’ils prennent, ton pion c reprend.',
    fleches: ['d4c5', 'd4e5'],
  }),
  s('fc5', 2, {
    avant: `${FOU} Bc5 c3 d6 d4 exd4`, idee: ['cxd4'],
    contexte: 'Leur pion a pris en d4. Avec quoi reprends-tu ?',
    pourquoi: 'Tu as deux pions côte à côte au centre, et leur fou est attaqué.',
    erreurs: { Nxd4: 'Ton centre n’a plus qu’un pion. Le pion c3 était là pour reprendre.' },
    fleches: ['d4c5'],
  }),
  s('fc5', 3, {
    avant: `${CENTRE} Bb4+`, idee: ['Nc3', 'Nbd2'],
    contexte: 'Leur fou donne échec au lieu de reculer.',
    pourquoi: 'Tu bloques l’échec en sortant une pièce, et ton centre ne bouge pas.',
    aussi: { Nbd2: 'Ton cavalier bloque l’échec. S’ils échangent, tu reprends avec une autre pièce.' },
  }),
  s('fc5', 4, {
    avant: `${CENTRE} Bb6`, idee: ['Nc3', 'O-O', 'h3'],
    contexte: 'Leur fou a reculé en b6. Il vise encore d4.',
    pourquoi: 'Ton cavalier sort, protège e4 et surveille d5.',
    aussi: {
      'O-O': 'Ton roi se met à l’abri. Ton cavalier sortira en c3 ensuite.',
      h3: 'Ton pion garde g4 : leur fou ne pourra pas venir y clouer ton cavalier.',
    },
    fleches: ['c3e4', 'c3d5'],
  }),
  s('fc5', 5, {
    avant: `${CENTRE} Bb6 Nc3 Nf6`, idee: ['O-O', 'Be3'],
    contexte: 'Leur cavalier attaque e4, mais le tien le protège.',
    pourquoi: 'Ton roi quitte le centre avant que les colonnes s’ouvrent.',
    aussi: { Be3: 'Ton fou sort et protège d4. Tu roqueras ensuite.' },
  }),
  s('fc5', 6, {
    avant: `${CENTRE} Bb6 Nc3 Bg4`, idee: ['Be3', 'Bb5'],
    contexte: 'Leur fou cloue ton cavalier, qui protège d4.',
    pourquoi: 'Ton fou protège d4 lui aussi. Ton centre tient.',
    aussi: { Bb5: 'Tu cloues leur cavalier c6 devant leur roi : il ne peut plus prendre en d4.' },
    fleches: ['e3d4'],
  }),
  s('fc5', 7, {
    avant: `${FOU} Bc5 c3 Qe7`, idee: ['d4', 'O-O'],
    contexte: 'Leur dame protège e5 d’avance.',
    pourquoi: 'Tu prends le centre et tu attaques leur fou.',
    aussi: { 'O-O': 'Ton roi se met à l’abri. Le pion d4 viendra juste après.' },
    fleches: ['d4c5'],
  }),
  s('fc5', 8, {
    avant: `${FOU} Bc5 c3 Nge7`, idee: ['d4', 'O-O'],
    contexte: 'Leur cavalier sort en e7. Il n’attaque pas e4.',
    pourquoi: 'Rien ne menace e4, alors tu avances. Ton pion attaque leur fou.',
    aussi: { 'O-O': 'Ton roi se met à l’abri. Rien ne presse : d4 viendra ensuite.' },
    fleches: ['d4c5'],
  }),
  s('fc5', 9, {
    avant: `${FOU} Bc5 c3 d6 d4 Bb6`, idee: ['dxe5'],
    contexte: 'Leur fou recule sans échanger. Deux de tes pièces visent e5.',
    pourquoi: 'Tu prends. Si le pion d6 reprend, échange les dames : ensuite, e5 ou f7 tombera.',
  }),
  s('fc5', 10, {
    avant: `${CALME} d5`, idee: ['exd5'],
    contexte: 'Leur pion attaque ton fou et ton pion e4.',
    pourquoi: 'Tu prends. Si leur cavalier reprend, ta dame viendra en b3 : avec ton fou, elle visera d5.',
  }),
  // Il joue h6
  s('h6', 1, {
    avant: `${FOU} h6`, idee: ['d4', 'O-O', 'c3'],
    contexte: 'Les Noirs avancent un pion du bord. Profite du temps gagné.',
    pourquoi: 'Tu attaques e5 et tu ouvres la route à ton fou de c1.',
    aussi: {
      'O-O': 'Ton roi se met à l’abri. Le pion d4 viendra juste après.',
      c3: 'Tu prépares d4 : si les Noirs prennent, ton pion c reprendra.',
    },
    erreurs: { Ng5: 'Leur pion h6 et leur dame gardent g5 : tu donnes ton cavalier.' },
    fleches: ['d4e5'],
  }),
  s('h6', 2, {
    avant: `${LENT} exd4`, idee: ['Nxd4', 'O-O'],
    contexte: 'Leur pion a pris en d4.',
    pourquoi: 'Ton cavalier reprend et s’installe au centre.',
    aussi: { 'O-O': 'Tu roques d’abord. Ton cavalier et ta dame visent encore le pion d4.' },
  }),
  s('h6', 3, {
    avant: `${LENT} exd4 Nxd4 Nf6`, idee: ['Nc3', 'Nxc6'],
    contexte: 'Leur cavalier attaque ton pion e4.',
    pourquoi: 'Ton cavalier sort et protège e4 en même temps.',
    aussi: { Nxc6: 'Tu échanges d’abord. Ton autre cavalier viendra protéger e4 ensuite.' },
    fleches: ['c3e4'],
  }),
  s('h6', 4, {
    avant: `${LENT} exd4 Nxd4 Nf6 Nc3 Bb4`, idee: ['O-O', 'Nxc6'],
    contexte: 'Leur fou cloue ton cavalier devant ton roi : ton cavalier ne protège plus vraiment e4.',
    pourquoi: 'Ton roi sort de la ligne du fou : ton cavalier peut de nouveau bouger.',
    aussi: { Nxc6: 'Tu échanges. S’ils reprennent avec le pion d, tu pourras échanger les dames aussi.' },
  }),
  s('h6', 5, {
    avant: `${LENT} exd4 Nxd4 Nf6 Nc3 Bc5`, idee: ['Nxc6'],
    contexte: 'Leur fou et leur cavalier visent ton cavalier d4.',
    pourquoi: 'Tu prends et tu attaques leur dame. Quand ils auront repris, ton pion e4 avancera en e5 pour chasser leur cavalier.',
    fleches: ['c6d8'],
  }),
  s('h6', 6, {
    avant: `${LENT} exd4 Nxd4 Nxd4`, idee: ['Qxd4'],
    contexte: 'Les Noirs échangent les cavaliers en d4.',
    pourquoi: 'Ta dame reprend au centre et vise g7.',
    fleches: ['d4g7'],
  }),
  s('h6', 7, {
    avant: `${LENT} exd4 Nxd4 Nxd4 Qxd4 Qf6`, idee: ['e5'],
    contexte: 'Leur dame propose l’échange. As-tu mieux ?',
    pourquoi: 'Ton pion attaque leur dame, et la tienne le protège. Elle doit partir.',
    fleches: ['e5f6'],
  }),
  s('h6', 8, {
    avant: `${LENT} exd4 Nxd4 Nxd4 Qxd4 d6`, idee: ['O-O', 'Nc3', 'Bf4'],
    contexte: 'Ta dame est au centre. Continue de sortir tes pièces.',
    pourquoi: 'Ton roi se met à l’abri. Il te restera le cavalier b1 et le fou c1 à sortir.',
    aussi: {
      Nc3: 'Ton cavalier sort et surveille d5. Le roque viendra ensuite.',
      Bf4: 'Ton fou sort. Ton cavalier ira en c3 ensuite.',
    },
  }),
  s('h6', 9, {
    avant: `${LENT} exd4 Nxd4 Bc5`, idee: ['Bxf7+'],
    contexte: 'Leur fou attaque ton cavalier d4. Mais qui garde ce fou ?',
    pourquoi: 'Personne ! Si le roi prend, ta dame donne échec en h5, puis elle prend le fou c5.',
    fleches: ['f7e8'],
  }),
  s('h6', 10, {
    avant: `${FOU} Be7`, idee: ['d4', 'O-O', 'Nc3'],
    contexte: 'Leur fou sort d’une seule case. C’est solide, mais lent.',
    pourquoi: 'Tu attaques e5 et tu ouvres le centre, où ton cavalier est prêt à reprendre.',
    aussi: {
      'O-O': 'Ton roi se met à l’abri. Le pion d4 viendra ensuite.',
      Nc3: 'Ton cavalier sort et protège e4. Le pion d4 viendra ensuite.',
    },
    fleches: ['d4e5'],
  }),
  // Il joue d6
  s('d6', 1, {
    avant: `${FOU} d6`, idee: ['Nc3', 'd4', 'O-O'],
    contexte: 'Les Noirs protègent e5 avec un pion. Leur fou de c8 peut sortir.',
    pourquoi: 'Ton cavalier sort et surveille d5. Il servira si leur fou vient en g4.',
    aussi: {
      d4: 'Tu attaques e5 et tu ouvres le centre tout de suite.',
      'O-O': 'Ton roi se met à l’abri. Surveille leur fou, qui peut venir en g4.',
    },
    fleches: ['c3d5'],
  }),
  s('d6', 2, {
    avant: `${F7} Bg4`, idee: ['h3', 'O-O'],
    contexte: 'Leur fou cloue ton cavalier devant ta dame.',
    pourquoi: 'Ton pion oblige le fou à choisir : prendre en f3 ou partir.',
    aussi: { 'O-O': 'Ton roi se met à l’abri. Tu pourras jouer h3 juste après.' },
    erreurs: { Nxe5: 'Trop tôt : leur cavalier reprend en e5, et il protège le fou g4. Chasse d’abord ce fou avec h3.' },
    fleches: ['h3g4'],
  }),
  s('d6', 3, {
    avant: `${F7} Bg4 h3 Bxf3`, idee: ['Qxf3'],
    contexte: 'Leur fou a pris ton cavalier. Avec quoi reprends-tu ?',
    pourquoi: 'Ta dame vise f7 avec ton fou : tu menaces mat.',
    erreurs: { gxf3: 'Tu abîmes les pions près de ton roi. Avec ta dame, tu menaçais mat en f7.' },
    fleches: ['f3f7', 'c4f7'],
  }),
  s('d6', 4, {
    avant: `${F7} Bg4 h3 Bxf3 Qxf3 Nf6`, idee: ['O-O', 'd3'],
    contexte: 'Leur cavalier cache f7 à ta dame. Continue calmement.',
    pourquoi: 'Ton roi se met à l’abri, et ta tour entre en jeu.',
    aussi: { d3: 'Tu protèges e4 et ton fou, et tu ouvres la route à celui de c1.' },
  }),
  s('d6', 5, {
    avant: `${F7} Bg4 h3 Bxf3 Qxf3 Nd4`, idee: ['Qxf7#'],
    contexte: 'Leur cavalier attaque ta dame. Avant de la sauver, regarde f7.',
    pourquoi: 'Échec et mat ! Ton fou protège ta dame, et le roi noir n’a aucune sortie.',
    fleches: ['c4f7'],
  }),
  s('d6', 6, {
    avant: `${F7} Bg4 h3 Bxf3 Qxf3 Qd7`, idee: ['O-O'],
    contexte: 'Leur dame protège f7. Mets ta position en ordre.',
    pourquoi: 'Ton roi se met à l’abri. Ta menace en f7 reste là : leur dame doit la surveiller.',
    fleches: ['f3f7'],
  }),
  s('d6', 7, {
    avant: `${F7} Nf6`, idee: ['Ng5'],
    contexte: 'Leur cavalier vient en f6. Leur dame ne voit plus g5.',
    pourquoi: 'Ton cavalier et ton fou visent f7. S’ils jouent d5, leur pion d aura bougé deux fois.',
    fleches: ['g5f7', 'c4f7'],
  }),
  s('d6', 8, {
    avant: `${F7} Nf6 Ng5 d5`, idee: ['exd5'],
    contexte: 'Leur pion coupe la route de ton fou.',
    pourquoi: 'Tu prends le pion, et le tien attaque leur cavalier c6.',
    erreurs: { Nxd5: 'Leur cavalier reprend en d5, et leur dame voit de nouveau ton cavalier g5.' },
    fleches: ['d5c6'],
  }),
  s('d6', 9, {
    avant: `${F7} Nf6 Ng5 d5 exd5 Nxd5`, idee: ['Nxf7'],
    contexte: 'Les Noirs reprennent avec leur cavalier. Trouve le coup qui fait mal.',
    pourquoi: 'Tu attaques la dame et la tour. Si le roi prend, ton fou prend d5 avec échec.',
    fleches: ['f7d8', 'f7h8'],
  }),
  s('d6', 10, {
    avant: `${F7} Be6`, idee: ['Bxe6', 'Bb5', 'Bb3'],
    contexte: 'Leur fou se met devant le tien et propose l’échange.',
    pourquoi: 'Tu échanges. Leur pion f reprend, et leur roi perd un gardien.',
    aussi: {
      Bb5: 'Tu gardes ton fou, et il cloue leur cavalier c6 devant leur roi.',
      Bb3: 'Tu gardes ton fou. S’ils prennent en b3, ton pion a reprend et ta tour s’ouvre.',
    },
  }),
  s('d6', 11, {
    avant: `${F7} Nf6 Ng5 Be6`, idee: ['Nxe6'],
    contexte: 'Leur fou bouche la route de ton fou vers f7.',
    pourquoi: 'Ton cavalier prend le fou. Leur pion reprend, puis ton fou prend e6 : tu gagnes un pion.',
  }),
  // Il joue Cd4
  s('cd4', 1, {
    avant: `${FOU} Nd4`, idee: ['Nxd4', 'O-O'],
    contexte: 'Attention, piège. Leur cavalier te laisse le pion e5.',
    pourquoi: 'Tu échanges les cavaliers, et leur piège ne marche plus.',
    aussi: { 'O-O': 'Tu ne touches pas à e5 et tu mets ton roi à l’abri. C’est sage aussi.' },
    erreurs: { Nxe5: 'C’est leur piège : leur dame arrive en g5 et attaque ton cavalier et ton pion g2.' },
  }),
  s('cd4', 2, {
    avant: PIEGE, idee: ['O-O', 'd3'],
    contexte: 'Leur pion a repris en d4. Rien ne presse.',
    pourquoi: 'Ton roi se met à l’abri. Les Noirs n’ont encore aucune pièce dehors.',
    aussi: { d3: 'Tu protèges e4 et ton fou, et tu ouvres la route à celui de c1.' },
  }),
  s('cd4', 3, {
    avant: `${PIEGE} O-O Bc5`, idee: ['Bxf7+'],
    contexte: 'Leur fou protège d4. Mais qui garde ce fou ?',
    pourquoi: 'Personne ! Si le roi prend, ta dame donne échec en h5 et attaque le fou c5.',
    fleches: ['f7e8'],
  }),
  s('cd4', 4, {
    avant: `${PIEGE} O-O Bc5 Bxf7+ Kxf7`, idee: ['Qh5+'],
    contexte: 'Le roi noir a pris ton fou. Trouve l’échec qui regagne ta pièce.',
    pourquoi: 'Échec, et ta dame voit aussi le fou c5, sur la même rangée.',
    erreurs: { 'Qf3+': 'C’est échec aussi, mais ta dame ne vise pas le fou c5.' },
    fleches: ['h5f7', 'h5c5'],
  }),
  s('cd4', 5, {
    avant: `${PIEGE} O-O Bc5 Bxf7+ Kxf7 Qh5+ g6`, idee: ['Qd5+', 'Qxc5'],
    contexte: 'Leur pion bloque l’échec et attaque ta dame. Le fou c5 est toujours là.',
    pourquoi: 'Encore échec ! Ta dame prendra le fou c5 au prochain coup.',
    aussi: { Qxc5: 'Tu prends le fou. Tu as un pion de plus, et le roi noir ne peut plus roquer.' },
    fleches: ['d5f7', 'd5c5'],
  }),
  s('cd4', 6, {
    avant: `${PIEGE} O-O Bc5 Bxf7+ Kf8`, idee: ['d3'],
    contexte: 'Le roi noir n’a pas pris. Il attaque ton fou. Faut-il reculer ?',
    pourquoi: 'Non : si le roi prend ton fou, ta dame donne échec en h5 et attaque le fou c5. Ton fou de c1 peut sortir.',
    erreurs: { Bb3: 'C’est jouable : tu as un pion de plus. Mais ton fou ne risquait rien, et tu pouvais avancer.' },
  }),
  s('cd4', 7, {
    avant: `${PIEGE} O-O d6`, idee: ['c3', 'd3'],
    contexte: 'Leur pion d4 est loin de chez lui. Que fais-tu ?',
    pourquoi: 'Tu attaques ce pion. S’ils prennent en c3, ton cavalier reprend en sortant.',
    aussi: { d3: 'Tu protèges e4 et tu ouvres la route à ton fou de c1.' },
    fleches: ['c3d4'],
  }),
  s('cd4', 8, {
    avant: `${PIEGE} O-O d5`, idee: ['Bxd5'],
    contexte: 'Leur pion attaque ton fou.',
    pourquoi: 'Ton fou prend le pion, et ton pion e4 le protège.',
    fleches: ['e4d5'],
  }),
  s('cd4', 9, {
    avant: `${PIEGE} O-O Nf6`, idee: ['Re1', 'd3'],
    contexte: 'Leur cavalier attaque ton pion e4.',
    pourquoi: 'Ta tour protège e4. Le roi noir est encore sur cette colonne.',
    aussi: { d3: 'Ton pion protège e4, et ton fou en même temps.' },
    fleches: ['e1e4'],
  }),
  s('cd4', 10, {
    avant: `${PIEGE} O-O d6 c3 dxc3`, idee: ['Nxc3', 'Qb3'],
    contexte: 'Leur pion a pris en c3.',
    pourquoi: 'Ton cavalier reprend et sort. Les Noirs n’ont encore aucune pièce dehors.',
    aussi: { Qb3: 'Ta dame se met derrière ton fou : les deux visent f7. Tu reprendras en c3 ensuite.' },
  }),
];
