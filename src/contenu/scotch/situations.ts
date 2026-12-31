import type { Situation } from '../types.ts';

const D4 = 'e4 e5 Nf3 Nc6 d4 exd4 Nxd4';
const CLOU = `${D4} d6 Nc3 Nf6 Bb5`;
const ECHANGE = `${CLOU} Bd7 O-O Be7`;
const MAT = `${D4} Nge7 Nc3 g6 Bg5`;
const DAME = `${MAT} Bg7 Nd5 Bxd4 Qxd4`;
const FC5 = `${D4} Bc5 Be3`;
const CF6 = `${D4} Nf6 Nc3`;
const DH4 = `${D4} Qh4 Nc3`;
const CXD4 = `${D4} Nxd4 Qxd4`;
const FB4 = `${D4} Bb4+ c3 Bc5 Be3`;

const s = (station: string, n: number, x: Omit<Situation, 'id' | 'station'>): Situation => ({ id: `scotch-${station}-${String(n).padStart(2, '0')}`, station, ...x });

export const SITUATIONS: Situation[] = [
  // Les premiers coups
  s('bases', 1, {
    avant: '', idee: ['e4'],
    contexte: 'La partie commence. Quel est le premier coup de la Scotch Game ?',
    pourquoi: 'Ton pion prend le centre. Il ouvre la route à ton fou de f1 et à ta dame.',
  }),
  s('bases', 2, {
    avant: 'e4 e5', idee: ['Nf3'],
    contexte: 'Les Noirs répondent e5. Quelle pièce sort en premier ?',
    pourquoi: 'Ton cavalier attaque le pion e5, et il est prêt à reprendre en d4.',
    fleches: ['f3e5', 'f3d4'],
  }),
  s('bases', 3, {
    avant: 'e4 e5 Nf3 Nc6', idee: ['d4'],
    contexte: 'Leur cavalier protège e5. Quel pion ouvre le centre ?',
    pourquoi: 'Ton pion attaque e5 tout de suite. Le centre va s’ouvrir, et tes pièces sortiront vite.',
    erreurs: { Nxe5: 'Leur cavalier reprend en e5. Tu as donné un cavalier pour un pion.' },
    fleches: ['d4e5'],
  }),
  s('bases', 4, {
    avant: 'e4 e5 Nf3 Nc6 d4 exd4', idee: ['Nxd4'],
    contexte: 'Leur pion a pris en d4. Avec quoi reprends-tu ?',
    pourquoi: 'Ton cavalier arrive au centre. Et ton fou de c1 a la route libre.',
    erreurs: { Qxd4: 'Leur cavalier c6 prend ta dame. Reprends avec ton cavalier.' },
  }),
  s('bases', 5, {
    avant: 'e4 e5 Nf3 Nc6 d4 d6', idee: ['d5', 'Nc3'],
    contexte: 'Les Noirs protègent e5 avec un pion, au lieu de prendre.',
    pourquoi: 'Ton pion chasse leur cavalier et prend de la place au centre.',
    aussi: { Nc3: 'Ton cavalier sort. S’ils prennent en d4, ton autre cavalier reprend.' },
    fleches: ['d5c6'],
  }),
  s('bases', 6, {
    avant: 'e4 e5 Nf3 Nc6 d4 Nxd4', idee: ['Nxd4'],
    contexte: 'Leur cavalier prend ton pion d4.',
    pourquoi: 'Ton cavalier reprend. Si leur pion prend à son tour, ta dame viendra en d4.',
  }),
  s('bases', 7, {
    avant: 'e4 e5 Nf3 Nc6 d4 Nf6', idee: ['d5'],
    contexte: 'Les Noirs attaquent e4. Mais un seul cavalier garde leur pion e5.',
    pourquoi: 'Ton pion chasse ce cavalier de c6. S’il s’en va, le tien pourra prendre e5.',
    erreurs: { dxe5: 'C’est jouable, mais leur cavalier prend e4 : les pions restent égaux.' },
    fleches: ['d5c6'],
  }),
  s('bases', 8, {
    avant: 'e4 e5 Nf3 Nc6 d4 f6', idee: ['Bc4', 'dxe5'],
    contexte: 'Leur pion f protège e5, mais leur roi se découvre.',
    pourquoi: 'Ton fou voit jusqu’en g8. Tant qu’il est là, le roi noir ne peut pas roquer de ce côté.',
    aussi: { dxe5: 'Tu ouvres le centre pendant que le roi noir est mal protégé.' },
    fleches: ['c4g8'],
  }),
  s('bases', 9, {
    avant: `${D4} g6`, idee: ['Nc3', 'Be3'],
    contexte: 'Leur fou veut aller en g7 et viser ton cavalier d4.',
    pourquoi: 'Ton cavalier sort et protège e4. Ton fou pourra venir en e3 pour garder d4.',
    aussi: { Be3: 'Ton fou protège d4 d’avance : leur fou en g7 ne te gênera pas.' },
    fleches: ['c3e4'],
  }),
  // Les pièces sortent
  s('bases', 10, {
    avant: `${D4} d6`, idee: ['Nc3', 'Bb5', 'Bf4'],
    contexte: 'Les Noirs avancent un pion et libèrent leur fou de c8. À toi de sortir une pièce.',
    pourquoi: 'Ton cavalier protège e4 et surveille d5.',
    aussi: {
      Bb5: 'Ton fou sort et cloue leur cavalier c6 devant leur roi.',
      Bf4: 'Ton fou sort et regarde leur pion d6.',
    },
    fleches: ['c3e4', 'c3d5'],
  }),
  s('bases', 11, {
    avant: `${D4} d6 Nc3 Nf6`, idee: ['Bb5', 'Bf4', 'Be2'],
    contexte: 'Tes deux cavaliers sont dehors. Au tour d’un fou.',
    pourquoi: 'Ton fou cloue leur cavalier c6 devant leur roi, et tu pourras roquer.',
    aussi: {
      Bf4: 'Ton fou sort et regarde leur pion d6. L’autre fou suivra.',
      Be2: 'Ton fou sort d’une case. C’est calme, et tu pourras roquer.',
    },
    fleches: ['b5c6'],
  }),
  s('bases', 12, {
    avant: `${CLOU} a6`, idee: ['Nxc6'],
    contexte: 'Leur pion attaque ton fou. Mais leur cavalier c6 est cloué.',
    pourquoi: 'Tu attaques leur dame. S’ils reprennent en c6, ton fou prend c6 avec échec et vise la tour a8.',
    fleches: ['c6d8'],
  }),
  s('bases', 13, {
    avant: `${CLOU} Bd7`, idee: ['O-O'],
    contexte: 'Leur fou se met derrière leur cavalier. Tes pièces sont dehors.',
    pourquoi: 'Ton roi se met à l’abri, et ta tour entre en jeu.',
  }),
  s('bases', 14, {
    avant: `${CLOU} Bd7 O-O Nxd4`, idee: ['Bxd7+', 'Qxd4'],
    contexte: 'Leur cavalier a pris le tien. Ton fou b5 regarde leur fou d7.',
    pourquoi: 'Tu échanges les fous avec échec. Puis ta dame prendra le cavalier d4.',
    aussi: { Qxd4: 'Ta dame reprend au centre. Les fous pourront s’échanger ensuite.' },
    fleches: ['d7e8'],
  }),
  // Les échanges en c6
  s('bases', 15, {
    avant: ECHANGE, idee: ['Nxc6'],
    contexte: 'Ton cavalier et ton fou visent c6. Lequel prend en premier ?',
    pourquoi: 'Ton cavalier. Si leur fou reprend, tu l’échangeras aussi, avec échec.',
  }),
  s('bases', 16, {
    avant: `${ECHANGE} Nxc6 Bxc6`, idee: ['Bxc6+'],
    contexte: 'Leur fou a repris en c6 et attaque le tien.',
    pourquoi: 'Tu échanges avec échec. Leur pion b reprend, et leurs deux pions c vont se gêner.',
    fleches: ['c6e8'],
  }),
  s('bases', 17, {
    avant: `${ECHANGE} Nxc6 Bxc6 Bxc6+ bxc6`, idee: ['f4', 'b3', 'Be3'],
    contexte: 'Leurs pions c6 et c7 se gênent. Prends de la place, ou sors ton dernier fou.',
    pourquoi: 'Ton pion garde e5, et tu pourras pousser ton pion e plus tard.',
    aussi: {
      b3: 'Ton fou ira en b2, sur une longue diagonale.',
      Be3: 'Ton fou sort et regarde leur pion a7.',
    },
    fleches: ['f4e5'],
  }),
  s('bases', 18, {
    avant: `${ECHANGE} Nxc6 Bxc6 Bxc6+ bxc6 f4 O-O`, idee: ['Qf3', 'Be3', 'b3'],
    contexte: 'Leur roi a roqué. Sors une nouvelle pièce.',
    pourquoi: 'Ta dame sort et protège e4. Ton fou de c1 et tes tours suivront.',
    aussi: {
      Be3: 'Ton fou sort. Ta dame pourra venir en f3 ensuite.',
      b3: 'Ton fou ira en b2, sur une longue diagonale.',
    },
    fleches: ['f3e4'],
  }),
  // L'attaque
  s('attaque', 1, {
    avant: `${D4} Nge7`, idee: ['Nc3'],
    contexte: 'Leur cavalier sort en e7. Il bouche la route de leur fou et de leur dame.',
    pourquoi: 'Tu sors une pièce de plus. Ton cavalier pourra sauter en d5.',
    fleches: ['c3d5'],
  }),
  s('attaque', 2, {
    avant: `${D4} Nge7 Nc3 g6`, idee: ['Bg5'],
    contexte: 'Leur pion g a avancé : plus rien ne garde f6.',
    pourquoi: 'Ton fou vise f6, et il cloue le cavalier e7 devant la dame.',
    fleches: ['g5f6', 'g5e7'],
  }),
  s('attaque', 3, {
    avant: `${MAT} Bg7`, idee: ['Nd5'],
    contexte: 'Leur fou attaque ton cavalier d4. Faut-il défendre ?',
    pourquoi: 'Non, attaque ! Ton cavalier vise f6, où il fera échec.',
    erreurs: { Be3: 'Tu défends, et une belle occasion passe : ton cavalier pouvait sauter en d5.' },
    fleches: ['d5f6'],
  }),
  s('attaque', 4, {
    avant: `${MAT} Bg7 Nd5 Bxd4`, idee: ['Qxd4'],
    contexte: 'Leur fou a pris ton cavalier. Ta dame peut reprendre, mais un cavalier noir garde d4.',
    pourquoi: 'Reprends quand même ! Ta dame vise la tour h8. Et si le cavalier la prend, tu fais mat.',
    fleches: ['d4h8'],
  }),
  s('attaque', 5, {
    avant: `${DAME} Nxd4`, idee: ['Nf6+'],
    contexte: 'Ils ont pris ta dame. Cherche l’échec.',
    pourquoi: 'Le roi noir n’a qu’une case : f8. Et ton fou l’attend.',
    fleches: ['f6e8', 'g5h6'],
  }),
  s('attaque', 6, {
    avant: `${DAME} Nxd4 Nf6+ Kf8`, idee: ['Bh6#'],
    contexte: 'Le roi noir est en f8. Ton cavalier garde e8 et g8. Mat en un coup.',
    pourquoi: 'Échec et mat. Ton fou attaque le roi et garde g7. Leur roi n’a plus aucune sortie.',
    fleches: ['h6f8', 'f6e8', 'f6g8'],
  }),
  s('attaque', 7, {
    avant: `${DAME} O-O`, idee: ['Nf6+'],
    contexte: 'Cette fois, ils roquent au lieu de prendre ta dame.',
    pourquoi: 'Échec ! Si le roi va dans le coin, ton cavalier s’écartera, et ta dame donnera échec.',
    fleches: ['f6g8'],
  }),
  s('attaque', 8, {
    avant: `${DAME} O-O Nf6+ Kh8`, idee: ['Ng4+'],
    contexte: 'Il n’y a que ton cavalier entre ta dame et le roi noir.',
    pourquoi: 'Ton cavalier s’écarte, et ta dame donne échec. Le mat n’est plus loin.',
    fleches: ['d4h8'],
  }),
  s('attaque', 9, {
    avant: `${DAME} O-O Nf6+ Kg7`, idee: ['Nh5+', 'Ne8+'],
    contexte: 'Le roi noir s’approche de ton cavalier. Ta dame est juste derrière.',
    pourquoi: 'Échec double, par ta dame et ton cavalier ! Le roi recule, et ta dame fait mat en g7.',
    aussi: { 'Ne8+': 'Échec double aussi ! Le roi recule en g8, et ta dame fait mat en g7.' },
    fleches: ['d4g7', 'h5g7'],
  }),
  s('attaque', 10, {
    avant: `${MAT} Bg7 Nd5 h6`, idee: ['Nxc6'],
    contexte: 'Leur pion attaque ton fou. Leur cavalier e7 est cloué devant la dame.',
    pourquoi: 'Tu prends un cavalier et tu attaques la dame. S’ils reprennent, ton fou prend l’autre cavalier.',
    fleches: ['c6d8'],
  }),
  // Il joue Fc5
  s('fc5', 1, {
    avant: `${D4} Bc5`, idee: ['Be3', 'Nb3', 'Nxc6'],
    contexte: 'Leur fou attaque ton cavalier d4.',
    pourquoi: 'Ton fou protège d4. Et si ton cavalier bouge, ton fou attaquera le leur.',
    aussi: {
      Nb3: 'Ton cavalier se sauve et attaque leur fou à son tour.',
      Nxc6: 'Tu échanges tout de suite. Attention ensuite à leur dame en f6, qui viserait f2.',
    },
    fleches: ['e3d4'],
  }),
  s('fc5', 2, {
    avant: `${FC5} Qf6`, idee: ['c3'],
    contexte: 'Leur dame vise d4 à son tour. Combien de gardiens as-tu ?',
    pourquoi: 'Trois pièces visent d4. Avec ce pion, tu as trois gardiens : ton cavalier tient.',
    erreurs: { Nxc6: 'Pas ici : leur fou prend en e3 avant de reprendre, et tes pions se retrouvent doublés sur la colonne e.' },
    fleches: ['c3d4'],
  }),
  s('fc5', 3, {
    avant: `${FC5} Qf6 c3 Nge7`, idee: ['Bc4', 'Bb5', 'Be2'],
    contexte: 'Ton cavalier d4 est bien gardé. Quelle pièce sort ?',
    pourquoi: 'Ton fou sort vers f7, et la place est libre pour roquer.',
    aussi: {
      Bb5: 'Ton fou sort et vise leur cavalier c6. Tu pourras roquer.',
      Be2: 'Ton fou sort d’une case. C’est solide, et tu pourras roquer.',
    },
    fleches: ['c4f7'],
  }),
  s('fc5', 4, {
    avant: `${FC5} Qf6 c3 Nge7 Bc4 O-O`, idee: ['O-O'],
    contexte: 'Leur roi est à l’abri. Et le tien ?',
    pourquoi: 'Tu roques à ton tour. Ton cavalier d4 reste bien gardé.',
  }),
  s('fc5', 5, {
    avant: `${FC5} Qf6 c3 Nge7 Bc4 Ne5`, idee: ['Be2', 'Bb3'],
    contexte: 'Leur cavalier attaque ton fou.',
    pourquoi: 'Ton fou se sauve, et tu pourras roquer au prochain coup.',
    aussi: { Bb3: 'Ton fou se sauve et vise toujours f7.' },
  }),
  s('fc5', 6, {
    avant: `${FC5} Bxd4`, idee: ['Bxd4'],
    contexte: 'Leur fou prend ton cavalier. Avec quoi reprends-tu ?',
    pourquoi: 'Ton fou reprend et vise g7. Si leur cavalier le prend, ta dame reprendra.',
    erreurs: { Qxd4: 'Leur cavalier c6 prend ta dame. Reprends avec ton fou.' },
    fleches: ['d4g7'],
  }),
  s('fc5', 7, {
    avant: `${FC5} Bxd4 Bxd4 Nxd4`, idee: ['Qxd4'],
    contexte: 'Encore un échange en d4. À toi.',
    pourquoi: 'Ta dame reprend au centre et vise g7. Aucune pièce noire n’est sortie.',
    fleches: ['d4g7'],
  }),
  s('fc5', 8, {
    avant: `${FC5} Nge7`, idee: ['Nxc6'],
    contexte: 'Leur cavalier sort. Mais qui garde leur fou c5 ?',
    pourquoi: 'Personne ! Ton cavalier prend en c6, et ton fou voit maintenant leur fou.',
    fleches: ['e3c5', 'c6d8'],
  }),
  s('fc5', 9, {
    avant: `${FC5} Nf6`, idee: ['Nxc6'],
    contexte: 'Leur cavalier attaque e4. Regarde plutôt leur fou c5.',
    pourquoi: 'Tu attaques leur dame, et ton fou attaque le leur, qui n’a pas de gardien.',
    fleches: ['e3c5', 'c6d8'],
  }),
  s('fc5', 10, {
    avant: `${FC5} d6`, idee: ['Nxc6'],
    contexte: 'Cette fois, leur pion d6 garde le fou c5. L’échange est-il bon quand même ?',
    pourquoi: 'Oui : après l’échange des fous, ils auront trois pions sur la colonne c, difficiles à garder.',
    fleches: ['e3c5'],
  }),
  // Il joue Cf6
  s('cf6', 1, {
    avant: `${D4} Nf6`, idee: ['Nc3', 'Nxc6'],
    contexte: 'Leur cavalier attaque ton pion e4.',
    pourquoi: 'Ton cavalier sort et protège e4 en même temps.',
    aussi: { Nxc6: 'Tu échanges d’abord. Ton pion e4 pourra ensuite avancer en e5 et chasser leur cavalier.' },
    fleches: ['c3e4'],
  }),
  s('cf6', 2, {
    avant: `${CF6} Bb4`, idee: ['Nxc6'],
    contexte: 'Leur fou cloue ton cavalier c3. Que fais-tu avant de protéger e4 ?',
    pourquoi: 'Tu échanges : tu n’as plus rien à garder en d4, et ton fou pourra protéger e4 depuis d3.',
    erreurs: { Bd3: 'Ton fou se met entre ta dame et d4 : leur cavalier prend en d4.' },
  }),
  s('cf6', 3, {
    avant: `${CF6} Bb4 Nxc6 bxc6`, idee: ['Bd3'],
    contexte: 'Ton cavalier est cloué : e4 a besoin d’un vrai gardien.',
    pourquoi: 'Ton fou protège e4, et la place est libre pour roquer.',
    fleches: ['d3e4'],
  }),
  s('cf6', 4, {
    avant: `${CF6} Bb4 Nxc6 bxc6 Bd3 O-O`, idee: ['O-O'],
    contexte: 'Leur roi a roqué. Ton pion e4 est protégé.',
    pourquoi: 'Ton roi se met à l’abri, et ton cavalier c3 n’est plus cloué.',
  }),
  s('cf6', 5, {
    avant: `${CF6} Bb4 Nxc6 bxc6 Bd3 O-O O-O d5`, idee: ['exd5'],
    contexte: 'Leur pion attaque e4.',
    pourquoi: 'Tu échanges, et ton fou retrouve sa route vers h7, à côté du roi noir.',
    fleches: ['d3h7'],
  }),
  s('cf6', 6, {
    avant: `${CF6} Bb4 Nxc6 bxc6 Bd3 O-O O-O d5 exd5 cxd5`, idee: ['Bg5', 'h3', 'Bf4'],
    contexte: 'Il te reste un fou à sortir.',
    pourquoi: 'Ton fou cloue leur cavalier f6 devant leur dame.',
    aussi: {
      h3: 'Ton pion empêche leur fou de venir en g4 attaquer ta dame. Ton fou sortira ensuite.',
      Bf4: 'Ton fou sort et regarde leur pion c7.',
    },
    fleches: ['g5f6'],
  }),
  s('cf6', 7, {
    avant: `${CF6} Bb4 Nxc6 dxc6`, idee: ['Qxd8+'],
    contexte: 'Cette fois, ils ont repris avec le pion d. Les dames se font face.',
    pourquoi: 'Tu échanges les dames. Leur roi doit reprendre, et il ne pourra plus roquer.',
  }),
  s('cf6', 8, {
    avant: `${CF6} Bc5`, idee: ['Be3', 'Nxc6'],
    contexte: 'Leur fou attaque ton cavalier d4.',
    pourquoi: 'Ton fou protège d4. Et si ton cavalier bouge, ton fou attaquera le leur.',
    aussi: { Nxc6: 'Tu échanges le cavalier attaqué. Ton fou viendra en d3 ensuite.' },
    fleches: ['e3d4'],
  }),
  s('cf6', 9, {
    avant: `${CF6} Bc5 Be3 Ng4`, idee: ['Qxg4'],
    contexte: 'Leur cavalier de g4 veut prendre ton fou e3. Qui garde ce cavalier ?',
    pourquoi: 'Personne : ta dame le prend, et elle vise aussi le pion g7.',
  }),
  s('cf6', 10, {
    avant: `${CF6} Bb4 Nxc6 bxc6 Bd3 O-O O-O Bxc3`, idee: ['bxc3'],
    contexte: 'Leur fou a pris ton cavalier.',
    pourquoi: 'Ton pion reprend. Tu as encore tes deux fous, et eux n’en ont plus qu’un.',
  }),
  // Il joue Dh4
  s('dh4', 1, {
    avant: `${D4} Qh4`, idee: ['Nc3'],
    contexte: 'Leur dame sort très tôt et attaque ton pion e4.',
    pourquoi: 'Ton cavalier sort et protège e4.',
    fleches: ['c3e4'],
  }),
  s('dh4', 2, {
    avant: `${DH4} Bb4`, idee: ['Be2'],
    contexte: 'Leur fou cloue ton cavalier, qui ne garde plus vraiment e4.',
    pourquoi: 'Tu laisses le pion e4 et tu sors ton fou. Si leur dame prend, tu vas l’embêter.',
  }),
  s('dh4', 3, {
    avant: `${DH4} Bb4 Be2 Qxe4`, idee: ['Nb5'],
    contexte: 'Leur dame a pris e4 et attaque ton cavalier d4.',
    pourquoi: 'Ton cavalier se sauve et vise c7. De là, il attaquerait le roi et la tour.',
    erreurs: { 'O-O': 'Leur dame prend ton cavalier en d4. Saute d’abord en b5.' },
    fleches: ['b5c7'],
  }),
  s('dh4', 4, {
    avant: `${DH4} Bb4 Be2 Qxe4 Nb5 Bxc3+`, idee: ['bxc3'],
    contexte: 'Leur fou a pris en c3 avec échec. Avec quoi reprends-tu ?',
    pourquoi: 'Ton cavalier reste en b5 et menace toujours c7.',
    erreurs: { Nxc3: 'Ton cavalier quitte b5 : tu ne menaces plus c7, et leur dame peut prendre g2.' },
    fleches: ['b5c7'],
  }),
  s('dh4', 5, {
    avant: `${DH4} Bb4 Be2 Qxe4 Nb5 Bxc3+ bxc3 Kd8`, idee: ['O-O'],
    contexte: 'Le roi noir garde c7 lui-même. Il ne peut plus roquer. Et toi ?',
    pourquoi: 'Ton roi se met à l’abri, et le leur reste au centre. Ça vaut bien un pion.',
  }),
  s('dh4', 6, {
    avant: `${DH4} Bb4 Be2 Qxe4 Nb5 Qxg2`, idee: ['Bf3'],
    contexte: 'Leur dame a pris un autre pion et attaque ta tour h1.',
    pourquoi: 'Ton fou attaque la dame et protège ta tour.',
    fleches: ['f3g2'],
  }),
  s('dh4', 7, {
    avant: `${DH4} Bc5`, idee: ['Be3'],
    contexte: 'Leur fou et leur cavalier attaquent ton cavalier d4.',
    pourquoi: 'Ton fou protège d4 et sort en même temps.',
    fleches: ['e3d4'],
  }),
  s('dh4', 8, {
    avant: `${DH4} Nxd4`, idee: ['Qxd4'],
    contexte: 'Leur cavalier a pris le tien en d4.',
    pourquoi: 'Ta dame reprend au centre. Elle vise g7, et ton cavalier garde e4.',
    fleches: ['d4g7'],
  }),
  s('dh4', 9, {
    avant: `${DH4} Nf6`, idee: ['g3'],
    contexte: 'Leur cavalier vise e4 aussi. Leur dame est loin de chez elle : attaque-la.',
    pourquoi: 'Ton pion chasse la dame. Si elle va en g4, ton fou sortira en e2 et l’attaquera encore.',
    fleches: ['g3h4'],
  }),
  s('dh4', 10, {
    avant: `${DH4} Bb4 Be2 Nf6`, idee: ['Nf5', 'O-O'],
    contexte: 'Leur dame est en h4. Quel cavalier peut l’attaquer ?',
    pourquoi: 'Ton cavalier attaque la dame et le pion g7 en même temps.',
    aussi: { 'O-O': 'Ton roi se met à l’abri, et ton cavalier c3 n’est plus cloué.' },
    fleches: ['f5h4', 'f5g7'],
  }),
  // Il joue Cxd4
  s('cxd4', 1, {
    avant: `${D4} Nxd4`, idee: ['Qxd4'],
    contexte: 'Les Noirs échangent les cavaliers en d4.',
    pourquoi: 'Ta dame reprend au centre. Leur cavalier c6 n’est plus là pour l’attaquer.',
    fleches: ['d4g7'],
  }),
  s('cxd4', 2, {
    avant: `${CXD4} d6`, idee: ['Nc3', 'Bf4'],
    contexte: 'Ta dame est bien placée. Quelle pièce sort maintenant ?',
    pourquoi: 'Ton cavalier protège e4 et surveille d5.',
    aussi: { Bf4: 'Ton fou sort et vise d6. Ton cavalier ira en c3 ensuite.' },
    fleches: ['c3d5'],
  }),
  s('cxd4', 3, {
    avant: `${CXD4} d6 Nc3 Nf6`, idee: ['Bf4', 'f3', 'Be2'],
    contexte: 'Il te reste deux fous à sortir.',
    pourquoi: 'Ton fou vise d6, et la place se libère pour le grand roque.',
    aussi: {
      f3: 'Ton pion rend e4 très solide. Ton fou de c1 sortira ensuite.',
      Be2: 'Ton fou sort, et tu pourras roquer à droite.',
    },
    fleches: ['f4d6'],
  }),
  s('cxd4', 4, {
    avant: `${CXD4} d6 Nc3 Nf6 Bf4 Be7`, idee: ['O-O-O', 'f3', 'Be2'],
    contexte: 'Il n’y a plus rien entre ton roi et la tour a1.',
    pourquoi: 'Ton roi se met à l’abri, et ta tour arrive tout de suite sur la colonne d.',
    aussi: {
      f3: 'Ton pion rend e4 très solide. Le grand roque viendra ensuite.',
      Be2: 'Ton fou sort. Tu pourras roquer des deux côtés.',
    },
  }),
  s('cxd4', 5, {
    avant: `${CXD4} Qf6`, idee: ['e5', 'Qe3'],
    contexte: 'Leur dame propose l’échange. Que réponds-tu ?',
    pourquoi: 'Ton pion attaque leur dame, et la tienne le protège.',
    aussi: { Qe3: 'Tu gardes ta dame. La leur est sortie très tôt.' },
    fleches: ['e5f6'],
  }),
  s('cxd4', 6, {
    avant: `${CXD4} Qf6 e5 Qb6`, idee: ['Qxb6', 'Be3'],
    contexte: 'Leur dame propose encore l’échange, en b6 cette fois.',
    pourquoi: 'Tu échanges. Leur pion a reprend, et leurs deux pions b se gênent.',
    aussi: { Be3: 'Ton fou sort et protège ta dame. S’ils échangent, il reprend en d4.' },
  }),
  s('cxd4', 7, {
    avant: `${CXD4} c5`, idee: ['Qe3', 'Qd3'],
    contexte: 'Leur pion chasse ta dame. Où va-t-elle ?',
    pourquoi: 'Ta dame se sauve et protège e4. Et si leur pion d avance, aucun pion ne pourra le garder.',
    aussi: { Qd3: 'Ta dame se sauve, protège e4 et regarde leur pion d7.' },
    fleches: ['e3e4'],
  }),
  s('cxd4', 8, {
    avant: `${CXD4} Bb4+`, idee: ['Qxb4'],
    contexte: 'Leur fou donne échec. Regarde bien ta dame.',
    pourquoi: 'Ta dame et le fou sont sur la même rangée. Personne ne le garde : prends-le.',
    erreurs: { c3: 'Ton pion bloque l’échec, mais ta dame pouvait simplement prendre le fou.' },
  }),
  s('cxd4', 9, {
    avant: `${CXD4} d5`, idee: ['exd5'],
    contexte: 'Leur pion attaque e4.',
    pourquoi: 'Tu gagnes un pion, et ta dame le protège.',
    fleches: ['d4d5'],
  }),
  s('cxd4', 10, {
    avant: `${CXD4} Nf6`, idee: ['e5'],
    contexte: 'Leur cavalier attaque e4. Comment répondre en attaquant ?',
    pourquoi: 'Ton pion chasse le cavalier, et ta dame le protège.',
    fleches: ['e5f6'],
  }),
  // Il joue Fb4
  s('fb4', 1, {
    avant: `${D4} Bb4+`, idee: ['c3', 'Nc3', 'Bd2'],
    contexte: 'Leur fou donne échec. Comment bloquer ?',
    pourquoi: 'Ton pion bloque l’échec et attaque le fou, qui doit bouger encore.',
    aussi: {
      Nc3: 'Ton cavalier bloque en sortant. C’est bon aussi, mais il est cloué.',
      Bd2: 'Ton fou bloque et propose l’échange. C’est simple et solide.',
    },
    fleches: ['c3b4'],
  }),
  s('fb4', 2, {
    avant: `${D4} Bb4+ c3 Bc5`, idee: ['Be3', 'Nxc6'],
    contexte: 'Leur fou recule en c5 et vise ton cavalier d4.',
    pourquoi: 'Ton fou sort et protège d4, avec ton pion c3 et ta dame.',
    aussi: { Nxc6: 'Tu échanges le cavalier attaqué. Ton fou viendra en d3 ensuite.' },
    fleches: ['e3d4'],
  }),
  s('fb4', 3, {
    avant: `${FB4} Bb6`, idee: ['Bd3', 'Nd2', 'Bc4'],
    contexte: 'Leur fou bouge pour la troisième fois. Profites-en.',
    pourquoi: 'Ton fou sort et protège e4. Tu pourras roquer.',
    aussi: {
      Nd2: 'Ton cavalier sort et protège e4. Ton fou suivra.',
      Bc4: 'Ton fou sort et vise f7. Tu pourras roquer.',
    },
    fleches: ['d3e4'],
  }),
  s('fb4', 4, {
    avant: `${FB4} Bb6 Bd3 Nf6`, idee: ['O-O', 'Nd2'],
    contexte: 'Leur cavalier attaque e4, que ton fou protège.',
    pourquoi: 'Ton roi se met à l’abri. Il ne reste que ton cavalier de b1 à sortir.',
    aussi: { Nd2: 'Ton dernier cavalier sort et protège e4. Le roque viendra ensuite.' },
  }),
  s('fb4', 5, {
    avant: `${FB4} Bxd4`, idee: ['cxd4'],
    contexte: 'Leur fou a pris ton cavalier. Avec quoi reprends-tu ?',
    pourquoi: 'Tu as deux pions côte à côte au centre. Et les Noirs n’ont plus qu’un fou.',
    erreurs: { Bxd4: 'Tu reprends, mais avec ton pion c, tu avais deux pions au centre.' },
  }),
  s('fb4', 6, {
    avant: `${FB4} Nxd4`, idee: ['cxd4'],
    contexte: 'Leur cavalier a pris le tien. Avec quoi reprends-tu ?',
    pourquoi: 'Ton pion reprend et attaque leur fou c5 en même temps.',
    fleches: ['d4c5'],
  }),
  s('fb4', 7, {
    avant: `${FB4} Qf6`, idee: ['Bc4', 'Be2'],
    contexte: 'Leur dame vise d4. Compte : trois attaquants, trois gardiens.',
    pourquoi: 'Ton cavalier tient. Tu sors ton fou vers f7, et tu pourras roquer.',
    aussi: { Be2: 'Ton cavalier tient. Ton fou sort, et tu pourras roquer.' },
    fleches: ['c4f7'],
  }),
  s('fb4', 8, {
    avant: `${FB4} Nge7`, idee: ['Nxc6'],
    contexte: 'Leur cavalier sort en e7. Leur fou c5 a-t-il un gardien ?',
    pourquoi: 'Aucun ! Ton cavalier s’écarte en prenant c6, et ton fou attaque le leur.',
    fleches: ['e3c5', 'c6d8'],
  }),
  s('fb4', 9, {
    avant: `${FB4} Nf6`, idee: ['Nxc6'],
    contexte: 'Leur cavalier attaque e4. Tu as mieux que défendre.',
    pourquoi: 'Tu attaques leur dame, et ton fou attaque leur fou c5, sans gardien.',
    fleches: ['e3c5', 'c6d8'],
  }),
  s('fb4', 10, {
    avant: `${D4} Bb4+ c3 Nxd4`, idee: ['cxb4'],
    contexte: 'Leur cavalier a pris le tien. Mais leur fou b4 est attaqué.',
    pourquoi: 'Tu prends le fou, et ta dame attaque toujours leur cavalier d4.',
    fleches: ['d1d4'],
  }),
];
