import type { Situation } from '../types.ts';

const D5 = 'e4 e6 d4 d5';
const E5 = `${D5} e5 c5`;
const CHAINE = `${E5} c3 Nc6 Nf3`;
const TROIS = `${CHAINE} Qb6 Be2 cxd4 cxd4`;
const FOU = `${E5} c3 Qb6 Nf3`;
const PRISE = `${CHAINE} Qb6 Bd3 cxd4 cxd4`;
const D4 = `${PRISE} Bd7 O-O Nxd4 Nxd4`;
const G2 = `${D4} Qxd4 g3 Qxe5`;
const ECHANGE = `${D5} exd5 exd5`;
const CC3 = `${D5} Nc3 dxe4 Nxe4 Bd7`;
const SORTI = `${CC3} Nf3 Bc6 Bd3 Nd7 O-O Ngf6`;
const CD2 = `${D5} Nd2 c5`;
const CLOU = `${CD2} exd5 exd5 Ngf3 Nc6 Bb5`;
const FD3 = `${D5} Bd3 dxe4 Bxe4 Nf6`;
const RECUL = `${FD3} Bd3 c5`;
const CF3 = 'e4 e6 Nf3 d5';

const s = (station: string, n: number, x: Omit<Situation, 'id' | 'station'>): Situation => ({ id: `french-${station}-${String(n).padStart(2, '0')}`, station, ...x });

