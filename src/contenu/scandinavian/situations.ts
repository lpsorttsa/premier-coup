import type { Situation } from '../types.ts';

const DAME = 'e4 d5 exd5 Qxd5';
const A5 = `${DAME} Nc3 Qa5`;
const FOU = `${A5} d4 Nf6 Nf3 Bf5`;
const BATI = `${FOU} Be2 c6 O-O e6`;
const CLOU = `${FOU} Bf4 e6`;
const DUO = `${CLOU} Be2 Bb4`;
const SAUT = `${DUO} Qd2 Ne4`;
const FILM = `${CLOU} Nh4 Bb4 Bd3`;
const FC4 = `${FOU} Bc4 c6 Bd2 e6`;
const CF3 = `${DAME} Nf3 Bg4`;
const GRAND = `${CF3} Be2 Nc6 O-O O-O-O`;
const SANS = `${DAME} d4 e5 dxe5 Qxd1+ Kxd1`;
const E5 = 'e4 d5 e5 Bf5';
const D4 = 'e4 d5 Nc3 d4';

const s = (station: string, n: number, x: Omit<Situation, 'id' | 'station'>): Situation => ({ id: `scandinavian-${station}-${String(n).padStart(2, '0')}`, station, ...x });

export const SITUATIONS: Situation[] = [
  // Les premiers coups
  s('bases', 17, {
    avant: 'e4', idee: ['d5'], signature: true,
    contexte: 'Les Blancs commencent par e4. Quel coup joues-tu dans la Scandinavian ?',
    pourquoi: 'd5 attaque le pion e4 dès le premier coup. Si les Blancs le prennent, ta dame reprend.',
    fleches: ['d5e4'],
  }),
  s('bases', 1, {
    avant: 'e4 d5 exd5', idee: ['Qxd5', 'Nf6'],
    contexte: 'Tu as répondu d5 à e4, et les Blancs ont pris ton pion. Que fais-tu ?',
    pourquoi: 'Ta dame reprend le pion. Elle sort tôt : d’habitude, c’est risqué. Ici, elle aura une bonne case en a5.',
    aussi: { Nf6: 'Ton cavalier sort et reprendra d5 plus tard. C’est bon aussi, mais ici on apprend avec la dame.' },
  }),
  s('bases', 2, {
    avant: `${DAME} Nc3`, idee: ['Qa5', 'Qd8', 'Qd6'],
    contexte: 'Leur cavalier attaque ta dame. Où est-elle le mieux ?',
    pourquoi: 'Les Blancs gagnent un coup, mais ta dame est bien : personne ne l’attaque, et elle regarde vers leur roi.',
    aussi: {
      Qd8: 'Ta dame rentre à la maison. C’est solide, mais de là, elle ne regarde pas vers le roi blanc.',
      Qd6: 'Ta dame reste au centre. C’est jouable, mais leurs pièces peuvent encore la chasser.',
    },
    erreurs: { Qc6: 'Leur fou va en b5 et cloue ta dame devant ton roi : elle est perdue.' },
    fleches: ['a5e1'],
  }),
  s('bases', 3, {
    avant: `${A5} d4`, idee: ['Nf6', 'c6'],
    contexte: 'Ta dame est en a5. Elle a pris du temps. Que fais-tu maintenant ?',
    pourquoi: 'Tu sors une pièce. Ta dame a déjà bougé deux fois : c’est le tour des autres.',
    aussi: { c6: 'Tu prépares déjà le retour de ta dame. Ton cavalier sortira juste après.' },
  }),
  s('bases', 4, {
    avant: `${A5} Nf3`, idee: ['Nf6', 'c6'],
    contexte: 'Leur cavalier sort en f3, et personne n’attaque ta dame. À toi.',
    pourquoi: 'Ta dame est bien en a5. Tu sors un cavalier, sans la bouger une fois de plus.',
    aussi: { c6: 'Tu prépares le retour de ta dame. Ton cavalier sortira juste après.' },
  }),
  s('bases', 5, {
    avant: `${A5} b4`, idee: ['Qxb4'],
    contexte: 'Leur pion b avance et attaque ta dame. Est-il protégé ?',
    pourquoi: 'Non, il est gratuit. Leur tour va chasser ta dame, mais elle a une case sûre en d6.',
    fleches: ['b4c3'],
  }),
  s('bases', 6, {
    avant: `${A5} b4 Qxb4 Rb1`, idee: ['Qd6'],
    contexte: 'Leur tour attaque ta dame. Où la mets-tu à l’abri ?',
    pourquoi: 'En d6, ta dame est au calme, et tu gardes ton pion de plus.',
  }),
  s('bases', 7, {
    avant: `${A5} Bb5+`, idee: ['c6', 'Bd7'],
    contexte: 'Échec. Leur fou est juste à côté de ta dame. Que fais-tu ?',
    pourquoi: 'Ton pion bloque l’échec et chasse le fou. Et ta dame a maintenant un chemin pour rentrer.',
    aussi: { Bd7: 'Ton fou bloque l’échec en sortant.' },
    erreurs: { Qxb5: 'Leur cavalier de c3 protège b5 : il prend ta dame.' },
    fleches: ['c6b5'],
  }),
  s('bases', 8, {
    avant: `${DAME} c4`, idee: ['Qe4+'],
    contexte: 'Cette fois, c’est un pion qui attaque ta dame. Cherche un échec.',
    pourquoi: 'Ta dame fait échec et vise le pion c4 en même temps. Si les Blancs bloquent avec le cavalier, tu prends c4.',
    fleches: ['e4e1', 'e4c4'],
  }),
  // Le fou d'abord
  s('bases', 9, {
    avant: `${A5} d4 Nf6 Nf3`, idee: ['Bf5', 'c6'],
    contexte: 'Ton cavalier est sorti. Quelle pièce doit sortir avant que tu joues e6 ?',
    pourquoi: 'Ton fou de c8 sort pendant que la route est ouverte. Le pion e6 viendra après.',
    aussi: { c6: 'Tu prépares le retour de ta dame. Ton fou sortira juste après, toujours avant e6.' },
    erreurs: { e6: 'Ton fou de c8 reste enfermé derrière ce pion. Sors-le d’abord.' },
    fleches: ['f5c2'],
  }),
  s('bases', 10, {
    avant: `${FOU} Be2`, idee: ['c6', 'e6'],
    contexte: 'Ton fou est dehors. Et si ta dame devait rentrer, par où passerait-elle ?',
    pourquoi: 'Le pion c7 bouchait son chemin. Maintenant, elle peut reculer en c7 ou en d8.',
    aussi: { e6: 'Ton fou est déjà sorti, alors e6 ne l’enferme pas. Pense à c6 bientôt.' },
    fleches: ['a5d8'],
  }),
  s('bases', 11, {
    avant: `${FOU} Ne5`, idee: ['c6'],
    contexte: 'Leur cavalier saute en e5. De là, il peut aller en c4 attaquer ta dame.',
    pourquoi: 'Ta dame a maintenant un chemin pour rentrer. Si leur cavalier vient en c4, elle recule en d8.',
    erreurs: { e6: 'Leur pion avance en g4 et chasse ton fou, puis leur cavalier va en c4 attaquer ta dame.' },
    fleches: ['a5d8'],
  }),
  s('bases', 12, {
    avant: `${FOU} Be2 c6 O-O`, idee: ['e6'],
    contexte: 'Ton fou et ton cavalier sont sortis. Et ton autre fou, comment l’aider ?',
    pourquoi: 'Ce pion ouvre la route au fou de f8. Et ton fou de f5 est déjà dehors.',
    fleches: ['f8b4'],
  }),
  // Le roi à l'abri
  s('bases', 13, {
    avant: `${BATI} Bf4`, idee: ['Nbd7', 'Be7'],
    contexte: 'Il te reste un cavalier et un fou à sortir.',
    pourquoi: 'Ton cavalier sort, soutient l’autre et surveille e5.',
    aussi: { Be7: 'Ton fou sort, et ton roi peut déjà roquer.' },
    fleches: ['d7f6', 'd7e5'],
  }),
  s('bases', 14, {
    avant: `${BATI} Bf4 Nbd7 h3`, idee: ['Be7'],
    contexte: 'Une dernière pièce empêche ton petit roque. Sors-la.',
    pourquoi: 'Ton fou sort, et il ne reste rien entre ton roi et ta tour.',
  }),
  s('bases', 15, {
    avant: `${BATI} Bf4 Nbd7 h3 Be7 Re1`, idee: ['O-O'],
    contexte: 'Tes cavaliers et tes fous sont sortis. Que manque-t-il ?',
    pourquoi: 'Ton roi se met à l’abri, et ta tour entre en jeu. Ton retard est rattrapé.',
  }),
  s('bases', 16, {
    avant: `${BATI} Nh4`, idee: ['Bg6'],
    contexte: 'Leur cavalier attaque ton fou en f5.',
    pourquoi: 'Ton fou recule d’une case. Si leur cavalier le prend, ton pion h reprend et ta tour s’ouvre.',
    fleches: ['h7g6'],
  }),
  // L'attaque
  s('attaque', 1, {
    avant: `${CLOU} Be2`, idee: ['Bb4', 'c6', 'Nbd7'],
    contexte: 'La case d2 est vide. Que peux-tu faire contre leur cavalier de c3 ?',
    pourquoi: 'Leur cavalier est cloué : il ne peut pas bouger. Ton fou l’attaque, et ta dame soutient ton fou.',
    aussi: {
      c6: 'C’est solide, et ta dame pourra rentrer. Mais Fb4 attaquait le cavalier cloué.',
      Nbd7: 'Tu sors une pièce, c’est bien. Mais Fb4 attaquait le cavalier cloué.',
    },
    fleches: ['b4c3', 'a5b4'],
  }),
  s('attaque', 2, {
    avant: `${DUO} Qd2`, idee: ['Ne4'],
    contexte: 'Leur dame protège le cavalier. Laquelle de tes pièces peut attaquer cette dame ?',
    pourquoi: 'Ton cavalier attaque la dame et le cavalier c3. Les Blancs ne peuvent pas tout sauver.',
    fleches: ['e4d2', 'e4c3'],
  }),
  s('attaque', 3, {
    avant: `${SAUT} Qe3`, idee: ['Nxc3'],
    contexte: 'Leur dame s’est sauvée en e3. Ton cavalier et ton fou visent c3. Lequel prend ?',
    pourquoi: 'Ton cavalier prend en premier. Si leur pion b reprend, ton fou prendra à son tour avec échec.',
    fleches: ['b4c3'],
  }),
  s('attaque', 4, {
    avant: `${SAUT} Qe3 Nxc3 bxc3`, idee: ['Bxc3+'],
    contexte: 'Leur pion b a repris en c3 et attaque ton fou. Trouve l’échec qui fait deux choses.',
    pourquoi: 'Ton fou attaque le roi et la tour a1 en même temps. Ta dame protège ton fou.',
    fleches: ['c3e1', 'c3a1'],
  }),
  s('attaque', 5, {
    avant: `${SAUT} Qe3 Nxc3 bxc3 Bxc3+ Kd1`, idee: ['Bxa1'],
    contexte: 'Leur roi a bougé. Qu’as-tu gagné ?',
    pourquoi: 'Ton fou prend la tour. Tu as une tour et un pion de plus.',
  }),
  s('attaque', 6, {
    avant: `${SAUT} Nxe4`, idee: ['Bxd2+'],
    contexte: 'Les Blancs ont pris ton cavalier. Ils ont oublié quelque chose.',
    pourquoi: 'Le cavalier c3 est parti, et ton fou voit leur dame. Tu la prends avec échec.',
    erreurs: { Bxe4: 'Tu reprends un cavalier, mais tu pouvais prendre leur dame.' },
    fleches: ['d2e1'],
  }),
  s('attaque', 7, {
    avant: `${SAUT} O-O`, idee: ['Nxd2'],
    contexte: 'Les Blancs roquent. Regarde ce que ton cavalier attaque.',
    pourquoi: 'Ton cavalier prend la dame. Ils reprendront ton cavalier, mais une dame vaut bien plus.',
  }),
  s('attaque', 8, {
    avant: `${DUO} O-O`, idee: ['Bxc3', 'O-O'],
    contexte: 'Leur roi quitte e1 : le cavalier n’est plus cloué. Peux-tu quand même en profiter ?',
    pourquoi: 'Ton fou prend le cavalier, leur pion b reprend, et ta dame gagne un pion en c3.',
    aussi: { 'O-O': 'Ton roi se met à l’abri. C’est bien, mais tu pouvais gagner un pion en c3.' },
    fleches: ['a5c3'],
  }),
  s('attaque', 9, {
    avant: `${DUO} Qd3`, idee: ['Bxd3'],
    contexte: 'Leur dame protège c3 depuis d3. Est-elle en sécurité ?',
    pourquoi: 'Ton fou de f5 voyait d3. Tu gagnes leur dame contre un fou.',
  }),
  s('attaque', 10, {
    avant: FILM, idee: ['g5'],
    contexte: 'Leur fou est en f4 et leur cavalier en h4. Un pion peut viser les deux.',
    pourquoi: 'Ton pion attaque le fou et le cavalier en même temps.',
    fleches: ['g5f4', 'g5h4'],
  }),
  s('attaque', 11, {
    avant: `${FILM} g5 Be5 Bg4 Qc1`, idee: ['Bxc3+'],
    contexte: 'Leur dame a fui en c1. Le cavalier c3 est toujours cloué.',
    pourquoi: 'Échec ! Si leur pion b reprend, ta dame reprend en c3 avec un nouvel échec.',
    fleches: ['c3e1', 'a5c3'],
  }),
  s('attaque', 12, {
    avant: `${FILM} g5 Be5 Bg4 Qc1 Bxc3+ Kf1`, idee: ['Bd2'],
    contexte: 'Leur roi a fui en f1. Leur pion b2 attaque ton fou en c3. Où va ton fou ?',
    pourquoi: 'Ton fou attaque la dame. Si leur dame prend ton fou, la tienne la prend depuis a5.',
    fleches: ['d2c1', 'a5d2'],
  }),
  s('attaque', 13, {
    avant: `${SAUT} Qe3 Nxc3 bxc3 Bxc3+ Kd1 Bxa1 g4`, idee: ['Bxc2+', 'Bg6'],
    contexte: 'Leur pion g4 attaque ton fou f5. Que peut prendre ce fou en donnant échec ?',
    pourquoi: 'Ton fou prend un pion avec échec. Si leur roi le prend, ta dame prend en a2 avec un nouvel échec.',
    aussi: { Bg6: 'Ton fou se sauve, et tu gardes toute ton avance. Mais Fxc2 donnait échec.' },
    fleches: ['c2d1', 'a5a2'],
  }),
  s('attaque', 14, {
    avant: `${SAUT} Qe3 Nxc3 bxc3 Bxc3+ Kd1 Bxa1 g4 Bxc2+ Kxc2 Qxa2+ Kd3 Nc6 Re1 Nb4+ Ke4`, idee: ['Qd5#'],
    contexte: 'Leur roi est au milieu de l’échiquier, en e4. Mat en un coup.',
    pourquoi: 'Échec et mat, en d5, là où ta dame avait repris le premier pion. Ton cavalier b4 et ton pion e6 la protègent.',
    fleches: ['d5e4', 'b4d5'],
  }),
  // Il met un fou en d2
  s('fd2', 1, {
    avant: `${FOU} Bc4`, idee: ['c6', 'e6'],
    contexte: 'Leur fou sort en c4. L’autre ira bientôt en d2, face à ta dame. Prépare-toi.',
    pourquoi: 'Tu ouvres le chemin vers c7 et d8. Et ton pion garde la case d5.',
    aussi: { e6: 'Tu bouches la vue de leur fou c4. Si l’autre va en d2, réponds avec Fb4.' },
    fleches: ['a5d8', 'c6d5'],
  }),
  s('fd2', 2, {
    avant: `${FOU} Bc4 c6 Bd2`, idee: ['e6', 'Nbd7'],
    contexte: 'Leur fou est en d2, derrière le cavalier c3. As-tu déjà une sortie pour ta dame ?',
    pourquoi: 'Oui, grâce à c6. Alors tu continues ton plan, et ton autre fou peut sortir.',
    aussi: { Nbd7: 'Ta dame peut encore reculer en c7. Tu sors donc ton cavalier tranquillement.' },
  }),
  s('fd2', 3, {
    avant: `${FC4} Nd5`, idee: ['Qd8'],
    contexte: 'Leur cavalier saute en d5. Qui attaque ta dame, maintenant ?',
    pourquoi: 'C’était leur fou de d2. Ta dame rentre, et leur cavalier est attaqué par tes pions.',
    erreurs: {
      cxd5: 'Leur fou de d2 prend ta dame en a5. Regarde ce que le cavalier a découvert.',
      exd5: 'Leur fou de d2 prend ta dame en a5. Regarde ce que le cavalier a découvert.',
    },
    fleches: ['c6d5', 'e6d5'],
  }),
  s('fd2', 4, {
    avant: `${FC4} Nd5 Qd8 Nxf6+`, idee: ['Qxf6', 'gxf6'],
    contexte: 'Leur cavalier prend le tien avec échec. Avec quoi reprends-tu ?',
    pourquoi: 'Ta dame reprend et vise leur pion d4. Tes pions restent solides devant ton roi.',
    aussi: { gxf6: 'Ton pion reprend et garde e5. Mais ton roi sera moins bien protégé.' },
    fleches: ['f6d4'],
  }),
  s('fd2', 5, {
    avant: `${FC4} Ne4`, idee: ['Qc7', 'Qd8'],
    contexte: 'Leur cavalier part en e4, et leur fou de d2 voit ta dame.',
    pourquoi: 'Ta dame recule en c7. C’est ton pion c6 qui lui a fait cette place.',
    aussi: { Qd8: 'Ta dame rentre jusqu’à la maison et protège ton cavalier f6.' },
    erreurs: { Nxe4: 'Leur fou de d2 prend ta dame en a5. Sauve-la d’abord.' },
  }),
  s('fd2', 6, {
    avant: `${FC4} Qe2`, idee: ['Bb4', 'Qc7'],
    contexte: 'Leur dame sort en e2 : les Blancs préparent le grand roque. Sors ton autre fou.',
    pourquoi: 'Ton fou se place devant ta dame et la protège du fou d2. Ton roque est prêt.',
    aussi: { Qc7: 'Ta dame sort de la vue du fou d2 avant que le cavalier saute.' },
    fleches: ['b4c3'],
  }),
  s('fd2', 7, {
    avant: `${FOU} Bc4 e6 Bd2`, idee: ['Bb4'],
    contexte: 'Attention : ton pion est encore en c7. Si leur cavalier saute en d5, ta dame est perdue.',
    pourquoi: 'Ton fou se met entre leur fou de d2 et ta dame. Le saut du cavalier ne la menace plus.',
    erreurs: {
      Be7: 'Leur cavalier saute en d5. Leur fou attaque ta dame, et elle n’a plus de bonne case.',
      Nbd7: 'Leur cavalier saute en d5. Leur fou attaque ta dame, et elle n’a plus de bonne case.',
    },
    fleches: ['b4d2'],
  }),
  s('fd2', 8, {
    avant: `${FOU} Bc4 c6 O-O`, idee: ['e6', 'Nbd7'],
    contexte: 'Leur roi est à l’abri. Leur fou de c4 regarde vers f7. Que fais-tu ?',
    pourquoi: 'Ton pion bouche la vue de ce fou, et ton fou de f8 peut sortir.',
    aussi: { Nbd7: 'Ton cavalier sort. Le pion e6 viendra ensuite boucher la vue de leur fou.' },
    fleches: ['e6d5'],
  }),
  s('fd2', 9, {
    avant: `${FOU} Bc4 c6 O-O e6 Bd2`, idee: ['Nbd7', 'Qc7', 'Qd8'],
    contexte: 'Leur fou arrive en d2. Faut-il s’inquiéter pour ta dame ?',
    pourquoi: 'Non : elle peut reculer en c7 ou en d8 quand tu veux. Tu sors ton cavalier.',
    aussi: {
      Qc7: 'Ta dame quitte la vue du fou tout de suite. C’est prudent et solide.',
      Qd8: 'Ta dame rentre tout de suite. C’est prudent et solide.',
    },
    fleches: ['d7f6'],
  }),
  s('fd2', 10, {
    avant: `${FOU} Bc4 c6 O-O e6 Bd2 Nbd7 Nd5`, idee: ['Qd8'],
    contexte: 'Leur cavalier saute en d5 et découvre leur fou. Où va ta dame ?',
    pourquoi: 'En d8, elle est à l’abri. Leur cavalier, lui, est attaqué par tes pions c6 et e6.',
    fleches: ['c6d5', 'e6d5'],
  }),
  s('fd2', 11, {
    avant: `${FC4} Qe2 Bb4 O-O-O`, idee: ['Nbd7'],
    contexte: 'Leur roi est en c1. Il te reste un cavalier à sortir.',
    pourquoi: 'Ton cavalier sort et soutient l’autre. Tu peux ensuite roquer.',
    fleches: ['d7f6'],
  }),
  // Il ne chasse pas ta dame
  s('cf3', 1, {
    avant: `${DAME} Nf3`, idee: ['Bg4'],
    contexte: 'Leur cavalier sort en f3. Personne n’attaque ta dame. Que sors-tu ?',
    pourquoi: 'Ta dame reste au centre. Ton fou sort et cloue le cavalier devant leur dame.',
    fleches: ['g4d1'],
  }),
  s('cf3', 2, {
    avant: `${CF3} Be2`, idee: ['Nc6'],
    contexte: 'Leur fou protège le cavalier. Quelle pièce sors-tu pour préparer ton grand roque ?',
    pourquoi: 'Ton cavalier sort, et la route du grand roque est libre.',
    fleches: ['c6d4', 'c6e5'],
  }),
  s('cf3', 3, {
    avant: `${CF3} Be2 Nc6 O-O`, idee: ['O-O-O'],
    contexte: 'Leur roi est à l’abri. Et le tien ?',
    pourquoi: 'Un seul coup met ton roi à l’abri et ta tour derrière ta dame.',
    fleches: ['d8d5'],
  }),
  s('cf3', 4, {
    avant: `${GRAND} d3`, idee: ['e5', 'Nf6'],
    contexte: 'Les Blancs jouent d3, un coup prudent. Prends ta part du centre.',
    pourquoi: 'Ton pion occupe le centre et ouvre la route à ton fou de f8.',
    aussi: { Nf6: 'Ton dernier cavalier sort. Le pion e5 viendra ensuite.' },
  }),
  s('cf3', 5, {
    avant: `${GRAND} d4`, idee: ['Bxf3'],
    contexte: 'Leur pion arrive en d4. Leur cavalier f3 le protège. Que fais-tu ?',
    pourquoi: 'Tu enlèves un gardien de d4. Leur fou reprend, et ta dame peut prendre le pion.',
    fleches: ['d5d4'],
  }),
  s('cf3', 6, {
    avant: `${GRAND} d4 Bxf3 Bxf3`, idee: ['Qxd4'],
    contexte: 'Leur fou a repris en f3 et attaque ta dame. Où va-t-elle ?',
    pourquoi: 'Ta dame se sauve en prenant le pion d4. Ta tour d8 la protège.',
    fleches: ['d8d4'],
  }),
  s('cf3', 7, {
    avant: `${GRAND} Nc3`, idee: ['Qf5', 'Qd7'],
    contexte: 'Leur cavalier chasse enfin ta dame. Où va-t-elle, sans gêner tes pièces ?',
    pourquoi: 'Ta dame reste active et protège ton fou g4. Ta tour garde la colonne d.',
    aussi: { Qd7: 'Ta dame recule et protège ton fou g4. Elle est bien à l’abri.' },
    fleches: ['f5g4', 'd8d2'],
  }),
  s('cf3', 8, {
    avant: `${CF3} h3`, idee: ['Bxf3', 'Qe4+'],
    contexte: 'Leur pion h3 attaque ton fou.',
    pourquoi: 'Tu échanges ton fou contre le cavalier. Si leur dame reprend, vous échangez aussi les dames.',
    aussi: { 'Qe4+': 'Échec d’abord. Ton fou prendra ensuite le cavalier.' },
  }),
  s('cf3', 9, {
    avant: `${CF3} Nc3`, idee: ['Qe6+'],
    contexte: 'Leur cavalier attaque ta dame. Sauve-la en gagnant du temps.',
    pourquoi: 'Ta dame se sauve avec échec : les Blancs doivent y répondre tout de suite.',
    fleches: ['e6e1'],
  }),
  s('cf3', 10, {
    avant: `${CF3} Be2 Nc6 d4`, idee: ['O-O-O'],
    contexte: 'Leur pion est en d4. Ajoute de la pression sur la colonne d.',
    pourquoi: 'Ton roi se met à l’abri, et ta tour se place derrière ta dame contre d4.',
    fleches: ['d5d4', 'c6d4'],
  }),
  // Il joue d4 tout de suite
  s('d4', 1, {
    avant: `${DAME} d4`, idee: ['e5', 'Nc6'],
    contexte: 'Leur pion va en d4, et ta dame est encore en d5. Frappe au centre.',
    pourquoi: 'Ton pion attaque d4. Si les Blancs prennent en e5, tu échanges les dames et leur roi reste au milieu.',
    aussi: { Nc6: 'Ton cavalier sort et attaque d4. Le pion e5 ou le fou g4 viendra ensuite.' },
    fleches: ['e5d4'],
  }),
  s('d4', 2, {
    avant: `${DAME} d4 e5 dxe5`, idee: ['Qxd1+'],
    contexte: 'Les Blancs ont pris en e5. Les dames se font face.',
    pourquoi: 'Leur roi doit reprendre, et il ne pourra plus roquer. Ensuite, tu attaqueras le pion e5.',
  }),
  s('d4', 3, {
    avant: SANS, idee: ['Nc6'],
    contexte: 'Les dames sont parties. Tu as un pion de moins. Quel pion blanc vas-tu attaquer ?',
    pourquoi: 'Ton cavalier attaque e5. Et ton grand roque se prépare.',
    fleches: ['c6e5'],
  }),
  s('d4', 4, {
    avant: `${SANS} Nc6 Nf3`, idee: ['Bg4'],
    contexte: 'Leur cavalier protège e5. Comment l’en empêcher ?',
    pourquoi: 'Ton fou cloue le cavalier devant leur roi. Ce cavalier ne peut plus reprendre en e5.',
    fleches: ['g4d1', 'c6e5'],
  }),
  s('d4', 5, {
    avant: `${SANS} Nc6 Nf3 Bg4 Be2`, idee: ['O-O-O+', 'Nge7'],
    contexte: 'Leur roi est en d1, sur une colonne ouverte. Trouve le coup qui fait deux choses.',
    pourquoi: 'Ton roi se met à l’abri, et ta tour fait échec.',
    aussi: { Nge7: 'Ton cavalier sort et ira en g6 attaquer e5. Le grand roque donnera échec après.' },
    fleches: ['d8d1'],
  }),
  s('d4', 6, {
    avant: `${SANS} Nc6 f4`, idee: ['Bf5', 'f6'],
    contexte: 'Leur pion f protège e5. Sors une pièce et prépare ton grand roque.',
    pourquoi: 'Ton fou sort, et la route est libre. Au prochain coup, ton roque mettra ta tour sur la colonne de leur roi.',
    aussi: { f6: 'Tu attaques leur pion e5 encore une fois. Le centre s’ouvre devant leur roi.' },
    fleches: ['a8d8'],
  }),
  s('d4', 7, {
    avant: `${DAME} d4 e5 Nf3`, idee: ['exd4', 'Nc6'],
    contexte: 'Leur cavalier protège d4 et attaque e5. Que fais-tu ?',
    pourquoi: 'Tu échanges au centre. Leur dame ou leur cavalier doit reprendre, et tout est simple.',
    aussi: { Nc6: 'Ton cavalier sort, protège e5 et attaque d4.' },
  }),
  s('d4', 8, {
    avant: `${DAME} d4 e5 Nc3`, idee: ['Qxd4'],
    contexte: 'Leur cavalier attaque ta dame. Peut-elle partir en prenant quelque chose ?',
    pourquoi: 'Ta dame prend d4. Leur dame reprend, et ton pion e5 la reprend à son tour.',
    fleches: ['e5d4'],
  }),
  s('d4', 9, {
    avant: `${DAME} d4 Nc6 Nc3`, idee: ['Qxd4'],
    contexte: 'Leur cavalier attaque ta dame. Compte les attaquants et les gardiens de d4.',
    pourquoi: 'Tu gagnes un pion. Si leur dame prend la tienne, ton cavalier c6 reprend.',
    fleches: ['c6d4'],
  }),
  s('d4', 10, {
    avant: `${DAME} d4 Nc6 Nf3`, idee: ['Bg4', 'e5'],
    contexte: 'Leur cavalier protège d4. Peux-tu le gêner ?',
    pourquoi: 'Ton fou cloue le cavalier devant leur dame, et ton grand roque est prêt.',
    aussi: { e5: 'Tu attaques d4 une fois de plus. Le centre s’ouvre, et tes pièces sortent vite.' },
    fleches: ['g4d1', 'c6d4'],
  }),
  // Il avance en e5
  s('e5', 1, {
    avant: 'e4 d5 e5', idee: ['Bf5', 'c5'],
    contexte: 'Les Blancs avancent au lieu de prendre. Quelle pièce sort en premier ?',
    pourquoi: 'Ton fou sort avant e6. Ta dame n’a même pas besoin de bouger.',
    aussi: { c5: 'Tu empêches les Blancs d’installer d4 tranquillement. Ton fou sortira ensuite.' },
    fleches: ['f5c2'],
  }),
  s('e5', 2, {
    avant: `${E5} d4`, idee: ['e6'],
    contexte: 'Ton fou est en f5. Rends ton centre solide.',
    pourquoi: 'Ton pion protège d5 et ouvre la route à ton fou de f8. L’autre fou est déjà dehors.',
    fleches: ['e6d5'],
  }),
  s('e5', 3, {
    avant: `${E5} d4 e6 Nf3`, idee: ['c5'],
    contexte: 'Leurs pions d4 et e5 forment une chaîne. Lequel attaques-tu ?',
    pourquoi: 'Le pion d4 protège e5. Tu attaques donc d4, le pied de la chaîne.',
    fleches: ['c5d4'],
  }),
  s('e5', 4, {
    avant: `${E5} d4 e6 Nf3 c5 c3`, idee: ['Nc6'],
    contexte: 'Leur pion c3 protège d4. Ajoute un attaquant.',
    pourquoi: 'Ton cavalier et ton pion c5 attaquent d4 ensemble.',
    fleches: ['c6d4', 'c5d4'],
  }),
  s('e5', 5, {
    avant: `${E5} d4 e6 Nf3 c5 dxc5`, idee: ['Bxc5'],
    contexte: 'Les Blancs prennent ton pion c5.',
    pourquoi: 'Ton fou reprend en sortant. Il vise f2, près de leur roi.',
    fleches: ['c5f2'],
  }),
  s('e5', 6, {
    avant: `${E5} Bd3`, idee: ['Bxd3'],
    contexte: 'Leur fou attaque le tien en f5.',
    pourquoi: 'Tu prends leur fou avant qu’il prenne le tien. Si les Blancs reprennent avec le pion c, leurs pions sont doublés.',
  }),
  s('e5', 7, {
    avant: `${E5} d4 e6 Bd3 Bxd3 Qxd3`, idee: ['c5'],
    contexte: 'Les fous sont échangés. Quel pion vises-tu ?',
    pourquoi: 'Le même que d’habitude : d4. Ton fou de f8 garde c5.',
    fleches: ['c5d4', 'f8c5'],
  }),
  s('e5', 8, {
    avant: `${E5} d4 e6 g4`, idee: ['Be4', 'Bg6'],
    contexte: 'Leur pion g attaque ton fou.',
    pourquoi: 'Ton fou attaque la tour h1. Si les Blancs jouent f3, ta dame peut faire échec en h4.',
    aussi: { Bg6: 'Ton fou recule d’une case. Leur pion g4 est parti trop loin, et leur roi est moins bien gardé.' },
    fleches: ['e4h1'],
  }),
  s('e5', 9, {
    avant: `${E5} d4 e6 Bb5+`, idee: ['c6', 'Nd7'],
    contexte: 'Leur fou te met en échec.',
    pourquoi: 'Ton pion bloque l’échec et chasse le fou, qui doit bouger encore.',
    aussi: { Nd7: 'Ton cavalier bloque l’échec en sortant.' },
    fleches: ['c6b5'],
  }),
  s('e5', 10, {
    avant: `${E5} e6`, idee: ['Bxe6'],
    contexte: 'Leur pion avance encore et se donne en e6. Avec quoi le prends-tu ?',
    pourquoi: 'Ton fou prend le pion, et tes propres pions restent bien rangés. Tu as un pion de plus.',
    erreurs: { fxe6: 'Tes pions sont doublés en e6 et e7, et ton fou de f8 sort mal. Prends avec ton fou.' },
  }),
  s('e5', 11, {
    avant: `${E5} d4 e6 Nf3 c5 Be2`, idee: ['Nc6'],
    contexte: 'Ton pion c5 attaque d4. Quelle pièce peut l’aider ?',
    pourquoi: 'Ton cavalier attaque d4 aussi. Les Blancs doivent s’occuper de ce pion.',
    fleches: ['c6d4', 'c5d4'],
  }),
  // Il sort son cavalier en c3
  s('cc3', 1, {
    avant: 'e4 d5 Nc3', idee: ['d4'],
    contexte: 'Leur cavalier protège e4 au lieu de prendre. Que peut faire ton pion d5 ?',
    pourquoi: 'Il avance et attaque le cavalier, qui doit bouger encore. Cette fois, c’est toi qui gagnes du temps.',
    fleches: ['d4c3'],
  }),
  s('cc3', 2, {
    avant: `${D4} Nce2`, idee: ['e5'],
    contexte: 'Leur cavalier recule en e2 et bouche la sortie de leur fou f1. Continue.',
    pourquoi: 'Ton deuxième pion protège d4 et prend de la place au centre.',
    fleches: ['e5d4'],
  }),
  s('cc3', 3, {
    avant: `${D4} Nce2 e5 d3`, idee: ['Bd6', 'c5'],
    contexte: 'Tes deux pions tiennent le centre. Aide-les.',
    pourquoi: 'Ton fou sort et protège e5.',
    aussi: { c5: 'Un gardien de plus pour ton pion d4. Ton fou sortira ensuite.' },
    fleches: ['d6e5'],
  }),
  s('cc3', 4, {
    avant: `${D4} Nce2 e5 d3 Bd6 Nf3`, idee: ['c5', 'Ne7'],
    contexte: 'Leur cavalier f3 vise d4 et e5. Rends ton centre solide.',
    pourquoi: 'Tes pions c5 et e5 protègent d4 tous les deux. Tu as plus de place que les Blancs.',
    aussi: { Ne7: 'Ton cavalier sort sans gêner tes pions, et ton roque est prêt.' },
    fleches: ['c5d4', 'e5d4'],
  }),
  s('cc3', 5, {
    avant: `${D4} Nce2 e5 Ng3`, idee: ['Be6', 'Nc6'],
    contexte: 'Leur cavalier repart en g3. Il a bougé trois fois. Et toi ?',
    pourquoi: 'Tu sors une pièce. Ton fou garde c4, la case que leur fou aimerait.',
    aussi: { Nc6: 'Ton cavalier sort et protège tes pions d4 et e5.' },
    fleches: ['e6c4'],
  }),
  s('cc3', 6, {
    avant: `${D4} Nb5`, idee: ['a6', 'e5'],
    contexte: 'Leur cavalier saute en b5. Peux-tu le chasser encore ?',
    pourquoi: 'Ton pion l’attaque, et sa seule bonne case est au bord, en a3.',
    aussi: { e5: 'Tu prends le centre et tu protèges d4. Tu chasseras le cavalier après.' },
    fleches: ['a6b5'],
  }),
  s('cc3', 7, {
    avant: `${D4} Nb5 a6 Na3`, idee: ['e5'],
    contexte: 'Leur cavalier est au bord, en a3. Prends le centre.',
    pourquoi: 'Tes deux pions tiennent le centre, et ton fou de f8 peut sortir.',
    fleches: ['e5d4', 'f8a3'],
  }),
  s('cc3', 8, {
    avant: `${D4} Nd5`, idee: ['e6', 'c6'],
    contexte: 'Leur cavalier avance en d5, au milieu de tes pions.',
    pourquoi: 'Ton pion attaque le cavalier, qui doit encore bouger. Et ton fou de f8 peut sortir.',
    aussi: { c6: 'Ton pion attaque le cavalier, qui doit encore bouger. Le pion e5 viendra ensuite.' },
    fleches: ['e6d5'],
  }),
  s('cc3', 9, {
    avant: `${D4} Na4`, idee: ['e5', 'Nc6'],
    contexte: 'Leur cavalier va au bord, en a4. Que fais-tu au centre ?',
    pourquoi: 'Ton pion protège d4 et prend le centre. Leur cavalier est loin de tout.',
    aussi: { Nc6: 'Ton cavalier sort et protège d4. Le pion e5 viendra ensuite.' },
    fleches: ['e5d4'],
  }),
  s('cc3', 10, {
    avant: `${D4} Nf3`, idee: ['dxc3'],
    contexte: 'Les Blancs sortent un autre cavalier. Et celui de c3 ?',
    pourquoi: 'Ils l’ont oublié : ton pion d4 l’attaquait. Tu gagnes un cavalier.',
  }),
];
