import type { Situation } from '../types.ts';

const D = 'd4 Nf6 c4 e6';
const N = `${D} Nc3 Bb4`;
const DEUX = `${N} e3 b6 Bd3 Bb7`;
const SAUT = `${DEUX} Nf3 Ne4`;
const F5 = `${SAUT} O-O f5`;
const A3 = `${SAUT} a3`;
/** La partie complète, à partir de la tour prise en a1. */
const TOUR = `${A3} Nxc3 bxc3 Bxc3+ Bd2 Bxa1 Qxa1`;
const FIN = `${TOUR} Qf6 O-O Bxf3 gxf3 Qxf3 Qb2 O-O Rb1`;
const FD2 = `${N} Bd2 b6`;
const FD2B = `${FD2} Nf3 Bb7 e3`;
const FG5 = `${N} Bg5 h6 Bh4`;
const FG5B = `${FG5} b6 e3 Bb7 Nf3`;
const DC2 = `${N} Qc2 O-O`;
const DC2B = `${DC2} a3 Bxc3+ Qxc3`;
const P3 = `${N} a3 Bxc3+ bxc3`;
const P3B = `${P3} b6 Nf3 Bb7`;
const CF3 = `${D} Nf3 Bb4+`;
const CF3B = `${CF3} Bd2 a5`;
const SANS = 'd4 Nf6 Nf3 e6 Bf4';
const SANSB = `${SANS} b6 e3 Bb7 Bd3`;

const s = (station: string, n: number, x: Omit<Situation, 'id' | 'station'>): Situation => ({ id: `nimzo-indian-${station}-${String(n).padStart(2, '0')}`, station, ...x });

