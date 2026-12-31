import type { Situation } from '../types.ts';

const OUVERTE = 'e4 c5 Nf3 Nc6 d4 cxd4 Nxd4 e6';
const DAME = `${OUVERTE} Nc3 Qc7`;
const MAISON = `${DAME} Be2 a6 O-O Nf6`;
const D4 = 'e4 c5 d4 cxd4';
const RETOUR = `${D4} Qxd4 Nc6 Qd1 Nf6`;
const FC4 = 'e4 c5 Bc4 e6';
const C3 = 'e4 c5 c3 d5';
const C3D4 = `${C3} exd5 Qxd5 d4 Nc6`;
const C3E6 = `${C3D4} Nf3 e6 Be2 Nf6 O-O`;
const CC3 = 'e4 c5 Nc3 Nc6';
const PION = `${D4} c3 dxc3`;
const MORRA = `${PION} Nxc3 Nc6 Nf3 e6 Bc4 Nf6`;
const H2 = `${MORRA} Qe2 Qc7 O-O Ng4`;

const s = (station: string, n: number, x: Omit<Situation, 'id' | 'station'>): Situation => ({ id: `sicilian-${station}-${String(n).padStart(2, '0')}`, station, ...x });

export const SITUATIONS: Situation[] = [
  // Les premiers coups
  s('bases', 1, {
    avant: 'e4', idee: ['c5'],
    contexte: 'Les Blancs jouent e4. Quel est ton premier coup dans la Sicilian ?',
    pourquoi: 'Ton pion surveille d4 depuis le côté. S’ils y avancent un pion, tu pourras le prendre.',
    fleches: ['c5d4'],
  }),
  s('bases', 2, {
    avant: 'e4 c5 Nf3', idee: ['Nc6', 'e6'],
    contexte: 'Leur cavalier sort et prépare d4. Quelle pièce sors-tu ?',
    pourquoi: 'Ton cavalier surveille d4, comme ton pion c5.',
    aussi: { e6: 'Ton pion e6 fait partie de ta maison. Le cavalier ira en c6 juste après.' },
    fleches: ['c6d4', 'c5d4'],
  }),
  s('bases', 3, {
    avant: 'e4 c5 Nf3 Nc6 d4', idee: ['cxd4'],
    contexte: 'Les Blancs avancent en d4. Que fais-tu ?',
    pourquoi: 'Tu échanges un pion du côté contre un pion du centre. C’est toute l’idée de c5.',
    erreurs: { e6: 'Leur pion avance en d5 et chasse ton cavalier. Prends d’abord en d4.' },
  }),
  s('bases', 4, {
    avant: 'e4 c5 Nf3 Nc6 d4 cxd4 Nxd4', idee: ['e6', 'Nf6'],
    contexte: 'Leur cavalier a repris en d4. Prépare ta maison.',
    pourquoi: 'Ce petit pion garde d5 et ouvre la diagonale de ton fou de f8.',
    aussi: { Nf6: 'Ton cavalier sort et attaque e4. Le pion e6 peut venir ensuite.' },
    fleches: ['e6d5'],
  }),
  s('bases', 5, {
    avant: 'e4 c5 Nf3 Nc6 Bb5', idee: ['e6', 'Nf6'],
    contexte: 'Leur fou sort en b5 et attaque ton cavalier. Faut-il t’inquiéter ?',
    pourquoi: 'Non : ton cavalier est protégé par deux pions. Tu continues ta maison.',
    aussi: { Nf6: 'Ton cavalier de c6 est protégé par deux pions. Alors tu sors l’autre et tu attaques e4.' },
  }),
  s('bases', 6, {
    avant: 'e4 c5 Nf3 Nc6 Bc4', idee: ['e6', 'Nf6'],
    contexte: 'Leur fou vise f7, tout près de ton roi. Quel petit coup lui ferme la route ?',
    pourquoi: 'Ton pion e6 bloque la diagonale. Et il prépare d5, qui chassera le fou.',
    aussi: { Nf6: 'Ton cavalier sort et attaque e4. Le pion e6 fermera la route du fou ensuite.' },
    fleches: ['e6d5'],
  }),
  // Ta maison
  s('bases', 7, {
    avant: `${OUVERTE} Nc3`, idee: ['Qc7', 'Nf6', 'a6'],
    contexte: 'Leurs deux cavaliers sont sortis. Où va ta dame dans ce système ?',
    pourquoi: 'En c7, ta dame surveille e5 et reste derrière tes pions.',
    aussi: {
      Nf6: 'Ton cavalier sort et attaque e4. Ta dame ira en c7 un peu plus tard.',
      a6: 'Tu interdis b5 à leurs cavaliers. Ta dame ira en c7 juste après.',
    },
    fleches: ['c7e5'],
  }),
  s('bases', 8, {
    avant: `${OUVERTE} Nb5`, idee: ['d6'],
    contexte: 'Leur cavalier saute en b5. Quelle case veut-il ?',
    pourquoi: 'Il voulait sauter en d6 et donner échec. Ton pion occupe la case, et ton fou le protège.',
    erreurs: { a6: 'Trop lent : leur cavalier va en d6 avec échec. Tu dois échanger ton fou de f8 pour l’enlever.' },
    fleches: ['f8d6'],
  }),
  s('bases', 9, {
    avant: `${OUVERTE} Nb5 d6 Bf4`, idee: ['e5'],
    contexte: 'Leur fou et leur cavalier attaquent ton pion d6. Comment répondre ?',
    pourquoi: 'Ton pion ferme la route du fou et l’attaque : il doit bouger encore.',
    erreurs: { a6: 'Leur cavalier prend en d6 avec échec. Ferme d’abord la route de leur fou.' },
    fleches: ['e5f4'],
  }),
  s('bases', 10, {
    avant: `${OUVERTE} Nxc6`, idee: ['bxc6'],
    contexte: 'Les Blancs échangent les cavaliers en c6. Avec quel pion reprends-tu ?',
    pourquoi: 'Avec le pion b : il se rapproche du centre et soutiendra d5.',
    erreurs: { dxc6: 'Leur dame prend la tienne en d8. Ton roi doit reprendre, et tu ne peux plus roquer.' },
    fleches: ['c6d5'],
  }),
  s('bases', 11, {
    avant: `${OUVERTE} Nxc6 bxc6 Bd3`, idee: ['d5', 'Nf6'],
    contexte: 'Tes pions c6 et e6 sont prêts. Que préparent-ils ?',
    pourquoi: 'Ton pion prend le centre et attaque e4. Tes pions c6 et e6 le protègent.',
    aussi: { Nf6: 'Ton cavalier sort et attaque e4. Le pion d5 viendra juste après.' },
    fleches: ['d5e4'],
  }),
  s('bases', 12, {
    avant: `${DAME} Be2`, idee: ['a6', 'Nf6'],
    contexte: 'Ta dame est en c7. Quel petit coup la protège d’un saut de cavalier ?',
    pourquoi: 'Aucun cavalier ne peut plus aller en b5 sans être pris. Ta dame est tranquille.',
    aussi: { Nf6: 'Ton cavalier sort et attaque e4. Si un cavalier va en b5, ta dame reculera en b8.' },
    fleches: ['a6b5'],
  }),
  s('bases', 13, {
    avant: `${DAME} Ndb5`, idee: ['Qb8'],
    contexte: 'Leur cavalier attaque ta dame. Où est-elle en sécurité ?',
    pourquoi: 'En b8, elle est à l’abri. Ensuite, ton pion a6 chassera le cavalier.',
    erreurs: { Qd8: 'Leur fou sort en f4 et vise c7 avec le cavalier. En b8, ta dame aurait gardé c7.' },
    fleches: ['a7a6'],
  }),
  s('bases', 14, {
    avant: `${DAME} Nxc6`, idee: ['bxc6', 'dxc6'],
    contexte: 'Ils échangent en c6, et ta dame est en c7. Avec quoi reprends-tu ?',
    pourquoi: 'Le pion b se rapproche du centre. Ensuite, d5 viendra.',
    aussi: { dxc6: 'Ici, c’est permis : ta dame n’est plus en d8, alors elle ne sera pas échangée.' },
    fleches: ['c6d5'],
  }),
  // Le roi à l'abri
  s('bases', 15, {
    avant: `${DAME} Be2 a6 O-O`, idee: ['Nf6', 'b5'],
    contexte: 'Leur roi a roqué. Quelle pièce te rapproche du tien ?',
    pourquoi: 'Ton cavalier sort et attaque e4. Il reste le fou à sortir, puis tu pourras roquer.',
    aussi: { b5: 'Ton pion gagne de la place et prépare b4 contre leur cavalier. Le cavalier f6 suivra.' },
    fleches: ['f6e4'],
  }),
  s('bases', 16, {
    avant: `${MAISON} Be3`, idee: ['Be7', 'Bb4'],
    contexte: 'Ta maison est prête. Il reste une pièce entre ton roi et ta tour.',
    pourquoi: 'Ton fou sort, et ton roi peut roquer au prochain coup.',
    aussi: { Bb4: 'Ton fou attaque le cavalier qui protège e4. Et ton roque est prêt.' },
  }),
  s('bases', 17, {
    avant: `${MAISON} Be3 Be7 f4`, idee: ['d6', 'd5'],
    contexte: 'Leur pion f4 soutient une poussée en e5. Que fais-tu avant de roquer ?',
    pourquoi: 'Ton pion surveille e5, avec ton cavalier de c6. Si leur pion y vient, tu pourras le prendre.',
    aussi: { d5: 'Tu frappes au centre avant eux. S’ils poussent en e5, ton cavalier ira en d7.' },
    fleches: ['d6e5'],
  }),
  s('bases', 18, {
    avant: `${MAISON} Be3 Be7 f4 d6 Qe1`, idee: ['O-O', 'Bd7'],
    contexte: 'Tout est solide. Leur dame part vers ton côté roi. Et ton roi ?',
    pourquoi: 'Ton roi quitte le centre, et ta tour entre en jeu.',
    aussi: { Bd7: 'Ton dernier fou sort. Le roque peut venir au prochain coup.' },
  }),
  // L'attaque
  s('attaque', 1, {
    avant: `${MORRA} Qe2`, idee: ['Qc7', 'd6'],
    contexte: 'Tu as un pion de plus. Leur roi va roquer. Où placer ta dame ?',
    pourquoi: 'De c7, ta dame voit jusqu’en h2, juste à côté de la case où leur roi va se cacher.',
    aussi: { d6: 'C’est solide : ton pion empêche e5 de venir trop vite. Ta dame ira en c7 ensuite.' },
    fleches: ['c7h2'],
  }),
  s('attaque', 2, {
    avant: `${MORRA} Qe2 Qc7 O-O`, idee: ['Ng4', 'd6'],
    contexte: 'Leur roi est en g1. Quelle pièce peut aider ta dame à viser h2 ?',
    pourquoi: 'Ta dame et ton cavalier visent h2 ensemble. Un seul cavalier garde cette case, avec leur roi.',
    aussi: { d6: 'C’est solide : ton pion surveille e5. Mais Cg4 crée tout de suite une menace.' },
    fleches: ['g4h2', 'c7h2'],
  }),
  s('attaque', 3, {
    avant: `${H2} h3`, idee: ['Nd4'],
    contexte: 'Leur pion attaque ton cavalier. Qui garde encore h2 ?',
    pourquoi: 'Tu attaques leur dame et le cavalier f3, le gardien de h2. Ils ne peuvent pas tout sauver.',
    erreurs: { Nf6: 'Tu recules, et l’occasion passe. Leur pion ira en e5 et chassera encore ton cavalier.' },
    fleches: ['d4f3', 'd4e2'],
  }),
  s('attaque', 4, {
    avant: `${H2} h3 Nd4 Nxd4`, idee: ['Qh2#'],
    contexte: 'Leur cavalier a pris le tien. Il ne garde plus h2. Mat en un coup.',
    pourquoi: 'Échec et mat. Ton cavalier de g4 protège ta dame : leur roi ne peut pas la prendre.',
    fleches: ['g4h2'],
  }),
  s('attaque', 5, {
    avant: `${H2} h3 Nd4 hxg4`, idee: ['Nxe2+'],
    contexte: 'Ils ont pris ton cavalier en g4. Qu’attaquait l’autre ?',
    pourquoi: 'Tu prends leur dame, avec échec. Tu donnes tes deux cavaliers pour une dame : c’est très bon.',
    erreurs: { 'Nxf3+': 'Tu prends un cavalier, mais leur dame était en prise juste à côté.' },
    fleches: ['e2g1'],
  }),
  s('attaque', 6, {
    avant: `${H2} h3 Nd4 Qd1`, idee: ['Nxf3+'],
    contexte: 'Leur dame s’est sauvée. Le gardien de h2 est toujours là. Que fais-tu ?',
    pourquoi: 'Tu enlèves le gardien, avec échec. Dès qu’ils reprennent en f3, ta dame fait mat en h2.',
    fleches: ['f3g1', 'c7h2'],
  }),
  s('attaque', 7, {
    avant: `${H2} h3 Nd4 Qd3 Nxf3+ gxf3`, idee: ['Qh2#'],
    contexte: 'Leur pion a repris en f3. Le gardien n’est plus là. Termine.',
    pourquoi: 'Échec et mat. Ta dame est protégée par ton cavalier de g4.',
    fleches: ['g4h2'],
  }),
  s('attaque', 8, {
    avant: `${H2} Bb3`, idee: ['Nd4'],
    contexte: 'Leur fou recule. Ton saut marche-t-il encore ?',
    pourquoi: 'Oui : tu attaques leur dame et le gardien de h2. S’ils prennent en d4, ta dame fait mat.',
    fleches: ['d4f3', 'd4e2'],
  }),
  s('attaque', 9, {
    avant: `${H2} Nb5`, idee: ['Qb8'],
    contexte: 'Leur cavalier attaque ta dame. Où va-t-elle sans perdre h2 des yeux ?',
    pourquoi: 'En b8, ta dame est à l’abri et reste sur la même diagonale : elle vise encore h2.',
    erreurs: { Qd8: 'Ta dame est sauvée, mais elle ne vise plus h2. En b8, elle gardait la diagonale.' },
    fleches: ['b8h2'],
  }),
  s('attaque', 10, {
    avant: `${H2} Rd1`, idee: ['Bc5'],
    contexte: 'Leur tour quitte f1. Quelle case, près de leur roi, a perdu un gardien ?',
    pourquoi: 'C’est f2. Ton fou sort et la vise, avec ton cavalier de g4.',
    fleches: ['c5f2', 'g4f2'],
  }),
  s('attaque', 11, {
    avant: `${H2} Rd1 Bc5 h3`, idee: ['Nxf2'],
    contexte: 'Ton fou et ton cavalier visent f2. Leur pion h3 attaque ton cavalier.',
    pourquoi: 'Tu prends un pion et tu attaques leur tour en d1. Ton cavalier est protégé par ton fou.',
    erreurs: { Nf6: 'Tu recules, alors que f2 était à prendre avec deux pièces.' },
    fleches: ['f2d1', 'c5f2'],
  }),
  // Il joue d4 tout de suite
  s('d4', 1, {
    avant: 'e4 c5 d4', idee: ['cxd4'],
    contexte: 'Les Blancs jouent d4 au deuxième coup. Que fais-tu ?',
    pourquoi: 'Tu prends : c’est pour ça que ton pion surveillait d4.',
    erreurs: { d6: 'Les Blancs prennent en c5. Prends plutôt en d4 : c’est ton idée depuis le début.' },
  }),
  s('d4', 2, {
    avant: `${D4} Qxd4`, idee: ['Nc6'],
    contexte: 'Leur dame a repris en d4, toute seule au centre.',
    pourquoi: 'Ton cavalier sort en l’attaquant. Elle doit bouger encore, et toi, tu avances.',
    fleches: ['c6d4'],
  }),
  s('d4', 3, {
    avant: `${D4} Nf3`, idee: ['Nc6', 'e6'],
    contexte: 'Ils ne reprennent pas tout de suite : leur cavalier vise d4.',
    pourquoi: 'Tu sors une pièce. Leur cavalier va reprendre, et tu retrouves ta position habituelle.',
    aussi: { e6: 'Ton pion e6 est utile de toute façon. Leur cavalier va reprendre en d4.' },
  }),
  s('d4', 4, {
    avant: `${D4} Qxd4 Nc6 Qd1`, idee: ['Nf6', 'e6'],
    contexte: 'Leur dame est rentrée chez elle. Profite de ton avance.',
    pourquoi: 'Ton deuxième cavalier sort et attaque e4. Aucune de leurs pièces n’est sortie.',
    aussi: { e6: 'Tu ouvres la porte à ton fou. Ton cavalier ira en f6 juste après.' },
    fleches: ['f6e4'],
  }),
  s('d4', 5, {
    avant: `${D4} Qxd4 Nc6 Qa4`, idee: ['Nf6', 'e6'],
    contexte: 'Leur dame va en a4 et regarde ton cavalier. Est-ce dangereux ?',
    pourquoi: 'Non : deux pions protègent ton cavalier de c6. Tu sors l’autre, et tu attaques e4.',
    aussi: { e6: 'Ton cavalier est bien protégé. Tu ouvres la porte à ton fou de f8.' },
    fleches: ['f6e4'],
  }),
  s('d4', 6, {
    avant: `${D4} Qxd4 Nc6 Qe3`, idee: ['Nf6', 'e6'],
    contexte: 'Leur dame recule en e3, devant son propre fou.',
    pourquoi: 'Ton cavalier sort vers le centre. Leur dame, elle, bloque leur fou de c1.',
    aussi: { e6: 'Ton pion prépare d5 et ouvre la porte à ton fou de f8.' },
  }),
  s('d4', 7, {
    avant: `${RETOUR} Nc3`, idee: ['e6', 'd6'],
    contexte: 'Tes deux cavaliers sont sortis. Il te faut une porte pour ton fou.',
    pourquoi: 'Ton fou de f8 peut maintenant sortir, par exemple en b4 pour gêner le cavalier.',
    aussi: { d6: 'Ton pion surveille e5 et ouvre la porte à ton fou de c8. C’est bon aussi.' },
    fleches: ['f8b4'],
  }),
  s('d4', 8, {
    avant: `${RETOUR} e5`, idee: ['Nxe5', 'Qa5+'],
    contexte: 'Leur pion attaque ton cavalier. Mais qui protège ce pion ?',
    pourquoi: 'Personne ! Ton cavalier de c6 le prend, et tu as un pion de plus.',
    aussi: { 'Qa5+': 'Échec, et ta dame attaque aussi e5. Tu gagneras ce pion au prochain coup.' },
    erreurs: { Ng8: 'Tu recules, alors que leur pion e5 était gratuit.' },
  }),
  s('d4', 9, {
    avant: `${RETOUR} Bd3`, idee: ['d5'],
    contexte: 'Leur fou protège e4, mais il se met devant leur dame. Que peux-tu pousser ?',
    pourquoi: 'Tu frappes au centre. Le fou en d3 cache la case d5 à leur dame.',
    fleches: ['d5e4'],
  }),
  s('d4', 10, {
    avant: `${RETOUR} Nc3 e6 Nf3`, idee: ['Bb4', 'd5', 'a6'],
    contexte: 'La porte de ton fou est ouverte. Où est-il le plus gênant ?',
    pourquoi: 'Ton fou cloue le cavalier devant leur roi : il ne protège plus vraiment e4.',
    aussi: {
      d5: 'Tu frappes au centre. S’ils prennent, ton pion e6 reprend, et ton fou de c8 est libre.',
      a6: 'Tu interdis b5 à leurs pièces, comme dans ta maison habituelle.',
    },
    fleches: ['b4e1', 'f6e4'],
  }),
  s('d4', 11, {
    avant: `${RETOUR} Nc3 e6 e5`, idee: ['Nxe5'],
    contexte: 'Leur pion avance encore et attaque ton cavalier. Compte les gardiens.',
    pourquoi: 'Aucune pièce blanche ne protège e5. Ton cavalier de c6 prend le pion.',
    erreurs: { Nd5: 'Leur cavalier prend le tien, et leur dame prend ensuite ton pion d5.' },
  }),
  // Il joue Fc4
  s('fc4', 1, {
    avant: 'e4 c5 Bc4', idee: ['e6'],
    contexte: 'Leur fou sort tout de suite en c4 et vise f7. Quelle est ta réponse ?',
    pourquoi: 'Ton pion ferme la route vers f7. Et il prépare d5, qui attaquera le fou.',
    fleches: ['e6d5'],
  }),
  s('fc4', 2, {
    avant: `${FC4} Nf3`, idee: ['d5', 'Nc6', 'Nf6'],
    contexte: 'Ton pion e6 est prêt. Que peux-tu pousser maintenant ?',
    pourquoi: 'Ton pion attaque leur fou et leur pion e4 en même temps. Ton pion e6 le protège.',
    aussi: {
      Nc6: 'Ton cavalier sort et surveille d4. Le pion d5 viendra ensuite.',
      Nf6: 'Ton cavalier attaque e4 et surveille d5. Le pion d5 viendra ensuite.',
    },
    fleches: ['d5c4', 'd5e4'],
  }),
  s('fc4', 3, {
    avant: `${FC4} Nc3`, idee: ['Nc6', 'a6'],
    contexte: 'Leur cavalier surveille maintenant d5. Prends ton temps et prépare ta maison.',
    pourquoi: 'Ton cavalier sort et surveille d4. Tu pousseras d5 quand tes pièces le soutiendront.',
    aussi: { a6: 'Tu prépares b5, qui attaquera leur fou.' },
    fleches: ['c6d4'],
  }),
  s('fc4', 4, {
    avant: `${FC4} d3`, idee: ['d5', 'Nc6'],
    contexte: 'Leur pion d3 protège e4. Ton coup préféré marche-t-il quand même ?',
    pourquoi: 'Oui : ton pion attaque leur fou, qui doit bouger une deuxième fois.',
    aussi: { Nc6: 'Ton cavalier sort d’abord. Le pion d5 viendra juste après.' },
    fleches: ['d5c4'],
  }),
  s('fc4', 5, {
    avant: `${FC4} Qf3`, idee: ['Nc6', 'Nf6'],
    contexte: 'Leur dame et leur fou regardent f7. Es-tu en danger ?',
    pourquoi: 'Non : ton pion e6 arrête le fou. Tu sors une pièce, et ton cavalier pourra aller en e5 ou en d4.',
    aussi: { Nf6: 'Ton cavalier bouche aussi la route de leur dame vers f7.' },
    fleches: ['c6e5', 'c6d4'],
  }),
  s('fc4', 6, {
    avant: `${FC4} Qh5`, idee: ['Nc6'],
    contexte: 'Leur dame sort en h5 et rêve d’un mat en f7. Garde ton calme.',
    pourquoi: 'Ton pion e6 arrête leur fou, alors tu sors une pièce. Ensuite, Cf6 attaquera leur dame.',
    fleches: ['g8f6'],
  }),
  s('fc4', 7, {
    avant: 'e4 c5 Bc4 Nc6 Qh5', idee: ['e6'],
    contexte: 'Attention, danger. Leur dame et leur fou visent la même case.',
    pourquoi: 'Ils menaçaient mat en f7. Ton pion ferme la route du fou, et la menace disparaît.',
    erreurs: { Nf6: 'Tu attaques leur dame, mais leur fou prend en f7 : ton roi est mat.' },
  }),
  s('fc4', 8, {
    avant: `${FC4} Nf3 d5 exd5`, idee: ['exd5'],
    contexte: 'Ils prennent ton pion en d5. Reprends.',
    pourquoi: 'Ton pion reprend et attaque encore leur fou. Ton fou de c8 a maintenant une sortie.',
    fleches: ['d5c4'],
  }),
  s('fc4', 9, {
    avant: `${FC4} Nf3 d5 exd5 exd5 Bb5+`, idee: ['Nc6', 'Bd7'],
    contexte: 'Leur fou te met en échec. Comment te défendre en sortant une pièce ?',
    pourquoi: 'Ton cavalier bloque l’échec sur sa meilleure case.',
    aussi: { Bd7: 'Ton fou bloque et propose un échange. Ta position est solide.' },
    fleches: ['c6d4'],
  }),
  s('fc4', 10, {
    avant: `${FC4} Nf3 d5 exd5 exd5 Bb3`, idee: ['Nf6', 'Nc6'],
    contexte: 'Leur fou recule et regarde encore ton pion d5.',
    pourquoi: 'Ton cavalier sort et ajoute un gardien à d5.',
    aussi: { Nc6: 'Ton cavalier sort. Ta dame garde d5, et l’autre cavalier viendra en f6.' },
    fleches: ['f6d5'],
  }),
  s('fc4', 11, {
    avant: `${FC4} Nf3 d5 Bb3`, idee: ['dxe4'],
    contexte: 'Leur fou recule tout de suite. Qui protège encore leur pion e4 ?',
    pourquoi: 'Personne ! Tu prends le pion, et tu attaques leur cavalier en f3.',
    fleches: ['e4f3'],
  }),
  s('fc4', 12, {
    avant: `${FC4} Nf3 d5 exd5 exd5 Bb5+ Nc6 O-O Nf6 Re1+`, idee: ['Be7', 'Be6'],
    contexte: 'Leur tour te met en échec sur la colonne ouverte.',
    pourquoi: 'Ton fou bloque l’échec, et ton roi peut roquer au prochain coup.',
    aussi: { Be6: 'Ton fou bloque l’échec. L’autre fou sortira pour préparer ton roque.' },
  }),
  // Il joue c3
  s('c3', 1, {
    avant: 'e4 c5 c3', idee: ['d5', 'Nf6', 'e6'],
    contexte: 'Leur pion c3 prépare d4. Que fais-tu avant qu’ils prennent le centre ?',
    pourquoi: 'Tu attaques e4. Et leur cavalier ne pourra pas sortir en c3 : leur pion y est.',
    aussi: {
      Nf6: 'Ton cavalier attaque e4. S’ils poussent en e5, il ira en d5.',
      e6: 'Tu prépares d5, soutenu par ton pion. C’est solide aussi.',
    },
    fleches: ['d5e4'],
  }),
  s('c3', 2, {
    avant: `${C3} exd5`, idee: ['Qxd5'],
    contexte: 'Ils prennent en d5. Ta dame peut-elle reprendre sans danger ?',
    pourquoi: 'Oui : d’habitude, un cavalier en c3 la chasserait. Ici, leur pion occupe cette case.',
  }),
  s('c3', 3, {
    avant: `${C3} exd5 Qxd5 d4`, idee: ['Nc6', 'Nf6'],
    contexte: 'Les Blancs ont joué d4. Mets la pression sur ce pion.',
    pourquoi: 'Ton cavalier, ton pion et ta dame visent d4 ensemble.',
    aussi: { Nf6: 'Ton cavalier sort et te rapproche du roque. L’autre ira en c6.' },
    fleches: ['c6d4', 'c5d4', 'd5d4'],
  }),
  s('c3', 4, {
    avant: `${C3D4} Nf3`, idee: ['e6', 'Nf6', 'Bg4'],
    contexte: 'Leur cavalier protège d4. Continue de sortir tes pièces.',
    pourquoi: 'Ton pion protège ta dame, et ton fou de f8 garde maintenant c5.',
    aussi: {
      Nf6: 'Ton cavalier sort et soutient ta dame. Le pion e6 viendra ensuite.',
      Bg4: 'Ton fou sort avant e6 et cloue le cavalier devant leur dame.',
    },
    fleches: ['e6d5', 'f8c5'],
  }),
  s('c3', 5, {
    avant: `${C3D4} Nf3 e6 Be2`, idee: ['Nf6', 'cxd4'],
    contexte: 'Leur roi va bientôt roquer. Prépare le tien.',
    pourquoi: 'Ton cavalier sort. Il ne reste que ton fou à bouger avant de roquer.',
    aussi: { cxd4: 'Tu échanges au centre. Attention ensuite : la case c3 se libère pour leur cavalier.' },
  }),
  s('c3', 6, {
    avant: C3E6, idee: ['cxd4'],
    contexte: 'Leur roi a roqué. C’est le bon moment pour régler le centre.',
    pourquoi: 'Si leur pion reprend, il reste tout seul en d4 : aucun autre pion ne peut le protéger.',
    fleches: ['c6d4', 'd5d4'],
  }),
  s('c3', 7, {
    avant: `${C3E6} cxd4 cxd4`, idee: ['Be7', 'Qd6'],
    contexte: 'Leur pion d4 est seul au centre. Il te manque un coup avant de roquer.',
    pourquoi: 'Ton fou sort, et ton roi peut roquer. Le pion d4 restera ta cible.',
    aussi: { Qd6: 'Ta dame part avant d’être chassée par un cavalier en c3. C’est prudent.' },
    fleches: ['c6d4', 'd5d4'],
  }),
  s('c3', 8, {
    avant: `${C3E6} cxd4 cxd4 Be7 Nc3`, idee: ['Qd8', 'Qd6', 'Qa5'],
    contexte: 'La case c3 est libre maintenant : leur cavalier attaque ta dame.',
    pourquoi: 'Elle rentre à l’abri et vise toujours le pion d4, sur la même colonne.',
    aussi: {
      Qd6: 'Ta dame recule d’une case et vise toujours d4.',
      Qa5: 'Ta dame se met de côté et regarde le cavalier de c3.',
    },
    erreurs: { Qh5: 'Ta dame s’éloigne. Leur cavalier saute en e5 et ouvre la route de leur fou vers elle.' },
    fleches: ['d8d4'],
  }),
  s('c3', 9, {
    avant: `${C3} e5`, idee: ['Nc6', 'Bf5'],
    contexte: 'Leur pion avance en e5 au lieu d’échanger. Que sors-tu ?',
    pourquoi: 'Ton cavalier attaque e5 et surveille d4. Ton fou de c8 sortira juste après.',
    aussi: { Bf5: 'Ton fou sort avant que tu joues e6. C’est la bonne idée.' },
    fleches: ['c6e5'],
  }),
  s('c3', 10, {
    avant: `${C3} e5 Nc6 d4`, idee: ['Bf5', 'cxd4'],
    contexte: 'Leurs pions tiennent le centre. Quelle pièce sort avant e6 ?',
    pourquoi: 'Ton fou est dehors. Tu pourras jouer e6 sans l’enfermer.',
    aussi: { cxd4: 'Tu échanges un pion au centre. Ton fou pourra sortir en f5 juste après.' },
  }),
  s('c3', 11, {
    avant: `${C3E6} Be7 c4`, idee: ['Qd8', 'Qd6', 'Qf5'],
    contexte: 'Leur pion c4 attaque ta dame. Peut-elle prendre en d4 ?',
    pourquoi: 'Non, d4 est trop bien gardé. Ta dame rentre à l’abri, et ton roi peut roquer.',
    aussi: {
      Qd6: 'Ta dame recule d’une case et garde un œil sur d4.',
      Qf5: 'Ta dame reste active. Leur pion c4 ne protège plus d4.',
    },
    erreurs: { Qxd4: 'Leur cavalier prend ta dame. Tu reçois un cavalier et un pion : ce n’est pas assez.' },
  }),
  s('c3', 12, {
    avant: `${C3D4} dxc5`, idee: ['Qxd1+'],
    contexte: 'Ils ont pris ton pion c5, et les deux dames se regardent.',
    pourquoi: 'Leur roi doit reprendre et ne peut plus roquer. Ensuite, e5 ouvrira la route de ton fou vers c5.',
  }),
  // Il joue Cc3
  s('cc3', 1, {
    avant: 'e4 c5 Nc3', idee: ['Nc6', 'e6'],
    contexte: 'Leur cavalier sort en c3, et leur pion d ne bouge pas. Que fais-tu ?',
    pourquoi: 'Ta maison ne change pas : ton cavalier surveille d4 avec ton pion c5.',
    aussi: { e6: 'Tu prépares d5 tout de suite. Ton cavalier ira en c6 ensuite.' },
    fleches: ['c6d4', 'c5d4'],
  }),
  s('cc3', 2, {
    avant: `${CC3} f4`, idee: ['e6', 'g6'],
    contexte: 'Leur pion f avance : ils veulent attaquer sur le côté du roi.',
    pourquoi: 'Quand ils attaquent sur le côté, tu réponds au centre. Ce pion prépare d5.',
    aussi: { g6: 'Ton fou ira en g7, sur la grande diagonale. C’est un autre bon système.' },
    fleches: ['e6d5'],
  }),
  s('cc3', 3, {
    avant: `${CC3} g3`, idee: ['e6', 'Nf6'],
    contexte: 'Leur fou va sortir en g2, sur la grande diagonale. Par quoi commences-tu ?',
    pourquoi: 'Ton pion e6 garde d5 et prépare ta poussée au centre.',
    aussi: { Nf6: 'Ton cavalier surveille d5 lui aussi. Le pion e6 peut venir juste après.' },
    fleches: ['e6d5'],
  }),
  s('cc3', 4, {
    avant: `${CC3} Bc4`, idee: ['e6', 'Nf6'],
    contexte: 'Leur fou vise f7, comme souvent. Tu connais la réponse.',
    pourquoi: 'Ton pion ferme la route du fou et prépare d5.',
    aussi: { Nf6: 'Ton cavalier sort et surveille d5. Le pion e6 fermera la route du fou.' },
    fleches: ['e6d5'],
  }),
  s('cc3', 5, {
    avant: `${CC3} Nf3`, idee: ['e6'],
    contexte: 'Leur deuxième cavalier sort. Ils pourront jouer d4. Continue ta maison.',
    pourquoi: 'Si leur pion va en d4, tu échanges, et tu retrouves ta position de base.',
    fleches: ['c5d4'],
  }),
  s('cc3', 6, {
    avant: `${CC3} f4 e6 Nf3`, idee: ['d5', 'Nf6'],
    contexte: 'Leur pion f4 annonce une attaque du côté du roi. Où réponds-tu ?',
    pourquoi: 'Au centre : ton pion attaque e4, et ton pion e6 le soutient.',
    aussi: { Nf6: 'Ton cavalier sort et soutient d5. Tu pousseras ensuite.' },
    fleches: ['d5e4'],
  }),
  s('cc3', 7, {
    avant: `${CC3} f4 e6 Nf3 d5 exd5`, idee: ['exd5'],
    contexte: 'Ils échangent en d5. Reprends.',
    pourquoi: 'Ton pion reste au centre, et ton fou de c8 a maintenant une sortie.',
    fleches: ['c8g4'],
  }),
  s('cc3', 8, {
    avant: `${CC3} f4 e6 Nf3 d5 exd5 exd5 Bb5`, idee: ['Nf6'],
    contexte: 'Leur fou cloue ton cavalier devant ton roi. Que sors-tu ?',
    pourquoi: 'Ton cavalier protège d5 et te rapproche du roque.',
    fleches: ['f6d5'],
  }),
  s('cc3', 9, {
    avant: `${CC3} f4 e6 Nf3 d5 e5`, idee: ['Nh6', 'Bd7', 'Qb6'],
    contexte: 'Leur pion e5 prend la case f6 à ton cavalier. Par où peut-il sortir ?',
    pourquoi: 'Par le côté : de h6, il ira en f5, d’où il surveille d4.',
    aussi: {
      Bd7: 'Ton fou sort d’une case et libère c8 pour ta tour.',
      Qb6: 'Ta dame vise b2 et surveille d4.',
    },
    fleches: ['h6f5'],
  }),
  s('cc3', 10, {
    avant: `${CC3} g3 e6 Bg2`, idee: ['Nf6'],
    contexte: 'Leur cavalier vise d5, et leur fou attend derrière e4. Que faut-il avant de pousser d5 ?',
    pourquoi: 'Un gardien de plus : ton cavalier de f6 soutient d5. Tu pousseras au prochain coup.',
    erreurs: { d5: 'Trop tôt : ils prennent en d5 deux fois, et tu perds un pion. Sors d’abord ton cavalier en f6.' },
    fleches: ['f6d5'],
  }),
  s('cc3', 11, {
    avant: `${CC3} g3 e6 Bg2 Nf6 d3`, idee: ['d5', 'Be7'],
    contexte: 'Ton pion e6 et ton cavalier de f6 regardent d5. C’est le moment ?',
    pourquoi: 'Oui : tu prends le centre, et ton pion est bien gardé.',
    aussi: { Be7: 'Ton fou sort et prépare le roque. Tu pousseras d5 après.' },
    fleches: ['d5e4'],
  }),
  s('cc3', 12, {
    avant: 'e4 c5 f4', idee: ['e6', 'Nc6'],
    contexte: 'Leur pion f avance dès le deuxième coup. Ton plan ?',
    pourquoi: 'Le même : tu prépares d5 pour répondre au centre.',
    aussi: { Nc6: 'Ton cavalier surveille d4. Le pion e6 viendra ensuite, puis d5.' },
    fleches: ['e6d5'],
  }),
  // Il offre un pion
  s('morra', 1, {
    avant: `${D4} c3`, idee: ['dxc3'],
    contexte: 'Leur pion c3 attaque ton pion d4. C’est le gambit Morra. Que fais-tu ?',
    pourquoi: 'Tu prends : tu as un pion de plus. En échange, leurs pièces sortiront plus vite.',
  }),
  s('morra', 2, {
    avant: `${PION} Nxc3`, idee: ['Nc6', 'e6', 'd6'],
    contexte: 'Tu as un pion de plus, mais aucune pièce dehors. Par quoi commences-tu ?',
    pourquoi: 'Ton cavalier va à sa place habituelle et surveille e5 et d4.',
    aussi: {
      e6: 'Tu fermes d’avance la route de leur fou vers f7.',
      d6: 'Ton pion surveille e5. Ensuite, sors tes pièces.',
    },
    fleches: ['c6e5', 'c6d4'],
  }),
  s('morra', 3, {
    avant: `${PION} Bc4`, idee: ['cxb2'],
    contexte: 'Ils n’ont pas repris en c3. Ton pion peut-il encore manger ?',
    pourquoi: 'Oui : leur fou va reprendre en b2, et tu auras deux pions de plus.',
    fleches: ['b2a1', 'b2c1'],
  }),
  s('morra', 4, {
    avant: `${PION} Bc4 cxb2 Bxb2`, idee: ['e6', 'Nc6', 'd6'],
    contexte: 'Tu as deux pions de plus. Leurs deux fous visent ton côté roi. Sois prudent.',
    pourquoi: 'Tu fermes la route du fou de c4. Maintenant, sors tes pièces et mets ton roi à l’abri.',
    aussi: {
      Nc6: 'Ton cavalier sort. Le pion e6 fermera ensuite la route du fou de c4.',
      d6: 'Ton pion surveille e5. Le pion e6 viendra ensuite.',
    },
  }),
  s('morra', 5, {
    avant: `${PION} Nxc3 Nc6 Nf3`, idee: ['e6', 'd6', 'a6'],
    contexte: 'Leur fou veut aller en c4 et viser f7. Que joues-tu ?',
    pourquoi: 'Ton pion ferme cette route d’avance, et ton fou de f8 pourra sortir.',
    aussi: {
      d6: 'Ton pion surveille e5. Le pion e6 viendra ensuite.',
      a6: 'Tu interdis b5 à leurs pièces. Le pion e6 viendra ensuite.',
    },
  }),
  s('morra', 6, {
    avant: `${PION} Nxc3 Nc6 Nf3 e6 Bc4`, idee: ['Nf6', 'a6', 'd6'],
    contexte: 'Leur fou est en c4, mais ton pion e6 l’arrête. Sors une pièce.',
    pourquoi: 'Ton cavalier attaque e4. De là, il pourra sauter en g4, vers leur roi.',
    aussi: {
      a6: 'Tu interdis b5 à leur cavalier, et tu prépares b5 contre leur fou.',
      d6: 'Ton pion surveille e5. Ton cavalier sortira ensuite plus tranquille.',
    },
    fleches: ['f6e4', 'f6g4'],
  }),
  s('morra', 7, {
    avant: `${MORRA} e5`, idee: ['Ng4'],
    contexte: 'Leur pion attaque ton cavalier. Où va-t-il ?',
    pourquoi: 'Il saute en g4 et attaque e5, avec ton autre cavalier.',
    erreurs: { Nd5: 'Leur cavalier prend, tu reprends, et leur dame prend ton pion d5. Ton pion de plus est perdu.' },
    fleches: ['g4e5', 'c6e5'],
  }),
  s('morra', 8, {
    avant: `${MORRA} O-O`, idee: ['d6', 'Nxe4'],
    contexte: 'Leur roi a roqué, et leur pion menace d’avancer en e5. Empêche-le.',
    pourquoi: 'Ton pion et ton cavalier de c6 gardent e5. Ton cavalier de f6 reste tranquille.',
    aussi: { Nxe4: 'Bien vu : leur cavalier reprend, puis ton pion d5 attaque ce cavalier et leur fou.' },
    fleches: ['d6e5', 'c6e5'],
  }),
  s('morra', 9, {
    avant: `${MORRA} Bg5`, idee: ['h6', 'd6'],
    contexte: 'Leur fou cloue ton cavalier devant ta dame. Demande-lui ce qu’il veut.',
    pourquoi: 'Ton pion attaque le fou : il doit partir, ou s’échanger contre ton cavalier.',
    aussi: { d6: 'Tu empêches e5, qui attaquerait ton cavalier cloué.' },
    fleches: ['h6g5'],
  }),
  s('morra', 10, {
    avant: `${PION} Nxc3 Nc6 Nf3 e6 Bf4`, idee: ['a6', 'Bb4'],
    contexte: 'Leur fou regarde d6 et c7. Leur cavalier rêve d’aller en b5. Que joues-tu ?',
    pourquoi: 'Le cavalier ne peut plus aller en b5 pour aider le fou.',
    aussi: { Bb4: 'Ton fou cloue le cavalier devant leur roi : il ne peut plus sauter en b5.' },
    fleches: ['a6b5'],
  }),
];