export const SITUATIONS: Situation[] = [
  // Les premiers coups
  s('bases', 1, {
    avant: 'e4', idee: ['e6'],
    contexte: 'Les Blancs jouent e4. Quel est ton premier coup dans la French ?',
    pourquoi: 'Ce petit pion prépare d5. Le prix : ton fou de c8 reste derrière lui pour l’instant.',
    fleches: ['e6d5'],
  }),
  s('bases', 2, {
    avant: 'e4 e6 d4', idee: ['d5'],
    contexte: 'Les Blancs ont deux pions au centre. Réponds-leur.',
    pourquoi: 'Ton pion attaque e4. S’ils prennent, ton pion e6 reprend.',
    fleches: ['d5e4'],
  }),
  s('bases', 3, {
    avant: `${D5} e5`, idee: ['c5'],
    contexte: 'Leur pion avance en e5. Il est protégé par d4. Où frappes-tu ?',
    pourquoi: 'Tu attaques d4, la base de leur chaîne de pions. Si d4 tombe, e5 devient faible.',
    fleches: ['c5d4'],
  }),
  s('bases', 4, {
    avant: `${E5} c3`, idee: ['Nc6', 'Qb6'],
    contexte: 'Leur pion c3 protège d4. Ajoute un attaquant.',
    pourquoi: 'Ton cavalier vise d4, avec ton pion c5.',
    aussi: { Qb6: 'Ta dame vise b2 et soutient l’attaque sur d4. Elle prépare aussi la sortie de ton fou.' },
    fleches: ['c6d4', 'c5d4'],
  }),
  s('bases', 5, {
    avant: `${E5} dxc5`, idee: ['Bxc5', 'Nc6'],
    contexte: 'Ils prennent ton pion c5, et leur pion d4 n’est plus là.',
    pourquoi: 'Tu reprends en sortant une pièce. Ton fou vise f2, près de leur roi.',
    aussi: { Nc6: 'Ton cavalier attaque e5, qui a perdu son gardien. Ton fou reprendra en c5 ensuite.' },
    fleches: ['c5f2'],
  }),
  s('bases', 6, {
    avant: `${E5} f4`, idee: ['Nc6', 'Qb6', 'Nh6'],
    contexte: 'Leur pion f protège e5. Ta cible change-t-elle ?',
    pourquoi: 'Non : c’est toujours d4. Ton cavalier ajoute un attaquant.',
    aussi: {
      Qb6: 'Ta dame vise b2 et prépare la pression sur d4. Ton cavalier viendra ensuite.',
      Nh6: 'Ton cavalier ira en f5, d’où il visera d4.',
    },
    fleches: ['c6d4', 'c5d4'],
  }),
  s('bases', 7, {
    avant: `${E5} Bb5+`, idee: ['Bd7', 'Nc6'],
    contexte: 'Leur fou te met en échec. Quelle pièce serait contente d’être échangée ?',
    pourquoi: 'Ton fou de c8 ! Il était enfermé, et ils t’offrent de l’échanger.',
    aussi: { Nc6: 'Ton cavalier bloque l’échec et vise d4. C’est bon aussi.' },
    fleches: ['d7b5'],
  }),
  s('bases', 8, {
    avant: 'e4 e6 Bc4', idee: ['d5', 'Nc6'],
    contexte: 'Leur fou sort en c4. Ton coup préféré est-il encore meilleur ?',
    pourquoi: 'Oui : ton pion attaque leur pion et leur fou en même temps.',
    aussi: { Nc6: 'Ton cavalier sort d’abord. Le pion d5 viendra juste après.' },
    fleches: ['d5c4', 'd5e4'],
  }),
  // Tout sur d4
  s('bases', 9, {
    avant: CHAINE, idee: ['Qb6', 'Bd7'],
    contexte: 'Leur cavalier protège d4 lui aussi. Amène une pièce de plus.',
    pourquoi: 'Ta dame vise b2 tout de suite, et d4 dès que la diagonale s’ouvre.',
    aussi: { Bd7: 'Ton fou sort d’une case. Ta dame ira en b6 au prochain coup.' },
    fleches: ['b6b2'],
  }),
  s('bases', 10, {
    avant: `${CHAINE} Qb6 Be2`, idee: ['cxd4'],
    contexte: 'Ta dame est derrière ton pion c5. Comment lui ouvrir la route ?',
    pourquoi: 'Tu échanges en d4 : ta dame et ton cavalier visent maintenant le pion qui reprendra.',
  }),
  s('bases', 11, {
    avant: TROIS, idee: ['Nge7', 'Nh6'],
    contexte: 'Dame et cavalier visent d4. Par où ton autre cavalier peut-il aider ?',
    pourquoi: 'Il passe par e7 pour aller en f5. De là, il visera d4 lui aussi.',
    aussi: { Nh6: 'Il passe par h6 pour aller en f5. S’ils prennent en h6, ta dame peut prendre en b2.' },
    fleches: ['e7f5'],
  }),
  s('bases', 12, {
    avant: `${TROIS} Nge7 O-O`, idee: ['Nf5'],
    contexte: 'Ils ont roqué sans penser à d4. Compte les attaquants et les gardiens.',
    pourquoi: 'Trois attaquants contre deux gardiens, la dame et le cavalier : d4 va tomber.',
    fleches: ['f5d4', 'c6d4', 'b6d4'],
  }),
  s('bases', 13, {
    avant: `${TROIS} Nge7 O-O Nf5 Nc3`, idee: ['Nfxd4'],
    contexte: 'Leur cavalier c3 ne protège pas d4. Prends ce pion, mais avec quel cavalier ?',
    pourquoi: 'Celui de f5 : ton cavalier de c6 et ta dame restent derrière pour reprendre.',
    fleches: ['c6d4', 'b6d4'],
  }),
  s('bases', 14, {
    avant: `${TROIS} Nge7 Nc3`, idee: ['Nf5'],
    contexte: 'Leur cavalier sort en c3. Il protège quoi, au juste ? Pas d4 !',
    pourquoi: 'Ton cavalier devient le troisième attaquant de d4.',
    fleches: ['f5d4', 'c6d4', 'b6d4'],
  }),
  s('bases', 15, {
    avant: `${CHAINE} Qb6 a3`, idee: ['Nh6', 'Nge7'],
    contexte: 'Leur pion a3 prépare b4. Continue d’amener du monde contre d4.',
    pourquoi: 'Ton cavalier va vers f5, où il visera d4.',
    aussi: { Nge7: 'Ton cavalier passe par e7. Il ira ensuite en f5 viser d4.' },
    fleches: ['h6f5'],
  }),
  s('bases', 16, {
    avant: `${CHAINE} Qb6 dxc5`, idee: ['Bxc5'],
    contexte: 'Ils prennent en c5. Avec quoi reprends-tu ?',
    pourquoi: 'Ton fou sort, et il vise f2 avec ta dame placée derrière lui.',
    erreurs: { Qxc5: 'Ta dame reprend, mais ton fou reste chez lui. Ils gagneront du temps en la chassant.' },
    fleches: ['c5f2'],
  }),
  // Le fou enfermé
  s('bases', 17, {
    avant: FOU, idee: ['Bd7', 'Nc6'],
    contexte: 'Ton fou de c8 est enfermé par e6. Ton cavalier est encore en b8. Une idée ?',
    pourquoi: 'De d7, ton fou ira en b5 pour s’échanger. Ta dame garde déjà cette case.',
    aussi: { Nc6: 'Ton cavalier vise d4 : c’est l’autre plan. Ton fou, lui, devra attendre.' },
    fleches: ['d7b5'],
  }),
  s('bases', 18, {
    avant: `${FOU} Bd7 Be2`, idee: ['Bb5'],
    contexte: 'La route de ton fou est libre. Où va-t-il ?',
    pourquoi: 'Il propose un échange. Ton fou était gêné par tes pions, le leur ne l’est pas.',
    fleches: ['b5e2'],
  }),
  s('bases', 19, {
    avant: `${FOU} Bd7 Be2 Bb5 O-O`, idee: ['Bxe2'],
    contexte: 'Ils ont roqué, et les deux fous se regardent.',
    pourquoi: 'Ton fou enfermé s’échange contre un bon fou. C’est une petite victoire pour toi.',
  }),
  s('bases', 20, {
    avant: `${FOU} Bd7 Be2 Bb5 Bxb5+`, idee: ['Qxb5'],
    contexte: 'Ce sont eux qui échangent, avec échec.',
    pourquoi: 'Ta dame reprend. Et de b5, elle surveille f1 : leur roi ne peut pas roquer pour l’instant.',
  }),
  s('bases', 21, {
    avant: `${E5} Qg4`, idee: ['Nc6', 'cxd4'],
    contexte: 'Leur dame sort tôt et regarde g7. Ne panique pas : frappe d4.',
    pourquoi: 'Ton fou garde g7. Toi, tu attaques d4 et e5 avec ton cavalier.',
    aussi: { cxd4: 'Tu prends un pion au centre. Si leur dame le reprend, ton cavalier la chassera depuis c6.' },
    fleches: ['c6d4', 'c6e5'],
  }),
  // L'attaque
  s('attaque', 1, {
    avant: `${CHAINE} Qb6 Bd3`, idee: ['cxd4', 'Bd7'],
    contexte: 'Leur fou se place en d3, devant leur dame. Que devient leur pion d4 ?',
    pourquoi: 'Leur dame ne le garde plus. Tu échanges en d4 pour ouvrir la route à ta dame.',
    aussi: { Bd7: 'Tu empêches d’avance un échec en b5. Tu prendras en d4 ensuite.' },
  }),
  s('attaque', 2, {
    avant: PRISE, idee: ['Bd7'],
    contexte: 'Attention, piège. Le pion d4 a l’air gratuit. L’est-il déjà ?',
    pourquoi: 'Pas encore ! Ton fou bouche d’abord la diagonale de b5 à ton roi. Maintenant, d4 est menacé.',
    erreurs: { Nxd4: 'Leur cavalier reprend. Si ta dame le prend, leur fou donne échec en b5 et tu perds ta dame.' },
    fleches: ['c6d4', 'b6d4'],
  }),
  s('attaque', 3, {
    avant: `${PRISE} Bd7 O-O`, idee: ['Nxd4'],
    contexte: 'Ton fou est en d7, leur roi a roqué. Le pion d4 est-il à toi ?',
    pourquoi: 'Oui : s’ils reprennent, ta dame reprend, et l’échec en b5 n’existe plus.',
    fleches: ['b6d4'],
  }),
  s('attaque', 4, {
    avant: D4, idee: ['Qxd4'],
    contexte: 'Leur cavalier a repris en d4.',
    pourquoi: 'Ta dame reprend : tu as un pion de plus. Et le pion e5 a perdu son gardien.',
    fleches: ['d4e5'],
  }),
  s('attaque', 5, {
    avant: `${D4} Qxd4 g3`, idee: ['Qxe5', 'Ne7'],
    contexte: 'Leur pion g3 empêche ta dame d’aller en h4. Mais qui garde e5 ?',
    pourquoi: 'Personne. La base d4 est tombée, alors e5 tombe aussi.',
    aussi: { Ne7: 'Tu sors ton cavalier d’abord. C’est très bon aussi, et e5 reste une cible.' },
  }),
  s('attaque', 6, {
    avant: `${D4} Qxd4 Nc3`, idee: ['a6'],
    contexte: 'Leur cavalier veut aller en b5 attaquer ta dame. Que fais-tu ?',
    pourquoi: 'Ton petit pion interdit b5. Tu gardes ton pion de plus, tranquillement.',
    erreurs: { Qxe5: 'Leur tour arrive en e1 et attaque ta dame. Ton roi est encore au centre : c’est risqué.' },
    fleches: ['a6b5'],
  }),
  s('attaque', 7, {
    avant: `${G2} Nc3`, idee: ['d4'],
    contexte: 'Tu as deux pions de plus. Ton pion d5 bouche la diagonale de ton fou.',
    pourquoi: 'Ton pion chasse le cavalier et ouvre la diagonale : de c6, ton fou visera g2.',
    fleches: ['d4c3', 'd7c6'],
  }),
  s('attaque', 8, {
    avant: `${G2} Nc3 d4 Ne2`, idee: ['Bc6', 'Nf6'],
    contexte: 'La grande diagonale est ouverte. Quelle pièce attendait ce moment ?',
    pourquoi: 'Ton fou enfermé ! De c6, il vise g2, juste à côté de leur roi.',
    aussi: { Nf6: 'Ton cavalier sort et prépare ton roque. Ton fou ira en c6 ensuite.' },
    fleches: ['c6g2'],
  }),
  s('attaque', 9, {
    avant: `${G2} Nc3 d4 Ne4`, idee: ['Bc6', 'Be7'],
    contexte: 'Cette fois, leur cavalier va au centre, en e4. Où va ton fou ?',
    pourquoi: 'En c6 : il attaque le cavalier, avec ta dame.',
    aussi: { Be7: 'Ton autre fou sort et prépare le roque. Ton fou de d7 ira en c6 ensuite.' },
    fleches: ['c6e4', 'e5e4'],
  }),
  s('attaque', 10, {
    avant: `${G2} Nc3 d4 Ne2 Bc6 Bf4`, idee: ['Qd5'],
    contexte: 'Leur fou attaque ta dame. Trouve une case où elle menace quelque chose.',
    pourquoi: 'Ta dame et ton fou sont sur la même diagonale. Ils menacent mat en g2.',
    erreurs: { Qh5: 'Leur cavalier prend ton pion en d4, et leur dame attaque la tienne.' },
    fleches: ['d5g2', 'c6d5'],
  }),
  s('attaque', 11, {
    avant: `${G2} Nc3 d4 Ne2 Bc6 Bf4 Qd5 Rc1`, idee: ['Qg2#'],
    contexte: 'Leur tour a bougé, mais personne ne garde g2, sauf leur roi. Mat en un coup.',
    pourquoi: 'Échec et mat. Ton fou de c6 protège ta dame : leur roi ne peut pas la prendre.',
    fleches: ['c6g2'],
  }),
  s('attaque', 12, {
    avant: `${G2} Re1`, idee: ['Qf6'],
    contexte: 'Leur tour attaque ta dame. Où est-elle en sécurité ?',
    pourquoi: 'En f6, elle est à l’abri et regarde f2. En d6 ou en c7, leur fou l’attaquerait depuis f4.',
    fleches: ['f6f2'],
  }),
  // Il échange en d5
  s('exd5', 1, {
    avant: `${D5} exd5`, idee: ['exd5'],
    contexte: 'Les Blancs échangent en d5. Avec quoi reprends-tu ?',
    pourquoi: 'Ton pion reprend, et ton fou de c8 est libéré : e6 ne le gêne plus.',
    erreurs: { Qxd5: 'Leur cavalier ira en c3 et chassera ta dame. Avec le pion, ton fou est libre.' },
    fleches: ['c8g4'],
  }),
  s('exd5', 2, {
    avant: `${ECHANGE} Nf3`, idee: ['Nf6', 'Bd6'],
    contexte: 'La position est la même des deux côtés. Sors une pièce.',
    pourquoi: 'Ton cavalier sort, surveille e4 et te rapproche du roque.',
    aussi: { Bd6: 'Ton fou sort sur une belle diagonale. Ton cavalier ira en f6 ensuite.' },
    fleches: ['f6e4'],
  }),
  s('exd5', 3, {
    avant: `${ECHANGE} Bd3`, idee: ['Bd6', 'Nf6', 'Nc6'],
    contexte: 'Leur fou sort en d3. Et le tien ?',
    pourquoi: 'Ton fou prend la même belle case et vise h2.',
    aussi: {
      Nf6: 'Ton cavalier sort et surveille e4. Ton fou ira en d6 ensuite.',
      Nc6: 'Ton cavalier sort et attaque d4.',
    },
    fleches: ['d6h2'],
  }),
  s('exd5', 4, {
    avant: `${ECHANGE} Nf3 Nf6 Bd3`, idee: ['Bd6', 'Be7'],
    contexte: 'Il reste une pièce à bouger avant ton roque.',
    pourquoi: 'Ton fou sort, et ton roi peut roquer au prochain coup.',
    aussi: { Be7: 'Ton fou reste près de ton roi, et tu peux roquer.' },
  }),
  s('exd5', 5, {
    avant: `${ECHANGE} Nf3 Nf6 Bd3 Bd6 O-O`, idee: ['O-O'],
    contexte: 'La colonne e est ouverte, et ton roi est dessus.',
    pourquoi: 'Ton roi quitte la colonne ouverte, et ta tour pourra s’y placer.',
    erreurs: { Nc6: 'Leur tour donne échec en e1. Tu dois bloquer au lieu de roquer.' },
  }),
  s('exd5', 6, {
    avant: `${ECHANGE} Nf3 Nf6 Bd3 Bd6 O-O O-O Bg5`, idee: ['Bg4', 'h6'],
    contexte: 'Leur fou cloue ton cavalier devant ta dame. Peux-tu faire pareil ?',
    pourquoi: 'Oui : ton fou de c8 est libre. Il cloue leur cavalier devant leur dame.',
    aussi: { h6: 'Tu demandes au fou ce qu’il veut : partir, ou s’échanger.' },
    fleches: ['g4d1'],
  }),
  s('exd5', 7, {
    avant: `${ECHANGE} Nf3 Nf6 Bg5`, idee: ['Be7', 'h6', 'Bd6'],
    contexte: 'Leur fou cloue ton cavalier. Comment le libérer ?',
    pourquoi: 'Ton fou se met entre ton cavalier et ta dame. Et tu peux roquer.',
    aussi: {
      h6: 'Tu attaques le fou : il doit partir ou s’échanger.',
      Bd6: 'Ton fou sort, et tu peux roquer. Le clouage ne te fait pas mal ici.',
    },
  }),
  s('exd5', 8, {
    avant: `${ECHANGE} Bf4`, idee: ['Bd6', 'Nf6', 'Nc6'],
    contexte: 'Leur fou regarde c7. Comment lui répondre simplement ?',
    pourquoi: 'Ton fou se place en face et propose l’échange.',
    aussi: {
      Nf6: 'Ton cavalier sort et te rapproche du roque.',
      Nc6: 'Ton cavalier sort et attaque d4.',
    },
    fleches: ['d6f4'],
  }),
  s('exd5', 9, {
    avant: `${ECHANGE} c4`, idee: ['Nf6', 'Bb4+'],
    contexte: 'Leur pion c4 attaque ton pion d5.',
    pourquoi: 'Ton cavalier sort et protège d5 en même temps.',
    aussi: { 'Bb4+': 'Tu sors ton fou avec échec. Ton cavalier protégera d5 ensuite.' },
    fleches: ['f6d5'],
  }),
  s('exd5', 10, {
    avant: `${ECHANGE} Nc3`, idee: ['Nf6', 'Be7'],
    contexte: 'Leur cavalier attaque ton pion d5.',
    pourquoi: 'Ta dame le garde déjà. Ton cavalier ajoute un gardien et prépare le roque.',
    aussi: { Be7: 'Ton fou sort. Ta dame garde toujours d5, et ton cavalier viendra en f6.' },
    fleches: ['f6d5'],
  }),
  s('exd5', 11, {
    avant: `${ECHANGE} Qe2+`, idee: ['Be7', 'Be6'],
    contexte: 'Leur dame donne échec sur la colonne ouverte.',
    pourquoi: 'Ton fou bloque en sortant. Leur dame, elle, enferme leur fou de f1.',
    aussi: { Be6: 'Ton fou de c8 bloque l’échec : il est vraiment libre, cette fois.' },
  }),
  s('exd5', 12, {
    avant: `${ECHANGE} Bd3 Bd6 Qh5`, idee: ['Nf6', 'Nc6'],
    contexte: 'Leur dame sort très tôt. Comment en profiter ?',
    pourquoi: 'Ton cavalier sort en l’attaquant : elle doit bouger encore.',
    aussi: { Nc6: 'Ton cavalier attaque d4. L’autre chassera leur dame depuis f6.' },
    fleches: ['f6h5'],
  }),
  // Il joue Cc3
  s('cc3', 1, {
    avant: `${D5} Nc3`, idee: ['dxe4', 'Nf6'],
    contexte: 'Leur cavalier protège e4. Quel est le plan simple pour libérer ton fou ?',
    pourquoi: 'Tu échanges en e4. La case d5 se vide, et ton fou pourra viser le centre depuis c6.',
    aussi: { Nf6: 'Ton cavalier attaque e4. C’est bon, mais plus compliqué : ton fou reste enfermé.' },
  }),
  s('cc3', 2, {
    avant: `${D5} Nc3 dxe4 Nxe4`, idee: ['Bd7', 'Nd7'],
    contexte: 'Leur cavalier est en e4. Ton fou veut sortir malgré le pion e6.',
    pourquoi: 'Il passe par d7 pour aller en c6, sur la grande diagonale.',
    aussi: { Nd7: 'Ton cavalier prépare l’autre en f6. C’est très solide, mais ton fou attendra.' },
    fleches: ['d7c6'],
  }),
  s('cc3', 3, {
    avant: `${CC3} Nf3`, idee: ['Bc6'],
    contexte: 'Ton fou est en d7. Encore un pas.',
    pourquoi: 'Le voilà dehors : il vise le cavalier e4, et la diagonale jusqu’à g2.',
    erreurs: { Nf6: 'Leur cavalier prend le tien, et leur fou ira ensuite en g5 gêner ta dame.' },
    fleches: ['c6e4'],
  }),
  s('cc3', 4, {
    avant: `${CC3} Nf3 Bc6 Bd3`, idee: ['Nd7', 'Bxe4'],
    contexte: 'Leur fou protège e4. Prépare la sortie de ton cavalier de g8.',
    pourquoi: 'En d7, ton cavalier soutient f6. L’autre pourra s’y installer.',
    aussi: { Bxe4: 'Ton fou s’échange contre le cavalier. Ta position reste solide.' },
    fleches: ['d7f6'],
  }),
  s('cc3', 5, {
    avant: `${CC3} Nf3 Bc6 Bd3 Nd7 O-O`, idee: ['Ngf6'],
    contexte: 'Leur roi a roqué. Tout est prêt pour ton dernier cavalier.',
    pourquoi: 'Il attaque le cavalier e4, avec ton fou de c6.',
    fleches: ['f6e4', 'c6e4'],
  }),
  s('cc3', 6, {
    avant: `${SORTI} Nxf6+`, idee: ['Qxf6'],
    contexte: 'Ils échangent en f6, avec échec. Avec quoi reprends-tu ?',
    pourquoi: 'Ta dame sort. Avec ton fou de c6, elle met deux attaquants sur leur cavalier f3.',
    erreurs: { gxf6: 'Tes pions du côté du roi sont abîmés, et ton roi n’y sera plus à l’abri.' },
    fleches: ['f6f3', 'c6f3'],
  }),
  s('cc3', 7, {
    avant: `${SORTI} Ng3`, idee: ['Be7', 'Bxf3', 'Bd6'],
    contexte: 'Leur cavalier recule. Il te reste un fou à sortir.',
    pourquoi: 'Ton dernier fou sort, et ton roi peut roquer.',
    aussi: {
      Bxf3: 'Tu échanges ton fou contre leur cavalier f3. Ensuite, c6 rendra ta position très solide.',
      Bd6: 'Ton fou sort et vise leur cavalier g3. Tu peux roquer.',
    },
  }),
  s('cc3', 8, {
    avant: `${CC3} Nf3 Bc6 Ne5`, idee: ['Bxe4'],
    contexte: 'Leur cavalier de f3 saute en e5. Qui protège encore celui de e4 ?',
    pourquoi: 'Personne ! Ton fou prend un cavalier gratuit.',
  }),
  s('cc3', 9, {
    avant: `${CC3} Bc4`, idee: ['Bc6', 'Nf6'],
    contexte: 'Leur fou va en c4 et ne protège pas le cavalier e4.',
    pourquoi: 'Ton fou sort en attaquant le cavalier : il doit être protégé ou partir.',
    aussi: { Nf6: 'Ton cavalier attaque e4. Ton fou ira en c6 ensuite.' },
    fleches: ['c6e4'],
  }),
  s('cc3', 10, {
    avant: `${CC3} Nf3 Bc6 Nc3`, idee: ['Nf6', 'Be7'],
    contexte: 'Leur cavalier recule en c3. Sors tes pièces.',
    pourquoi: 'Ton cavalier sort et surveille e4 et d5.',
    aussi: { Be7: 'Ton fou sort. Ton cavalier ira en f6, puis tu roqueras.' },
    fleches: ['f6e4', 'f6d5'],
  }),
  s('cc3', 11, {
    avant: `${CC3} Nf3 Bc6 Bd3 Nd7 Qe2`, idee: ['Ngf6'],
    contexte: 'Leur dame soutient le cavalier e4. Continue ton plan.',
    pourquoi: 'Ton cavalier attaque e4. S’ils échangent en f6, ta dame reprendra.',
    fleches: ['f6e4', 'c6e4'],
  }),
  // Il joue Cd2
  s('cd2', 1, {
    avant: `${D5} Nd2`, idee: ['c5'],
    contexte: 'Leur cavalier va en d2, juste devant leur dame. Qu’est-ce qui n’est plus gardé ?',
    pourquoi: 'Leur pion d4 : la dame ne le voit plus. Tu l’attaques tout de suite.',
    fleches: ['c5d4'],
  }),
  s('cd2', 2, {
    avant: `${CD2} exd5`, idee: ['exd5', 'Qxd5'],
    contexte: 'Ils échangent en d5. Quelle prise libère ton fou de c8 ?',
    pourquoi: 'Celle du pion : e6 disparaît, et ton fou a la route libre.',
    aussi: { Qxd5: 'Ta dame vise d4. C’est bon aussi, mais leurs pièces vont la chasser.' },
    fleches: ['c8g4'],
  }),
  s('cd2', 3, {
    avant: `${CD2} exd5 exd5 Ngf3`, idee: ['Nc6', 'Nf6'],
    contexte: 'Leur cavalier protège d4. Ajoute un attaquant.',
    pourquoi: 'Ton cavalier sort et vise d4, avec ton pion c5.',
    aussi: { Nf6: 'Ton cavalier sort et protège d5. L’autre visera d4 ensuite.' },
    fleches: ['c6d4', 'c5d4'],
  }),
  s('cd2', 4, {
    avant: CLOU, idee: ['Bd6', 'cxd4'],
    contexte: 'Leur fou cloue ton cavalier devant ton roi. Continue de sortir.',
    pourquoi: 'Ton fou sort et garde c5. Il ne manque que ton cavalier pour roquer.',
    aussi: { cxd4: 'Tu échanges au centre. Leur cavalier va reprendre, et tu sortiras tes pièces.' },
    fleches: ['d6c5'],
  }),
  s('cd2', 5, {
    avant: `${CLOU} Bd6 O-O`, idee: ['Ne7', 'cxd4'],
    contexte: 'La colonne e est ouverte, et ton roi est encore dessus. Vite, une pièce.',
    pourquoi: 'Ton cavalier ferme la colonne e et soutient c6. Tu peux roquer.',
    aussi: { cxd4: 'Tu règles d’abord le centre. Ton cavalier ira en e7 ensuite.' },
    erreurs: { Nf6: 'Leur tour donne échec en e1. En e7, ton cavalier aurait fermé la colonne.' },
    fleches: ['e7c6'],
  }),
  s('cd2', 6, {
    avant: `${CLOU} Bd6 dxc5`, idee: ['Bxc5'],
    contexte: 'Ils prennent en c5.',
    pourquoi: 'Ton fou reprend et vise f2. Il te reste un pion au centre, en d5.',
    fleches: ['c5f2'],
  }),
  s('cd2', 7, {
    avant: `${CLOU} Bd6 dxc5 Bxc5 Nb3`, idee: ['Bd6', 'Ne7'],
    contexte: 'Leur cavalier attaque ton fou.',
    pourquoi: 'Ton fou recule sur une bonne case. Il vise h2, à côté de la case où leur roi va roquer.',
    aussi: { Ne7: 'Tu prépares ton roque. S’ils prennent ton fou, ta dame donne échec en a5 et regagne une pièce.' },
    fleches: ['d6h2'],
  }),
  s('cd2', 8, {
    avant: `${CD2} exd5 exd5 Bb5+`, idee: ['Bd7', 'Nc6'],
    contexte: 'Échec tout de suite. Quelle pièce bloque ?',
    pourquoi: 'Ton fou de c8 est libre : il bloque et propose l’échange.',
    aussi: { Nc6: 'Ton cavalier bloque en sortant et vise d4.' },
    fleches: ['d7b5'],
  }),
  s('cd2', 9, {
    avant: `${CD2} c3`, idee: ['Nc6', 'cxd4'],
    contexte: 'Leur pion c3 soutient d4. Ajoute un attaquant.',
    pourquoi: 'Ton cavalier vise d4, avec ton pion c5.',
    aussi: { cxd4: 'Tu échanges en d4. Leur pion reprend et reste une cible pour tes pièces.' },
    fleches: ['c6d4', 'c5d4'],
  }),
  s('cd2', 10, {
    avant: `${CD2} dxc5`, idee: ['Bxc5'],
    contexte: 'Ils prennent ton pion c5 tout de suite.',
    pourquoi: 'Ton fou reprend et sort d’un seul coup. Il vise f2.',
    fleches: ['c5f2'],
  }),
  s('cd2', 11, {
    avant: `${CD2} e5`, idee: ['Nc6'],
    contexte: 'Leur pion avance en e5, mais leur cavalier de d2 gêne leur dame.',
    pourquoi: 'Ton cavalier attaque d4 et e5. Leur dame ne peut pas aider d4.',
    fleches: ['c6d4', 'c6e5'],
  }),
  s('cd2', 12, {
    avant: `${CD2} Ngf3`, idee: ['cxd4', 'Nc6'],
    contexte: 'Leur cavalier de f3 protège d4. Que peux-tu faire au centre ?',
    pourquoi: 'Tu échanges ton pion du côté contre un pion du centre.',
    aussi: { Nc6: 'Ton cavalier ajoute un attaquant sur d4. Tu échangeras plus tard.' },
  }),
  // Il joue Fd3
  s('fd3', 1, {
    avant: `${D5} Bd3`, idee: ['dxe4', 'c5'],
    contexte: 'Leur fou protège e4. Comment en profiter ?',
    pourquoi: 'Leur fou doit reprendre en e4. Là, ton cavalier de g8 pourra l’attaquer.',
    aussi: { c5: 'Tu frappes d4 tout de suite. C’est bon, mais prendre en e4 gagne du temps.' },
  }),
  s('fd3', 2, {
    avant: `${D5} Bd3 dxe4 Bxe4`, idee: ['Nf6', 'c5'],
    contexte: 'Leur fou est en e4. Sors une pièce en gagnant un coup.',
    pourquoi: 'Ton cavalier sort en attaquant le fou, qui a déjà bougé deux fois.',
    aussi: { c5: 'Tu frappes d4 tout de suite. Ton cavalier chassera le fou ensuite.' },
    fleches: ['f6e4'],
  }),
  s('fd3', 3, {
    avant: `${FD3} Bd3`, idee: ['c5', 'Be7'],
    contexte: 'Leur fou est rentré en d3. À toi de frapper.',
    pourquoi: 'Tu attaques d4. Leur fou en d3 empêche leur dame de le garder.',
    aussi: { Be7: 'Ton fou sort et prépare le roque. Le pion c5 viendra ensuite.' },
    fleches: ['c5d4'],
  }),
  s('fd3', 4, {
    avant: `${FD3} Bf3`, idee: ['c5', 'Be7'],
    contexte: 'Leur fou va en f3 et vise b7. Ton plan ?',
    pourquoi: 'Le même : tu attaques d4 sans attendre.',
    aussi: { Be7: 'Ton fou sort et prépare le roque. Tu joueras c5 juste après.' },
    fleches: ['c5d4'],
  }),
  s('fd3', 5, {
    avant: `${FD3} Bg5`, idee: ['Be7', 'c5'],
    contexte: 'Leur fou de g5 cloue ton cavalier. Leur autre fou est attaqué en e4.',
    pourquoi: 'Ton fou libère ton cavalier, et l’attaque sur e4 devient réelle.',
    aussi: { c5: 'Tu frappes d4 sans attendre. Tu libéreras ton cavalier ensuite.' },
    fleches: ['f6e4'],
  }),
  s('fd3', 6, {
    avant: `${FD3} Nc3`, idee: ['Nxe4'],
    contexte: 'Leur cavalier protège le fou de e4. Que peux-tu échanger ?',
    pourquoi: 'Ton cavalier contre leur bon fou. Il te restera tes deux fous.',
  }),
  s('fd3', 7, {
    avant: `${RECUL} Nf3`, idee: ['Nc6', 'cxd4'],
    contexte: 'Leur cavalier protège d4. Ajoute un attaquant.',
    pourquoi: 'Ton cavalier vise d4. Leur dame, bloquée par le fou d3, ne peut pas aider.',
    aussi: { cxd4: 'Tu échanges ton pion du côté contre un pion du centre.' },
    fleches: ['c6d4', 'c5d4'],
  }),
  s('fd3', 8, {
    avant: `${RECUL} c3`, idee: ['cxd4', 'Nc6'],
    contexte: 'Leur pion c3 protège d4.',
    pourquoi: 'Leur pion va reprendre, et il restera seul en d4 : aucun autre pion ne pourra le garder.',
    aussi: { Nc6: 'Ton cavalier vise d4, avec ton pion c5.' },
  }),
  s('fd3', 9, {
    avant: `${RECUL} dxc5`, idee: ['Bxc5', 'Nbd7', 'Nc6'],
    contexte: 'Ils prennent ton pion c5.',
    pourquoi: 'Ton fou reprend et vise f2. Ton roi peut roquer au prochain coup.',
    aussi: {
      Nbd7: 'Ton cavalier va reprendre en c5 et attaquer leur fou d3.',
      Nc6: 'Ton cavalier sort. Ton fou reprendra en c5 ensuite.',
    },
    fleches: ['c5f2'],
  }),
  s('fd3', 10, {
    avant: `${RECUL} Nf3 Nc6 O-O`, idee: ['cxd4', 'Nxd4'],
    contexte: 'Ils ont roqué. Compte les gardiens de d4.',
    pourquoi: 'Un seul gardien, le cavalier f3 : tu gagnes un pion.',
    aussi: { Nxd4: 'Tu prends le pion avec ton cavalier. S’ils reprennent, ton pion c5 reprend.' },
  }),
  s('fd3', 11, {
    avant: `${RECUL} Nf3 Nc6 Be3`, idee: ['cxd4', 'Ng4'],
    contexte: 'Leur fou e3 vient garder d4.',
    pourquoi: 'Tu échanges au centre. Aucun de leurs pions ne peut reprendre en d4.',
    aussi: { Ng4: 'Ton cavalier attaque le fou e3, un des gardiens de d4.' },
  }),
  // Il joue Cf3
  s('cf3', 1, {
    avant: 'e4 e6 Nf3', idee: ['d5'],
    contexte: 'Les Blancs sortent un cavalier au lieu de jouer d4.',
    pourquoi: 'Ton plan ne change pas : d5 attaque e4, avec l’appui de e6.',
    fleches: ['d5e4'],
  }),
  s('cf3', 2, {
    avant: `${CF3} e5`, idee: ['c5'],
    contexte: 'Leur pion avance en e5. Tu connais ta réponse.',
    pourquoi: 'Tu surveilles d4. Si leur pion y va, tu pourras l’attaquer.',
    fleches: ['c5d4'],
  }),
  s('cf3', 3, {
    avant: `${CF3} exd5`, idee: ['exd5'],
    contexte: 'Ils échangent en d5.',
    pourquoi: 'Ton pion reprend, et ton fou de c8 est libre.',
    erreurs: { Qxd5: 'Leur cavalier sort en c3 et attaque ta dame. Reprends avec le pion.' },
    fleches: ['c8g4'],
  }),
  s('cf3', 4, {
    avant: `${CF3} Nc3`, idee: ['d4'],
    contexte: 'Leur cavalier est en c3, et leur pion d n’a pas bougé. Peux-tu avancer ?',
    pourquoi: 'Oui : ton pion attaque le cavalier, qui doit partir. Tu prends de la place.',
    fleches: ['d4c3'],
  }),
  s('cf3', 5, {
    avant: `${CF3} Nc3 d4 Ne2`, idee: ['c5'],
    contexte: 'Leurs deux cavaliers visent ton pion d4. Soutiens-le.',
    pourquoi: 'Un pion protège un pion : d4 tient bon, et tu as plus de place au centre.',
    fleches: ['c5d4'],
  }),
  s('cf3', 6, {
    avant: `${CF3} e5 c5 d4`, idee: ['Nc6', 'cxd4', 'Bd7'],
    contexte: 'Leur pion arrive en d4. Tu connais cette position.',
    pourquoi: 'Tu ajoutes un attaquant sur d4, comme toujours.',
    aussi: {
      cxd4: 'Tu prends tout de suite. Leur pion e5 perd un de ses deux gardiens.',
      Bd7: 'Ton fou sort d’une case. Il pourra aller en b5 pour s’échanger.',
    },
    fleches: ['c6d4', 'c5d4'],
  }),
  s('cf3', 7, {
    avant: `${CF3} e5 c5 c3`, idee: ['Nc6', 'd4'],
    contexte: 'Leur pion c3 prépare d4. Que sors-tu ?',
    pourquoi: 'Ton cavalier surveille d4 et attaque e5.',
    aussi: { d4: 'Tu occupes la case avant eux. Leur pion d ne peut plus y aller.' },
    fleches: ['c6d4', 'c6e5'],
  }),
  s('cf3', 8, {
    avant: `${CF3} e5 c5 b4`, idee: ['cxb4'],
    contexte: 'Ils t’offrent un pion en b4 pour éloigner ton pion c5. Tu prends ?',
    pourquoi: 'Oui : tu as un pion de plus. Ils auront le centre, mais tu es solide.',
  }),
  s('cf3', 9, {
    avant: `${CF3} e5 c5 Bb5+`, idee: ['Bd7', 'Nd7'],
    contexte: 'Échec. Quelle pièce aimerait être échangée ?',
    pourquoi: 'Ton fou de c8, enfermé par e6. Tu bloques avec lui, et tout va bien.',
    aussi: { Nd7: 'Ton cavalier bloque. Ensuite, a6 demandera au fou de partir.' },
    fleches: ['d7b5'],
  }),
  s('cf3', 10, {
    avant: `${CF3} e5 c5 d4 Nc6 dxc5`, idee: ['Bxc5'],
    contexte: 'Ils prennent en c5, et leur pion e5 n’a plus qu’un gardien.',
    pourquoi: 'Ton fou reprend et vise f2. Le pion e5 devient une cible.',
    fleches: ['c5f2', 'c6e5'],
  }),
  s('cf3', 11, {
    avant: `${CF3} e5 c5 Nc3`, idee: ['Nc6', 'Bd7'],
    contexte: 'Leur cavalier sort en c3, devant leur pion c. Continue.',
    pourquoi: 'Ton cavalier surveille d4 et attaque e5. Leur pion c ne pourra pas aider d4.',
    aussi: { Bd7: 'Ton fou sort d’une case. Ton cavalier ira en c6 ensuite.' },
    fleches: ['c6d4', 'c6e5'],
  }),
];
