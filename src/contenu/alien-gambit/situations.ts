import type { Situation } from '../types.ts';

const E4 = 'e4 c6 d4 d5 Nc3 dxe4 Nxe4';
const SAUT = `${E4} Nf6 Ng5`;
const GAMBIT = `${SAUT} h6 Nxf7 Kxf7 Nf3`;
const FG4 = `${GAMBIT} Bg4 Ne5+`;
const RECULE = `${FG4} Kg8 Bc4+`;
const MILIEU = `${FG4} Ke6 Bc4+`;
const FF5 = `${GAMBIT} Bf5 Ne5+`;
const CLASSIQUE = `${E4} Bf5 Ng3 Bg6 h4`;

const s = (station: string, n: number, x: Omit<Situation, 'id' | 'station'>): Situation => ({ id: `alien-gambit-${station}-${String(n).padStart(2, '0')}`, station, ...x });

export const SITUATIONS: Situation[] = [
  // Les premiers coups
  s('bases', 1, {
    avant: '', idee: ['e4'],
    contexte: 'L’Alien Gambit commence par quel premier coup ?',
    pourquoi: 'Ton pion prend le centre. Si les Noirs répondent c6, c’est ton signal.',
  }),
  s('bases', 2, {
    avant: 'e4 c6', idee: ['d4'],
    contexte: 'Les Noirs jouent c6, la Caro-Kann. Que fais-tu au centre ?',
    pourquoi: 'Tu as deux pions côte à côte au centre, et tes deux fous peuvent sortir.',
  }),
  s('bases', 3, {
    avant: 'e4 c6 d4 d5', idee: ['Nc3'],
    contexte: 'Les Noirs attaquent ton pion e4. Protège-le avec une pièce.',
    pourquoi: 'Ton cavalier garde e4. Si les Noirs prennent, il reprend et arrive au centre.',
    fleches: ['c3e4'],
  }),
  s('bases', 4, {
    avant: 'e4 c6 d4 d5 Nc3 dxe4', idee: ['Nxe4'],
    contexte: 'Les Noirs ont pris ton pion e4.',
    pourquoi: 'Tu reprends ton pion, et ton cavalier est bien placé, au centre.',
  }),
  s('bases', 5, {
    avant: 'e4 c6 d4 d5 Nc3 Nf6', idee: ['e5'],
    contexte: 'Au lieu de prendre en e4, les Noirs sortent leur cavalier.',
    pourquoi: 'Ton pion avance et attaque leur cavalier, qui doit bouger. Tu gagnes de la place.',
    fleches: ['e5f6'],
  }),
  s('bases', 6, {
    avant: 'e4 c6 d4 g6', idee: ['Nc3', 'Nf3'],
    contexte: 'Les Noirs jouent g6 : ils ne touchent pas à ton centre.',
    pourquoi: 'Pas d’Alien ici. Tu as déjà le centre : sors tes pièces, un cavalier d’abord.',
    aussi: { Nf3: 'Ce cavalier garde d4, et ton roi pourra bientôt roquer.' },
  }),
  // Le sacrifice
  s('bases', 7, {
    avant: `${E4} Nf6`, idee: ['Ng5'], risque: true,
    contexte: 'Leur cavalier attaque le tien. Prépare le sacrifice.',
    pourquoi: 'Ton cavalier s’échappe et vise f7, une case que seul leur roi protège. C’est le début du pari.',
    fleches: ['g5f7'],
  }),
  s('bases', 8, {
    avant: `${SAUT} h6`, idee: ['Nxf7'], risque: true,
    contexte: 'Le pion h6 attaque ton cavalier. Tu veux tenter l’Alien Gambit.',
    pourquoi: 'Leur roi devra sortir de chez lui. C’est un pari : si les Noirs se défendent bien, ils sont mieux.',
    fleches: ['f7d8', 'f7h8'],
  }),
  s('bases', 9, {
    avant: `${SAUT} h6 Nxf7 Kxf7`, idee: ['Nf3'],
    contexte: 'Leur roi a pris ton cavalier. Amène du renfort.',
    pourquoi: 'Ton autre cavalier pourra sauter en e5 avec échec.',
    fleches: ['f3e5'],
  }),
  s('bases', 10, {
    avant: `${SAUT} h6 Nxf7 Qa5+`, idee: ['Bd2'],
    contexte: 'Les Noirs ne prennent pas ton cavalier : leur dame donne échec.',
    pourquoi: 'Ton fou bloque et attaque leur dame. Elle doit bouger, et ton cavalier pourra prendre la tour en h8.',
    fleches: ['d2a5', 'f7h8'],
  }),
  s('bases', 11, {
    avant: `${SAUT} h6 Nxf7 Qd5`, idee: ['Nxh8'],
    contexte: 'Leur dame se sauve sans prendre ton cavalier en f7.',
    pourquoi: 'Ton cavalier attaquait la dame et la tour. La dame est partie : prends la tour.',
  }),
  s('bases', 12, {
    avant: `${SAUT} h6 Nxf7 Rg8`, idee: ['Nxd8'],
    contexte: 'Les Noirs ont sauvé leur tour. Qu’est-ce que ton cavalier attaque encore ?',
    pourquoi: 'Leur dame ! Il fallait prendre ton cavalier.',
  }),
  // Il sort son fou en g4
  s('fg4', 1, {
    avant: `${GAMBIT} Bg4`, idee: ['Ne5+'],
    contexte: 'Leur fou sort en g4. C’est l’erreur que tu attendais.',
    pourquoi: 'Ton cavalier attaque leur roi et leur fou en même temps. Le roi doit répondre à l’échec, donc ta dame ne risque rien.',
    fleches: ['e5f7', 'e5g4'],
  }),
  s('fg4', 2, {
    avant: `${FG4} Kg8`, idee: ['Bc4+'],
    contexte: 'Leur roi recule en g8. Leur fou attaque ta dame.',
    pourquoi: 'Encore un échec ! Ton fou sort, et leur fou de g4 reste attaqué.',
    fleches: ['c4g8'],
  }),
  s('fg4', 3, {
    avant: `${RECULE} Nd5`, idee: ['Qxg4'],
    contexte: 'Leur cavalier bloque l’échec en d5.',
    pourquoi: 'Ce cavalier protégeait leur fou. Il est parti : ta dame prend le fou sans danger.',
  }),
  s('fg4', 4, {
    avant: `${RECULE} Nd5 Qxg4 Qe8`, idee: ['Qe6+'],
    contexte: 'Leur dame est en e8. Fais entrer la tienne.',
    pourquoi: 'Échec : leur roi n’a plus que la case h7, et ton fou l’y attend, par d3.',
    fleches: ['e6g8'],
  }),
  s('fg4', 5, {
    avant: `${RECULE} e6`, idee: ['Nxg4'],
    contexte: 'Un pion bloque l’échec en e6. Leur fou attaque toujours ta dame.',
    pourquoi: 'Tu prends le fou. Tu as retrouvé ta pièce, et leur roi reste mal protégé.',
  }),
  s('fg4', 6, {
    avant: `${FG4} Ke8`, idee: ['Nxg4'],
    contexte: 'Cette fois, leur roi rentre en e8.',
    pourquoi: 'Prends le fou tout de suite : il attaquait ta dame.',
  }),
  s('fg4', 7, {
    avant: `${FG4} Ke8 Nxg4 Nxg4`, idee: ['Qxg4'],
    contexte: 'Leur cavalier a repris en g4.',
    pourquoi: 'Ta dame prend le cavalier et vise g6. De là, elle donnerait échec : leur roi n’a plus de pion en f7.',
    fleches: ['g4g6'],
  }),
  s('fg4', 8, {
    avant: `${RECULE} Nd5 Qxg4 Qd7`, idee: ['Nxd7'],
    contexte: 'Leur dame propose un échange de dames.',
    pourquoi: 'Ton cavalier de e5 vise d7 : il prend leur dame, et la tienne reste sur l’échiquier.',
  }),
  s('fg4', 9, {
    avant: `${RECULE} e6 Nxg4 Nxg4`, idee: ['Qxg4'],
    contexte: 'Leur cavalier a pris le tien en g4.',
    pourquoi: 'Ta dame reprend et vise le pion e6 avec ton fou.',
    fleches: ['g4e6', 'c4e6'],
  }),
  // Le mat après Fg4
  s('attaque', 1, {
    avant: `${RECULE} Nd5 Qxg4 Qe8 Qe6+ Kh7`, idee: ['Bd3+'],
    contexte: 'Leur roi est en h7. Quelle diagonale mène à lui ?',
    pourquoi: 'De d3, ton fou donne échec. Ta dame garde g8 : si leur dame bloque en g6, tu la prends, et c’est mat.',
    fleches: ['d3h7'],
  }),
  s('attaque', 2, {
    avant: `${RECULE} Kh7`, idee: ['Qd3+'],
    contexte: 'Leur roi fuit en h7. Oublie leur fou : cherche mieux.',
    pourquoi: 'Ta dame donne échec en h7. Le mat ne peut plus être évité.',
    fleches: ['d3h7'],
  }),
  s('attaque', 3, {
    avant: `${RECULE} Kh7 Qd3+ g6`, idee: ['Qxg6#'],
    contexte: 'Un pion bloque en g6. Mat en un coup.',
    pourquoi: 'Ton cavalier protège ta dame en g6, et ton fou garde g8.',
    fleches: ['e5g6', 'c4g8'],
  }),
  s('attaque', 4, {
    avant: `${RECULE} Be6`, idee: ['Bxe6+'],
    contexte: 'Leur fou revient bloquer en e6.',
    pourquoi: 'Tu prends le fou avec échec. Leur roi doit aller en h7, et ta dame arrive.',
    fleches: ['e6g8'],
  }),
  s('attaque', 5, {
    avant: `${RECULE} Be6 Bxe6+ Kh7`, idee: ['Qd3+'],
    contexte: 'Leur roi est en h7. Amène ta pièce la plus forte.',
    pourquoi: 'Échec sur la diagonale. Ton fou garde g8 et ton cavalier garde g6 : c’est bientôt mat.',
    fleches: ['d3h7'],
  }),
  // Le roi au milieu
  s('attaque', 6, {
    avant: `${FG4} Ke6`, idee: ['Bc4+'],
    contexte: 'Leur roi s’avance en e6 et attaque ton cavalier.',
    pourquoi: 'Un échec d’abord ! Ton fou sort, et leur roi s’éloigne encore de chez lui.',
    fleches: ['c4e6'],
  }),
  s('attaque', 7, {
    avant: `${MILIEU} Kf5`, idee: ['Qd3+'],
    contexte: 'Leur roi est rendu en f5 !',
    pourquoi: 'Leur fou attaquait ta dame : elle s’échappe avec échec. Leur roi est tout seul dehors.',
    fleches: ['d3f5'],
  }),
  s('attaque', 8, {
    avant: `${MILIEU} Kd6 Nxg4 Nxg4`, idee: ['Qxg4'],
    contexte: 'Leur cavalier a repris en g4. Leur roi est en d6.',
    pourquoi: 'Ta dame reprend, et ton fou de c1 peut maintenant viser le roi par f4.',
  }),
  s('attaque', 9, {
    avant: `${MILIEU} Kd6 Nxg4 Nxg4 Qxg4 Nd7`, idee: ['Bf4+'],
    contexte: 'Leur roi est toujours en d6. Donne échec.',
    pourquoi: 'Ton deuxième fou entre avec échec. Si leur cavalier bloque en e5, tu le prends, et c’est mat.',
    fleches: ['f4d6'],
  }),
  s('attaque', 10, {
    avant: `${MILIEU} Kd6 Nxg4 Nxg4 Qxg4 Nd7 Bf4+ Ne5`, idee: ['Bxe5#'],
    contexte: 'Leur cavalier bloque en e5. Mat en un coup.',
    pourquoi: 'Ton pion d4 protège ton fou. Ta dame garde e6 et d7 : leur roi n’a plus de case.',
    fleches: ['e5d6', 'd4e5'],
  }),
  s('attaque', 11, {
    avant: `${MILIEU} Nd5`, idee: ['Qxg4+'],
    contexte: 'Leur cavalier bloque en d5. Leur fou n’a plus de gardien.',
    pourquoi: 'Ta dame prend le fou avec échec. Leur roi continue sa promenade.',
    fleches: ['g4e6'],
  }),
  s('attaque', 12, {
    avant: `${MILIEU} Kf5 Qd3+ Ne4 Nxg4 Qd6 Qf3+ Kg6 Qxe4+ Kh5 Qf5+ Kh4`, idee: ['g3+'],
    contexte: 'Leur roi est rendu chez toi, en h4. Mat en deux coups.',
    pourquoi: 'Ton petit pion donne échec. Si leur dame le prend, ton pion h reprend, et c’est mat.',
    fleches: ['g3h4'],
  }),
  // Il sort son fou en f5
  s('ff5', 1, {
    avant: `${GAMBIT} Bf5`, idee: ['Ne5+'],
    contexte: 'Leur fou sort en f5, et pas en g4.',
    pourquoi: 'Ton cavalier entre au centre avec échec. Leur roi doit choisir où aller.',
    fleches: ['e5f7'],
  }),
  s('ff5', 2, {
    avant: `${FF5} Kg8`, idee: ['Bc4+'],
    contexte: 'Leur roi recule en g8.',
    pourquoi: 'Ton fou sort avec échec. Les Noirs doivent bloquer ou aller en h7.',
    fleches: ['c4g8'],
  }),
  s('ff5', 3, {
    avant: `${FF5} Kg8 Bc4+ e6`, idee: ['g4'],
    contexte: 'Leur pion e6 bloque ton fou. Une pièce le protège : laquelle ?',
    pourquoi: 'Leur fou de f5 ! Ton pion l’attaque. S’il recule en h7, tu prends en e6, et c’est mat.',
    fleches: ['g4f5', 'c4e6'],
  }),
  s('ff5', 4, {
    avant: `${FF5} Kg8 Bc4+ e6 g4 Bh7`, idee: ['Bxe6#'],
    contexte: 'Leur fou a reculé en h7. Mat en un coup.',
    pourquoi: 'Leur roi ne peut pas aller en h7 : son propre fou y est.',
    fleches: ['e6g8'],
  }),
  s('ff5', 5, {
    avant: `${FF5} Kg8 Bc4+ Nd5`, idee: ['Qf3'],
    contexte: 'Leur cavalier bloque l’échec en d5.',
    pourquoi: 'Ta dame attaque leur fou de f5. S’il part, elle voit f7.',
    fleches: ['f3f5'],
  }),
  s('ff5', 6, {
    avant: `${FF5} Kg8 Bc4+ Nd5 Qf3 Be6`, idee: ['O-O'],
    contexte: 'Leur fou recule en e6. Tout tient chez les Noirs.',
    pourquoi: 'Rien à prendre tout de suite : mets ton roi à l’abri et amène ta tour.',
  }),
  s('ff5', 7, {
    avant: `${FF5} Ke8`, idee: ['Bc4'],
    contexte: 'Leur roi rentre en e8.',
    pourquoi: 'Ton fou et ton cavalier visent f7 ensemble, juste à côté du roi.',
    fleches: ['c4f7', 'e5f7'],
  }),
  s('ff5', 8, {
    avant: `${FF5} Ke6`, idee: ['Bc4+'],
    contexte: 'Leur roi attaque ton cavalier en s’avançant en e6.',
    pourquoi: 'Ton fou sort avec échec. Et leur roi ne peut pas prendre ton cavalier : ton pion d4 le garde.',
    fleches: ['c4e6'],
  }),
  s('ff5', 9, {
    avant: `${FF5} Kg8 Bc4+ Kh7`, idee: ['g4'],
    contexte: 'Leur roi se cache en h7, derrière son fou.',
    pourquoi: 'Ton pion attaque le fou qui protège leur roi.',
    fleches: ['g4f5'],
  }),
  s('ff5', 10, {
    avant: `${FF5} Kg8 Bc4+ Nd5 Qf3 e6`, idee: ['g4'],
    contexte: 'Leur pion e6 protège leur fou de f5. Attaque ce fou encore une fois.',
    pourquoi: 'Ton pion chasse le fou. S’il quitte la colonne f, ta dame voit f7.',
    fleches: ['g4f5'],
  }),
  s('ff5', 11, {
    avant: `${FF5} Ke8 Bc4 e6`, idee: ['g4'],
    contexte: 'Leur pion bloque ton fou en e6. Le fou de f5 le protège.',
    pourquoi: 'Même idée : tu chasses le fou, et ton fou pourra prendre le pion e6.',
    fleches: ['g4f5', 'c4e6'],
  }),
  // Il se défend bien
  s('defense', 1, {
    avant: `${GAMBIT} e6`, idee: ['Bd3'],
    contexte: 'Les Noirs jouent e6, une bonne défense. Tu as un cavalier de moins.',
    pourquoi: 'Ton fou vise g6, près de leur roi. Chaque pièce que tu sors doit le gêner.',
    fleches: ['d3g6'],
  }),
  s('defense', 2, {
    avant: `${GAMBIT} e6 Bd3 Bd6`, idee: ['Qe2'],
    contexte: 'Leur fou sort en d6. Continue de sortir tes pièces.',
    pourquoi: 'Ta dame vise le pion e6 et aide ton cavalier à sauter en e5.',
    fleches: ['e2e6'],
  }),
  s('defense', 3, {
    avant: `${GAMBIT} e6 Bd3 Be7`, idee: ['Ne5+'],
    contexte: 'Leur fou sort en e7. Il ne garde pas la case e5.',
    pourquoi: 'Ton cavalier y entre avec échec. Avec ton fou, il vise aussi g6.',
    fleches: ['e5f7', 'e5g6', 'd3g6'],
  }),
  s('defense', 4, {
    avant: `${GAMBIT} e6 Bd3 Bd6 Qe2 Re8`, idee: ['Ne5+'],
    contexte: 'Leur tour va en e8. Quelle pièce peut entrer au centre avec échec ?',
    pourquoi: 'Ton cavalier entre avec échec. Leur fou vise e5, mais ton pion d4 et ta dame gardent cette case.',
    fleches: ['e5f7', 'e5g6', 'd3g6'],
  }),
  s('defense', 5, {
    avant: `${GAMBIT} e6 Bd3 Bb4+`, idee: ['c3', 'Bd2'],
    contexte: 'Leur fou donne échec en b4.',
    pourquoi: 'Ton pion bloque et attaque leur fou : il doit reculer.',
    aussi: { Bd2: 'Ton fou bloque et sort en même temps. Si les Noirs prennent, ta dame reprend.' },
    fleches: ['c3b4'],
  }),
  s('defense', 6, {
    avant: `${GAMBIT} c5`, idee: ['Bc4+'],
    contexte: 'Les Noirs attaquent ton centre avec c5.',
    pourquoi: 'Ton fou sort avec échec. Les Noirs doivent bloquer ou bouger leur roi.',
    fleches: ['c4f7'],
  }),
  s('defense', 7, {
    avant: `${GAMBIT} c5 Bc4+ Nd5`, idee: ['Ne5+'],
    contexte: 'Leur cavalier bloque en d5. Il ne garde plus h5 ni g4.',
    pourquoi: 'Encore un échec, et ta dame a maintenant le chemin libre vers f3 et h5.',
    fleches: ['e5f7', 'd1h5'],
  }),
  s('defense', 8, {
    avant: `${GAMBIT} Qd5`, idee: ['Bc4'],
    contexte: 'Leur dame va en d5. Regarde ce qu’il y a derrière elle.',
    pourquoi: 'Leur dame est clouée devant leur roi. Si elle prend ton fou, Ce5 donne échec et l’attaque : elle est perdue.',
    fleches: ['c4d5'],
  }),
  s('defense', 9, {
    avant: `${GAMBIT} Kg8`, idee: ['Bc4+'],
    contexte: 'Leur roi rentre tout seul en g8.',
    pourquoi: 'Ton fou sort avec échec. Leur roi bloque sa tour de h8.',
    fleches: ['c4g8'],
  }),
  s('defense', 10, {
    avant: `${GAMBIT} g6`, idee: ['Bc4+'],
    contexte: 'Les Noirs préparent une cachette en g7 pour leur roi.',
    pourquoi: 'Ton fou sort avec échec et prend sa plus belle diagonale.',
    fleches: ['c4f7'],
  }),
  s('defense', 11, {
    avant: `${GAMBIT} Be6`, idee: ['Bd3'],
    contexte: 'Leur fou se place en e6 et bouche la diagonale de c4.',
    pourquoi: 'Prends l’autre diagonale : ton fou vise g6, près de leur roi.',
    fleches: ['d3g6'],
  }),
  // Il ne joue pas h6
  s('refus', 1, {
    avant: `${SAUT} e6`, idee: ['Bd3'],
    contexte: 'Les Noirs jouent e6, sans chasser ton cavalier.',
    pourquoi: 'Ton fou sort sur une belle diagonale, et f3 reste libre pour ton cavalier.',
    erreurs: { N1f3: 'Après h6, ton cavalier de g5 n’a plus la case f3 pour reculer.' },
  }),
  s('refus', 2, {
    avant: `${SAUT} e6 Bd3 h6`, idee: ['N5f3'],
    contexte: 'Le pion h6 attaque ton cavalier. Leur fou de c8 est enfermé.',
    pourquoi: 'Leur fou ne peut pas aller en g4 : pas de piège ici. Ton cavalier recule sur une bonne case.',
  }),
  s('refus', 3, {
    avant: `${SAUT} e6 Bd3 h6 N5f3 c5`, idee: ['Ne2', 'c3'],
    contexte: 'Les Noirs attaquent ton pion d4.',
    pourquoi: 'Ton cavalier garde d4 et laisse ton roi roquer.',
    aussi: { c3: 'Ton pion garde d4 : si les Noirs prennent, tu reprends avec un pion.' },
    fleches: ['e2d4', 'f3d4'],
  }),
  s('refus', 4, {
    avant: `${SAUT} Bf5`, idee: ['Bd3'],
    contexte: 'Leur fou sort en f5.',
    pourquoi: 'Tu proposes d’échanger les fous. Si les Noirs prennent, ta dame sort toute seule.',
    fleches: ['d3f5'],
  }),
  s('refus', 5, {
    avant: `${SAUT} Bf5 Bd3 Bxd3`, idee: ['Qxd3'],
    contexte: 'Les Noirs ont échangé les fous en d3.',
    pourquoi: 'Ta dame reprend et arrive sur une bonne case.',
  }),
  s('refus', 6, {
    avant: `${SAUT} Bg4`, idee: ['N5f3', 'Be2'],
    contexte: 'Leur fou attaque ta dame, mais les Noirs n’ont pas joué h6.',
    pourquoi: 'Ton cavalier de g5 se place devant ta dame. L’autre pourra sortir par e2.',
    aussi: { Be2: 'Ton fou se place devant ta dame et propose un échange.' },
  }),
  s('refus', 7, {
    avant: `${SAUT} Bg4 N5f3 e6`, idee: ['h3'],
    contexte: 'Leur fou cloue ton cavalier de f3.',
    pourquoi: 'Ton pion demande au fou de choisir : prendre ton cavalier ou reculer.',
    fleches: ['h3g4'],
  }),
  s('refus', 8, {
    avant: `${SAUT} Nbd7 Bd3 h6`, idee: ['Ne6'],
    contexte: 'Leur cavalier de d7 bouche une sortie de leur roi. Il y a mieux que reculer !',
    pourquoi: 'Ton cavalier attaque leur dame. Si le pion f7 le prend, ton fou va en g6, et c’est mat.',
    fleches: ['e6d8', 'd3g6'],
  }),
  s('refus', 9, {
    avant: `${SAUT} Qxd4`, idee: ['Qxd4'],
    contexte: 'Leur dame a pris ton pion d4.',
    pourquoi: 'Elle n’est pas protégée, et ta dame voit d4. Prends-la.',
  }),
  s('refus', 10, {
    avant: `${SAUT} Nbd7`, idee: ['Bd3', 'Bc4'],
    contexte: 'Leur deuxième cavalier sort en d7.',
    pourquoi: 'Ton fou sort et vise g6. Si les Noirs jouent h6 trop vite, tu as une surprise en e6.',
    aussi: { Bc4: 'Ton fou et ton cavalier visent f7 ensemble.' },
    fleches: ['d3g6'],
  }),
  s('refus', 11, {
    avant: `${SAUT} g6`, idee: ['Bc4'],
    contexte: 'Les Noirs jouent g6. Qui protège f7 ?',
    pourquoi: 'Seulement leur roi. Ton fou et ton cavalier l’attaquent à deux.',
    fleches: ['c4f7', 'g5f7'],
  }),
  // Il sort son fou d'abord
  s('classique', 1, {
    avant: `${E4} Bf5`, idee: ['Ng3'],
    contexte: 'Leur fou sort tout de suite et attaque ton cavalier.',
    pourquoi: 'Ton cavalier recule en attaquant leur fou, qui doit bouger à son tour.',
    fleches: ['g3f5'],
  }),
  s('classique', 2, {
    avant: `${E4} Bf5 Ng3 Bg6`, idee: ['h4'],
    contexte: 'Leur fou a reculé en g6. Comment le gêner ?',
    pourquoi: 'Ton pion veut aller en h5 pour attraper leur fou.',
    fleches: ['h4h5'],
  }),
  s('classique', 3, {
    avant: `${CLASSIQUE} h6`, idee: ['Nf3'],
    contexte: 'Leur fou a maintenant une cachette en h7.',
    pourquoi: 'Sors ton cavalier : il garde d4 et regarde e5.',
    fleches: ['f3e5'],
  }),
  s('classique', 4, {
    avant: `${CLASSIQUE} h6 Nf3 Nd7`, idee: ['h5'],
    contexte: 'Ton pion h4 peut encore avancer.',
    pourquoi: 'Leur fou doit rentrer en h7, et tu gagnes de la place de ce côté.',
    fleches: ['h5g6'],
  }),
  s('classique', 5, {
    avant: `${CLASSIQUE} h6 Nf3 Nd7 h5 Bh7`, idee: ['Bd3'],
    contexte: 'Leur fou de h7 tient une longue diagonale.',
    pourquoi: 'Propose un échange : leur fou est leur meilleure pièce.',
    fleches: ['d3h7'],
  }),
  s('classique', 6, {
    avant: `${CLASSIQUE} h6 Nf3 Nd7 h5 Bh7 Bd3 Bxd3`, idee: ['Qxd3'],
    contexte: 'Les Noirs prennent ton fou en d3.',
    pourquoi: 'Ta dame reprend et sort au centre. Ton fou de c1 pourra suivre.',
  }),
  s('classique', 7, {
    avant: `${CLASSIQUE} e6`, idee: ['h5'],
    contexte: 'Les Noirs ont oublié h6. Regarde leur fou de g6.',
    pourquoi: 'Leur fou n’a plus de case sûre : même en f5, ton cavalier le prend.',
    fleches: ['h5g6', 'g3f5'],
  }),
  s('classique', 8, {
    avant: `${CLASSIQUE} Nf6`, idee: ['h5'],
    contexte: 'Les Noirs sortent un cavalier, mais ton pion menaçait déjà quelque chose.',
    pourquoi: 'Ton pion attaque leur fou, qui n’a plus de bonne case.',
    fleches: ['h5g6'],
  }),
  s('classique', 9, {
    avant: `${E4} Nd7`, idee: ['Nf3', 'Bd3'],
    contexte: 'Les Noirs préparent Cf6 en jouant d’abord Cd7.',
    pourquoi: 'Pas de sacrifice ici : sors tes pièces simplement, un cavalier d’abord.',
    aussi: { Bd3: 'Ton fou sort et protège ton cavalier de e4.' },
  }),
  s('classique', 10, {
    avant: `${E4} Bf5 Ng3 e6`, idee: ['Nxf5'],
    contexte: 'Leur fou est resté en f5, attaqué par ton cavalier.',
    pourquoi: 'Tu échanges ton cavalier contre leur bon fou, et leurs pions sont abîmés.',
  }),
];
