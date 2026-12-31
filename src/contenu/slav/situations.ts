import type { Situation } from '../types.ts';

const D = 'd4 d5 c4 c6';
const N = `${D} Nf3 Nf6`;
const PRIS = `${N} Nc3 dxc4`;
const FOU = `${PRIS} a4 Bf5`;
const BATI = `${FOU} e3 e6 Bxc4 Bb4`;
const ROQUE = `${BATI} O-O O-O`;
const H3 = `${FOU} h3 Na6`;
const SAUT = `${H3} e3 Nb4`;
const E5 = `${H3} Ne5 Nb4`;
/** La fin de la partie complète. */
const FIN = `${SAUT} Bxc4 Nc2+ Ke2 Nxa1 Bd2 Nc2 Nh4 Nxd4+ exd4 Qxd4 Qb3 O-O-O Bg5`;
const ECH = `${D} cxd5 cxd5`;
const ECH4 = `${ECH} Nc3 Nf6 Nf3 Nc6 Bf4 Bf5`;
const E3 = `${N} e3 Bf5`;
const E6 = `${E3} Nc3 e6`;
const CE5 = `${FOU} Ne5 Nbd7`;
const B6 = `${CE5} Nxc4 Nb6`;
const DAME = `${N} Qb3 dxc4 Qxc4 Bf5`;
const A6 = `${D} Nc3 Nf6 e3 a6`;

const s = (station: string, n: number, x: Omit<Situation, 'id' | 'station'>): Situation => ({ id: `slav-${station}-${String(n).padStart(2, '0')}`, station, ...x });

