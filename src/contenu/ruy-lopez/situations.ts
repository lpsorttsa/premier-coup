import type { Situation } from '../types.ts';

const B = 'e4 e5 Nf3 Nc6 Bb5';
const ROQUE = `${B} a6 Ba4 Nf6 O-O`;
const TOUR = `${ROQUE} Be7 Re1`;
const CENTRE = `${TOUR} b5 Bb3 d6 c3`;
const E4 = `${B} Nf6 O-O Nxe4`;
const COLONNE = `${E4} Re1 Nd6 Nxe5 Nxe5 Rxe5+ Be7`;
const COIN = `${COLONNE} Nc3 Nxb5 Nd5 O-O Nxe7+ Kh8`;
const A6 = `${B} a6 Ba4`;
const D6 = `${B} d6 d4`;
const FC5 = `${B} Bc5 O-O`;
const CD4 = `${B} Nd4 Nxd4 exd4 O-O`;

const s = (station: string, n: number, x: Omit<Situation, 'id' | 'station'>): Situation => ({ id: `ruy-lopez-${station}-${String(n).padStart(2, '0')}`, station, ...x });

export const SITUATIONS: Situation[] = [
  // Les premiers coups
  s('bases', 1, {
    avant: 'e4 e5', idee: ['Nf3'],
    contexte: 'Les Noirs répondent e5. Quelle pièce sors-tu en premier ?',
    pourquoi: 'Ton cavalier sort et attaque déjà leur pion e5.',
    fleches: ['f3e5'],
  }),
  s('bases', 2, {
    avant: 'e4 e5 Nf3 Nc6', idee: ['Bb5'],
    contexte: 'Leur cavalier garde e5. Où va ton fou dans la Ruy Lopez ?',
    pourquoi: 'Ton fou attaque le gardien de e5. Et ton roque est prêt.',
    fleches: ['b5c6', 'f3e5'],
  }),
  s('bases', 3, {
    avant: 'e4 e5 Nf3 d6', idee: ['d4'],
    contexte: 'Cette fois, un pion garde e5. Il n’y a pas de cavalier à viser en c6.',
    pourquoi: 'Ton pion attaque e5 avec ton cavalier, et ton fou de c1 a une sortie.',
    fleches: ['d4e5', 'f3e5'],
  }),
  s('bases', 4, {
    avant: 'e4 e5 Nf3 Nf6', idee: ['Nxe5'],
    contexte: 'Ils attaquent ton pion e4 au lieu de garder le leur.',
    pourquoi: 'Rien ne garde e5 : tu le prends. Si leur pion d6 chasse ton cavalier, il revient en f3.',
    fleches: ['e5f3'],
  }),
  // Le roi à l'abri
  s('bases', 5, {
    avant: `${B} a6`, idee: ['Ba4'],
    contexte: 'Leur pion a6 attaque ton fou.',
    pourquoi: 'Ton fou recule d’une case et vise toujours le cavalier de c6.',
    fleches: ['a4c6'],
  }),
  s('bases', 6, {
    avant: `${A6} Nf6`, idee: ['O-O'],
    contexte: 'Leur cavalier attaque e4. Dois-tu le défendre tout de suite ?',
    pourquoi: 'Non : roque d’abord. S’ils prennent e4, tu ouvriras le centre, et leur roi y est encore.',
    fleches: ['f1e1'],
  }),
  s('bases', 7, {
    avant: `${ROQUE} Be7`, idee: ['Re1'],
    contexte: 'Leur roque est prêt. Occupe-toi maintenant de ton pion e4.',
    pourquoi: 'Ta tour garde e4 et se place sur la colonne e.',
    fleches: ['e1e4'],
  }),
  s('bases', 8, {
    avant: `${TOUR} O-O`, idee: ['Bxc6'],
    contexte: 'Ils roquent sans chasser ton fou. Combien de gardiens a leur pion e5 ?',
    pourquoi: 'Un seul, et tu le prends. Un pion reprend, puis ton cavalier gagne le pion e5.',
    fleches: ['f3e5'],
  }),
  s('bases', 9, {
    avant: `${ROQUE} Bc5`, idee: ['c3'],
    contexte: 'Leur fou sort en c5. Comment prépares-tu ton pion d ?',
    pourquoi: 'Ce pion soutient d4. Quand ton pion d arrivera là, il attaquera leur fou.',
    fleches: ['c3d4'],
  }),
  // Le grand centre
  s('bases', 10, {
    avant: `${TOUR} b5`, idee: ['Bb3'],
    contexte: 'Un deuxième pion chasse ton fou.',
    pourquoi: 'Ton fou est à l’abri, et il vise maintenant f7.',
    fleches: ['b3f7'],
  }),
  s('bases', 11, {
    avant: `${TOUR} b5 Bb3 d6`, idee: ['c3'],
    contexte: 'Leur pion e5 est bien gardé. Prépare ton centre.',
    pourquoi: 'Ce pion soutiendra d4. Et ton fou pourra reculer en c2.',
    fleches: ['c3d4', 'b3c2'],
  }),
  s('bases', 12, {
    avant: `${CENTRE} O-O`, idee: ['h3', 'd4'],
    contexte: 'Tu veux jouer d4. Leur fou de c8 peut-il te gêner ?',
    pourquoi: 'Oui, en g4 il clouerait ton cavalier. Ton pion h garde cette case.',
    aussi: { d4: 'C’est bon aussi. Mais leur fou peut venir en g4 et clouer ton cavalier.' },
    fleches: ['h3g4'],
  }),
  s('bases', 13, {
    avant: `${CENTRE} O-O h3 Bb7`, idee: ['d4'],
    contexte: 'Tes pions c3 et h3 sont en place. C’est le moment.',
    pourquoi: 'Ton pion attaque e5. En d4, il est gardé par c3, par ton cavalier et par ta dame.',
    fleches: ['d4e5', 'c3d4'],
  }),
  s('bases', 14, {
    avant: `${CENTRE} O-O h3 Na5`, idee: ['Bc2'],
    contexte: 'Leur cavalier attaque ton fou en b3.',
    pourquoi: 'Ton fou recule à l’abri et garde e4. C’est le pion c3 qui a libéré cette case.',
    erreurs: { d4: 'Leur cavalier prend ton fou en b3. Garde-le : il servira à l’attaque.' },
    fleches: ['c2e4'],
  }),
  s('bases', 15, {
    avant: `${CENTRE} O-O h3 Na5 Bc2 c5`, idee: ['d4'],
    contexte: 'Leur pion c5 surveille d4. Peux-tu avancer quand même ?',
    pourquoi: 'Oui : ton pion c3, ton cavalier et ta dame gardent d4.',
    fleches: ['c3d4', 'f3d4'],
  }),
  s('bases', 16, {
    avant: `${CENTRE} O-O h3 Na5 Bc2 c5 d4 cxd4`, idee: ['cxd4'],
    contexte: 'Ils ont pris en d4. Avec quoi reprends-tu ?',
    pourquoi: 'Ton pion c reprend : tu gardes deux pions au centre, et c3 se libère pour ton cavalier.',
    fleches: ['b1c3'],
  }),
  // L'attaque
  s('attaque', 1, {
    avant: `${COLONNE} Nc3 Nxb5`, idee: ['Nd5'],
    contexte: 'Ils ont pris ton fou. Leur fou de e7, lui, est cloué par ta tour.',
    pourquoi: 'Ton cavalier et ta tour attaquent ce fou. Il ne peut pas bouger : leur roi est derrière.',
    erreurs: { Nxb5: 'Tu reprends ta pièce, mais ton attaque s’arrête. En d5, ton cavalier était terrible.' },
    fleches: ['d5e7', 'e5e7'],
  }),
  s('attaque', 2, {
    avant: `${COLONNE} Nc3 Nxb5 Nd5 O-O`, idee: ['Nxe7+'],
    contexte: 'Leur roi a roqué. Le fou de e7 n’est plus cloué.',
    pourquoi: 'Tu le prends tout de suite, avec échec. Ta tour protège ton cavalier.',
    fleches: ['e7g8', 'e5e7'],
  }),
  s('attaque', 3, {
    avant: COIN, idee: ['Qh5'],
    contexte: 'Leur roi est dans le coin, et ton cavalier garde g8. Amène du renfort.',
    pourquoi: 'Ta dame vise h7. Ta tour peut la rejoindre par la cinquième rangée.',
    fleches: ['h5h7'],
  }),
  s('attaque', 4, {
    avant: `${COIN} Qh5 g6`, idee: ['Qh6'],
    contexte: 'Un pion attaque ta dame. Où va-t-elle ?',
    pourquoi: 'Elle reste collée à leur roi. Ta tour va venir en h5, et h7 tombera.',
    fleches: ['h6h7'],
  }),
  s('attaque', 5, {
    avant: `${COIN} Qh5 g6 Qh6 d6`, idee: ['Rh5'],
    contexte: 'Leur pion attaque ta tour. Trouve-lui une case qui fait mal.',
    pourquoi: 'Ta tour soutient ta dame, qui menace mat en h7. Et s’ils prennent la tour, Df6 fait mat.',
    fleches: ['h6h7'],
  }),
  s('attaque', 6, {
    avant: `${COIN} Qh5 g6 Qh6 d6 Rh5 gxh5`, idee: ['Qf6#'],
    contexte: 'Leur pion g a pris ta tour. Mat en un coup.',
    pourquoi: 'Échec et mat. Ta dame attaque leur roi par la diagonale, et ton cavalier garde g8.',
    fleches: ['f6h8', 'e7g8'],
  }),
  s('attaque', 7, {
    avant: `${COIN} Qh5 d6`, idee: ['Qxh7+'],
    contexte: 'Ils attaquent ta tour au lieu de protéger h7. Ose !',
    pourquoi: 'Leur roi doit prendre ta dame. Ensuite, ta tour arrive en h5, et c’est mat.',
    fleches: ['e5h5'],
  }),
  s('attaque', 8, {
    avant: `${COIN} Qh5 d6 Qxh7+ Kxh7`, idee: ['Rh5#'],
    contexte: 'Leur roi est sorti en h7. Mat en un coup.',
    pourquoi: 'Échec et mat. Ta tour prend la colonne h, et ton cavalier garde g8 et g6.',
    fleches: ['h5h7', 'e7g8', 'e7g6'],
  }),
  s('attaque', 9, {
    avant: `${COIN} Qh5 g6 Qh6 d6 Rh5 Rg8`, idee: ['Qxh7#'],
    contexte: 'Ils n’ont pas pris ta tour. Mat en un coup.',
    pourquoi: 'Échec et mat. Ta tour protège ta dame, alors leur roi ne peut pas la prendre.',
    fleches: ['h5h7'],
  }),
  s('attaque', 10, {
    avant: `${COIN} Qh5 g6 Qh6 d6 Rh5 Bf5`, idee: ['Qxh7#'],
    contexte: 'Leur fou sort en f5. Est-ce qu’il protège h7 ?',
    pourquoi: 'Non : leur propre pion g6 bloque leur fou. Ta dame fait mat, protégée par ta tour.',
    fleches: ['h5h7'],
  }),
  // Il joue a6
  s('a6', 1, {
    avant: `${A6} d6`, idee: ['O-O', 'c3'],
    contexte: 'Leur pion d6 garde e5. Continue de sortir tes pièces.',
    pourquoi: 'Ton roi est à l’abri. Ton fou continue de clouer leur cavalier devant leur roi.',
    aussi: { c3: 'Ce pion prépare d4. Et il donne la case c2 à ton fou.' },
    fleches: ['a4e8'],
  }),
  s('a6', 2, {
    avant: `${A6} d6 O-O Bg4`, idee: ['h3'],
    contexte: 'Leur fou cloue ton cavalier devant ta dame.',
    pourquoi: 'Leur fou doit choisir : prendre ton cavalier ou reculer.',
    fleches: ['h3g4'],
  }),
  s('a6', 3, {
    avant: `${A6} d6 O-O Bg4 h3 Bh5`, idee: ['c3'],
    contexte: 'Leur fou a reculé en h5. Prépare ton centre.',
    pourquoi: 'Ton pion c soutient d4, ta prochaine avance.',
    fleches: ['c3d4'],
  }),
  s('a6', 4, {
    avant: `${A6} d6 O-O Bg4 h3 Bh5 c3 Nf6`, idee: ['d4'],
    contexte: 'Leur cavalier attaque e4. Défendre, ou avancer ?',
    pourquoi: 'Avance : ton pion attaque e5, et leur cavalier de c6 est cloué.',
    fleches: ['d4e5', 'a4e8'],
  }),
  s('a6', 5, {
    avant: `${A6} d6 O-O Bg4 h3 Bxf3`, idee: ['Qxf3'],
    contexte: 'Leur fou a pris ton cavalier. Avec quoi reprends-tu ?',
    pourquoi: 'Ta dame reprend et se place bien. Les pions devant ton roi ne bougent pas.',
    erreurs: { gxf3: 'Ton roi perd son abri, et leur dame sort en h4. Reprends avec ta dame.' },
    fleches: ['f3f7'],
  }),
  s('a6', 6, {
    avant: `${A6} d6 d4 b5 Bb3 Nxd4 Nxd4 exd4`, idee: ['c3'],
    contexte: 'Attention, piège. Le pion d4 a l’air gratuit. L’est-il vraiment ?',
    pourquoi: 'Non. Tu offres plutôt un pion : ton fou a maintenant une sortie en c2.',
    erreurs: { Qxd4: 'C’est le piège : leur pion c5 attaque ta dame, puis c4 enferme ton fou.' },
    fleches: ['b3c2'],
  }),
  s('a6', 7, {
    avant: `${A6} b5`, idee: ['Bb3'],
    contexte: 'Ils chassent ton fou deux fois de suite.',
    pourquoi: 'Ton fou vise maintenant f7. Et leurs pions de ce côté se sont avancés.',
    fleches: ['b3f7'],
  }),
  s('a6', 8, {
    avant: `${A6} b5 Bb3 Na5`, idee: ['O-O', 'Nxe5'],
    contexte: 'Leur cavalier attaque ton fou. Est-ce grave ?',
    pourquoi: 'Non : s’ils prennent ton fou, ton pion a reprend et la colonne a s’ouvre pour ta tour.',
    aussi: { Nxe5: 'Leur cavalier ne garde plus e5 : tu prends le pion. S’ils prennent ton fou, ton pion a reprend.' },
    fleches: ['a2b3'],
  }),
  s('a6', 9, {
    avant: `${A6} b5 Bb3 Bc5`, idee: ['c3'],
    contexte: 'Leur fou sort en c5. Quel petit coup prépare d4 ?',
    pourquoi: 'Ton pion soutient d4. Au prochain coup, ton pion d attaquera leur fou.',
    fleches: ['c3d4'],
  }),
  s('a6', 10, {
    avant: `${A6} d6 O-O b5 Bb3 Bg4 h3 Bh5`, idee: ['Nxe5'],
    contexte: 'Ton cavalier est cloué devant ta dame. Peut-il bouger quand même ?',
    pourquoi: 'Oui ! S’ils prennent ta dame, ton fou prend f7 avec échec, puis ton cavalier gagne la leur.',
    fleches: ['b3f7', 'd1h5'],
  }),
  s('a6', 11, {
    avant: `${ROQUE} Nxe4`, idee: ['d4', 'Re1'],
    contexte: 'Ils ont pris ton pion e4. Leur roi est encore au centre.',
    pourquoi: 'Tu ouvres le centre avant qu’ils roquent.',
    aussi: { Re1: 'Ta tour attaque leur cavalier sur la colonne e.' },
    fleches: ['d4e5'],
  }),
  s('a6', 12, {
    avant: `${ROQUE} Nxe4 d4 exd4`, idee: ['Re1'],
    contexte: 'Ils prennent un deuxième pion. Regarde la colonne e.',
    pourquoi: 'Ta tour cloue leur cavalier devant leur roi : il ne peut plus partir.',
    fleches: ['e1e4'],
  }),
  // Il joue Cf6
  s('cf6', 1, {
    avant: `${B} Nf6`, idee: ['O-O'],
    contexte: 'Leur cavalier attaque e4. Que fais-tu ?',
    pourquoi: 'Tu laisses ce pion et tu roques. S’ils le prennent, ta tour arrivera sur la colonne e.',
    fleches: ['f1e1'],
  }),
  s('cf6', 2, {
    avant: E4, idee: ['Re1', 'd4'],
    contexte: 'Ils ont pris ton pion e4. Comment profiter de la colonne e ?',
    pourquoi: 'Ta tour attaque leur cavalier. Derrière lui, il y a e5, puis leur roi.',
    aussi: { d4: 'Tu ouvres le centre pendant que leur roi y est encore.' },
    fleches: ['e1e4'],
  }),
  s('cf6', 3, {
    avant: `${E4} Re1 Nd6`, idee: ['Nxe5'],
    contexte: 'Leur cavalier attaque ton fou. Faut-il le reculer ?',
    pourquoi: 'Non : prends e5. S’ils prennent ton fou, ton cavalier s’écarte et ta tour donne échec.',
    fleches: ['e5c6', 'e1e5'],
  }),
  s('cf6', 4, {
    avant: `${E4} Re1 Nd6 Nxe5 Nxe5`, idee: ['Rxe5+'],
    contexte: 'Leur cavalier a pris le tien. Reprends.',
    pourquoi: 'Ta tour reprend avec échec. La colonne e est à toi.',
    fleches: ['e5e8'],
  }),
  s('cf6', 5, {
    avant: COLONNE, idee: ['Nc3', 'Bf1'],
    contexte: 'Leur fou bloque l’échec. Leur cavalier attaque toujours ton fou de b5.',
    pourquoi: 'Tu sors une pièce. S’ils prennent ton fou, ton cavalier saute en d5 et vise e7.',
    aussi: { Bf1: 'Ton fou rentre à l’abri, et ta tour garde la colonne e.' },
    fleches: ['c3d5'],
  }),
  s('cf6', 6, {
    avant: `${E4} Re1 Nd6 Nxe5 Nxb5`, idee: ['Nxc6+'],
    contexte: 'Ils ont pris ton fou. Quelle pièce cache ta tour ?',
    pourquoi: 'Ton cavalier s’écarte : ta tour donne échec, et lui attaque leur dame.',
    fleches: ['e1e8', 'c6d8'],
  }),
  s('cf6', 7, {
    avant: `${E4} Re1 Nd6 Nxe5 Nxb5 Nxc6+ Be7`, idee: ['Nxd8'],
    contexte: 'Leur fou a bloqué l’échec. Et leur dame ?',
    pourquoi: 'Tu prends leur dame. Leur roi reprendra ton cavalier, mais tu as gagné beaucoup.',
  }),
  s('cf6', 8, {
    avant: `${E4} Re1 Nf6`, idee: ['Nxe5'],
    contexte: 'Leur cavalier est reparti en f6. Reprends ton pion.',
    pourquoi: 'Ton cavalier prend e5. Derrière lui, ta tour regarde leur roi.',
    fleches: ['e1e5', 'e5c6'],
  }),
  s('cf6', 9, {
    avant: `${B} Nf6 O-O d6`, idee: ['d4', 'Re1'],
    contexte: 'Ils gardent e5 avec un pion. Leur cavalier de c6 est-il libre ?',
    pourquoi: 'Non, il est cloué devant leur roi. C’est le bon moment pour attaquer e5.',
    aussi: { Re1: 'Ta tour garde e4. Tu pourras jouer c3 puis d4 ensuite.' },
    fleches: ['d4e5', 'b5e8'],
  }),
  s('cf6', 10, {
    avant: `${B} Nf6 O-O a6`, idee: ['Bxc6'],
    contexte: 'Leur pion attaque ton fou. Ton roi, lui, a déjà roqué.',
    pourquoi: 'Tu prends le seul gardien de e5. Un pion reprend, et ton cavalier pourra prendre e5.',
    erreurs: { Ba4: 'C’est solide, mais tu laisses passer un pion : e5 n’avait qu’un seul gardien.' },
    fleches: ['f3e5'],
  }),
  s('cf6', 11, {
    avant: `${B} Nf6 O-O Be7`, idee: ['Re1', 'Nc3'],
    contexte: 'Leur fou sort en e7. Garde ton pion e4.',
    pourquoi: 'Ta tour garde e4. Ensuite, tu prépareras ton centre avec c3.',
    aussi: { Nc3: 'Ton cavalier garde e4 en sortant.' },
    fleches: ['e1e4'],
  }),
  // Il joue d6
  s('d6', 1, {
    avant: `${B} d6`, idee: ['d4', 'O-O'],
    contexte: 'Leur pion d a bougé. Qu’est-ce que ça change pour leur cavalier ?',
    pourquoi: 'Il est cloué devant leur roi. Tu en profites pour attaquer e5.',
    aussi: { 'O-O': 'Ton roi est à l’abri. Tu attaqueras e5 avec d4 ensuite.' },
    fleches: ['d4e5', 'b5e8'],
  }),
  s('d6', 2, {
    avant: `${D6} exd4`, idee: ['Nxd4'],
    contexte: 'Ils ont pris ton pion d4.',
    pourquoi: 'Ton cavalier reprend et attaque c6 avec ton fou.',
    fleches: ['d4c6', 'b5c6'],
  }),
  s('d6', 3, {
    avant: `${D6} exd4 Nxd4 Bd7`, idee: ['Nc3', 'O-O'],
    contexte: 'Leur fou décloue le cavalier. Quelle est la suite ?',
    pourquoi: 'Ton deuxième cavalier sort et garde e4.',
    aussi: { 'O-O': 'Ton roi se met à l’abri. Ton cavalier sortira en c3 ensuite.' },
    fleches: ['c3e4'],
  }),
  s('d6', 4, {
    avant: `${D6} exd4 Nxd4 Bd7 Nc3 Nf6`, idee: ['O-O'],
    contexte: 'Tes deux cavaliers et un fou sont sortis. Et ton roi ?',
    pourquoi: 'Ton roi est à l’abri, et ta tour pourra venir en e1.',
    fleches: ['f1e1'],
  }),
  s('d6', 5, {
    avant: `${D6} Bg4`, idee: ['d5'],
    contexte: 'Leur fou cloue ton cavalier. Mais le leur aussi est cloué. Profites-en.',
    pourquoi: 'Ton pion attaque leur cavalier, et il ne peut pas partir : leur roi est derrière.',
    fleches: ['d5c6', 'b5e8'],
  }),
  s('d6', 6, {
    avant: `${D6} Bg4 d5 a6`, idee: ['Ba4', 'Be2'],
    contexte: 'Leur pion attaque ton fou, celui qui cloue le cavalier.',
    pourquoi: 'Ton fou reste sur la même diagonale : leur cavalier est toujours cloué.',
    aussi: { Be2: 'Ton fou recule et libère ton cavalier. Leur cavalier de c6 doit encore partir.' },
    fleches: ['a4e8', 'd5c6'],
  }),
  s('d6', 7, {
    avant: `${D6} Bg4 d5 a6 Ba4 b5`, idee: ['dxc6'],
    contexte: 'Ils attaquent encore ton fou. Reculer, ou prendre ?',
    pourquoi: 'Prends le cavalier. Ils prendront ton fou, et ton pion avancé en c6 va les gêner.',
  }),
  s('d6', 8, {
    avant: `${D6} a6`, idee: ['Bxc6+'],
    contexte: 'Leur pion attaque ton fou, et ton pion d4 attaque e5.',
    pourquoi: 'Tu prends un gardien de e5, avec échec. Ensuite, tu pourras prendre e5.',
    fleches: ['d4e5', 'f3e5'],
  }),
  s('d6', 9, {
    avant: `${D6} exd4 Nxd4 Nf6`, idee: ['Nxc6'],
    contexte: 'Ils ont laissé leur cavalier cloué. Compte tes attaquants sur c6.',
    pourquoi: 'Leur pion b reprend, puis ton fou prend c6 avec échec et attaque la tour de a8.',
    fleches: ['b5c6'],
  }),
  s('d6', 10, {
    avant: `${B} d6 O-O Bg4`, idee: ['h3', 'd4'],
    contexte: 'Leur fou cloue ton cavalier devant ta dame.',
    pourquoi: 'Tu attaques leur fou. S’il prend ton cavalier, ta dame reprend.',
    aussi: { d4: 'Tu ouvres le centre pendant que leur roi y est encore.' },
    fleches: ['h3g4'],
  }),
  s('d6', 11, {
    avant: `${D6} exd4 Nxd4 Nge7`, idee: ['Nc3', 'Be3'],
    contexte: 'Leur deuxième cavalier vient soutenir c6.',
    pourquoi: 'Ton cavalier sort, garde e4 et regarde d5.',
    aussi: { Be3: 'Ton fou sort et garde ton cavalier de d4.' },
    fleches: ['c3e4', 'c3d5'],
  }),
  s('d6', 12, {
    avant: `${D6} f6`, idee: ['O-O'],
    contexte: 'Ils gardent e5 avec leur pion f.',
    pourquoi: 'Ton roi est à l’abri. Leur pion f affaiblit leur roi, et leur cavalier n’a plus la case f6.',
  }),
  // Il joue Fc5
  s('fc5', 1, {
    avant: `${B} Bc5`, idee: ['O-O', 'c3'],
    contexte: 'Leur fou sort en c5 et regarde f2.',
    pourquoi: 'Ton roi est à l’abri, et ta tour garde f2.',
    aussi: { c3: 'Tu prépares d4 tout de suite, pour attaquer leur fou.' },
    fleches: ['f1f2'],
  }),
  s('fc5', 2, {
    avant: `${FC5} Nf6`, idee: ['c3', 'Nxe5'],
    contexte: 'Leur fou est en c5. Quel pion prépare d4 ?',
    pourquoi: 'Quand ton pion d avancera, il attaquera leur fou, et c3 le soutiendra.',
    aussi: { Nxe5: 'S’ils reprennent, ton pion arrive en d4 : il attaque leur cavalier et leur fou.' },
    fleches: ['c3d4'],
  }),
  s('fc5', 3, {
    avant: `${FC5} Nf6 c3 O-O`, idee: ['d4'],
    contexte: 'Leur roi a roqué. Ton centre est prêt.',
    pourquoi: 'Ton pion attaque leur fou et leur pion e5 en même temps.',
    fleches: ['d4c5', 'd4e5'],
  }),
  s('fc5', 4, {
    avant: `${FC5} Nf6 c3 O-O d4 Bb6`, idee: ['Re1', 'Bg5'],
    contexte: 'Leur fou a reculé. Leur cavalier vise encore e4.',
    pourquoi: 'Ta tour garde e4, et ton centre tient.',
    aussi: { Bg5: 'Ton fou cloue ce cavalier devant leur dame.' },
    fleches: ['e1e4', 'c3d4'],
  }),
  s('fc5', 5, {
    avant: `${FC5} Nf6 c3 O-O d4 exd4`, idee: ['cxd4'],
    contexte: 'Ils ont pris en d4. Reprends en gagnant du temps.',
    pourquoi: 'Ton pion reprend et attaque encore leur fou. Tu as deux pions au centre.',
    fleches: ['d4c5'],
  }),
  s('fc5', 6, {
    avant: `${FC5} Nd4`, idee: ['Nxd4'],
    contexte: 'Leur cavalier attaque ton cavalier et ton fou.',
    pourquoi: 'Tu échanges. Leur fou va reprendre, et tu pourras le chasser avec c3.',
    fleches: ['c2c3'],
  }),
  s('fc5', 7, {
    avant: `${FC5} Nd4 Nxd4 Bxd4`, idee: ['c3'],
    contexte: 'Leur fou est tout seul en d4.',
    pourquoi: 'Ton pion l’attaque et prépare d4. Tu gagnes du temps.',
    fleches: ['c3d4'],
  }),
  s('fc5', 8, {
    avant: `${FC5} Nd4 Nxd4 Bxd4 c3 Bb6`, idee: ['d4'],
    contexte: 'Leur fou a reculé en b6. Prends la place.',
    pourquoi: 'Ton pion prend le centre, ferme la route de leur fou et attaque e5.',
    fleches: ['d4e5', 'c3d4'],
  }),
  s('fc5', 9, {
    avant: `${FC5} d6`, idee: ['c3', 'd4'],
    contexte: 'Leur pion garde e5. Ton plan change-t-il ?',
    pourquoi: 'Non : c3 d’abord, puis d4 attaquera leur fou.',
    aussi: { d4: 'Tu attaques tout de suite leur fou et leur pion e5.' },
    fleches: ['c3d4'],
  }),
  s('fc5', 10, {
    avant: `${FC5} a6`, idee: ['Bxc6'],
    contexte: 'Leur pion attaque ton fou. Qui garde e5 ?',
    pourquoi: 'Seulement leur cavalier, et tu le prends. Ton cavalier prendra e5 ensuite.',
    fleches: ['f3e5'],
  }),
  s('fc5', 11, {
    avant: `${FC5} Nge7`, idee: ['c3'],
    contexte: 'Leur deuxième cavalier sort en e7. Continue ton plan.',
    pourquoi: 'Ton pion prépare d4. Cette avance attaquera leur fou.',
    fleches: ['c3d4'],
  }),
  s('fc5', 12, {
    avant: `${FC5} Nf6 Nxe5 Nxe5`, idee: ['d4'],
    contexte: 'Tu as donné un cavalier contre un pion. Reprends une pièce.',
    pourquoi: 'Ton pion attaque leur cavalier et leur fou. Ils ne peuvent pas sauver les deux.',
    fleches: ['d4c5', 'd4e5'],
  }),
  // Il joue Cd4
  s('cd4', 1, {
    avant: `${B} Nd4`, idee: ['Nxd4'],
    contexte: 'Leur cavalier a quitté c6. Le pion e5 a l’air gratuit. L’est-il ?',
    pourquoi: 'Non. Échange plutôt les cavaliers : leur pion devra reprendre en d4.',
    erreurs: { Nxe5: 'C’est le piège : leur cavalier prend ton fou en b5, et tu ne peux pas reprendre.' },
  }),
  s('cd4', 2, {
    avant: `${B} Nd4 Nxd4 exd4`, idee: ['O-O', 'Bc4'],
    contexte: 'Aucune pièce noire n’est sortie. Que fais-tu ?',
    pourquoi: 'Ton roi est à l’abri, et ta tour pourra venir en e1.',
    aussi: { Bc4: 'Ton fou va viser f7 avant qu’un pion le chasse.' },
    fleches: ['f1e1'],
  }),
  s('cd4', 3, {
    avant: `${CD4} c6`, idee: ['Bc4', 'Ba4'],
    contexte: 'Leur pion attaque ton fou.',
    pourquoi: 'Ton fou recule et vise f7, à côté de leur roi.',
    aussi: { Ba4: 'Ton fou est en sécurité. En c4, il viserait f7 en plus.' },
    fleches: ['c4f7'],
  }),
  s('cd4', 4, {
    avant: `${CD4} c6 Bc4 Nf6`, idee: ['Re1', 'd3'],
    contexte: 'Leur cavalier attaque ton pion e4.',
    pourquoi: 'Ta tour garde e4. Et leur roi n’a pas encore roqué.',
    aussi: { d3: 'Ton pion garde e4, et ton fou de c1 peut sortir.' },
    fleches: ['e1e4'],
  }),
  s('cd4', 5, {
    avant: `${CD4} c6 Bc4 Nf6 Re1 d6`, idee: ['d3', 'c3'],
    contexte: 'Il te reste un fou à libérer. Quel pion bouges-tu ?',
    pourquoi: 'Ton pion ouvre la route à ton fou de c1, et il garde e4 et c4.',
    aussi: { c3: 'Ton pion attaque d4, leur pion avancé.' },
    fleches: ['d3e4', 'd3c4'],
  }),
  s('cd4', 6, {
    avant: `${CD4} c6 Bc4 d5`, idee: ['exd5'],
    contexte: 'Leur pion attaque ton fou et ton pion e4.',
    pourquoi: 'Tu prends d5, et la colonne e s’ouvre devant leur roi.',
    fleches: ['f1e1'],
  }),
  s('cd4', 7, {
    avant: `${CD4} c6 Bc4 d5 exd5 cxd5`, idee: ['Bb5+'],
    contexte: 'Leur pion attaque encore ton fou. Sauve-le sans perdre de temps.',
    pourquoi: 'Ton fou part avec échec. Ta tour viendra ensuite en e1.',
    fleches: ['b5e8', 'f1e1'],
  }),
  s('cd4', 8, {
    avant: `${CD4} c6 Bc4 b5`, idee: ['Bb3'],
    contexte: 'Leur pion b attaque ton fou à son tour.',
    pourquoi: 'Ton fou reste sur la diagonale qui mène à f7.',
    fleches: ['b3f7'],
  }),
  s('cd4', 9, {
    avant: `${CD4} Bc5`, idee: ['d3', 'Bc4'],
    contexte: 'Leur fou garde le pion d4. Fais sortir ton fou de c1.',
    pourquoi: 'Ton pion ouvre la route à ce fou, et il garde e4.',
    aussi: { Bc4: 'Ton fou vise f7. Ton pion d3 viendra ensuite.' },
    fleches: ['d3e4'],
  }),
  s('cd4', 10, {
    avant: `${CD4} Nf6`, idee: ['e5', 'd3'],
    contexte: 'Leur cavalier attaque e4. Tu peux défendre, ou faire mieux.',
    pourquoi: 'Ton pion avance et chasse le cavalier.',
    aussi: { d3: 'Ton pion garde e4 et libère ton fou de c1.' },
    fleches: ['e5f6'],
  }),
  s('cd4', 11, {
    avant: `${CD4} Nf6 e5 Nd5`, idee: ['d3'],
    contexte: 'Leur cavalier s’est installé en d5. Continue de sortir tes pièces.',
    pourquoi: 'Ton pion bloque leur pion d4, et ton fou de c1 peut sortir.',
    fleches: ['c1g5'],
  }),
];
