import type { Situation } from '../types.ts';

const C4 = 'd4 d5 c4';
const E6 = `${C4} e6 Nc3`;
const CLOU = `${E6} Nf6 Bg5`;
const ROQUE = `${CLOU} Be7 e3 O-O Nf3`;
const PRIS = `${C4} dxc4 e3`;
const H7 = `${PRIS} Nf6 Bxc4 e6 Nf3 Be7 O-O O-O Nc3 c6`;
const E4 = `${H7} Qe2 b5 Bd3 Bb7 e4`;
const DAME = `${E4} Nbd7 e5 Nd5 Qe4`;
const B5 = `${PRIS} b5 a4`;
const C6 = `${C4} c6 Nf3`;
const CF6 = `${C4} Nf6 cxd5`;
const E5 = `${C4} e5 dxe5`;

const s = (station: string, n: number, x: Omit<Situation, 'id' | 'station'>): Situation => ({ id: `queens-gambit-${station}-${String(n).padStart(2, '0')}`, station, ...x });

export const SITUATIONS: Situation[] = [
  // Les premiers coups
  s('bases', 1, {
    avant: 'd4 d5', idee: ['c4'],
    contexte: 'Les Noirs répondent d5. Quel coup fait le Queen’s Gambit ?',
    pourquoi: 'Ton pion attaque d5. Si les Noirs le prennent, leur pion quitte le centre.',
    fleches: ['c4d5'],
  }),
  s('bases', 2, {
    avant: `${C4} e6`, idee: ['Nc3', 'Nf3'],
    contexte: 'Les Noirs protègent d5 avec un pion. Quelle pièce sort ?',
    pourquoi: 'Ton cavalier appuie sur d5, avec ton pion c4.',
    aussi: { Nf3: 'Ton cavalier sort et surveille e5. L’autre ira en c3 juste après.' },
    fleches: ['c3d5', 'c4d5'],
  }),
  s('bases', 3, {
    avant: 'd4 Nf6', idee: ['c4', 'Nf3'],
    contexte: 'Les Noirs sortent un cavalier au lieu de jouer d5. Que fais-tu ?',
    pourquoi: 'Ton plan ne change pas. Si un pion noir vient en d5, ton pion pourra le prendre.',
    aussi: { Nf3: 'Ton cavalier sort et surveille e5. Le pion c4 peut venir au prochain coup.' },
    fleches: ['c4d5'],
  }),
  s('bases', 4, {
    avant: `${C4} c5`, idee: ['cxd5', 'Nf3'],
    contexte: 'Les Noirs attaquent ton centre avec c5. Regarde leur pion d5.',
    pourquoi: 'Aucun pion ne protège d5. Si leur dame reprend, ton cavalier l’attaquera en c3.',
    aussi: { Nf3: 'Ton cavalier sort et ajoute un gardien à ton pion d4.' },
  }),
  s('bases', 5, {
    avant: `${C4} Nc6`, idee: ['Nf3', 'Nc3'],
    contexte: 'Leur cavalier sort en c6 et vise ton pion d4.',
    pourquoi: 'Ton cavalier protège d4 et empêche leur pion de venir facilement en e5.',
    aussi: { Nc3: 'Ton cavalier ajoute un attaquant sur leur pion d5.' },
    fleches: ['f3d4', 'f3e5'],
  }),
  s('bases', 6, {
    avant: `${C4} Bf5`, idee: ['cxd5'],
    contexte: 'Leur fou sort en f5. Leur pion d5 est-il bien gardé ?',
    pourquoi: 'Seule leur dame le garde. Si elle reprend, ton cavalier sort en c3 et l’attaque.',
  }),
  // Tes pièces sortent
  s('bases', 7, {
    avant: `${E6} Nf6`, idee: ['Bg5', 'cxd5', 'Nf3'],
    contexte: 'Leur cavalier aide à garder d5. Comment le gêner ?',
    pourquoi: 'Ton fou cloue le cavalier : s’il s’en va, leur dame est en danger.',
    aussi: {
      cxd5: 'Tu échanges les pions. Ton fou pourra sortir en g5 juste après.',
      Nf3: 'Ton cavalier sort et surveille e5. Ton fou pourra sortir en g5 juste après.',
    },
    fleches: ['g5d8'],
  }),
  s('bases', 8, {
    avant: `${CLOU} Be7`, idee: ['e3', 'Nf3'],
    contexte: 'Ton fou est dehors, en g5. Rends ton centre solide.',
    pourquoi: 'Ce pion protège d4 et ouvre la route à ton autre fou.',
    aussi: { Nf3: 'Ton cavalier sort et protège d4. Le pion e3 viendra juste après.' },
    fleches: ['e3d4'],
  }),
  s('bases', 9, {
    avant: `${CLOU} Be7 e3 O-O`, idee: ['Nf3', 'Rc1'],
    contexte: 'Leur roi est à l’abri. Il te reste des pièces à sortir.',
    pourquoi: 'Ton cavalier sort, surveille e5 et te rapproche du roque.',
    aussi: { Rc1: 'Ta tour se place derrière ton pion c4 : cette colonne va peut-être s’ouvrir.' },
    fleches: ['f3e5'],
  }),
  s('bases', 10, {
    avant: `${CLOU} Nbd7 cxd5 exd5`, idee: ['e3', 'Nf3'],
    contexte: 'Attention, piège. Leur pion d5 a l’air gratuit, car leur cavalier est cloué.',
    pourquoi: 'Tu laisses d5 tranquille, et tu ouvres la route à ton fou.',
    aussi: { Nf3: 'Tu laisses d5 tranquille, et ton cavalier sort.' },
    erreurs: { Nxd5: 'Leur cavalier reprend quand même. Si ton fou prend leur dame, le fou noir donne échec, et tu as perdu une pièce.' },
  }),
  s('bases', 11, {
    avant: `${CLOU} Bb4`, idee: ['e3', 'cxd5', 'Nf3'],
    contexte: 'Leur fou cloue ton cavalier devant ton roi. Que fais-tu ?',
    pourquoi: 'Rien ne presse. Ce pion protège d4 et ouvre la route à ton autre fou.',
    aussi: {
      cxd5: 'Tu échanges au centre, et ton pion c4 n’est plus une cible.',
      Nf3: 'Ton cavalier sort et te rapproche du roque.',
    },
    fleches: ['e3d4'],
  }),
  // Le roi à l'abri
  s('bases', 12, {
    avant: `${ROQUE} h6`, idee: ['Bh4', 'Bxf6'],
    contexte: 'Leur pion h6 attaque ton fou.',
    pourquoi: 'Ton fou recule d’une case et vise toujours le cavalier de f6.',
    aussi: { Bxf6: 'Tu échanges ton fou contre un gardien de d5.' },
    fleches: ['h4f6'],
  }),
  s('bases', 13, {
    avant: `${ROQUE} h6 Bh4 b6`, idee: ['Bd3', 'Be2', 'Rc1'],
    contexte: 'Il te reste un fou à sortir avant de roquer.',
    pourquoi: 'Ton fou regarde h7, près du roi noir. Et la place est libre pour ton roque.',
    aussi: {
      Be2: 'Ton fou sort, et la place est libre pour ton roque.',
      Rc1: 'Ta tour se place sur la colonne c. Ton fou sortira juste après.',
    },
    fleches: ['d3h7'],
  }),
  s('bases', 14, {
    avant: `${ROQUE} h6 Bh4 b6 Bd3 Bb7`, idee: ['O-O'],
    contexte: 'Tes fous et tes cavaliers sont sortis. Et ton roi ?',
    pourquoi: 'Ton roi se met à l’abri, et ta tour entre en jeu.',
  }),
  s('bases', 15, {
    avant: `${ROQUE} h6 Bh4 dxc4`, idee: ['Bxc4'],
    contexte: 'Les Noirs prennent enfin ton pion c4.',
    pourquoi: 'Ton fou reprend le pion et sort du même coup.',
  }),
  s('bases', 16, {
    avant: `${ROQUE} Nbd7`, idee: ['Bd3', 'Rc1', 'Be2'],
    contexte: 'Leur cavalier sort en d7. Continue à sortir tes pièces.',
    pourquoi: 'Ton fou regarde h7, et tu pourras roquer au prochain coup.',
    aussi: {
      Rc1: 'Ta tour se place derrière ton pion c4. Ton fou sortira juste après.',
      Be2: 'Ton fou sort, et tu pourras roquer au prochain coup.',
    },
    fleches: ['d3h7'],
  }),
  // L'attaque
  s('attaque', 1, {
    avant: H7, idee: ['Qe2', 'e4', 'Qc2'],
    contexte: 'Ton roi est à l’abri. Prépare l’avance de ton pion e.',
    pourquoi: 'Ta dame se place derrière le pion e : il avancera avec son aide.',
    aussi: {
      e4: 'Tu prends tout le centre sans attendre. Ton cavalier garde e4.',
      Qc2: 'Ta dame soutient e4 et regarde déjà vers h7.',
    },
    fleches: ['e3e4'],
  }),
  s('attaque', 2, {
    avant: `${H7} Qe2 b5`, idee: ['Bd3'],
    contexte: 'Leur pion b5 attaque ton fou. Où va-t-il ?',
    pourquoi: 'De d3, ton fou regarde h7, à côté du roi noir.',
    fleches: ['d3h7'],
  }),
  s('attaque', 3, {
    avant: `${H7} Qe2 b5 Bd3 Bb7`, idee: ['e4'],
    contexte: 'Tout est prêt derrière ton pion e.',
    pourquoi: 'Tes deux pions tiennent le centre. Le prochain pas chassera leur cavalier.',
    fleches: ['e4e5'],
  }),
  s('attaque', 4, {
    avant: `${E4} Nbd7`, idee: ['e5'],
    contexte: 'Quelle pièce noire garde h7 ? Chasse-la.',
    pourquoi: 'Le cavalier de f6 doit partir, et h7 perd son meilleur gardien.',
    fleches: ['e5f6', 'd3h7'],
  }),
  s('attaque', 5, {
    avant: `${E4} Nbd7 e5 Nd5`, idee: ['Qe4', 'Nxd5'],
    contexte: 'Leur cavalier a quitté f6. Vise h7 avec une pièce de plus.',
    pourquoi: 'Ta dame et ton fou visent h7 : tu menaces mat.',
    aussi: { Nxd5: 'Tu échanges leur cavalier du centre. Ton fou vise toujours h7.' },
    fleches: ['e4h7'],
  }),
  s('attaque', 6, {
    avant: `${DAME} Nxc3`, idee: ['Qxh7#'],
    contexte: 'Leur cavalier a pris le tien et attaque ta dame. Regarde bien leur roi.',
    pourquoi: 'Échec et mat. Ton fou protège ta dame, alors leur roi ne peut pas la prendre.',
    erreurs: { bxc3: 'Tu reprends, mais il y avait mat en h7.' },
    fleches: ['d3h7'],
  }),
  s('attaque', 7, {
    avant: `${DAME} Re8`, idee: ['Qxh7+'],
    contexte: 'Leur tour laisse la case f8 à leur roi. Peux-tu attaquer quand même ?',
    pourquoi: 'Échec ! Leur roi doit aller en f8, et ta dame fera mat en h8.',
    fleches: ['h7h8'],
  }),
  s('attaque', 8, {
    avant: `${DAME} Re8 Qxh7+ Kf8`, idee: ['Qh8#'],
    contexte: 'Leur roi s’est sauvé en f8. Mat en un coup.',
    pourquoi: 'Échec et mat. Leur propre tour et leur propre fou bloquent la sortie du roi.',
    fleches: ['h8f8'],
  }),
  s('attaque', 9, {
    avant: `${DAME} g6`, idee: ['Nxd5'],
    contexte: 'Leur pion g6 bouche la route vers h7. Quelle pièce noire est la mieux placée ? Échange-la.',
    pourquoi: 'Tu enlèves leur cavalier du centre. Ensuite, ton fou pourra venir en h6 et attaquer leur tour.',
    fleches: ['c1h6'],
  }),
  s('attaque', 10, {
    avant: `${DAME} f5`, idee: ['exf6'],
    contexte: 'Leur pion avance de deux cases, de f7 à f5, et attaque ta dame.',
    pourquoi: 'C’est la prise en passant : ton pion prend comme si l’autre était en f6. Ta dame vise de nouveau h7.',
    fleches: ['e4h7'],
  }),
  s('attaque', 11, {
    avant: `${E4} b4`, idee: ['e5', 'Na4'],
    contexte: 'Leur pion b4 attaque ton cavalier. Sauve-le, ou attaque toi aussi.',
    pourquoi: 'Tu attaques leur cavalier à ton tour. S’ils prennent le tien, tu prends le leur.',
    aussi: { Na4: 'Ton cavalier se met à l’abri et surveille c5.' },
    fleches: ['e5f6'],
  }),
  // Il prend le pion
  s('dxc4', 1, {
    avant: `${C4} dxc4`, idee: ['e3', 'e4', 'Nf3'],
    contexte: 'Les Noirs prennent le pion que tu leur prêtes. Comment le récupérer ?',
    pourquoi: 'Tu ouvres la route à ton fou, qui vise tout de suite c4.',
    aussi: {
      e4: 'Tu prends tout le centre, et ton fou vise c4 aussi.',
      Nf3: 'Ton cavalier empêche d’abord leur pion de venir en e5. Le pion e3 suivra.',
    },
    fleches: ['f1c4'],
  }),
  s('dxc4', 2, {
    avant: `${PRIS} Nf6`, idee: ['Bxc4', 'Nf3'],
    contexte: 'La route de ton fou est ouverte.',
    pourquoi: 'Tu récupères ton pion, et ton fou est déjà dehors.',
    aussi: { Nf3: 'Ton cavalier sort. Ton fou reprendra en c4 juste après.' },
  }),
  s('dxc4', 3, {
    avant: `${PRIS} Nf6 Bxc4 e6`, idee: ['Nf3', 'Nc3'],
    contexte: 'Ton pion est revenu. Prépare ton roque.',
    pourquoi: 'Ton cavalier soutient d4, et il ne reste rien entre ton roi et ta tour.',
    aussi: { Nc3: 'Ton cavalier sort et surveille e4. L’autre sortira juste après.' },
    fleches: ['f3d4'],
  }),
  s('dxc4', 4, {
    avant: `${PRIS} Nf6 Bxc4 e6 Nf3 c5`, idee: ['O-O', 'Nc3', 'Qe2'],
    contexte: 'Leur pion c5 attaque ton pion d4. Est-ce grave ?',
    pourquoi: 'Non : d4 est bien gardé. Ton roi se met à l’abri.',
    aussi: {
      Nc3: 'Le pion d4 est bien gardé, alors tu sors ton cavalier.',
      Qe2: 'Le pion d4 est gardé par ton pion et ton cavalier. Ta dame prépare e4.',
    },
  }),
  s('dxc4', 5, {
    avant: `${PRIS} Nf6 Bxc4 e6 Nf3 c5 O-O a6`, idee: ['a4', 'Be2'],
    contexte: 'Leur pion a6 prépare b5, pour chasser ton fou.',
    pourquoi: 'Ton pion surveille b5 : leur pion b ne peut plus y venir facilement.',
    aussi: { Be2: 'Ton fou s’écarte d’avance : b5 ne l’attaquera pas.' },
    fleches: ['a4b5'],
  }),
  s('dxc4', 6, {
    avant: `${PRIS} Nf6 Bxc4 e6 Nf3 c5 O-O cxd4`, idee: ['exd4', 'Nxd4'],
    contexte: 'Les Noirs échangent en d4. Avec quoi reprends-tu ?',
    pourquoi: 'Ton pion garde le centre, et la route de ton fou de c1 s’ouvre.',
    aussi: { Nxd4: 'Ton cavalier reprend au centre. La position est simple et égale.' },
    fleches: ['c1g5'],
  }),
  s('dxc4', 7, {
    avant: `${PRIS} Nf6 Bxc4 Bg4`, idee: ['Qb3', 'Ne2'],
    contexte: 'Leur fou attaque ta dame. Mais quel pion ne garde-t-il plus ?',
    pourquoi: 'Ta dame s’échappe et vise b7, que plus personne ne garde.',
    aussi: { Ne2: 'Ton cavalier protège ta dame. Ton pion f pourra ensuite chasser leur fou.' },
    fleches: ['b3b7'],
  }),
  s('dxc4', 8, {
    avant: `${PRIS} Nf6 Bxc4 g6`, idee: ['Nf3', 'Nc3', 'Qb3'],
    contexte: 'Leur fou va sortir en g7. Que sors-tu ?',
    pourquoi: 'Ton cavalier soutient d4, et tu pourras roquer au prochain coup.',
    aussi: {
      Nc3: 'Ton cavalier sort et prépare e4.',
      Qb3: 'Ta dame vise b7 et soutient ton fou, qui vise f7.',
    },
    fleches: ['f3d4'],
  }),
  s('dxc4', 9, {
    avant: `${PRIS} e5`, idee: ['Bxc4', 'Nf3', 'Nc3'],
    contexte: 'Leur pion e5 attaque ton pion d4. Que fais-tu ?',
    pourquoi: 'Tu récupères ton pion. S’ils prennent en d4, ton pion e reprendra.',
    aussi: {
      Nf3: 'Ton cavalier attaque leur pion e5 et protège d4.',
      Nc3: 'Ton cavalier sort. Si les Noirs prennent en d4, ton pion e reprendra.',
    },
    erreurs: { dxe5: 'Leur dame prend la tienne. Ton roi doit reprendre, et il ne pourra plus roquer.' },
  }),
  s('dxc4', 10, {
    avant: `${PRIS} e5 Bxc4 exd4`, idee: ['exd4', 'Nf3'],
    contexte: 'Leur pion a pris en d4.',
    pourquoi: 'Ton pion reprend. Tes deux fous ont maintenant une route libre.',
    aussi: { Nf3: 'Ton cavalier sort d’abord. Tu reprendras en d4 ensuite.' },
    fleches: ['c1g5'],
  }),
  s('dxc4', 11, {
    avant: `${PRIS} e5 Bxc4 e4`, idee: ['Qb3', 'Nc3', 'Nd2'],
    contexte: 'Leur pion passe en e4. Il est loin de ses amis. Trouve une bonne case à ta dame.',
    pourquoi: 'Ta dame vise b7 et soutient ton fou, qui vise f7.',
    aussi: {
      Nc3: 'Ton cavalier attaque ce pion avancé.',
      Nd2: 'Ton cavalier attaque ce pion avancé et protège ton fou.',
    },
    fleches: ['b3b7', 'c4f7'],
  }),
  // Il s'accroche au pion
  s('b5', 1, {
    avant: `${PRIS} b5`, idee: ['a4'],
    contexte: 'Leur pion b5 protège c4. Comment l’en empêcher ?',
    pourquoi: 'Tu attaques le pion b5. S’il tombe, c4 n’a plus de gardien.',
    fleches: ['a4b5'],
  }),
  s('b5', 2, {
    avant: `${B5} c6`, idee: ['axb5'],
    contexte: 'Leur pion c6 soutient b5. Continue ton attaque.',
    pourquoi: 'Tu prends. Si leur pion c reprend, la grande diagonale vers a8 est ouverte.',
  }),
  s('b5', 3, {
    avant: `${B5} c6 axb5 cxb5`, idee: ['Qf3'],
    contexte: 'La diagonale de f3 à a8 est vide. Qui garde leur tour ?',
    pourquoi: 'Personne ! Ta dame attaque la tour, coincée dans son coin.',
    fleches: ['f3a8'],
  }),
  s('b5', 4, {
    avant: `${B5} c6 axb5 cxb5 Qf3 Nc6`, idee: ['Qxc6+'],
    contexte: 'Leur cavalier se met devant la tour. Est-il gardé ?',
    pourquoi: 'Non : tu gagnes un cavalier, et en plus, leur roi est en échec.',
    fleches: ['c6e8'],
  }),
  s('b5', 5, {
    avant: `${B5} c6 axb5 cxb5 Qf3 Nc6 Qxc6+ Bd7`, idee: ['Qa6'],
    contexte: 'Leur fou attaque ta dame. La tour de a8 est maintenant gardée. Où vas-tu ?',
    pourquoi: 'Ta dame s’écarte. Tu as un cavalier, et eux un seul pion en échange.',
    erreurs: { Qxa8: 'Tu prends la tour, mais leur dame reprend en a8. Garde ta dame.' },
  }),
  s('b5', 6, {
    avant: `${B5} c6 axb5 cxb5 Qf3 Bb7`, idee: ['Qxb7'],
    contexte: 'Cette fois, c’est leur fou qui se met devant la tour.',
    pourquoi: 'Personne ne garde ce fou. Tu le prends, et tu attaques encore la tour.',
    fleches: ['b7a8'],
  }),
  s('b5', 7, {
    avant: `${B5} c6 axb5 cxb5 Qf3 Be6`, idee: ['Qxa8'],
    contexte: 'Leur fou sort en e6. A-t-il sauvé la tour ?',
    pourquoi: 'Non : la diagonale est toujours vide, et la tour n’a pas de gardien.',
  }),
  s('b5', 8, {
    avant: `${B5} a6 axb5 axb5`, idee: ['Rxa8'],
    contexte: 'Leur pion a vient de reprendre en b5. Regarde la colonne a.',
    pourquoi: 'Leur pion bloquait la colonne. Il est parti, et ta tour prend la leur.',
  }),
  s('b5', 9, {
    avant: `${B5} bxa4`, idee: ['Bxc4', 'Qxa4+', 'Nf3'],
    contexte: 'Leur pion b prend en a4. Leur pion c4 n’a plus de gardien.',
    pourquoi: 'Ton fou reprend c4. Leur pion a4 est seul : tu pourras le viser ensuite.',
    aussi: {
      'Qxa4+': 'Ta dame reprend avec échec, et elle vise aussi c4.',
      Nf3: 'Ton cavalier sort. Leurs pions a4 et c4 sont seuls : ils ne vont pas loin.',
    },
  }),
  s('b5', 10, {
    avant: `${B5} b4`, idee: ['Bxc4', 'Qf3'],
    contexte: 'Leur pion b passe en b4. Il a abandonné quelqu’un.',
    pourquoi: 'Le pion c4 était seul. Ton fou le prend et sort du même coup.',
    aussi: { Qf3: 'Ta dame vise la tour de a8. Ton fou prendra c4 ensuite.' },
  }),
  s('b5', 11, {
    avant: `${B5} Bd7`, idee: ['axb5'],
    contexte: 'Leur fou protège b5 lui aussi.',
    pourquoi: 'Tu prends quand même. Si leur fou reprend, ton cavalier l’attaquera en c3.',
  }),
  // Il joue c6
  s('c6', 1, {
    avant: `${C4} c6`, idee: ['Nf3', 'Nc3', 'cxd5'],
    contexte: 'Les Noirs protègent d5 avec leur pion c. Que sors-tu ?',
    pourquoi: 'Ton cavalier sort sur une bonne case et surveille e5.',
    aussi: {
      Nc3: 'Ton cavalier ajoute un attaquant sur d5.',
      cxd5: 'Tu échanges les pions. La position est simple et solide.',
    },
    fleches: ['f3e5'],
  }),
  s('c6', 2, {
    avant: `${C6} Nf6`, idee: ['Nc3', 'e3'],
    contexte: 'Leur cavalier garde d5. Ajoute une pièce toi aussi.',
    pourquoi: 'Ton deuxième cavalier appuie sur d5, avec ton pion c4.',
    aussi: { e3: 'Tu ouvres la route à ton fou, qui protège maintenant c4.' },
    fleches: ['c3d5', 'c4d5'],
  }),
  s('c6', 3, {
    avant: `${C6} Nf6 Nc3 dxc4`, idee: ['a4'],
    contexte: 'Ils prennent c4 et veulent le garder avec b5. Que fais-tu d’abord ?',
    pourquoi: 'Ton pion surveille b5. Leur pion c4 reste sans gardien.',
    erreurs: { e3: 'Trop tôt : leur pion vient en b5 et garde c4. Joue a4 d’abord.' },
    fleches: ['a4b5'],
  }),
  s('c6', 4, {
    avant: `${C6} Nf6 Nc3 dxc4 a4 Bf5`, idee: ['e3', 'Ne5'],
    contexte: 'Leur pion ne peut plus venir en b5 facilement. Va chercher c4.',
    pourquoi: 'Ton fou a la route libre : il reprendra en c4 au prochain coup.',
    aussi: { Ne5: 'Ton cavalier vise c4 lui aussi. Il pourra le reprendre.' },
    fleches: ['f1c4'],
  }),
  s('c6', 5, {
    avant: `${C6} Nf6 Nc3 dxc4 a4 Bf5 e3 e6`, idee: ['Bxc4'],
    contexte: 'Tout est prêt pour récupérer ton pion.',
    pourquoi: 'Ton pion est revenu, ton fou est sorti, et ton roi peut roquer.',
  }),
  s('c6', 6, {
    avant: `${C6} Nf6 Nc3 dxc4 a4 Bf5 e3 e6 Bxc4 Bb4`, idee: ['O-O', 'Qe2'],
    contexte: 'Leur fou cloue ton cavalier devant ton roi. Comment régler ça ?',
    pourquoi: 'Ton roi s’en va : ton cavalier n’est plus cloué, et ta tour entre en jeu.',
    aussi: { Qe2: 'Ta dame prépare e4. Tu roqueras au prochain coup.' },
  }),
  s('c6', 7, {
    avant: `${C6} Nf6 Nc3 Bf5`, idee: ['cxd5', 'Qb3'],
    contexte: 'Leur fou sort tôt. Il ne garde plus le pion b7.',
    pourquoi: 'Tu échanges d’abord. Ensuite, ta dame viendra en b3 viser b7.',
    aussi: { Qb3: 'Ta dame vise b7 tout de suite.' },
  }),
  s('c6', 8, {
    avant: `${C6} Nf6 Nc3 Bf5 cxd5 cxd5`, idee: ['Qb3'],
    contexte: 'Les pions sont échangés. Quel pion noir n’a plus de gardien ?',
    pourquoi: 'Le pion b7 ! Ta dame le vise, et elle vise aussi d5.',
    fleches: ['b3b7', 'b3d5'],
  }),
  s('c6', 9, {
    avant: `${C6} Nf6 Nc3 e6`, idee: ['e3', 'Bg5', 'cxd5'],
    contexte: 'Les Noirs construisent un mur solide. Continue à sortir tes pièces.',
    pourquoi: 'Ton pion e3 protège d4, et ton fou protège maintenant c4.',
    aussi: {
      Bg5: 'Ton fou sort et cloue leur cavalier devant leur dame.',
      cxd5: 'Tu échanges les pions. Ton fou de c1 pourra sortir ensuite.',
    },
    fleches: ['f1c4', 'e3d4'],
  }),
  s('c6', 10, {
    avant: `${C6} Bg4`, idee: ['Ne5', 'Nc3'],
    contexte: 'Leur fou vient en g4. Rien ne le garde. Peux-tu l’attaquer ?',
    pourquoi: 'Ton cavalier saute au centre et attaque le fou, qui doit bouger.',
    aussi: { Nc3: 'Ton cavalier sort et appuie sur d5.' },
    fleches: ['e5g4'],
  }),
  s('c6', 11, {
    avant: `${C6} dxc4 e3 b5`, idee: ['a4'],
    contexte: 'Ils s’accrochent encore au pion c4 avec b5.',
    pourquoi: 'Même remède que d’habitude : tu attaques le pion b5, qui garde c4.',
    fleches: ['a4b5'],
  }),
  // Il joue Cf6
  s('cf6', 1, {
    avant: `${C4} Nf6`, idee: ['cxd5'],
    contexte: 'Leur cavalier protège d5, mais aucun pion ne l’aide.',
    pourquoi: 'Tu prends. Si leur cavalier reprend, un pion pourra le chasser plus tard.',
  }),
  s('cf6', 2, {
    avant: `${CF6} Nxd5`, idee: ['Nf3'],
    contexte: 'Leur cavalier est au centre. Prépare l’avance de ton pion e.',
    pourquoi: 'Ton cavalier surveille e5 : quand tu joueras e4, ils ne pourront pas frapper en e5.',
    erreurs: { e4: 'Un peu tôt : leur cavalier recule, puis leur pion peut frapper ton centre en e5.' },
    fleches: ['f3e5'],
  }),
  s('cf6', 3, {
    avant: `${CF6} Nxd5 Nf3 e6`, idee: ['e4'],
    contexte: 'Leur cavalier est toujours en d5. Tu es prêt.',
    pourquoi: 'Ton pion chasse le cavalier, et tes deux pions prennent le centre.',
    fleches: ['e4d5'],
  }),
  s('cf6', 4, {
    avant: `${CF6} Nxd5 Nf3 e6 e4 Nf6`, idee: ['Nc3'],
    contexte: 'Leur cavalier recule et attaque ton pion e4.',
    pourquoi: 'Ton cavalier sort et protège e4 en même temps.',
    fleches: ['c3e4'],
  }),
  s('cf6', 5, {
    avant: `${CF6} Nxd5 Nf3 e6 e4 Nf6 Nc3 Bb4`, idee: ['Bd3', 'Qc2'],
    contexte: 'Leur fou cloue ton cavalier. Qui garde vraiment e4 maintenant ?',
    pourquoi: 'Ton fou sort et protège e4. Ensuite, tu pourras roquer.',
    aussi: { Qc2: 'Ta dame protège e4 et ton cavalier.' },
    fleches: ['d3e4'],
  }),
  s('cf6', 6, {
    avant: `${CF6} Nxd5 Nf3 g6`, idee: ['e4'],
    contexte: 'Les Noirs préparent leur fou en g7. Leur cavalier est en d5.',
    pourquoi: 'Ton pion chasse le cavalier et prend le centre. Tu gagnes du temps.',
    fleches: ['e4d5'],
  }),
  s('cf6', 7, {
    avant: `${CF6} Nxd5 e4 Nb4`, idee: ['Qa4+'],
    contexte: 'Leur cavalier s’est aventuré en b4. Attaque-le, avec un petit bonus.',
    pourquoi: 'Échec, et ta dame attaque aussi le cavalier. S’ils le protègent, ton pion d5 suivra.',
    fleches: ['a4e8', 'a4b4'],
  }),
  s('cf6', 8, {
    avant: `${CF6} Qxd5`, idee: ['Nc3'],
    contexte: 'Leur dame reprend en d5. Elle est sortie bien tôt.',
    pourquoi: 'Ton cavalier sort en attaquant la dame : elle doit encore bouger.',
    fleches: ['c3d5'],
  }),
  s('cf6', 9, {
    avant: `${CF6} Qxd5 Nc3 Qa5`, idee: ['Bd2', 'Nf3'],
    contexte: 'Leur dame cloue ton cavalier devant ton roi.',
    pourquoi: 'Ton fou se place derrière : le cavalier pourra bouger, et leur dame devra se méfier.',
    aussi: { Nf3: 'Ton cavalier sort et te rapproche du roque.' },
    fleches: ['d2a5'],
  }),
  s('cf6', 10, {
    avant: `${CF6} Qxd5 Nc3 Qd8`, idee: ['Nf3'],
    contexte: 'Leur dame est rentrée chez elle. Prépare e4.',
    pourquoi: 'Ton cavalier surveille e5. Au prochain coup, ton pion ira en e4.',
    fleches: ['f3e5'],
  }),
  s('cf6', 11, {
    avant: `${CF6} c6`, idee: ['dxc6'],
    contexte: 'Au lieu de reprendre, les Noirs jouent c6. Que veulent-ils ?',
    pourquoi: 'Ils t’offrent un pion pour sortir vite. Prends-le : tu en as un de plus.',
  }),
  // Il joue e5
  s('e5', 1, {
    avant: `${C4} e5`, idee: ['dxe5'],
    contexte: 'Les Noirs répondent e5. Ils attaquent ton pion d4.',
    pourquoi: 'Tu prends un pion. Ils vont avancer en d4 pour te gêner, et ton cavalier s’en occupera.',
  }),
  s('e5', 2, {
    avant: `${E5} d4`, idee: ['Nf3', 'g3', 'a3'],
    contexte: 'Leur pion est arrivé en d4. Que fais-tu ?',
    pourquoi: 'Ton cavalier attaque d4 et protège ton pion e5.',
    aussi: {
      g3: 'Tu prépares la sortie de ton fou en g2.',
      a3: 'Tu empêches leur fou de venir en b4.',
    },
    erreurs: { e3: 'C’est le piège : leur fou donne échec, puis leur pion prend en e3. Laisse ton pion e en place.' },
    fleches: ['f3d4', 'f3e5'],
  }),
  s('e5', 3, {
    avant: `${E5} d4 Nf3 Nc6`, idee: ['g3', 'Nbd2', 'a3'],
    contexte: 'Leur pion d4 surveille e3 et gêne ton pion e. Par où sort ton fou ?',
    pourquoi: 'Ton fou sortira en g2, et ton roi pourra roquer.',
    aussi: {
      Nbd2: 'Ton cavalier sort. Il pourra aller en b3 pour attaquer d4.',
      a3: 'Leur fou ne pourra plus venir en b4.',
    },
    fleches: ['f1g2'],
  }),
  s('e5', 4, {
    avant: `${E5} d4 Nf3 Nc6 g3 Bg4`, idee: ['Bg2', 'Nbd2', 'h3'],
    contexte: 'Leur fou attaque ton cavalier. Continue ton plan.',
    pourquoi: 'Ton fou protège le cavalier, et ton roi peut roquer.',
    aussi: {
      Nbd2: 'Ton autre cavalier protège celui de f3.',
      h3: 'Tu demandes à leur fou de choisir : prendre ton cavalier ou partir.',
    },
    fleches: ['g2f3'],
  }),
  s('e5', 5, {
    avant: `${E5} d4 Nf3 Nc6 g3 Bg4 Bg2 Qd7`, idee: ['O-O', 'Nbd2', 'h3'],
    contexte: 'Tu as un pion de plus. Quel coup met ton roi à l’abri ?',
    pourquoi: 'Ton roi est à l’abri derrière ton fou, et ta tour entre en jeu.',
    aussi: {
      Nbd2: 'Ton dernier cavalier sort. Tu peux roquer ensuite.',
      h3: 'Tu chasses leur fou. Tu peux roquer ensuite.',
    },
  }),
  s('e5', 6, {
    avant: `${E5} d4 Nf3 Bb4+`, idee: ['Nbd2', 'Bd2'],
    contexte: 'Leur fou te met en échec. Comment bloquer ?',
    pourquoi: 'Ton cavalier bloque en sortant. Ton autre cavalier attaque toujours d4.',
    aussi: { Bd2: 'Ton fou bloque et propose l’échange.' },
    erreurs: { Nc3: 'Leur pion d4 prend ton cavalier. Bloque plutôt en d2.' },
    fleches: ['f3d4'],
  }),
  s('e5', 7, {
    avant: `${E5} d4 Nf3 c5`, idee: ['e3'],
    contexte: 'Leur pion c5 soutient d4. Mais il bloque aussi leur fou de f8. Peux-tu jouer e3 ?',
    pourquoi: 'Oui, cette fois : leur fou ne peut plus venir en b4. Tu attaques d4 et tu libères ton fou.',
    fleches: ['e3d4'],
  }),
  s('e5', 8, {
    avant: `${E5} dxc4`, idee: ['Qxd8+'],
    contexte: 'Ils prennent c4 au lieu d’avancer. Les deux dames se font face.',
    pourquoi: 'Leur roi doit reprendre, et il ne pourra plus roquer. Tu iras chercher c4 ensuite.',
  }),
  s('e5', 9, {
    avant: `${E5} d4 e3 Bb4+ Bd2 dxe3`, idee: ['fxe3'],
    contexte: 'Attention, piège. Leur fou de b4 a l’air gratuit. Que prends-tu ?',
    pourquoi: 'Tu enlèves le pion dangereux. C’est lui le vrai problème, pas le fou.',
    erreurs: { Bxb4: 'Leur pion prend en f2 avec échec. Si ton roi le prend, leur dame prend la tienne.' },
  }),
  s('e5', 10, {
    avant: `${E5} Nc6`, idee: ['cxd5'],
    contexte: 'Leur cavalier attaque ton pion e5. Regarde ton pion c4 : que peut-il faire ?',
    pourquoi: 'Ton pion prend et attaque le cavalier. S’il prend en e5, ton pion d5 est toujours là.',
    fleches: ['d5c6'],
  }),
];