export const SITUATIONS: Situation[] = [
  // Les premiers coups
  s('bases', 1, {
    avant: 'd4', idee: ['d5', 'Nf6'],
    contexte: 'Les Blancs commencent par d4. Quel coup joues-tu pour aller vers la Slav ?',
    pourquoi: 'Ton pion prend sa place au centre, en face du leur. Il empêche leur pion e d’avancer tranquillement en e4.',
    aussi: { Nf6: 'Ton cavalier garde e4. C’est très bon aussi, mais la Slav commence par d5.' },
    fleches: ['d5e4'],
  }),
  s('bases', 2, {
    avant: 'd4 d5 c4', idee: ['c6', 'e6'],
    contexte: 'Leur pion c4 attaque ton pion d5. Comment le protéger en laissant ton fou de c8 libre ?',
    pourquoi: 'Ton pion c6 garde d5, et la route de ton fou c8 reste ouverte. C’est toute l’idée de la Slav.',
    aussi: { e6: 'Ce pion garde d5 aussi. C’est une bonne ouverture, mais ton fou de c8 reste enfermé derrière.' },
    fleches: ['c6d5', 'c8f5'],
  }),
  s('bases', 3, {
    avant: `${D} Nf3`, idee: ['Nf6', 'e6'],
    contexte: 'Leur cavalier sort en f3. Que fais-tu, toi ?',
    pourquoi: 'Tu sors une pièce, et d5 a un gardien de plus.',
    aussi: { e6: 'Ce pion garde d5, mais il enferme ton fou de c8. Dans la Slav, on préfère attendre.' },
    fleches: ['f6d5'],
  }),
  s('bases', 4, {
    avant: `${N} Nc3`, idee: ['dxc4', 'e6', 'a6'],
    contexte: 'Les deux cavaliers blancs sont sortis. Que peux-tu faire au centre ?',
    pourquoi: 'C’est le bon moment pour prendre c4. Pour reprendre ce pion, les Blancs devront encore dépenser des coups.',
    aussi: {
      e6: 'C’est solide, mais ton fou de c8 reste enfermé derrière ce pion.',
      a6: 'Tu prépares b5. C’est un bon plan aussi, mais ici on apprend à prendre c4.',
    },
    erreurs: { Bf5: 'C’est trop tôt : les Blancs échangent en d5. Ensuite, en b3, leur dame visera b7 et d5.' },
  }),
  s('bases', 5, {
    avant: `${PRIS} e3`, idee: ['b5'],
    contexte: 'Leur fou de f1 veut reprendre c4. Peux-tu garder ton pion ?',
    pourquoi: 'Oui : ton pion b5 protège c4, et ton pion c6 protège b5. Pour gêner ce coup b5, les Blancs jouent souvent a4.',
    fleches: ['b5c4', 'c6b5'],
  }),
  s('bases', 6, {
    avant: `${PRIS} e3 b5 a4`, idee: ['b4'],
    contexte: 'Leur pion a4 attaque ton pion b5. Que fais-tu ?',
    pourquoi: 'Ton pion avance et attaque leur cavalier c3, qui doit bouger.',
    fleches: ['b4c3'],
  }),
  s('bases', 7, {
    avant: `${PRIS} e4`, idee: ['b5'],
    contexte: 'Les Blancs prennent tout le centre, mais ton pion c4 n’est toujours pas repris. Que fais-tu ?',
    pourquoi: 'Tu gardes ton pion de plus. Si tu attends, leur fou de f1 le reprend en c4.',
    fleches: ['b5c4'],
  }),
  s('bases', 8, {
    avant: `${D} c5`, idee: ['e5', 'Nd7', 'Nf6'],
    contexte: 'Leur pion passe à côté, en c5. Il n’attaque plus d5. Où frappes-tu ?',
    pourquoi: 'Ton pion attaque d4, qui protège c5. Si les Blancs prennent en e5, ton fou de f8 peut prendre c5.',
    aussi: {
      Nd7: 'Ton cavalier vise c5 et prépare e5.',
      Nf6: 'Tu sors une pièce, c’est bien. Mais tu pouvais frapper tout de suite avec e5.',
    },
    fleches: ['e5d4', 'f8c5'],
  }),
  s('bases', 9, {
    avant: `${N} Bg5`, idee: ['dxc4', 'Ne4'],
    contexte: 'Leur fou sort en g5. Leur pion c4 est-il protégé ?',
    pourquoi: 'Non, personne ne le garde. Tu le prends, et tu pourras le protéger avec b5.',
    aussi: { Ne4: 'Ton cavalier saute au centre et attaque leur fou. C’est bon aussi.' },
  }),
  // Le fou d'abord
  s('bases', 10, {
    avant: `${PRIS} a4`, idee: ['Bf5', 'e6'],
    contexte: 'Leur pion a4 surveille b5. Tu ne garderas pas c4. Quelle pièce sort avant e6 ?',
    pourquoi: 'Ton fou sort pendant que la route est ouverte, et il surveille la case e4.',
    aussi: { e6: 'C’est jouable, mais ton fou de c8 reste enfermé derrière ce pion.' },
    erreurs: { b5: 'Leur pion a4 prend en b5. Si ton pion c6 reprend, leur cavalier c3 prend à son tour.' },
    fleches: ['f5e4'],
  }),
  s('bases', 11, {
    avant: `${FOU} e3`, idee: ['e6', 'Nbd7'],
    contexte: 'Leur fou de f1 va reprendre c4. Ton fou de f5 est dehors. Comment aider l’autre ?',
    pourquoi: 'Ce pion ouvre la route à ton fou de f8. Et ton autre fou est déjà dehors, en f5.',
    aussi: { Nbd7: 'Ton cavalier sort. Le pion e6 viendra juste après.' },
    fleches: ['f8b4'],
  }),
  s('bases', 12, {
    avant: `${FOU} e3 e6 Bxc4`, idee: ['Bb4', 'Nbd7'],
    contexte: 'Les Blancs ont repris leur pion. Leur coup a4 a laissé une case sans gardien. Qui y va ?',
    pourquoi: 'En b4, aucun pion blanc ne peut chasser ton fou. Il cloue le cavalier c3, et ton roque est prêt.',
    aussi: { Nbd7: 'Ton cavalier sort et soutient celui de f6. Ton fou ira en b4 ensuite.' },
    fleches: ['b4e1'],
  }),
  s('bases', 13, {
    avant: `${BATI} Bd2`, idee: ['O-O', 'Nbd7'],
    contexte: 'Leur fou vient en d2 : leur cavalier c3 n’est plus cloué. Que fais-tu ?',
    pourquoi: 'Ton roi se met à l’abri. Ton fou b4 n’est pas attaqué : leur propre cavalier c3 bouche la vue de leur fou.',
    aussi: { Nbd7: 'Ton dernier cavalier sort. Tu roqueras au coup suivant.' },
  }),
  // Le roi à l'abri
  s('bases', 14, {
    avant: `${BATI} O-O`, idee: ['O-O', 'Nbd7'],
    contexte: 'Leur roi est à l’abri. Et le tien ?',
    pourquoi: 'Ton roi se met à l’abri, et ta tour quitte le coin.',
    aussi: { Nbd7: 'Ton dernier cavalier sort. Pense à roquer juste après.' },
  }),
  s('bases', 15, {
    avant: `${ROQUE} Qe2`, idee: ['Nbd7', 'Bg6'],
    contexte: 'Leur dame prépare l’avance e4. Quelle pièce n’est pas encore sortie ?',
    pourquoi: 'Ton cavalier sort et soutient celui de f6. Si leur pion vient en e4, ton fou reculera en g6.',
    aussi: { Bg6: 'Ton fou recule avant même d’être attaqué. Ton cavalier sortira ensuite.' },
    fleches: ['d7f6'],
  }),
  s('bases', 16, {
    avant: `${ROQUE} Qe2 Nbd7 e4`, idee: ['Bg6', 'Bg4'],
    contexte: 'Leur pion e4 attaque ton fou. Où va-t-il ?',
    pourquoi: 'Ton fou recule d’une case et continue d’attaquer e4, avec ton cavalier f6.',
    aussi: { Bg4: 'Ton fou cloue leur cavalier f3 devant leur dame.' },
    erreurs: { Nxe4: 'Leur cavalier de c3 reprend en e4 : tu perds un cavalier contre un pion.' },
    fleches: ['g6e4', 'f6e4'],
  }),
  s('bases', 17, {
    avant: `${ROQUE} Qe2 Nbd7 e4 Bg6 Bd3`, idee: ['Bh5', 'Re8', 'h6'],
    contexte: 'Leur fou protège e4. Ton fou de g6 ne fait plus grand-chose. Où serait-il plus utile ?',
    pourquoi: 'De h5, ton fou cloue leur cavalier f3 devant leur dame.',
    aussi: {
      Re8: 'Ta tour vient derrière ton pion e6. C’est solide.',
      h6: 'Tu donnes une case de recul à ton fou, en h7. C’est prudent.',
    },
    fleches: ['h5e2'],
  }),
  // L'attaque
  s('attaque', 1, {
    avant: `${FOU} h3`, idee: ['Na6'],
    contexte: 'Les Blancs jouent h3, un coup lent. Leur pion a4 ne peut plus garder b4. Comment en profiter ?',
    pourquoi: 'Ton cavalier part vers b4. De là, il visera c2 avec ton fou.',
    fleches: ['a6b4', 'f5c2'],
  }),
  s('attaque', 2, {
    avant: `${H3} e3`, idee: ['Nb4'],
    contexte: 'Leur pion s’arrête en e3 : ton fou f5 voit encore la case c2. Qui peut l’aider ?',
    pourquoi: 'Ton cavalier et ton fou visent c2. Tu menaces un échec qui attaque aussi la tour a1.',
    fleches: ['b4c2', 'f5c2'],
  }),
  s('attaque', 3, {
    avant: `${SAUT} Bxc4`, idee: ['Nc2+'],
    contexte: 'Les Blancs reprennent leur pion et oublient quelque chose. Vois-tu un échec ?',
    pourquoi: 'Ton cavalier attaque le roi et la tour. Si leur dame le prend, ton fou prend la dame.',
    fleches: ['c2e1', 'c2a1', 'f5c2'],
  }),
  s('attaque', 4, {
    avant: `${SAUT} Bxc4 Nc2+ Ke2`, idee: ['Nxa1'],
    contexte: 'Leur roi a fui en e2. Qu’as-tu gagné ?',
    pourquoi: 'Ton cavalier prend la tour. Leur fou de c1 empêche encore leur dame de reprendre.',
  }),
  s('attaque', 5, {
    avant: `${SAUT} Bxc4 Nc2+ Qxc2`, idee: ['Bxc2'],
    contexte: 'Leur dame a pris ton cavalier. Que réponds-tu ?',
    pourquoi: 'Ton fou visait c2 depuis f5. Tu gagnes la dame contre un cavalier.',
  }),
  s('attaque', 6, {
    avant: `${SAUT} Rb1`, idee: ['Bc2'],
    contexte: 'Leur tour a quitté a1. La case c2 est encore faible. Qui peut l’utiliser ?',
    pourquoi: 'Ton fou attaque leur dame, et ton cavalier le protège. Ton fou vise aussi la tour b1.',
    fleches: ['c2d1', 'c2b1', 'b4c2'],
  }),
  s('attaque', 7, {
    avant: `${H3} Ne5`, idee: ['Nb4'],
    contexte: 'Leur cavalier saute en e5 pour reprendre c4. Et le tien, en a6 ?',
    pourquoi: 'Ton cavalier et ton fou visent c2 : tu menaces d’attaquer le roi et la tour a1.',
    fleches: ['b4c2', 'f5c2'],
  }),
  s('attaque', 8, {
    avant: `${E5} e3`, idee: ['Nc2+'],
    contexte: 'Leur pion avance en e3, d’une seule case. Ton fou voit-il encore c2 ?',
    pourquoi: 'Oui, et il protège ton cavalier. Si le roi bouge, tu prends la tour a1.',
    fleches: ['c2e1', 'c2a1', 'f5c2'],
  }),
  s('attaque', 9, {
    avant: `${E5} e4`, idee: ['Bxe4'],
    contexte: 'Leur pion e4 bouche la vue de ton fou et l’attaque. Que fais-tu ?',
    pourquoi: 'Ton fou prend le pion et vise de nouveau c2. Si leur cavalier le prend, ton cavalier f6 reprend.',
    fleches: ['e4c2', 'b4c2'],
  }),
  s('attaque', 10, {
    avant: `${E5} e4 Bxe4 Nxf7`, idee: ['Kxf7'],
    contexte: 'Leur cavalier prend f7 et attaque ta dame et ta tour h8. Est-il protégé ?',
    pourquoi: 'Non : ton roi le prend. Tu as un cavalier de plus.',
  }),
  s('attaque', 11, {
    avant: `${FOU} Bf4 Na6 e3 Nb4 Bxc4`, idee: ['Nc2+'],
    contexte: 'Pas de h3 cette fois : les Blancs ont sorti leur fou en f4. L’idée marche-t-elle encore ?',
    pourquoi: 'Oui. Ton cavalier attaque le roi et la tour, et ton fou le protège.',
    fleches: ['c2e1', 'c2a1', 'f5c2'],
  }),
  s('attaque', 12, {
    avant: `${SAUT} Bxc4 Nc2+ Ke2 Nxa1 Bd2`, idee: ['Nc2'],
    contexte: 'Leur fou a quitté c1 : leur dame attaque maintenant ton cavalier a1. Que fais-tu ?',
    pourquoi: 'Ton cavalier ressort par c2, où ton fou le protège. Tu gardes la tour gagnée.',
    fleches: ['f5c2'],
  }),
  s('attaque', 13, {
    avant: `${FIN} Bd3+ Kd1`, idee: ['Bxc4+'],
    contexte: 'Leur roi est en d1, sur la colonne de ta dame. Seul ton fou d3 la bouche. Où va-t-il ?',
    pourquoi: 'Ton fou prend un fou, et ta dame fait échec en même temps. Ton fou attaque aussi leur dame en b3.',
    fleches: ['d4d1', 'c4b3'],
  }),
  s('attaque', 14, {
    avant: `${FIN} Bd3+ Kd1 Bxc4+ Kc1 Bxb3 Be3 Qd3 g3`, idee: ['Qc2#'],
    contexte: 'Leur roi est en c1, et ton fou b3 garde une case à côté de lui. Mat en un coup ?',
    pourquoi: 'Échec et mat, en c2, la case que tu visais depuis le début. Ton fou b3 protège ta dame.',
    fleches: ['c2c1', 'b3c2'],
  }),
  // Il échange en d5
  s('echange', 1, {
    avant: `${D} cxd5`, idee: ['cxd5'],
    contexte: 'Les Blancs prennent ton pion d5. Avec quoi reprends-tu ?',
    pourquoi: 'Ton pion c reprend. Ton centre reste solide, et la case c6 est libre pour un cavalier.',
    erreurs: { Qxd5: 'Leur cavalier va en c3 et attaque ta dame, qui doit bouger encore.' },
  }),
  s('echange', 2, {
    avant: `${ECH} Nc3`, idee: ['Nf6', 'Nc6', 'e6'],
    contexte: 'Leur cavalier attaque ton pion d5. Quelle pièce sors-tu ?',
    pourquoi: 'Ton cavalier sort et garde d5.',
    aussi: {
      Nc6: 'Ton cavalier sort et vise d4. Ta dame suffit pour garder d5.',
      e6: 'Ton pion garde d5, mais il enferme ton fou de c8.',
    },
    fleches: ['f6d5'],
  }),
  s('echange', 3, {
    avant: `${ECH} Nc3 Nf6 Nf3`, idee: ['Nc6', 'e6', 'a6'],
    contexte: 'Les deux cavaliers blancs sont sortis. Et ton deuxième ?',
    pourquoi: 'La case c6 est libre depuis l’échange. De là, ton cavalier vise d4 et e5.',
    aussi: {
      e6: 'C’est solide, mais ton fou de c8 reste enfermé.',
      a6: 'Tu gardes la case b5. C’est utile, mais sortir une pièce presse davantage.',
    },
    fleches: ['c6d4', 'c6e5'],
  }),
  s('echange', 4, {
    avant: `${ECH} Nc3 Nf6 Nf3 Nc6 Bf4`, idee: ['Bf5', 'a6', 'e6'],
    contexte: 'Leur fou est sorti en f4. Quelle pièce sors-tu avant de jouer e6 ?',
    pourquoi: 'Ton fou sort, lui aussi. Le pion e6 viendra après, sans l’enfermer.',
    aussi: {
      a6: 'Tu gardes la case b5. Ton fou sortira juste après.',
      e6: 'C’est solide, mais ton fou de c8 reste enfermé.',
    },
    fleches: ['f5c2'],
  }),
  s('echange', 5, {
    avant: `${ECH4} e3`, idee: ['e6'],
    contexte: 'Tes deux cavaliers et un fou sont sortis. Comment aider l’autre fou ?',
    pourquoi: 'Ce pion ouvre la route à ton fou de f8 et garde d5.',
    fleches: ['e6d5', 'f8d6'],
  }),
  s('echange', 6, {
    avant: `${ECH4} e3 e6 Qb3`, idee: ['Qb6', 'Bb4'],
    contexte: 'Leur dame attaque ton pion b7. Ton fou n’est plus en c8 pour le garder. Que fais-tu ?',
    pourquoi: 'Ta dame garde b7 et propose un échange. Si leur dame prend la tienne, ton pion a reprend.',
    aussi: { Bb4: 'Ton fou bouche la vue de leur dame et cloue le cavalier c3.' },
    fleches: ['b6b7', 'b6b3'],
  }),
  s('echange', 7, {
    avant: `${ECH4} e3 e6 Qb3 Qb6 Qxb6`, idee: ['axb6'],
    contexte: 'Leur dame a pris la tienne. Que fais-tu ?',
    pourquoi: 'Ton pion reprend, et la colonne a s’ouvre pour ta tour.',
    fleches: ['a8a2'],
  }),
  s('echange', 8, {
    avant: `${ECH4} e3 e6 Bd3`, idee: ['Bxd3', 'Bg6'],
    contexte: 'Leur fou vient en face du tien. Que fais-tu ?',
    pourquoi: 'Tu échanges les fous. Tes pions du centre sont sur des cases blanches : ton autre fou te servira mieux.',
    aussi: { Bg6: 'Ton fou recule d’une case, et l’échange reste possible.' },
  }),
  s('echange', 9, {
    avant: `${ECH4} e3 e6 Bd3 Bxd3 Qxd3`, idee: ['Bd6', 'Be7', 'Bb4'],
    contexte: 'Un fou est parti de chaque côté. Quelle pièce te sépare encore du roque ?',
    pourquoi: 'Ton fou sort en face du leur, et ton roi peut roquer.',
    aussi: {
      Be7: 'Ton fou sort sans bruit, et ton roi peut roquer.',
      Bb4: 'Ton fou cloue leur cavalier c3, et ton roi peut roquer.',
    },
    fleches: ['d6f4'],
  }),
  s('echange', 10, {
    avant: `${ECH4} e3 e6 Bb5`, idee: ['Nd7', 'Bb4'],
    contexte: 'Leur fou cloue ton cavalier c6 devant ton roi. Comment l’aider ?',
    pourquoi: 'Ton autre cavalier se met devant ton roi : celui de c6 n’est plus cloué. Et depuis d7, tu gardes aussi la case e5.',
    aussi: { Bb4: 'Tu cloues leur cavalier à ton tour, et ton roque est prêt.' },
    fleches: ['d7e5'],
  }),
  s('echange', 11, {
    avant: `${ECH4} e3 e6 Bb5 Nd7 O-O`, idee: ['Be7', 'Rc8'],
    contexte: 'Leur roi est à l’abri. Que te manque-t-il pour roquer ?',
    pourquoi: 'Ton dernier fou sort, et il ne reste rien entre ton roi et ta tour.',
    aussi: { Rc8: 'Ta tour prend la colonne c, qui est ouverte, et soutient c6.' },
  }),
  s('echange', 12, {
    avant: `${ECH} e4`, idee: ['dxe4'],
    contexte: 'Les Blancs avancent en e4. Ce pion est-il protégé ?',
    pourquoi: 'Non : aucun gardien. Tu as un pion de plus.',
  }),
  // Il joue e3 d'abord
  s('e3', 1, {
    avant: `${N} e3`, idee: ['Bf5', 'e6', 'a6'],
    contexte: 'Leur pion e3 enferme leur fou de c1. Et le tien, en c8 ?',
    pourquoi: 'Ton fou sort. C’est l’avantage de c6 sur e6 : la route était libre.',
    aussi: {
      e6: 'C’est solide, mais tu enfermes ton fou de c8, comme les Blancs avec leur fou de c1.',
      a6: 'Tu prépares b5. Mais ton fou pouvait déjà sortir.',
    },
    fleches: ['f5c2'],
  }),
  s('e3', 2, {
    avant: `${E3} Nc3`, idee: ['e6', 'a6'],
    contexte: 'Leur cavalier attaque d5. Ton fou est déjà dehors. Que joues-tu ?',
    pourquoi: 'Ton pion garde d5 avec c6, et ton fou de f8 peut sortir.',
    aussi: { a6: 'C’est jouable, mais e6 gardait d5 et ouvrait la route de ton autre fou.' },
    fleches: ['e6d5', 'c6d5'],
  }),
  s('e3', 3, {
    avant: `${E6} Bd3`, idee: ['Bxd3', 'Bg6'],
    contexte: 'Leur fou attaque le tien en f5. Que fais-tu ?',
    pourquoi: 'Tu échanges. Leur dame reprend, et tes pions tiennent très bien le centre.',
    aussi: { Bg6: 'Ton fou recule et laisse les Blancs décider de l’échange.' },
  }),
  s('e3', 4, {
    avant: `${E6} Bd3 Bxd3 Qxd3`, idee: ['Nbd7', 'Bd6', 'Bb4', 'Be7'],
    contexte: 'Les fous sont échangés. Il te reste deux pièces à sortir avant d’être prêt. Laquelle d’abord ?',
    pourquoi: 'Ton cavalier sort et soutient celui de f6. Ton fou suivra, puis ton roque.',
    aussi: {
      Bd6: 'Ton fou sort et vise h2. Ton roque est prêt.',
      Bb4: 'Ton fou cloue leur cavalier c3, et ton roque est prêt.',
      Be7: 'Ton fou sort, et ton roque est prêt.',
    },
    fleches: ['d7f6'],
  }),
  s('e3', 5, {
    avant: `${E6} Bd3 Bxd3 Qxd3 Nbd7 O-O Be7 e4`, idee: ['dxe4'],
    contexte: 'Leur pion arrive en e4 et veut avancer encore, contre ton cavalier f6. Que fais-tu ?',
    pourquoi: 'Tu prends avant qu’il avance. Des pièces vont s’échanger, et ta position reste solide.',
  }),
  s('e3', 6, {
    avant: `${E6} Nh4`, idee: ['Bg6', 'Be4'],
    contexte: 'Leur cavalier va au bord pour attaquer ton fou f5. Que fais-tu ?',
    pourquoi: 'Ton fou recule. Si leur cavalier le prend, ton pion h reprend, et la colonne h s’ouvre pour ta tour.',
    aussi: { Be4: 'Ton fou va au centre. Les Blancs peuvent le chasser avec f3, et il ira alors en g6.' },
    fleches: ['h7g6'],
  }),
  s('e3', 7, {
    avant: `${E6} Nh4 Bg6 Nxg6`, idee: ['hxg6'],
    contexte: 'Leur cavalier a pris ton fou en g6. Avec quel pion reprends-tu ?',
    pourquoi: 'Avec le pion h : ta tour h8 voit maintenant toute la colonne.',
    fleches: ['h8h2'],
  }),
  s('e3', 8, {
    avant: `${E3} Qb3`, idee: ['Qb6', 'Qc7'],
    contexte: 'Leur dame attaque ton pion b7. Ton fou n’est plus là pour le garder. Que fais-tu ?',
    pourquoi: 'Ta dame garde b7 et fait face à la leur. Si leur dame prend, ton pion a reprend.',
    aussi: { Qc7: 'Ta dame garde b7 sans proposer d’échange.' },
    fleches: ['b6b7', 'b6b3'],
  }),
  s('e3', 9, {
    avant: `${E3} cxd5 cxd5 Qb3`, idee: ['Qc7', 'Qc8', 'Bc8'],
    contexte: 'Après l’échange, leur dame vise b7 et d5. Comment garder b7 ?',
    pourquoi: 'Ta dame garde b7, et ton cavalier f6 garde d5.',
    aussi: {
      Qc8: 'Ta dame garde b7 depuis c8, et ton cavalier f6 garde d5.',
      Bc8: 'Ton fou rentre garder b7. Tu perds un peu de temps, mais tout tient.',
    },
    fleches: ['c7b7', 'f6d5'],
  }),
  s('e3', 10, {
    avant: `${E3} Bd3`, idee: ['Bxd3', 'Bg6', 'e6'],
    contexte: 'Leur fou propose l’échange avant même la sortie du cavalier b1. Que fais-tu ?',
    pourquoi: 'Tu acceptes. Leur fou de c1, lui, reste enfermé derrière e3.',
    aussi: {
      Bg6: 'Ton fou recule d’une case, et l’échange reste possible.',
      e6: 'Si leur fou prend le tien, ton pion e6 reprend et surveille e4.',
    },
  }),
  s('e3', 11, {
    avant: `${E6} cxd5`, idee: ['exd5', 'cxd5'],
    contexte: 'Les Blancs échangent en d5. Lequel de tes pions reprend ?',
    pourquoi: 'Ton pion e reprend. Ton fou est déjà dehors, et la colonne e s’ouvre pour ta tour.',
    aussi: { cxd5: 'Ton pion c reprend, et la case c6 est libre pour ton cavalier.' },
  }),
  // Son cavalier va en e5
  s('ce5', 1, {
    avant: `${FOU} Ne5`, idee: ['Nbd7', 'e6', 'Na6'],
    contexte: 'Leur cavalier vise ton pion c4. Que fais-tu contre lui ?',
    pourquoi: 'Ton cavalier sort et attaque le leur tout de suite.',
    aussi: {
      e6: 'Ton fou de f8 peut sortir en b4. C’est bon aussi, mais les Blancs vont jouer f3 puis e4.',
      Na6: 'Ton cavalier part vers b4, la case que leur pion a4 a laissée.',
    },
    fleches: ['d7e5'],
  }),
  s('ce5', 2, {
    avant: `${CE5} Nxc4`, idee: ['Nb6', 'Qc7'],
    contexte: 'Leur cavalier a repris le pion c4. Peux-tu l’attaquer encore ?',
    pourquoi: 'Oui. Leur cavalier doit choisir : bouger encore ou s’échanger.',
    aussi: { Qc7: 'Ta dame prépare e5, pour ouvrir le centre.' },
    fleches: ['b6c4'],
  }),
  s('ce5', 3, {
    avant: `${CE5} Nxd7`, idee: ['Qxd7'],
    contexte: 'Leur cavalier prend le tien en d7. Avec quoi reprends-tu ?',
    pourquoi: 'Ta dame reprend. Ton cavalier f6 garde sa place, et ton pion c4 n’est toujours pas repris.',
  }),
  s('ce5', 4, {
    avant: `${CE5} Nxd7 Qxd7 e3`, idee: ['e5'],
    contexte: 'Leur pion est en e3, et leur roi est encore au milieu. Où frappes-tu ?',
    pourquoi: 'Ton pion attaque d4 et ouvre la route à ton fou de f8.',
    fleches: ['e5d4', 'f8b4'],
  }),
  s('ce5', 5, {
    avant: `${CE5} f3`, idee: ['Nxe5'],
    contexte: 'Les Blancs préparent e4 et laissent leur cavalier en e5. Que fais-tu ?',
    pourquoi: 'Tu prends le cavalier. Après leur reprise, la colonne d est ouverte, et ils n’ont toujours pas repris c4.',
  }),
  s('ce5', 6, {
    avant: `${B6} Ne5`, idee: ['a5'],
    contexte: 'Leur cavalier revient en e5. Leur pion a4 veut avancer contre ton cavalier b6. Que fais-tu ?',
    pourquoi: 'Tu bloques leur pion : il ne chassera pas ton cavalier b6. Et ton pion a5 garde maintenant la case b4.',
    fleches: ['a5b4'],
  }),
  s('ce5', 7, {
    avant: `${B6} Ne5 a5 f3`, idee: ['Nfd7'],
    contexte: 'Leur pion f3 prépare e4 pour chasser ton fou. Leur meilleure pièce est en e5. Que fais-tu ?',
    pourquoi: 'Ton cavalier attaque celui de e5. S’ils prennent en d7, ton fou peut reprendre, et e4 ne l’attaquera plus.',
    fleches: ['d7e5'],
  }),
  s('ce5', 8, {
    avant: `${B6} Nxb6`, idee: ['axb6', 'Qxb6'],
    contexte: 'Leur cavalier prend le tien en b6. Avec quoi reprends-tu ?',
    pourquoi: 'Ton pion reprend, et ta tour a8 voit leur pion a4.',
    aussi: { Qxb6: 'Ta dame reprend et sort. Elle vise d4 et b2.' },
    fleches: ['a8a4'],
  }),
  s('ce5', 9, {
    avant: `${B6} Ne3`, idee: ['e6', 'Bg6'],
    contexte: 'Leur cavalier recule en e3 et attaque ton fou f5. Est-ce grave ?',
    pourquoi: 'Non : ton pion e6 protège ton fou et ouvre la route à l’autre.',
    aussi: { Bg6: 'Ton fou recule d’une case, à l’abri.' },
    fleches: ['e6f5'],
  }),
  s('ce5', 10, {
    avant: `${B6} e4`, idee: ['Bxe4'],
    contexte: 'Leur pion e4 attaque ton fou. Compte ceux qui attaquent e4, et ceux qui le gardent.',
    pourquoi: 'Ton fou prend. Leur cavalier c3 reprend, ton cavalier f6 aussi, et tu as gagné un pion.',
    fleches: ['f6e4'],
  }),
  // Sa dame garde c4
  s('dame', 1, {
    avant: `${N} Qb3`, idee: ['dxc4', 'e6'],
    contexte: 'Leur dame garde c4 et regarde b7. Que fais-tu au centre ?',
    pourquoi: 'Tu prends. Leur dame viendra reprendre en c4, et tes pièces pourront l’attaquer.',
    aussi: { e6: 'C’est solide, mais ton fou de c8 reste enfermé.' },
  }),
  s('dame', 2, {
    avant: `${N} Qc2`, idee: ['dxc4', 'e6'],
    contexte: 'Cette fois, leur dame va en c2 pour garder c4. Que fais-tu ?',
    pourquoi: 'La même chose que contre Db3 : tu prends, et leur dame viendra reprendre.',
    aussi: { e6: 'C’est solide, mais ton fou de c8 reste enfermé.' },
  }),
  s('dame', 3, {
    avant: `${N} Qb3 dxc4 Qxc4`, idee: ['Bf5', 'Bg4', 'Nbd7'],
    contexte: 'Leur dame a repris en c4. Elle a déjà bougé deux fois. Et toi, que sors-tu ?',
    pourquoi: 'Ton fou sort avant e6, et il garde la case e4.',
    aussi: {
      Bg4: 'Ton fou sort, plus loin. Il peut s’échanger contre leur cavalier f3.',
      Nbd7: 'Ton cavalier sort et ira en b6 attaquer leur dame. Ton fou aura alors de nouveau sa route.',
    },
    fleches: ['f5e4'],
  }),
  s('dame', 4, {
    avant: `${DAME} Nc3`, idee: ['Nbd7', 'e6'],
    contexte: 'Leur dame est en c4. Laquelle de tes pièces peut aller la chasser ?',
    pourquoi: 'Ton cavalier sort. Au prochain coup, il peut sauter en b6 et attaquer leur dame.',
    aussi: { e6: 'Ton fou est déjà dehors, et l’autre peut sortir. C’est solide.' },
    fleches: ['d7b6'],
  }),
  s('dame', 5, {
    avant: `${DAME} Nc3 Nbd7 e3`, idee: ['Nb6', 'e6'],
    contexte: 'Leur dame est toujours en c4. Peux-tu gagner du temps ?',
    pourquoi: 'Ton cavalier attaque leur dame, qui doit bouger une troisième fois.',
    aussi: { e6: 'Ton fou de f8 peut sortir. C’est bon, mais tu pouvais attaquer leur dame.' },
    fleches: ['b6c4'],
  }),
  s('dame', 6, {
    avant: `${DAME} Nc3 Nbd7 e3 Nb6 Qb3`, idee: ['e6', 'a5'],
    contexte: 'Leur dame a reculé. Quelle pièce n’a pas encore de route pour sortir ?',
    pourquoi: 'Ton fou de f8 : ce pion lui ouvre la route. L’autre fou est déjà dehors.',
    aussi: { a5: 'Ton pion menace d’avancer en a4 pour chasser encore leur dame.' },
    fleches: ['f8b4'],
  }),
  s('dame', 7, {
    avant: `${DAME} Nc3 Nbd7 e4`, idee: ['Nxe4'],
    contexte: 'Leur pion avance en e4 et attaque ton fou. Est-il assez protégé ?',
    pourquoi: 'Non. Si leur cavalier c3 reprend, ton fou prend en e4 : tu as gagné un pion.',
    fleches: ['f5e4'],
  }),
  s('dame', 8, {
    avant: `${DAME} Qb3`, idee: ['Qb6', 'Nbd7', 'Qc7'],
    contexte: 'Leur dame recule et attaque ton pion b7. Que fais-tu ?',
    pourquoi: 'Ta dame garde b7 et fait face à la leur. Si leur dame prend, ton pion a reprend.',
    aussi: {
      Nbd7: 'Tu laisses b7 et tu sors vite tes pièces. C’est jouable, mais plus compliqué.',
      Qc7: 'Ta dame garde b7 sans proposer d’échange.',
    },
    fleches: ['b6b7', 'b6b3'],
  }),
  s('dame', 9, {
    avant: `${DAME} g3`, idee: ['e6', 'Nbd7'],
    contexte: 'Leur fou ira en g2. Ton fou f5 est dehors. Que fais-tu ensuite ?',
    pourquoi: 'Ce pion ouvre la route à ton fou de f8, sans enfermer celui de f5.',
    aussi: { Nbd7: 'Ton cavalier sort. Il pourra sauter en b6 et attaquer leur dame.' },
    fleches: ['f8b4'],
  }),
  s('dame', 10, {
    avant: `${DAME} Ne5`, idee: ['e6', 'Be6'],
    contexte: 'Leur dame et leur cavalier visent f7 ensemble. Que fais-tu ?',
    pourquoi: 'Ton pion bouche la vue de leur dame. Si leur cavalier prend f7, ton roi le prend.',
    aussi: { Be6: 'Ton fou bouche la vue de leur dame et l’attaque en même temps.' },
    fleches: ['e8f7'],
  }),
  // Il joue Cc3, puis e3
  s('cc3', 1, {
    avant: `${D} Nc3`, idee: ['Nf6', 'dxc4'],
    contexte: 'Leur cavalier et leur pion c4 attaquent d5. Que fais-tu ?',
    pourquoi: 'Ton cavalier sort et garde d5 avec ton pion c6.',
    aussi: { dxc4: 'Tu prends déjà c4, et b5 peut garder ce pion. C’est bon, mais la suite est plus compliquée.' },
    fleches: ['f6d5', 'c6d5'],
  }),
  s('cc3', 2, {
    avant: `${D} Nc3 Nf6 e3`, idee: ['a6', 'e6', 'Nbd7'],
    contexte: 'Leur dame peut aller en b3 et viser b7 si ton fou part. Quel petit coup prépare la suite ?',
    pourquoi: 'Tu prépares b5, qui attaquera c4. Ton fou de c8 garde b7 en attendant.',
    aussi: {
      e6: 'C’est solide, mais ton fou de c8 reste enfermé.',
      Nbd7: 'Ton cavalier sort, mais il bouche un moment la route de ton fou.',
    },
    fleches: ['a6b5', 'c8b7'],
  }),
  s('cc3', 3, {
    avant: `${A6} Nf3`, idee: ['b5', 'e6', 'Bg4', 'Nbd7'],
    contexte: 'Ton pion a6 a préparé quelque chose. Quoi ?',
    pourquoi: 'Ton pion attaque c4. Les Blancs doivent décider : protéger, prendre ou avancer.',
    aussi: {
      e6: 'C’est solide, mais ton fou de c8 reste enfermé.',
      Bg4: 'Ton fou cloue leur cavalier f3. Le pion b5 viendra peut-être ensuite.',
      Nbd7: 'Ton cavalier sort. Le pion b5 viendra ensuite.',
    },
    fleches: ['b5c4'],
  }),
  s('cc3', 4, {
    avant: `${A6} Nf3 b5 b3`, idee: ['Bg4'],
    contexte: 'Leur pion b3 protège c4, et leur dame ne peut plus aller en b3. Qui peut enfin sortir ?',
    pourquoi: 'Ton pion b a quitté b7 : ton fou peut sortir sans crainte. Il cloue leur cavalier f3 devant leur dame.',
    fleches: ['g4d1'],
  }),
  s('cc3', 5, {
    avant: `${A6} Nf3 b5 b3 Bg4 h3`, idee: ['Bxf3'],
    contexte: 'Leur pion h3 attaque ton fou. Reculer ou échanger ?',
    pourquoi: 'Tu échanges. Si ton fou recule en h5, leur pion g4 le chasse encore, puis leur cavalier saute en e5.',
  }),
  s('cc3', 6, {
    avant: `${A6} Nf3 b5 b3 Bg4 h3 Bxf3 Qxf3`, idee: ['e5', 'e6'],
    contexte: 'Leur dame est en f3, et leur roi est encore au milieu. Où joues-tu ?',
    pourquoi: 'Ton pion ouvre le centre. Si les Blancs prennent, ton fou va en b4 et cloue leur cavalier.',
    aussi: { e6: 'Ton fou de c8 est déjà échangé : ce pion n’enferme plus rien. C’est solide.' },
    fleches: ['e5d4', 'f8b4'],
  }),
  s('cc3', 7, {
    avant: `${A6} Nf3 b5 cxd5`, idee: ['cxd5'],
    contexte: 'Les Blancs prennent en d5. Avec quoi reprends-tu ?',
    pourquoi: 'Ton pion c reprend. Ton centre tient, et la case c6 est libre pour ton cavalier.',
  }),
  s('cc3', 8, {
    avant: `${A6} Nf3 b5 cxb5`, idee: ['cxb5', 'axb5'],
    contexte: 'Les Blancs prennent en b5. Avec quoi reprends-tu ?',
    pourquoi: 'Ton pion c reprend, et ton pion a6 protège b5.',
    aussi: { axb5: 'Ton pion a reprend, et ta tour a8 a une colonne ouverte.' },
    fleches: ['a6b5'],
  }),
  s('cc3', 9, {
    avant: `${A6} Bd3`, idee: ['dxc4', 'e6'],
    contexte: 'Leur fou vient de sortir en d3. Comment lui faire perdre un coup ?',
    pourquoi: 'Leur fou doit bouger encore pour reprendre c4. Ensuite, b5 l’attaquera.',
    aussi: { e6: 'C’est solide, mais tu pouvais faire perdre un coup à leur fou.' },
  }),
  s('cc3', 10, {
    avant: `${A6} Bd3 dxc4 Bxc4`, idee: ['b5', 'e6'],
    contexte: 'Leur fou a repris en c4. À quoi sert ton pion a6 ?',
    pourquoi: 'Il protège b5. Ton pion avance et attaque leur fou, qui doit encore bouger.',
    aussi: { e6: 'Tu bouches la vue de leur fou vers f7. Le pion b5 viendra ensuite.' },
    fleches: ['b5c4', 'a6b5'],
  }),
  s('cc3', 11, {
    avant: `${D} Nc3 Nf6 Nf3 Bf5 cxd5 cxd5 Qb3`, idee: ['Bc8', 'Nc6'],
    contexte: 'Ton fou est sorti trop tôt : leur dame vise b7 et d5. Que joues-tu ?',
    pourquoi: 'Ton fou rentre garder b7. C’est du temps perdu, mais b7 et d5 sont gardés.',
    aussi: { Nc6: 'Tu donnes b7 pour sortir vite tes pièces. C’est jouable, mais tu auras un pion de moins.' },
    fleches: ['c8b7'],
  }),
];
