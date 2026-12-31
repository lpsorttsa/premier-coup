import type { Situation } from '../types.ts';

const D5 = 'e4 c6 d4 d5';
const FOU = `${D5} Nc3 dxe4 Nxe4 Bf5`;
const LIGNE = `${FOU} Ng3 Bg6 h4 h6 h5 Bh7 Nf3 e6 Bd3 Bxd3 Qxd3 Nf6 Bd2 Be7 O-O-O`.split(' ');
const apres = (n: number) => LIGNE.slice(0, n).join(' ');
const C2 = `${FOU} Ng3 Bg6 Be3 Nf6 Qd2 e6 N1e2 Nd5 O-O-O`;
const E5 = `${D5} e5 Bf5`;
const ECHANGE = `${D5} exd5 cxd5`;
const F3 = `${D5} f3 dxe4 fxe4 e5`;
const CF3 = 'e4 c6 Nf3 d5 Nc3 Bg4';

const s = (station: string, n: number, x: Omit<Situation, 'id' | 'station'>): Situation => ({ id: `caro-kann-${station}-${String(n).padStart(2, '0')}`, station, ...x });

export const SITUATIONS: Situation[] = [
  // Les premiers coups
  s('bases', 1, {
    avant: 'e4', idee: ['c6'],
    contexte: 'Les Blancs jouent e4. Quel est ton premier coup dans la Caro-Kann ?',
    pourquoi: 'Ce pion prépare d5. Et il ne gêne pas ton fou de c8.',
    fleches: ['c6d5'],
  }),
  s('bases', 2, {
    avant: 'e4 c6 d4', idee: ['d5'],
    contexte: 'Les Blancs ont deux pions au centre. Réponds-leur.',
    pourquoi: 'Ton pion attaque e4. S’il est pris, ton pion c6 reprend.',
    fleches: ['d5e4'],
  }),
  s('bases', 3, {
    avant: `${D5} Nc3`, idee: ['dxe4'],
    contexte: 'Leur cavalier protège e4. Que fais-tu de ton pion d5 ?',
    pourquoi: 'Tu échanges un pion du centre. Leur cavalier reprend, et ton fou pourra sortir en l’attaquant.',
    erreurs: { e6: 'Ton fou de c8 reste enfermé. C’est justement ce que la Caro-Kann évite.' },
  }),
  s('bases', 4, {
    avant: `${D5} Nc3 dxe4 Nxe4`, idee: ['Bf5'],
    contexte: 'Leur cavalier est en e4. Quelle pièce sort en premier ?',
    pourquoi: 'Ton fou sort avant e6 et attaque leur cavalier : il doit bouger ou être protégé.',
    erreurs: { e6: 'Trop tôt : tu fermes la porte, et ton fou de c8 est encore derrière.' },
    fleches: ['f5e4'],
  }),
  s('bases', 5, {
    avant: `${D5} Nd2`, idee: ['dxe4'],
    contexte: 'Leur cavalier sort par d2 au lieu de c3. Ton plan change-t-il ?',
    pourquoi: 'Non : tu prends en e4, leur cavalier reprend, et tu retrouves la même position.',
  }),
  s('bases', 6, {
    avant: 'e4 c6 Bc4', idee: ['d5'],
    contexte: 'Les Blancs sortent leur fou en c4 tout de suite.',
    pourquoi: 'Ton pion attaque leur pion et leur fou en même temps. Il est protégé par c6.',
    fleches: ['d5c4', 'd5e4'],
  }),
  // Le fou, puis la porte
  s('bases', 7, {
    avant: apres(9), idee: ['Bg6'],
    contexte: 'Leur cavalier attaque ton fou en f5.',
    pourquoi: 'Une seule case en arrière, et ton fou reste sur sa belle diagonale, vers c2.',
    fleches: ['g6c2'],
  }),
  s('bases', 8, {
    avant: apres(11), idee: ['h6'],
    contexte: 'Leur pion h avance. Que veut-il faire à ton fou ?',
    pourquoi: 'Il voulait l’attraper avec h5. Maintenant, ton fou a une cachette en h7.',
    erreurs: {
      e6: 'Le pion arrive en h5, et ton fou n’a plus de bonne case. La cachette d’abord, la porte ensuite.',
      Nf6: 'Ton cavalier ne suffit pas : leur pion arrive en h5 quand même, et ton fou est en danger.',
    },
    fleches: ['g6h7'],
  }),
  s('bases', 9, {
    avant: apres(13), idee: ['Bh7'],
    contexte: 'Leur pion est en h5. Il attaque ton fou.',
    pourquoi: 'La cachette est prête. Ton fou vise toujours c2, et personne ne peut le chasser.',
    erreurs: { Bf5: 'Leur cavalier prend ton fou. Tu avais une cachette en h7.' },
    fleches: ['h7c2'],
  }),
  s('bases', 10, {
    avant: apres(15), idee: ['e6', 'Nf6', 'Nd7'],
    contexte: 'Ton fou est bien caché. Continue de bâtir ta position.',
    pourquoi: 'Ton fou est dehors, alors tu peux fermer la porte. Ton autre fou a maintenant une sortie.',
    aussi: {
      Nf6: 'Ton cavalier sort vers le centre. Le pion e6 viendra juste après.',
      Nd7: 'Ton cavalier sort et surveille e5. Le pion e6 viendra juste après.',
    },
    fleches: ['f8d6'],
  }),
  s('bases', 11, {
    avant: `${FOU} Nc5`, idee: ['b6', 'e5'],
    contexte: 'Leur cavalier saute en c5 et vise ton pion b7. Que fais-tu ?',
    pourquoi: 'Ton pion chasse le cavalier. Il a bougé trois fois, et il doit encore partir.',
    aussi: { e5: 'Tu réponds au centre. Si le cavalier prend b7, ta dame va en b6 et l’attaque.' },
    fleches: ['b6c5'],
  }),
  // Le roi à l'abri
  s('bases', 12, {
    avant: apres(17), idee: ['Bxd3'],
    contexte: 'Les Blancs proposent d’échanger les fous.',
    pourquoi: 'Ton fou a fini son travail. Moins de pièces sur l’échiquier, c’est plus facile pour toi.',
  }),
  s('bases', 13, {
    avant: apres(19), idee: ['Nf6'],
    contexte: 'Les fous sont échangés. Quelle pièce sort maintenant ?',
    pourquoi: 'Ton cavalier surveille e4 et d5, et tu te rapproches du roque.',
    fleches: ['f6e4', 'f6d5'],
  }),
  s('bases', 14, {
    avant: apres(21), idee: ['Be7', 'Nbd7'],
    contexte: 'Il te reste des pièces à sortir avant de roquer.',
    pourquoi: 'Ton fou sort, et la route est libre entre ton roi et ta tour.',
    aussi: { Nbd7: 'Ton cavalier sort et soutient l’autre. Ton fou ira en e7 juste après.' },
  }),
  s('bases', 15, {
    avant: apres(23), idee: ['O-O', 'Nbd7'],
    contexte: 'Leur roi a fait le grand roque. Et le tien ?',
    pourquoi: 'Ton roi se met à l’abri, et ta tour entre en jeu.',
    aussi: { Nbd7: 'Ton dernier cavalier sort. Le roque peut venir au prochain coup.' },
  }),
  // L'attaque
  s('attaque', 1, {
    avant: C2, idee: ['Na6'],
    contexte: 'Leur roi vient d’aller en c1. Quelle pièce peut s’approcher de c2 ?',
    pourquoi: 'De a6, ton cavalier ira en b4. Avec ton fou en g6, ça fait deux pièces qui visent c2.',
    fleches: ['a6b4', 'g6c2'],
  }),
  s('attaque', 2, {
    avant: `${C2} Na6 c3`, idee: ['Nab4'],
    contexte: 'Leur pion c3 garde b4. Peux-tu y aller quand même ?',
    pourquoi: 'Oui ! Si le pion prend, ton fou de f8 reprend et attaque la dame, qui n’a plus de case.',
    fleches: ['b4c2', 'g6c2'],
  }),
  s('attaque', 3, {
    avant: `${C2} Na6 c3 Nab4 cxb4`, idee: ['Bxb4'],
    contexte: 'Les Blancs ont pris ton cavalier en b4. Avec quoi reprends-tu ?',
    pourquoi: 'Ton fou attaque leur dame en d2. Elle n’a aucune case sûre : tu la gagnes.',
    erreurs: { Nxb4: 'Tu reprends, mais leur dame reste en vie. Avec ton fou, elle était perdue.' },
    fleches: ['b4d2'],
  }),
  s('attaque', 4, {
    avant: `${C2} Na6 c3 Nab4 Qe1`, idee: ['Qa5'],
    contexte: 'La dame blanche s’est sauvée en e1. Amène une pièce de plus.',
    pourquoi: 'Ta dame arrive vers leur roi. Ton cavalier peut rester en b4 : leur attaque est trop lente.',
    fleches: ['a5a2'],
  }),
  s('attaque', 5, {
    avant: `${C2} Na6 c3 Nab4 Qe1 Qa5 a3`, idee: ['Qa4', 'Na2+'],
    contexte: 'Leur pion attaque ton cavalier. Faut-il reculer ?',
    pourquoi: 'Non : ta dame vise c2 elle aussi. Même s’ils prennent ton cavalier, tu fais mat.',
    aussi: { 'Na2+': 'Échec ! Leur roi doit sortir en d2, et ta dame va le poursuivre jusqu’au mat.' },
    fleches: ['a4c2', 'g6c2'],
  }),
  s('attaque', 6, {
    avant: `${C2} Na6 c3 Nab4 Qe1 Qa5 a3 Qa4 h3`, idee: ['Qc2#'],
    contexte: 'Fou, cavalier, dame : tout vise la même case. Mat en un coup.',
    pourquoi: 'Échec et mat. Ta dame est protégée, alors leur roi ne peut pas la prendre.',
    fleches: ['g6c2', 'b4c2'],
  }),
  s('attaque', 7, {
    avant: `${C2} Na6 c3 Nab4 a3`, idee: ['Na2#'],
    contexte: 'Les Blancs attaquent ton cavalier tout de suite. Regarde bien leur roi.',
    pourquoi: 'Échec et mat ! Ton cavalier attaque le roi, et ton fou lui interdit c2 et b1.',
    fleches: ['a2c1', 'g6b1'],
  }),
  s('attaque', 8, {
    avant: `${C2} Na6 c3 Nab4 Qe1 Qa5 a3 Qa4 axb4`, idee: ['Qc2#'],
    contexte: 'Cette fois, ils ont pris ton cavalier. L’attaque est-elle finie ?',
    pourquoi: 'Non : ton fou protège encore c2, et ta dame fait mat.',
    fleches: ['g6c2'],
  }),
  s('attaque', 9, {
    avant: `${FOU} Bd3`, idee: ['Qxd4'],
    contexte: 'Leur fou protège le cavalier. Mais il cache un pion à leur dame. Lequel ?',
    pourquoi: 'Le fou en d3 bloque la dame blanche : le pion d4 n’a plus de gardien. Il est à toi.',
    erreurs: { Bxe4: 'Correct, mais tu laisses passer un cadeau : le pion d4 n’avait plus de gardien.' },
    fleches: ['d8d4'],
  }),
  // Il avance en e5
  s('e5', 1, {
    avant: `${D5} e5`, idee: ['Bf5'],
    contexte: 'Les Blancs avancent en e5 au lieu d’échanger. Quel est ton plan ?',
    pourquoi: 'Le même que d’habitude : ton fou sort avant que tu joues e6.',
    erreurs: { e6: 'Tu fermes la porte trop tôt : ton fou de c8 reste derrière tes pions.' },
    fleches: ['c8f5'],
  }),
  s('e5', 2, {
    avant: `${E5} h4`, idee: ['h5'],
    contexte: 'Attention, piège. Leur pion h veut aider le pion g à attraper ton fou.',
    pourquoi: 'Ton pion arrête tout : leur pion g ne peut plus aller en g4 sans être pris.',
    erreurs: { e6: 'C’est le piège. Leurs pions avancent en g4, f3 et h5 : ton fou n’a plus de sortie.' },
    fleches: ['h5g4'],
  }),
  s('e5', 3, {
    avant: `${E5} Nf3`, idee: ['e6'],
    contexte: 'Ton fou est en f5. Quelle est la suite ?',
    pourquoi: 'Le fou est dehors, la porte peut se fermer. Tes pions d5 et e6 se tiennent.',
    fleches: ['e6d5'],
  }),
  s('e5', 4, {
    avant: `${E5} Nf3 e6 Be2`, idee: ['c5'],
    contexte: 'Leurs pions du centre se tiennent. Lequel attaques-tu ?',
    pourquoi: 'Le pion d4 protège le pion e5. S’il tombe, le pion e5 devient faible.',
    fleches: ['c5d4'],
  }),
  s('e5', 5, {
    avant: `${E5} Nf3 e6 Be2 c5 dxc5`, idee: ['Bxc5'],
    contexte: 'Les Blancs prennent ton pion en c5.',
    pourquoi: 'Tu reprends en sortant une pièce. Ton fou vise f2, tout près de leur roi.',
    fleches: ['c5f2'],
  }),
  s('e5', 6, {
    avant: `${E5} Nf3 e6 Be2 c5 O-O`, idee: ['Nc6'],
    contexte: 'Leur roi est à l’abri. Mets un attaquant de plus sur d4.',
    pourquoi: 'Ton cavalier et ton pion visent d4 ensemble. Les Blancs doivent le défendre.',
    fleches: ['c6d4', 'c5d4'],
  }),
  s('e5', 7, {
    avant: `${E5} Bd3`, idee: ['Bxd3'],
    contexte: 'Les Blancs proposent d’échanger les fous en d3.',
    pourquoi: 'C’est un bon échange : tes pions sont sur les cases blanches, alors ce fou te servira moins plus tard.',
  }),
  s('e5', 8, {
    avant: `${E5} Bd3 Bxd3 Qxd3`, idee: ['e6', 'c5'],
    contexte: 'Les fous sont échangés. Rends ta position solide, ou attaque d4.',
    pourquoi: 'Ton centre est solide. Le pion c5 viendra ensuite attaquer d4.',
    aussi: { c5: 'Tu attaques d4 tout de suite. Le pion e6 viendra protéger d5, et ton fou de f8 gardera c5.' },
  }),
  s('e5', 9, {
    avant: `${E5} g4`, idee: ['Be4', 'Bg6'],
    contexte: 'Leur pion g attaque ton fou.',
    pourquoi: 'Ton fou attaque la tour en h1. S’ils jouent f3, leur roi se découvre.',
    aussi: { Bg6: 'Ton fou recule et reste sur sa diagonale. Leurs pions avancés seront des cibles.' },
    fleches: ['e4h1'],
  }),
  s('e5', 10, {
    avant: `${E5} Nc3 e6 g4`, idee: ['Bg6'],
    contexte: 'Encore g4, mais cette fois leur cavalier est en c3. Où va ton fou ?',
    pourquoi: 'En e4, leur cavalier prendrait ton fou. En g6, il est tranquille.',
    erreurs: { Be4: 'Leur cavalier prend ton fou en e4. Regarde toujours qui garde la case.' },
    fleches: ['g6c2'],
  }),
  // Il échange en d5
  s('exd5', 1, {
    avant: `${D5} exd5`, idee: ['cxd5'],
    contexte: 'Les Blancs échangent en d5. Avec quoi reprends-tu ?',
    pourquoi: 'Ton pion reprend et garde le centre. La case c6 se libère pour ton cavalier.',
    erreurs: { Qxd5: 'Leur cavalier sort en c3 et attaque ta dame. Elle doit fuir : tu perds un coup.' },
    fleches: ['b8c6'],
  }),
  s('exd5', 2, {
    avant: `${ECHANGE} Bd3`, idee: ['Nc6', 'Nf6'],
    contexte: 'Leur fou en d3 surveille f5. Sors une pièce.',
    pourquoi: 'Ton cavalier prend sa meilleure case et attaque déjà d4.',
    aussi: { Nf6: 'Ton cavalier sort et surveille e4. L’autre ira en c6 juste après.' },
    fleches: ['c6d4'],
  }),
  s('exd5', 3, {
    avant: `${ECHANGE} Bd3 Nc6 c3`, idee: ['Nf6'],
    contexte: 'Leur pion d4 est protégé. Continue.',
    pourquoi: 'Ton deuxième cavalier sort. Il protège d5 et prépare la sortie de ton fou en g4.',
    fleches: ['c8g4'],
  }),
  s('exd5', 4, {
    avant: `${ECHANGE} Bd3 Nc6 c3 Nf6 Bf4`, idee: ['Bg4'],
    contexte: 'Ton fou de c8 a la route libre. Où va-t-il ?',
    pourquoi: 'Il sort en attaquant la dame blanche. La case f5, elle, était gardée par leur fou.',
    fleches: ['g4d1'],
  }),
  s('exd5', 5, {
    avant: `${ECHANGE} Bd3 Nc6 c3 Nf6 Bf4 Bg4 Qb3`, idee: ['Qd7'],
    contexte: 'La dame blanche vise ton pion b7. Ton fou ne le garde plus.',
    pourquoi: 'Ta dame protège b7 et rapproche ton roi du roque.',
    fleches: ['d7b7'],
  }),
  s('exd5', 6, {
    avant: `${ECHANGE} Bd3 Nc6 c3 Nf6 Bf4 Bg4 f3`, idee: ['Bh5', 'Bd7'],
    contexte: 'Leur pion chasse ton fou.',
    pourquoi: 'Ton fou reste actif. Et leur pion f3 prend la meilleure case de leur cavalier.',
    aussi: { Bd7: 'Ton fou se met en sécurité. Et leur pion f3 prend la meilleure case de leur cavalier.' },
  }),
  s('exd5', 7, {
    avant: `${ECHANGE} Bd3 Nc6 c3 Nf6 Bf4 Bg4 Qb3 Qd7 Nd2`, idee: ['e6'],
    contexte: 'Tes deux cavaliers et ton fou sont sortis. Il en reste un à libérer.',
    pourquoi: 'Ton fou de c8 est déjà dehors, alors e6 ne le gêne pas. L’autre fou peut sortir en d6.',
    fleches: ['f8d6'],
  }),
  s('exd5', 8, {
    avant: `${ECHANGE} Bb5+`, idee: ['Bd7', 'Nc6'],
    contexte: 'Leur fou te met en échec. Comment te défendre ?',
    pourquoi: 'Ton fou bloque et propose l’échange. Leur fou est attaqué, et rien ne le protège.',
    aussi: { Nc6: 'Ton cavalier bloque l’échec en sortant sur sa meilleure case.' },
    fleches: ['d7b5'],
  }),
  s('exd5', 9, {
    avant: `${ECHANGE} Nf3`, idee: ['Nc6', 'Nf6', 'Bg4'],
    contexte: 'Leur cavalier sort en premier. Que sors-tu ?',
    pourquoi: 'Ton cavalier vise d4, comme toujours dans cette position.',
    aussi: {
      Nf6: 'Ton cavalier sort et protège d5. L’autre ira en c6.',
      Bg4: 'Ton fou sort et cloue leur cavalier devant leur dame.',
    },
    fleches: ['c6d4'],
  }),
  s('exd5', 10, {
    avant: `${ECHANGE} Bd3 Nc6 Nf3`, idee: ['Bg4'],
    contexte: 'Leur cavalier protège d4. Peux-tu le gêner ?',
    pourquoi: 'Ton fou cloue le cavalier devant leur dame. C’est lui qui protège d4, et le voilà gêné.',
    fleches: ['g4d1'],
  }),
  // Il joue c4
  s('c4', 1, {
    avant: `${ECHANGE} c4`, idee: ['Nf6'],
    contexte: 'Leur pion c4 attaque ton pion d5.',
    pourquoi: 'Ton cavalier sort et protège d5 en même temps.',
    fleches: ['f6d5'],
  }),
  s('c4', 2, {
    avant: `${ECHANGE} c4 Nf6 Nc3`, idee: ['e6', 'Nc6'],
    contexte: 'Un deuxième attaquant vise d5. Que fais-tu ?',
    pourquoi: 'Un deuxième gardien pour d5, et la route s’ouvre pour ton fou de f8.',
    aussi: { Nc6: 'Ton cavalier sort et attaque leur pion d4 : c’est ta façon de répondre.' },
    fleches: ['e6d5'],
  }),
  s('c4', 3, {
    avant: `${ECHANGE} c4 Nf6 Nc3 e6 Nf3`, idee: ['Be7', 'Bb4'],
    contexte: 'Ton pion d5 est bien gardé. Prépare ton roque.',
    pourquoi: 'Ton fou sort, et il ne reste rien entre ton roi et ta tour.',
    aussi: { Bb4: 'Ton fou sort et cloue leur cavalier devant leur roi. Ton roque est prêt aussi.' },
  }),
  s('c4', 4, {
    avant: `${ECHANGE} c4 Nf6 Nc3 e6 Nf3 Be7 cxd5`, idee: ['Nxd5', 'exd5'],
    contexte: 'Les Blancs prennent en d5. Avec quoi reprends-tu ?',
    pourquoi: 'Ton cavalier s’installe devant leur pion d4. Ce pion est tout seul : aucun autre pion ne peut l’aider.',
    aussi: { exd5: 'Ton pion reprend. La position est égale, et ton fou de c8 a maintenant une sortie.' },
  }),
  s('c4', 5, {
    avant: `${ECHANGE} c4 Nf6 Nc3 e6 Nf3 Be7 cxd5 Nxd5 Bd3`, idee: ['O-O', 'Nc6'],
    contexte: 'Leur fou regarde h7. Ton roi est encore au centre.',
    pourquoi: 'Tu roques. Tes pièces sont proches de ton roi, et il garde h7.',
    aussi: { Nc6: 'Ton cavalier sort et attaque d4. Le roque viendra juste après.' },
  }),
  s('c4', 6, {
    avant: `${ECHANGE} c4 Nf6 cxd5`, idee: ['Nxd5'],
    contexte: 'Les Blancs échangent tout de suite en d5.',
    pourquoi: 'Ton cavalier reprend et bloque leur pion d4.',
    erreurs: { Qxd5: 'Leur cavalier sort en c3 et attaque ta dame. Reprends avec le cavalier.' },
  }),
  s('c4', 7, {
    avant: `${ECHANGE} c4 Nf6 Nc3 e6 Bg5`, idee: ['Be7', 'Nc6', 'Bb4'],
    contexte: 'Leur fou cloue ton cavalier devant ta dame.',
    pourquoi: 'Ton fou se met entre les deux : ton cavalier peut bouger de nouveau.',
    aussi: {
      Nc6: 'Ton cavalier sort et attaque d4. Ton fou ira en e7 ensuite pour libérer l’autre.',
      Bb4: 'Tu cloues leur cavalier à ton tour, et ton roque est prêt.',
    },
  }),
  s('c4', 8, {
    avant: `${ECHANGE} c4 Nf6 Nc3 e6 c5`, idee: ['b6', 'Be7'],
    contexte: 'Leur pion passe à côté et va en c5. Il n’attaque plus d5.',
    pourquoi: 'Tu attaques ce pion avancé. S’ils prennent, ton pion a reprend et ta tour s’ouvre.',
    aussi: { Be7: 'Ton fou sort et prépare ton roque. Tu attaqueras c5 avec b6 ensuite.' },
    fleches: ['b6c5'],
  }),
  s('c4', 9, {
    avant: `${ECHANGE} c4 Nf6 Nc3 e6 Nf3 Be7 cxd5 Nxd5 Bd3 Nc6 O-O`, idee: ['O-O'],
    contexte: 'Leur roi est à l’abri. Il te reste un coup important.',
    pourquoi: 'Ton roi aussi est à l’abri. Ensuite, tu pourras viser le pion d4.',
    fleches: ['c6d4'],
  }),
  // Il joue f3
  s('f3', 1, {
    avant: `${D5} f3`, idee: ['dxe4', 'e6', 'Qb6'],
    contexte: 'Les Blancs protègent e4 avec leur pion f. Que fais-tu ?',
    pourquoi: 'Si leur pion f reprend, leur roi perd un gardien, et tu pourras ouvrir le centre.',
    aussi: {
      e6: 'C’est solide. Mais ton fou de c8 reste derrière : prendre en e4 est plus simple.',
      Qb6: 'Ta dame vise d4 et b2. C’est bon aussi, mais prendre en e4 est plus simple.',
    },
  }),
  s('f3', 2, {
    avant: `${D5} f3 dxe4 fxe4`, idee: ['e5'],
    contexte: 'Leur pion f a repris en e4. C’est le moment de frapper.',
    pourquoi: 'Tu attaques d4, et tu ouvres la route de ta dame vers h4, où elle ferait échec.',
    erreurs: { e6: 'Trop timide : les Blancs gardent un grand centre. Frappe avec e5.' },
    fleches: ['e5d4', 'd8h4'],
  }),
  s('f3', 3, {
    avant: `${F3} Nf3`, idee: ['Bg4'],
    contexte: 'Leur cavalier attaque ton pion e5. Cloue-le.',
    pourquoi: 'Ton fou cloue le cavalier : s’il bouge, leur dame est prise.',
    erreurs: { exd4: 'Leurs pièces sortent toutes seules. Garde la tension, et sors ton fou.' },
    fleches: ['g4d1'],
  }),
  s('f3', 4, {
    avant: `${F3} Nf3 Bg4 Bc4`, idee: ['Nd7'],
    contexte: 'Leur fou vise f7. Le pion d4 a l’air gratuit. L’est-il vraiment ?',
    pourquoi: 'Tu gardes e5 et tu sors une pièce. Le pion d4 était un piège.',
    erreurs: { Qxd4: 'Leur fou prend en f7 avec échec, puis leur dame prend la tienne.' },
    fleches: ['d7e5'],
  }),
  s('f3', 5, {
    avant: `${F3} Nf3 Bg4 Bc4 Nd7 c3`, idee: ['Bd6', 'Bh5', 'b5'],
    contexte: 'Leur centre est protégé. Sors une autre pièce, sans lâcher e5.',
    pourquoi: 'Ton fou sort et protège e5 lui aussi.',
    aussi: {
      Bh5: 'Ton fou garde le cavalier cloué, et leur pion h ne pourra plus le chasser d’un coup.',
      b5: 'Tu chasses leur fou de la diagonale qui vise f7.',
    },
    fleches: ['d6e5'],
  }),
  s('f3', 6, {
    avant: `${F3} dxe5`, idee: ['Qh4+'],
    contexte: 'Ils ont pris ton pion e5. Leur pion f n’est plus là pour protéger le roi.',
    pourquoi: 'Échec ! Le roi doit bouger, ou le pion g avancer. Dans les deux cas, e4 est en danger.',
    fleches: ['h4e1', 'h4e4'],
  }),
  s('f3', 7, {
    avant: `${F3} dxe5 Qh4+ Ke2`, idee: ['Qxe4+'],
    contexte: 'Leur roi est sorti en e2. Continue.',
    pourquoi: 'Tu reprends ton pion avec échec, et leur roi reste au milieu.',
    fleches: ['e4e2'],
  }),
  s('f3', 8, {
    avant: `${F3} dxe5 Qh4+ g3`, idee: ['Qxe4+'],
    contexte: 'Ils ont bloqué avec le pion g, qui attaque ta dame. Où va-t-elle ?',
    pourquoi: 'Ta dame attaque le roi et la tour de h1 en même temps. Tu gagnes la tour.',
    erreurs: { Qe7: 'Tu recules, et ton occasion est passée. En e4, ta dame gagnait une tour.' },
    fleches: ['e4e1', 'e4h1'],
  }),
  s('f3', 9, {
    avant: `${F3} Nf3 Bg4 dxe5`, idee: ['Nd7', 'Qxd1+'],
    contexte: 'Leur pion a pris en e5. Peux-tu le regagner ?',
    pourquoi: 'Ton cavalier attaque e5. Leur cavalier est cloué, alors ce pion est difficile à garder.',
    aussi: { 'Qxd1+': 'Leur roi reprend et ne peut plus roquer. Ton cavalier ira en d7 attaquer e5.' },
    fleches: ['d7e5'],
  }),
  s('f3', 10, {
    avant: `${D5} f3 dxe4 Nc3`, idee: ['exf3', 'Nf6'],
    contexte: 'Les Blancs ne reprennent pas : ils t’offrent un pion.',
    pourquoi: 'Tu prends. Leur cavalier reprend en f3, et tu as un pion de plus.',
    aussi: { Nf6: 'Tu sors une pièce et tu protèges e4. S’ils prennent ce pion, frappe avec e5.' },
  }),
  // Il sort ses cavaliers
  s('cf3', 1, {
    avant: 'e4 c6 Nf3', idee: ['d5'],
    contexte: 'Les Blancs sortent un cavalier au lieu de jouer d4.',
    pourquoi: 'Ton plan ne change pas : le pion d5 attaque e4.',
    fleches: ['d5e4'],
  }),
  s('cf3', 2, {
    avant: 'e4 c6 Nf3 d5 Nc3', idee: ['Bg4', 'dxe4'],
    contexte: 'Leurs deux cavaliers sont dehors. Où va ton fou de c8 ?',
    pourquoi: 'Ton fou cloue le cavalier de f3 devant leur dame. Il est dehors avant e6.',
    aussi: { dxe4: 'Tu échanges au centre. Attention ensuite à leur dame en e2.' },
    fleches: ['g4d1'],
  }),
  s('cf3', 3, {
    avant: `${CF3} h3`, idee: ['Bxf3'],
    contexte: 'Leur pion h3 attaque ton fou.',
    pourquoi: 'Tu l’échanges contre le cavalier. Tes pions sont solides, et tu n’as plus de pièce gênée.',
    erreurs: { Bh5: 'Les Blancs prennent en d5, puis jouent g4 : ton fou est chassé et ton centre souffre.' },
  }),
  s('cf3', 4, {
    avant: `${CF3} h3 Bxf3 Qxf3`, idee: ['e6', 'Nf6'],
    contexte: 'Les pièces sont échangées en f3. Protège ton centre.',
    pourquoi: 'Ton fou de c8 est parti, alors e6 n’enferme plus personne. Et d5 est solide.',
    aussi: { Nf6: 'Ton cavalier sort et protège d5. Le pion e6 viendra ensuite.' },
    fleches: ['e6d5'],
  }),
  s('cf3', 5, {
    avant: `${CF3} h3 Bxf3 Qxf3 e6 d4`, idee: ['dxe4', 'Nf6'],
    contexte: 'Leur pion vient d’arriver en d4. Leur dame est en f3 : qui le protège ?',
    pourquoi: 'Personne ne garde d4 ! En prenant en e4, tu ouvres la route à ta dame.',
    aussi: { Nf6: 'Ton cavalier sort et attaque e4. Le pion d4, sans gardien, reste une cible.' },
    fleches: ['d8d4'],
  }),
  s('cf3', 6, {
    avant: `${CF3} h3 Bxf3 Qxf3 e6 d4 Nf6 Bd3`, idee: ['dxe4', 'Nxe4'],
    contexte: 'Leur fou protège e4. Et leur pion d4, qui le garde ?',
    pourquoi: 'Tu ouvres la colonne d : ta dame vise le pion d4, que personne ne garde.',
    aussi: { Nxe4: 'Tu échanges des pièces au centre. Ta dame visera ensuite le pion d4.' },
    fleches: ['d8d4'],
  }),
  s('cf3', 7, {
    avant: 'e4 c6 Nf3 d5 e5', idee: ['Bg4', 'Bf5'],
    contexte: 'Leur pion avance en e5. Que fait ton fou ?',
    pourquoi: 'Il sort avant e6, comme toujours. En g4, il cloue le cavalier.',
    aussi: { Bf5: 'Il sort avant e6, comme toujours, et il surveille le centre.' },
    fleches: ['g4d1'],
  }),
  s('cf3', 8, {
    avant: 'e4 c6 Nf3 d5 exd5', idee: ['cxd5'],
    contexte: 'Les Blancs échangent en d5.',
    pourquoi: 'Le pion c reprend, comme toujours. Ton cavalier ira en c6.',
    erreurs: { Qxd5: 'Ta dame sort trop tôt : leurs pièces vont la chasser et gagner du temps.' },
    fleches: ['b8c6'],
  }),
  s('cf3', 9, {
    avant: 'e4 c6 Nf3 d5 Nc3 dxe4 Nxe4 Nf6 Qe2', idee: ['Nxe4'],
    contexte: 'Attention, piège. Leur dame est derrière le cavalier. Que prépare-t-elle ?',
    pourquoi: 'Tu enlèves le cavalier dangereux, et leur piège disparaît.',
    erreurs: { Nbd7: 'C’est le piège : leur cavalier saute en d6, et ton roi est mat. Ton pion e7 est cloué par la dame.' },
    fleches: ['f6e4'],
  }),
  s('cf3', 10, {
    avant: `${CF3} exd5`, idee: ['cxd5'],
    contexte: 'Ils prennent en d5 pendant que ton fou est en g4.',
    pourquoi: 'Tu reprends avec le pion. Ton fou reste en g4 et cloue toujours le cavalier.',
    fleches: ['g4d1'],
  }),
];