export const SITUATIONS: Situation[] = [
  // Les premiers coups
  s('bases', 1, {
    avant: 'd4', idee: ['Nf6', 'd5'],
    contexte: 'Les Blancs commencent par d4. Ils aimeraient jouer e4 ensuite. Quel coup joues-tu pour aller vers la Nimzo-Indian ?',
    pourquoi: 'Ton cavalier garde e4. Toute la Nimzo-Indian tourne autour de cette case.',
    aussi: { d5: 'Ton pion garde e4. C’est très bon aussi, mais la Nimzo-Indian commence par le cavalier.' },
    fleches: ['f6e4'],
  }),
  s('bases', 2, {
    avant: 'd4 Nf6 c4', idee: ['e6'],
    contexte: 'Ton cavalier garde e4. Quelle pièce veux-tu sortir ensuite, et comment lui ouvrir la route ?',
    pourquoi: 'Ce pion ouvre la route à ton fou de f8. Il pourra aller en b4.',
    fleches: ['f8b4'],
  }),
  s('bases', 3, {
    avant: `${D} Nc3`, idee: ['Bb4', 'd5'],
    contexte: 'Leur cavalier c3 garde e4 et prépare l’avance du pion e. Comment l’en empêcher ?',
    pourquoi: 'Ton fou cloue le cavalier devant leur roi. Ce cavalier ne peut plus bouger : il ne garde plus e4.',
    aussi: { d5: 'Ton pion garde e4. C’est solide, mais la Nimzo-Indian cloue le cavalier.' },
    fleches: ['b4e1'],
  }),
  s('bases', 4, {
    avant: `${N} e4`, idee: ['Nxe4'],
    contexte: 'Les Blancs avancent quand même en e4. Ce pion est-il protégé ?',
    pourquoi: 'Non : leur cavalier c3 est cloué par ton fou. Tu gagnes un pion.',
    fleches: ['b4e1', 'e4c3'],
  }),
  s('bases', 5, {
    avant: `${N} f3`, idee: ['d5', 'c5'],
    contexte: 'Leur pion f3 prépare e4. Comment garder cette case ?',
    pourquoi: 'Ton pion et ton cavalier f6 gardent e4 ensemble.',
    aussi: { c5: 'Tu attaques d4 pendant que les Blancs jouent un coup lent. C’est bon aussi.' },
    fleches: ['d5e4', 'f6e4'],
  }),
  s('bases', 6, {
    avant: `${N} Qb3`, idee: ['a5', 'c5', 'Nc6'],
    contexte: 'Leur dame attaque ton fou b4. Que fais-tu ?',
    pourquoi: 'Ton pion protège ton fou, et le cavalier c3 reste cloué.',
    aussi: {
      c5: 'Ton pion protège ton fou et attaque d4. C’est très bon.',
      Nc6: 'Ton cavalier sort et protège ton fou.',
    },
    fleches: ['a5b4'],
  }),
  s('bases', 7, {
    avant: `${N} Qa4`, idee: ['Nc6', 'c5'],
    contexte: 'Leur dame vient en a4 et attaque ton fou b4. Peux-tu le protéger en sortant une pièce ?',
    pourquoi: 'Ton cavalier sort et protège ton fou.',
    aussi: { c5: 'Ton pion protège ton fou et attaque d4. C’est très bon aussi.' },
    fleches: ['c6b4'],
  }),
  // La case e4
  s('bases', 8, {
    avant: `${N} e3`, idee: ['b6', 'O-O', 'd5', 'c5'],
    contexte: 'Les Blancs ouvrent la route à leur fou de f1. Ton pion e6 enferme le tien en c8. Que prépares-tu ?',
    pourquoi: 'Ton fou de c8 pourra sortir en b7. De là, il visera e4.',
    aussi: {
      'O-O': 'Ton roi est à l’abri. C’est très bon. Le pion b6 peut venir après.',
      d5: 'Ton pion garde e4. C’est très bon aussi, mais ton fou de c8 reste enfermé.',
      c5: 'Tu attaques d4. C’est bon aussi, mais ici on vise surtout e4.',
    },
    fleches: ['c8b7'],
  }),
  s('bases', 9, {
    avant: `${N} e3 b6 Bd3`, idee: ['Bb7'],
    contexte: 'Leur fou sort en d3 et vise e4. Laquelle de tes pièces peut viser e4, elle aussi ?',
    pourquoi: 'Ton fou vise e4 et, au bout de la diagonale, le pion g2.',
    fleches: ['b7g2'],
  }),
  s('bases', 10, {
    avant: `${N} e3 b6 Qf3`, idee: ['Nc6', 'd5'],
    contexte: 'Ton pion b a bougé. Leur dame voit maintenant ta tour a8. Que fais-tu ?',
    pourquoi: 'Ton cavalier sort et bouche la diagonale : leur dame ne voit plus ta tour.',
    aussi: { d5: 'Ton pion bouche la diagonale et garde e4.' },
    erreurs: { 'O-O': 'Leur dame prend ta tour en a8.' },
  }),
  s('bases', 11, {
    avant: `${DEUX} Nge2`, idee: ['Bxg2'],
    contexte: 'Leur cavalier va en e2, et non en f3. Quel pion blanc n’a plus de gardien ?',
    pourquoi: 'Le pion g2, et ta diagonale est ouverte jusque-là. Tu le prends et tu attaques la tour h1.',
    fleches: ['g2h1'],
  }),
  s('bases', 12, {
    avant: `${DEUX} Qe2`, idee: ['Bxg2'],
    contexte: 'Leur dame va en e2. Est-ce qu’elle garde g2 ?',
    pourquoi: 'Non : leur pion f2 lui bouche la vue. Ton fou prend g2 et attaque la tour h1, qui ne peut pas se sauver.',
    fleches: ['g2h1'],
  }),
  s('bases', 13, {
    avant: `${DEUX} Nf3`, idee: ['Ne4', 'O-O', 'c5'],
    contexte: 'Ton fou b4 cloue le cavalier c3, et ton fou b7 vise e4. Comment en profiter ?',
    pourquoi: 'Ton cavalier s’installe en e4, protégé par ton fou b7. Il attaque c3 avec ton fou b4.',
    aussi: {
      'O-O': 'Ton roi se met à l’abri. C’est très bon. Mais leur roi peut roquer aussi, et le cavalier c3 ne sera plus cloué.',
      c5: 'Tu attaques d4. C’est bon aussi, mais la case e4 t’attendait.',
    },
    fleches: ['b7e4', 'e4c3', 'b4c3'],
  }),
  // Le roi à l'abri
  s('bases', 14, {
    avant: `${SAUT} O-O`, idee: ['f5'],
    contexte: 'Leur roi a roqué : le cavalier c3 n’est plus cloué. Deux pièces attaquent ton cavalier e4. Que fais-tu ?',
    pourquoi: 'Ton pion protège ton cavalier. Avec ton fou b7, cela fait deux gardiens.',
    fleches: ['f5e4', 'b7e4'],
  }),
  s('bases', 15, {
    avant: `${F5} Nxe4`, idee: ['fxe4'],
    contexte: 'Leur cavalier a pris le tien en e4. Avec quoi reprends-tu ?',
    pourquoi: 'Ton pion reprend et attaque deux pièces : le fou d3 et le cavalier f3.',
    fleches: ['e4d3', 'e4f3'],
  }),
  s('bases', 16, {
    avant: `${F5} Bxe4`, idee: ['fxe4'],
    contexte: 'Leur fou a pris ton cavalier e4. Avec quoi reprends-tu ?',
    pourquoi: 'Ton pion reprend et attaque leur cavalier f3. Ton fou b7 protège ce pion.',
    fleches: ['e4f3', 'b7e4'],
  }),
  s('bases', 17, {
    avant: `${F5} Qc2`, idee: ['Bxc3', 'Nxc3'],
    contexte: 'Leur dame se place derrière leur fou d3. Trois pièces blanches visent e4. Laquelle peux-tu enlever ?',
    pourquoi: 'Tu prends le cavalier c3 : il attaquait e4. Leur pion b2 reprend, et les pions blancs de la colonne c sont doublés.',
    aussi: { Nxc3: 'Ton cavalier s’échange contre celui de c3. C’est bon, mais il quitte la case e4.' },
  }),
  s('bases', 18, {
    avant: `${F5} Qc2 Bxc3 bxc3`, idee: ['O-O', 'd6'],
    contexte: 'Ton cavalier tient bien en e4. Que manque-t-il à ta position ?',
    pourquoi: 'Ton roi se met à l’abri, et ta tour soutient ton pion f5.',
    aussi: { d6: 'Ton pion garde la case e5. Pense à roquer juste après.' },
    fleches: ['f8f5'],
  }),
  s('bases', 19, {
    avant: `${SAUT} Bxe4`, idee: ['Bxe4', 'Bxc3+'],
    contexte: 'Leur fou a pris ton cavalier e4 tout de suite. Que fais-tu ?',
    pourquoi: 'Ton fou reprend. Tu as maintenant deux fous, et les Blancs n’en ont plus qu’un.',
    aussi: { 'Bxc3+': 'Tu prends d’abord en c3, avec échec. Ton autre fou pourra reprendre en e4 ensuite.' },
  }),
  // L'attaque
  s('attaque', 1, {
    avant: A3, idee: ['Nxc3', 'Bxc3+'],
    contexte: 'Leur pion attaque ton fou b4. Compte tes pièces qui visent c3. Que fais-tu ?',
    pourquoi: 'Ton cavalier prend et attaque leur dame. Si leur pion reprend, ton fou prend en c3 avec échec.',
    aussi: { 'Bxc3+': 'Tu prends avec échec, et ton cavalier reste en e4. C’est bon, mais prendre avec le cavalier attaquait aussi leur dame.' },
    fleches: ['c3d1', 'b4c3'],
  }),
  s('attaque', 2, {
    avant: `${A3} Nxc3 bxc3`, idee: ['Bxc3+'],
    contexte: 'Leur pion b a repris en c3. Vois-tu un échec ?',
    pourquoi: 'Ton fou attaque le roi et la tour a1 en même temps.',
    fleches: ['c3e1', 'c3a1'],
  }),
  s('attaque', 3, {
    avant: `${A3} Nxc3 bxc3 Bxc3+ Bd2`, idee: ['Bxa1'],
    contexte: 'Leur fou bouche l’échec. Qu’attaque encore ton fou c3 ?',
    pourquoi: 'La tour a1. Leur dame reprendra ton fou, mais une tour vaut plus qu’un fou. Et tu as un pion de plus.',
  }),
  s('attaque', 4, {
    avant: `${A3} Nxc3 bxc3 Bxc3+ Ke2`, idee: ['Bxa1', 'Bxf3+'],
    contexte: 'Leur roi a bougé pour sortir de l’échec. Que gagnes-tu ?',
    pourquoi: 'Ton fou prend la tour. Leur roi, lui, ne peut plus roquer.',
    aussi: { 'Bxf3+': 'Tu échanges d’abord en f3, avec échec. La tour a1 reste attaquée.' },
  }),
  s('attaque', 5, {
    avant: `${A3} Nxc3 Qb3`, idee: ['Bxa3'],
    contexte: 'Leur dame attaque ton cavalier c3 et ton fou b4. Comment t’en sortir ?',
    pourquoi: 'Ton fou prend un pion avant de s’échanger. Si les Blancs prennent ce fou, ton cavalier rentre en e4.',
    fleches: ['c3e4'],
  }),
  s('attaque', 6, {
    avant: `${A3} Nxc3 Qb3 Bxa3 Qxa3`, idee: ['Ne4'],
    contexte: 'Leur dame a pris ton fou. Elle attaque ton cavalier c3, et leur pion b2 aussi. Que fais-tu ?',
    pourquoi: 'Ton cavalier rentre en e4, protégé par ton fou b7. Tu as un pion de plus.',
    fleches: ['b7e4'],
  }),
  s('attaque', 7, {
    avant: `${SAUT} h3`, idee: ['Nxc3'],
    contexte: 'Les Blancs jouent un coup lent. Tu as deux pièces contre c3. Laquelle prend ?',
    pourquoi: 'Ton cavalier prend et attaque leur dame. Si leur pion reprend, ton fou prend en c3 avec échec.',
    fleches: ['c3d1', 'b4c3'],
  }),
  s('attaque', 8, {
    avant: `${SAUT} h3 Nxc3 bxc3`, idee: ['Bxc3+'],
    contexte: 'Leur pion a repris en c3. Vois-tu un échec utile ?',
    pourquoi: 'Ton fou donne échec et attaque la tour a1. Les Blancs doivent s’occuper de leur roi, et la tour tombe.',
    fleches: ['c3e1', 'c3a1'],
  }),
  s('attaque', 9, {
    avant: `${SAUT} Qd2`, idee: ['Nxd2', 'Bxc3'],
    contexte: 'Leur dame vient protéger c3. Est-elle bien placée ?',
    pourquoi: 'Non : ton cavalier e4 la prend. Tu gagnes une dame contre un cavalier.',
    aussi: { Bxc3: 'Ton fou attaque leur dame, et ton cavalier aussi. Tu gagnes beaucoup. Mais tu pouvais la prendre tout de suite.' },
  }),
  s('attaque', 10, {
    avant: `${SAUT} Bd2`, idee: ['Nxd2', 'Bxc3'],
    contexte: 'Leur fou protège c3 : le cavalier n’est plus cloué. Ton cavalier e4 est attaqué deux fois. Que fais-tu ?',
    pourquoi: 'Tu prends le fou. Ton cavalier s’échange, et les Blancs n’ont plus qu’un fou.',
    aussi: { Bxc3: 'Tu enlèves le cavalier qui attaquait e4. C’est bon aussi.' },
  }),
  s('attaque', 11, {
    avant: `${TOUR} Qf6 O-O`, idee: ['Bxf3'],
    contexte: 'Leur roi a roqué. Un cavalier le protège, en f3. Lesquelles de tes pièces visent ce cavalier ?',
    pourquoi: 'Ton fou b7 prend ce cavalier. Leur pion g reprend, et ta dame entre en f3.',
    fleches: ['f6f3'],
  }),
  s('attaque', 12, {
    avant: FIN, idee: ['f5'],
    contexte: 'Ta dame est seule près de leur roi. Comment amener ta tour f8 ?',
    pourquoi: 'Ton pion avance, et ta tour pourra passer par f6, puis g6.',
    fleches: ['f8f6'],
  }),
  s('attaque', 13, {
    avant: `${FIN} f5 Bf1`, idee: ['Rf6'],
    contexte: 'Leur fou revient garder g2. Les cases f7 et f6 sont libres devant ta tour. Comment continuer ?',
    pourquoi: 'Ta tour menace d’aller en g6 avec échec. Ta dame et ta tour viseraient alors g2 ensemble.',
    fleches: ['f6g6'],
  }),
  s('attaque', 14, {
    avant: `${FIN} f5 Bf1 Rf6 h3 Rg6+ Bg2`, idee: ['Qxg2#'],
    contexte: 'Leur fou bouche l’échec en g2. Combien de tes pièces visent cette case ?',
    pourquoi: 'Deux. Ta dame prend, ta tour g6 la protège : échec et mat.',
    fleches: ['g2g1', 'g6g2'],
  }),
  // Il sort son fou (Fd2 ou Fg5)
  s('fd2', 1, {
    avant: `${N} Bd2`, idee: ['b6', 'O-O', 'd5', 'c5'],
    contexte: 'Leur fou se met entre le cavalier c3 et leur roi : ce cavalier n’est plus cloué. Quel est ton plan ?',
    pourquoi: 'Le même que d’habitude : ton fou de c8 ira en b7 pour viser e4.',
    aussi: {
      'O-O': 'Ton roi est à l’abri. C’est très bon. Le pion b6 viendra ensuite.',
      d5: 'Ton pion garde e4. C’est bon aussi, mais ton fou de c8 reste enfermé.',
      c5: 'Tu attaques d4. C’est bon aussi.',
    },
    fleches: ['c8b7'],
  }),
  s('fd2', 2, {
    avant: `${FD2} Nf3`, idee: ['Bb7', 'O-O', 'Bxc3'],
    contexte: 'Leur cavalier sort en f3. Ton pion b6 a préparé un coup. Lequel ?',
    pourquoi: 'Ton fou prend la grande diagonale et vise e4.',
    aussi: {
      'O-O': 'Ton roi est à l’abri. Ton fou ira en b7 juste après.',
      Bxc3: 'Tu enlèves déjà le gardien de e4. Ton cavalier pourra y aller.',
    },
    fleches: ['b7e4'],
  }),
  s('fd2', 3, {
    avant: FD2B, idee: ['Bxc3', 'O-O'],
    contexte: 'Ton cavalier f6 et ton fou b7 visent e4. Une seule pièce blanche garde encore cette case. Que fais-tu ?',
    pourquoi: 'Tu prends le cavalier c3, le gardien de e4. Ton cavalier pourra s’y poser.',
    aussi: { 'O-O': 'Ton roi est à l’abri. Tu pourras encore prendre en c3 ensuite.' },
    fleches: ['f6e4'],
  }),
  s('fd2', 4, {
    avant: `${FD2B} Bxc3 Bxc3`, idee: ['Ne4', 'O-O', 'd6'],
    contexte: 'Leur fou a repris en c3. Qui garde encore e4 ?',
    pourquoi: 'Personne. Ton cavalier s’y pose et attaque leur fou c3.',
    aussi: {
      'O-O': 'Ton roi est à l’abri. Mais la case e4 était déjà libre.',
      d6: 'Ton pion garde e5. C’est solide, mais la case e4 était déjà libre.',
    },
    fleches: ['e4c3', 'b7e4'],
  }),
  s('fd2', 5, {
    avant: `${FD2B} Bxc3 bxc3`, idee: ['Ne4', 'O-O', 'd6'],
    contexte: 'Cette fois, leur pion reprend en c3. Leur cavalier c3 n’est plus là pour garder e4. Que fais-tu ?',
    pourquoi: 'Ton cavalier va en e4, où personne ne l’attaque. De là, ce cavalier vise le pion c3 et le fou d2.',
    aussi: {
      'O-O': 'Ton roi est à l’abri. La case e4 t’attend encore.',
      d6: 'Ton pion garde e5. C’est très solide.',
    },
    fleches: ['e4c3', 'e4d2'],
  }),
  s('fd2', 6, {
    avant: `${FD2B} Bxc3 Bxc3 Ne4 Bd3`, idee: ['Nxc3'],
    contexte: 'Leur fou d3 attaque ton cavalier e4. Que fais-tu ?',
    pourquoi: 'Ton cavalier s’échange contre leur fou c3. Leur pion b reprend, et les pions blancs de la colonne c sont doublés.',
  }),
  s('fd2', 7, {
    avant: `${FD2} e3 Bb7 Bd3`, idee: ['Bxg2'],
    contexte: 'Leur fou sort en d3, et leur cavalier g1 n’a pas bougé. Vois-tu un pion à prendre ?',
    pourquoi: 'Le pion g2, que personne ne garde. Tu le prends, et la tour h1 ne peut pas se sauver.',
    fleches: ['g2h1'],
  }),
  s('fd2', 8, {
    avant: `${FD2} a3`, idee: ['Bxc3'],
    contexte: 'Leur pion attaque ton fou b4. Que fais-tu ?',
    pourquoi: 'Tu prends le cavalier qui garde e4. Si leur fou reprend, ton cavalier peut aller en e4.',
    fleches: ['f6e4'],
  }),
  s('fd2', 9, {
    avant: `${FD2} e4`, idee: ['Bxc3'],
    contexte: 'Leur pion arrive en e4. Le cavalier c3 le protège. Que fais-tu ?',
    pourquoi: 'Tu enlèves le gardien. Si leur fou reprend, ton cavalier f6 prend le pion e4.',
    fleches: ['f6e4'],
  }),
  s('fd2', 10, {
    avant: `${N} Bg5`, idee: ['h6', 'b6', 'c5'],
    contexte: 'Leur fou cloue ton cavalier f6 devant ta dame. Que lui demandes-tu ?',
    pourquoi: 'Ton pion attaque leur fou : il doit reculer ou s’échanger.',
    aussi: {
      b6: 'Tu suis ton plan : fou en b7 ensuite.',
      c5: 'Tu attaques d4 pendant que leur fou est loin. C’est très bon aussi.',
    },
    fleches: ['h6g5'],
  }),
  s('fd2', 11, {
    avant: `${N} Bg5 h6 Bxf6`, idee: ['Qxf6', 'Bxc3+'],
    contexte: 'Leur fou a pris ton cavalier. Avec quoi reprends-tu ?',
    pourquoi: 'Ta dame reprend et sort. Tu as maintenant deux fous, et les Blancs n’en ont plus qu’un.',
    aussi: { 'Bxc3+': 'Tu prends d’abord en c3, avec échec. Ta dame reprendra en f6 ensuite.' },
  }),
  s('fd2', 12, {
    avant: `${FG5B}`, idee: ['g5', 'Bxc3+'],
    contexte: 'Leur fou h4 cloue ton cavalier f6, qui veut aller en e4. Comment le libérer ?',
    pourquoi: 'Ton pion chasse leur fou en g3. Ton cavalier n’est plus cloué et peut aller en e4.',
    aussi: { 'Bxc3+': 'Tu donnes aux Blancs des pions doublés. C’est bon aussi.' },
    fleches: ['g5h4', 'f6e4'],
  }),
  s('fd2', 13, {
    avant: `${FG5B} g5 Bg3 Ne4 Bd3`, idee: ['Nxc3'],
    contexte: 'Leur fou attaque ton cavalier e4, mais c3 est visé deux fois. Que fais-tu ?',
    pourquoi: 'Ton cavalier prend et attaque leur dame. Si leur pion reprend, ton fou prend en c3 avec échec.',
    fleches: ['c3d1', 'b4c3'],
  }),
  // Sa dame garde e4
  s('dc2', 1, {
    avant: `${N} Qc2`, idee: ['O-O', 'd5'],
    contexte: 'Leur dame garde e4 et protège c3. Que fais-tu d’abord ?',
    pourquoi: 'Ton roi se met à l’abri. Si les Blancs jouent e4, tu auras d5 pour répondre.',
    aussi: { d5: 'Ton pion garde e4 tout de suite. C’est très bon aussi.' },
    erreurs: { b6: 'C’est trop tôt ici : leur dame soutient e4, et les Blancs prennent tout le centre.' },
  }),
  s('dc2', 2, {
    avant: `${DC2} a3`, idee: ['Bxc3+'],
    contexte: 'Leur pion attaque ton fou. Reculer ou prendre ?',
    pourquoi: 'Tu prends le cavalier c3, avec échec. Leur dame va reprendre, et elle quittera c2.',
    fleches: ['c3e1'],
  }),
  s('dc2', 3, {
    avant: DC2B, idee: ['b6', 'd5', 'd6'],
    contexte: 'Leur dame a repris en c3. Vise-t-elle encore e4 ?',
    pourquoi: 'Non. Tu reprends ton plan : ton fou de c8 sortira en b7.',
    aussi: {
      d5: 'Ton pion prend le centre et garde e4. C’est très bon aussi.',
      d6: 'Ton pion garde e5. C’est solide.',
    },
    fleches: ['c8b7'],
  }),
  s('dc2', 4, {
    avant: `${DC2B} b6 Nf3`, idee: ['Bb7', 'd5'],
    contexte: 'Ton pion b6 a préparé quelque chose. Quoi ?',
    pourquoi: 'Ton fou sort et vise e4 avec ton cavalier f6.',
    aussi: { d5: 'Ton pion garde e4. C’est bon aussi, et ton fou pourra sortir ensuite.' },
    fleches: ['b7e4', 'f6e4'],
  }),
  s('dc2', 5, {
    avant: `${DC2B} b6 Nf3 Bb7 e3`, idee: ['Ne4', 'd5', 'd6'],
    contexte: 'Leur dame est en c3. Aucune pièce blanche ne garde e4. Que fais-tu ?',
    pourquoi: 'Ton cavalier s’installe et attaque leur dame, qui doit bouger encore.',
    aussi: {
      d5: 'Ton pion prend le centre. C’est très bon aussi.',
      d6: 'Ton pion garde e5. C’est solide, et la case e4 reste à toi.',
    },
    fleches: ['e4c3', 'b7e4'],
  }),
  s('dc2', 6, {
    avant: `${DC2B} b6 Nf3 Bb7 Bg5`, idee: ['h6', 'd6'],
    contexte: 'Leur fou cloue ton cavalier f6. Que lui demandes-tu ?',
    pourquoi: 'Ton pion attaque leur fou : il doit reculer ou s’échanger.',
    aussi: { d6: 'Ton pion garde e5, et ton cavalier b8 pourra sortir en d7.' },
    fleches: ['h6g5'],
  }),
  s('dc2', 7, {
    avant: `${DC2} e4`, idee: ['d5', 'c5'],
    contexte: 'Les Blancs prennent tout le centre avec e4. Comment le contester ?',
    pourquoi: 'Ton pion attaque e4 et c4. Si les Blancs avancent en e5, ton cavalier ira en e4.',
    aussi: { c5: 'Tu attaques d4. C’est bon aussi, mais la suite est plus compliquée.' },
    fleches: ['d5e4', 'd5c4'],
  }),
  s('dc2', 8, {
    avant: `${DC2} e4 d5 e5`, idee: ['Ne4'],
    contexte: 'Leur pion attaque ton cavalier f6. Où va-t-il ?',
    pourquoi: 'En e4, ta case. Ton pion d5 y protège ton cavalier, qui attaque c3.',
    fleches: ['d5e4', 'e4c3'],
  }),
  s('dc2', 9, {
    avant: `${DC2} e4 d5 e5 Ne4 a3`, idee: ['Bxc3+'],
    contexte: 'Leur pion a3 attaque ton fou. Ton cavalier est bien placé en e4. Que fais-tu ?',
    pourquoi: 'Tu prends en c3 avec échec. Leur pion reprend, et ton cavalier garde sa case.',
    fleches: ['c3e1'],
  }),
  s('dc2', 10, {
    avant: `${DC2} Nf3`, idee: ['d5', 'c5'],
    contexte: 'Leur dame soutient e4, et leur pion e veut y aller. Comment l’arrêter ?',
    pourquoi: 'Ton pion garde e4 avec ton cavalier.',
    aussi: { c5: 'Tu attaques d4 pour distraire les Blancs. C’est bon aussi.' },
    fleches: ['d5e4', 'f6e4'],
  }),
  // Il attaque ton fou avec a3
  s('a3', 1, {
    avant: `${N} a3`, idee: ['Bxc3+'],
    contexte: 'Leur pion attaque ton fou tout de suite. Que fais-tu ?',
    pourquoi: 'Tu prends le cavalier c3, avec échec. Leur pion b reprend, et les pions blancs de la colonne c sont doublés.',
    erreurs: { Ba5: 'Les Blancs jouent b4, puis c5 : ton fou n’a plus de case sûre.' },
    fleches: ['c3e1'],
  }),
  s('a3', 2, {
    avant: P3, idee: ['b6', 'O-O', 'c5', 'd5'],
    contexte: 'Leur cavalier c3 est parti. Tu veux viser e4. Que prépares-tu ?',
    pourquoi: 'Ton fou de c8 pourra sortir en b7 et viser e4.',
    aussi: {
      'O-O': 'Ton roi est à l’abri. C’est bon aussi. Le pion b6 viendra ensuite.',
      c5: 'Ton pion attaque d4 et bloque leurs pions doublés. C’est bon aussi.',
      d5: 'Ton pion garde e4. C’est bon aussi, mais ton fou de c8 reste enfermé.',
    },
    fleches: ['c8b7'],
  }),
  s('a3', 3, {
    avant: `${P3} b6 f3`, idee: ['d5', 'd6', 'Nc6'],
    contexte: 'Leur pion f3 prépare e4. Comment garder cette case ?',
    pourquoi: 'Ton pion et ton cavalier f6 gardent e4 ensemble.',
    aussi: {
      d6: 'Tu laisses venir e4, mais tu gardes e5. C’est solide.',
      Nc6: 'Ton cavalier sort. Il pourra aller en a5 attaquer le pion c4.',
    },
    fleches: ['d5e4', 'f6e4'],
  }),
  s('a3', 4, {
    avant: `${P3} b6 Nf3`, idee: ['Bb7', 'd6', 'Ba6'],
    contexte: 'Leur cavalier sort en f3. Quelle autre pièce peut venir viser e4 ?',
    pourquoi: 'Ton fou prend la grande diagonale et vise e4.',
    aussi: {
      d6: 'Ton pion garde e5. Ton fou pourra sortir ensuite.',
      Ba6: 'Ton fou attaque le pion c4, difficile à protéger. C’est bon aussi.',
    },
    fleches: ['b7e4'],
  }),
  s('a3', 5, {
    avant: `${P3} b6 e3 Bb7 Bd3`, idee: ['Bxg2'],
    contexte: 'Leur fou sort en d3. Leur cavalier g1 et leur dame n’ont pas bougé. Vois-tu une prise ?',
    pourquoi: 'Le pion g2, que personne ne garde. Tu le prends, et la tour h1 est perdue pour les Blancs.',
    fleches: ['g2h1'],
  }),
  s('a3', 6, {
    avant: `${P3B} e3`, idee: ['Ne4', 'O-O', 'd6'],
    contexte: 'Aucune pièce blanche ne garde e4. Quel est ton coup préféré ?',
    pourquoi: 'Ton cavalier se pose en e4 et attaque le pion c3.',
    aussi: {
      'O-O': 'Ton roi est à l’abri. La case e4 t’attend encore.',
      d6: 'Ton pion garde e5. C’est solide, et la case e4 reste à toi.',
    },
    fleches: ['e4c3', 'b7e4'],
  }),
  s('a3', 7, {
    avant: `${P3B} e3 Ne4 Bd3`, idee: ['f5', 'O-O', 'd6'],
    contexte: 'Leur fou attaque ton cavalier e4. Comment garder ton cavalier là ?',
    pourquoi: 'Ton pion le protège avec ton fou b7. Si leur fou prend, ton pion reprend.',
    aussi: {
      'O-O': 'Ton roi est à l’abri, et ton fou b7 protège déjà ton cavalier.',
      d6: 'Ton pion garde e5, et ton fou b7 protège déjà ton cavalier.',
    },
    fleches: ['f5e4', 'b7e4'],
  }),
  s('a3', 8, {
    avant: `${P3B} e3 Ne4 Bd3 f5 O-O`, idee: ['O-O', 'c5', 'Nxc3', 'd6'],
    contexte: 'Leur roi est à l’abri. Ton cavalier est solide en e4. Que fais-tu ?',
    pourquoi: 'Ton roi se met à l’abri, et ta tour soutient ton pion f5.',
    aussi: {
      c5: 'Ton pion attaque d4. Pense à roquer juste après.',
      Nxc3: 'Ton cavalier prend un pion et attaque leur dame. C’est jouable, mais ton roi attend encore.',
      d6: 'Ton pion garde e5. Pense à roquer juste après.',
    },
    fleches: ['f8f5'],
  }),
  s('a3', 9, {
    avant: `${P3B} e3 Ne4 Qc2`, idee: ['f5', 'c5', 'O-O'],
    contexte: 'Leur dame attaque ton cavalier e4 et protège c3. Que fais-tu ?',
    pourquoi: 'Ton pion protège ton cavalier. Leur fou peut venir en d3 : e4 tiendra quand même.',
    aussi: {
      c5: 'Ton pion attaque d4, et ton fou b7 protège déjà ton cavalier.',
      'O-O': 'Ton roi est à l’abri, et ton fou b7 protège déjà ton cavalier.',
    },
    fleches: ['f5e4', 'b7e4'],
  }),
  s('a3', 10, {
    avant: `${P3B} Bg5`, idee: ['h6', 'd6'],
    contexte: 'Leur fou cloue ton cavalier f6 devant ta dame. Que lui demandes-tu ?',
    pourquoi: 'Ton pion attaque leur fou : il doit reculer ou s’échanger.',
    aussi: { d6: 'Ton pion garde e5, et ton cavalier b8 pourra sortir en d7.' },
    fleches: ['h6g5'],
  }),
  // Il évite la Nimzo avec Cf3
  s('cf3', 1, {
    avant: `${D} Nf3`, idee: ['Bb4+', 'd5', 'b6'],
    contexte: 'Leur cavalier de b1 n’est pas sorti. Ton fou peut-il quand même aller à sa case ?',
    pourquoi: 'Oui, et c’est échec. Les Blancs doivent y répondre tout de suite.',
    aussi: {
      d5: 'Ton pion garde e4. C’est très bon aussi, mais ton fou avait déjà sa case.',
      b6: 'Tu prépares fou en b7 d’abord. C’est très bon aussi.',
    },
    fleches: ['b4e1'],
  }),
  s('cf3', 2, {
    avant: `${CF3} Bd2`, idee: ['a5', 'Bxd2+', 'Be7'],
    contexte: 'Leur fou bouche l’échec et attaque ton fou b4. Comment garder ton fou là ?',
    pourquoi: 'Ton pion protège ton fou. Si les Blancs prennent, ton pion reprend, et ta tour a8 voit leur pion a2.',
    aussi: {
      'Bxd2+': 'Tu échanges les fous. C’est simple et solide.',
      Be7: 'Ton fou recule. C’est solide aussi.',
    },
    fleches: ['a5b4'],
  }),
  s('cf3', 3, {
    avant: `${CF3B} Bxb4`, idee: ['axb4'],
    contexte: 'Leur fou a pris le tien en b4. Que fais-tu ?',
    pourquoi: 'Ton pion reprend. Il empêche leur cavalier de venir en c3, et ta tour a8 attaque le pion a2.',
    fleches: ['b4c3', 'a8a2'],
  }),
  s('cf3', 4, {
    avant: `${CF3B} Nc3`, idee: ['b6', 'O-O', 'd5'],
    contexte: 'Leur cavalier arrive en c3. Tu as déjà vu une position semblable. Quel est ton plan ?',
    pourquoi: 'Ton fou de c8 ira en b7 pour viser e4. C’est le même plan que dans la Nimzo-Indian.',
    aussi: {
      'O-O': 'Ton roi est à l’abri. Le pion b6 viendra ensuite.',
      d5: 'Ton pion garde e4. C’est bon aussi, mais ton fou de c8 reste enfermé.',
    },
    fleches: ['c8b7'],
  }),
  s('cf3', 5, {
    avant: `${CF3B} Nc3 b6 e3`, idee: ['Bb7', 'Bxc3', 'O-O'],
    contexte: 'Quelle pièce attend encore sa sortie sur la grande diagonale ?',
    pourquoi: 'Ton fou sort et vise e4.',
    aussi: {
      Bxc3: 'Tu enlèves déjà le gardien de e4. Ton cavalier pourra y aller.',
      'O-O': 'Ton roi est à l’abri. Ton fou ira en b7 juste après.',
    },
    fleches: ['b7e4'],
  }),
  s('cf3', 6, {
    avant: `${CF3B} Nc3 b6 e3 Bb7 Bd3`, idee: ['O-O', 'Bxc3'],
    contexte: 'Tes deux fous sont sortis. Que manque-t-il ?',
    pourquoi: 'Ton roi se met à l’abri, et ta tour quitte le coin.',
    aussi: { Bxc3: 'Tu enlèves le cavalier qui garde e4. Pense à roquer juste après.' },
  }),
  s('cf3', 7, {
    avant: `${CF3B} Nc3 b6 a3`, idee: ['Bxc3'],
    contexte: 'Leur pion attaque ton fou b4. Ton pion a5 le protège. Est-ce que ça suffit ?',
    pourquoi: 'Non : un pion contre un fou, c’est un mauvais échange. Tu prends plutôt le cavalier qui garde e4.',
    fleches: ['f6e4'],
  }),
  s('cf3', 8, {
    avant: `${CF3} Nc3`, idee: ['b6', 'O-O', 'd5'],
    contexte: 'Leur cavalier bouche l’échec en c3. Que reconnais-tu ?',
    pourquoi: 'C’est la Nimzo-Indian : leur cavalier est cloué. Ton fou de c8 ira en b7.',
    aussi: {
      'O-O': 'Ton roi est à l’abri. C’est très bon. Le pion b6 viendra ensuite.',
      d5: 'Ton pion garde e4. C’est bon aussi, mais ton fou de c8 reste enfermé.',
    },
    fleches: ['c8b7', 'b4e1'],
  }),
  s('cf3', 9, {
    avant: `${CF3} Nbd2 b6 a3`, idee: ['Bxd2+'],
    contexte: 'Leur pion a3 attaque ton fou b4. Leur cavalier d2 veut garder e4. Que fais-tu ?',
    pourquoi: 'Tu prends le cavalier, avec échec. Ton autre fou ira ensuite en b7.',
    fleches: ['c8b7'],
  }),
  s('cf3', 10, {
    avant: `${CF3} Nbd2 b6 a3 Bxd2+ Bxd2 Bb7 e3`, idee: ['Ne4', 'O-O', 'd6'],
    contexte: 'Leur cavalier d2 est parti. Quelle case n’a plus de gardien ?',
    pourquoi: 'La case e4 : aucune pièce blanche ne la garde. Ton cavalier s’y pose et attaque leur fou d2.',
    aussi: {
      'O-O': 'Ton roi est à l’abri. La case e4 t’attend encore.',
      d6: 'Ton pion garde e5. C’est solide, et la case e4 reste à toi.',
    },
    fleches: ['b7e4', 'e4d2'],
  }),
  // Il ne joue pas c4
  s('sansc4', 1, {
    avant: 'd4 Nf6 Nf3', idee: ['e6', 'd5', 'b6'],
    contexte: 'Les Blancs ne jouent pas c4. Par quoi commences-tu ?',
    pourquoi: 'Comme d’habitude : ce pion ouvre la route à ton fou de f8.',
    aussi: {
      d5: 'Ton pion garde e4. C’est très bon aussi.',
      b6: 'Tu prépares déjà fou en b7. C’est très bon aussi.',
    },
    fleches: ['f8b4'],
  }),
  s('sansc4', 2, {
    avant: 'd4 Nf6 Bf4', idee: ['e6', 'd5', 'g6'],
    contexte: 'Leur fou sort tout de suite en f4. Que joues-tu ?',
    pourquoi: 'Le même coup que d’habitude : ton fou de f8 pourra sortir.',
    aussi: {
      d5: 'Ton pion garde e4. C’est très bon aussi.',
      g6: 'Ton fou de f8 pourrait sortir en g7. C’est bon, mais c’est un autre plan.',
    },
    fleches: ['f8b4'],
  }),
  s('sansc4', 3, {
    avant: 'd4 Nf6 Bf4 e6 e4', idee: ['Nxe4'],
    contexte: 'Les Blancs avancent en e4. Ce pion est-il protégé ?',
    pourquoi: 'Non : aucune pièce blanche ne le garde. Ton cavalier f6 surveillait cette case.',
  }),
  s('sansc4', 4, {
    avant: 'd4 Nf6 Nc3', idee: ['d5', 'e6'],
    contexte: 'Leur cavalier sort tout de suite en c3 et veut soutenir e4. Comment garder cette case ?',
    pourquoi: 'Ton pion et ton cavalier gardent e4 ensemble.',
    aussi: { e6: 'Ton fou pourra aller en b4. C’est jouable, mais les Blancs peuvent déjà pousser en e4.' },
    fleches: ['d5e4', 'f6e4'],
  }),
  s('sansc4', 5, {
    avant: SANS, idee: ['b6', 'd5', 'c5', 'Be7'],
    contexte: 'Aucun cavalier en c3 : rien à clouer. Quelle pièce peut viser e4 ?',
    pourquoi: 'Ton fou de c8, depuis b7. Ce pion lui ouvre la route.',
    aussi: {
      d5: 'Ton pion garde e4. C’est très bon aussi, mais ton fou de c8 reste enfermé.',
      c5: 'Tu attaques d4. C’est très bon aussi.',
      Be7: 'Ton fou sort et ton roi peut roquer. Le pion b6 viendra ensuite.',
    },
    fleches: ['c8b7'],
  }),
  s('sansc4', 6, {
    avant: `${SANS} b6 Nc3`, idee: ['Bb4', 'Bb7'],
    contexte: 'Leur cavalier vient quand même en c3. Qu’est-ce que ça change pour toi ?',
    pourquoi: 'Ton fou retrouve sa case b4 et cloue le cavalier devant leur roi.',
    aussi: { Bb7: 'Ton autre fou sort et vise e4. C’est bon aussi.' },
    fleches: ['b4e1'],
  }),
  s('sansc4', 7, {
    avant: SANSB, idee: ['Be7', 'c5', 'Nh5'],
    contexte: 'Ton fou b7 est sorti. Que manque-t-il pour roquer ?',
    pourquoi: 'Ton dernier fou sort. Il ne reste rien entre ton roi et ta tour.',
    aussi: {
      c5: 'Tu attaques d4. Ton fou de f8 sortira ensuite.',
      Nh5: 'Ton cavalier attaque leur fou f4. C’est bon aussi, mais il ne vise plus e4.',
    },
  }),
  s('sansc4', 8, {
    avant: `${SANSB} Be7 O-O`, idee: ['O-O', 'Nh5', 'c5'],
    contexte: 'Leur roi est à l’abri. Et le tien ?',
    pourquoi: 'Ton roi se met à l’abri, et ta tour quitte le coin.',
    aussi: {
      Nh5: 'Ton cavalier attaque leur fou f4. C’est très bon aussi. Pense à roquer juste après.',
      c5: 'Tu attaques d4. Pense à roquer juste après.',
    },
  }),
  s('sansc4', 9, {
    avant: `${SANSB} Be7 h3 O-O O-O`, idee: ['Ne4', 'd5', 'c5'],
    contexte: 'Ton roi est à l’abri. Quelle case ton cavalier f6 et ton fou b7 visent-ils ensemble ?',
    pourquoi: 'La case e4. Ton cavalier s’y pose, et ton fou b7 le protège.',
    aussi: {
      d5: 'Ton pion prend le centre et garde e4. C’est très bon aussi.',
      c5: 'Tu attaques d4. C’est très bon aussi.',
    },
    fleches: ['b7e4'],
  }),
];
