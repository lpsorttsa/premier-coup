import type { Situation } from '../types.ts';

const V = 'e4 e5 Nc3 Nf6 f4';
const PRISE = `${V} exf4 e5`;
const CHASSE = `${PRISE} Ng8 Nf3`;
const COLONNE = `${CHASSE} g5 Bc4 g4 O-O gxf3 Qxf3`;
const ATTAQUE = `${COLONNE} Bc5+ d4 Bxd4+ Kh1`;
const CLOU = `${PRISE} Qe7 Qe2 Ng8`;
const CENTRE = `${V} d5 fxe5`;
const CC6 = 'e4 e5 Nc3 Nc6 Bc4 Nf6';
const PRIS = `${V} Nc6 fxe5 Nxe5`;
const FC5 = 'e4 e5 Nc3 Bc5 Nf3';
const D6 = `${V} d6 Nf3`;

const s = (station: string, n: number, x: Omit<Situation, 'id' | 'station'>): Situation => ({ id: `vienna-${station}-${String(n).padStart(2, '0')}`, station, ...x });

export const SITUATIONS: Situation[] = [
  // Les premiers coups
  s('bases', 1, {
    avant: 'e4 e5', idee: ['Nc3'],
    contexte: 'Les Noirs répondent e5. Quel cavalier sors-tu dans la Vienna ?',
    pourquoi: 'Ce cavalier garde ton pion e4. Et il laisse la route libre à ton pion f.',
    fleches: ['c3e4'],
  }),
  s('bases', 2, {
    avant: 'e4 e5 Nc3 Nf6', idee: ['f4'],
    contexte: 'Leur cavalier attaque e4, mais le tien le garde. Quel est ton plan ?',
    pourquoi: 'Ton pion attaque e5. S’ils le prennent, ton pion e pourra chasser leur cavalier.',
    fleches: ['f4e5'],
  }),
  // Chasse le cavalier
  s('bases', 3, {
    avant: `${V} exf4`, idee: ['e5'],
    contexte: 'Les Noirs ont pris ton pion f4. Que fais-tu de ton pion e ?',
    pourquoi: 'Ton pion attaque leur cavalier. Il n’a pas de bonne case au centre, alors il doit rentrer.',
    erreurs: { Nf3: 'Leur cavalier de f6 reste bien placé, et il soutient d5. Chasse-le d’abord avec e5.' },
    fleches: ['e5f6'],
  }),
  s('bases', 4, {
    avant: `${PRISE} Ng8`, idee: ['Nf3'],
    contexte: 'Leur cavalier est rentré. Mais leur dame regarde h4. Que joues-tu ?',
    pourquoi: 'Ton cavalier garde h4 : leur dame ne peut plus venir y donner échec. Il protège aussi e5.',
    erreurs: { d4: 'Leur dame donne échec en h4, et ton roi ne sera plus tranquille. Le cavalier d’abord.' },
    fleches: ['f3h4', 'f3e5'],
  }),
  s('bases', 5, {
    avant: `${CHASSE} d6`, idee: ['d4', 'Qe2'],
    contexte: 'Leur pion d6 attaque ton pion e5.',
    pourquoi: 'Ton pion d protège e5. Et il ouvre la route à ton fou de c1, vers f4.',
    aussi: { Qe2: 'Ta dame protège e5 elle aussi. Le pion d4 viendra ensuite.' },
    fleches: ['d4e5', 'c1f4'],
  }),
  s('bases', 6, {
    avant: `${CHASSE} d6 d4 dxe5`, idee: ['Qe2', 'Bb5+'],
    contexte: 'Ils ont pris en e5. Faut-il reprendre tout de suite ?',
    pourquoi: 'Ta dame cloue le pion e5 devant leur roi. Il ne peut pas prendre d4, et tu le reprendras.',
    aussi: { 'Bb5+': 'Échec d’abord. S’ils bloquent avec c6, ton fou recule en c4 et vise f7.' },
    erreurs: { Nxe5: 'Ton cavalier ne garde plus h4 : leur dame y donne échec, et ton roi doit bouger.' },
    fleches: ['e2e8'],
  }),
  s('bases', 7, {
    avant: `${CHASSE} d6 d4 dxe5 Qe2 Be7`, idee: ['Qxe5'],
    contexte: 'Leur fou se met devant leur roi. Le pion e5 n’est plus cloué.',
    pourquoi: 'Tu reprends ce pion avant qu’il bouge. Ta dame vise maintenant c7 et g7.',
    fleches: ['e5c7', 'e5g7'],
  }),
  s('bases', 8, {
    avant: `${CHASSE} d5`, idee: ['d4'],
    contexte: 'Cette fois, leur pion d avance de deux cases.',
    pourquoi: 'Ton pion protège e5 et ouvre la route à ton fou : il attaque déjà f4.',
    fleches: ['d4e5', 'c1f4'],
  }),
  s('bases', 9, {
    avant: `${CHASSE} Nc6 d4 d5`, idee: ['Bxf4'],
    contexte: 'Leur pion est encore en f4, et aucune pièce noire ne le protège.',
    pourquoi: 'Tu reprends ton pion en sortant une pièce. Ton fou protège aussi e5.',
    fleches: ['f4e5'],
  }),
  s('bases', 10, {
    avant: `${CHASSE} Be7`, idee: ['d4'],
    contexte: 'Leur fou sort en e7 et regarde h4. As-tu peur d’un échec ?',
    pourquoi: 'Non : ton cavalier garde h4. Tu prends le centre, et ton fou de c1 vise f4.',
    fleches: ['f3h4', 'c1f4'],
  }),
  // La colonne f
  s('bases', 11, {
    avant: `${CHASSE} g5 Bc4 g4`, idee: ['O-O', 'd4'],
    contexte: 'Leur pion attaque ton cavalier. Faut-il le sauver ?',
    pourquoi: 'Non ! S’ils le prennent, ta dame reprend, et ta tour est juste derrière elle.',
    aussi: { d4: 'Tu laisses aussi le cavalier : si leur pion prend, ta dame reprend.' },
    erreurs: { Ng1: 'Ton cavalier rentre chez lui, et ton attaque s’arrête. Offre-le, et roque.' },
    fleches: ['f1f3'],
  }),
  s('bases', 12, {
    avant: `${CHASSE} g5 Bc4 g4 O-O gxf3`, idee: ['Qxf3'],
    contexte: 'Ils ont pris ton cavalier. Avec quoi reprends-tu ?',
    pourquoi: 'Ta dame et ta tour sont sur la colonne f. Il reste f4 à prendre, puis f7 à viser.',
    fleches: ['f3f4'],
  }),
  s('bases', 13, {
    avant: `${COLONNE} Bc5+`, idee: ['d4'],
    contexte: 'Leur fou donne échec à ton roi en g1.',
    pourquoi: 'Ton pion bloque l’échec, et ton fou de c1 peut maintenant viser f4.',
    erreurs: {
      Kh1: 'Ton roi sort de l’échec. Mais avec d4, ton fou de c1 entre aussi dans l’attaque.',
      Rf2: 'Leur fou prend ta tour en f2, et ton attaque perd sa force. Bloque avec un pion.',
    },
    fleches: ['d4c5', 'c1f4'],
  }),
  s('bases', 14, {
    avant: `${COLONNE} Nh6`, idee: ['Qxf4'],
    contexte: 'Leur cavalier sort en h6 pour protéger f7.',
    pourquoi: 'Ta dame prend f4, attaque le cavalier et vise f7, avec ta tour derrière elle.',
    fleches: ['f4h6', 'f4f7'],
  }),
  // L'attaque
  s('attaque', 1, {
    avant: `${COLONNE} Bc5+ d4 Bxd4+`, idee: ['Kh1'],
    contexte: 'Leur fou a pris d4 et donne encore échec.',
    pourquoi: 'Ton roi est tranquille dans le coin. Ta tour et ta dame restent sur la colonne f.',
    erreurs: { Be3: 'Leur fou prend aussi celui-là, encore avec échec. Bouge plutôt ton roi.' },
  }),
  s('attaque', 2, {
    avant: `${ATTAQUE} Bxc3`, idee: ['Bxf4'],
    contexte: 'Leur fou a pris ton cavalier. Tu peux le reprendre. Mais y a-t-il mieux ?',
    pourquoi: 'Ton fou entre dans l’attaque. Dès qu’il bougera, la colonne f sera ouverte jusqu’à f7.',
    fleches: ['c4f7'],
  }),
  s('attaque', 3, {
    avant: `${ATTAQUE} Bxc3 Bxf4 Ne7`, idee: ['Bxf7+'],
    contexte: 'Leur roi est encore au centre. Frappe à côté de lui.',
    pourquoi: 'S’il prend ton fou, le roi arrive sur la colonne f, face à ta dame et à ta tour.',
    fleches: ['f7e8'],
  }),
  s('attaque', 4, {
    avant: `${ATTAQUE} Bxc3 Bxf4 Ne7 Bxf7+ Kxf7`, idee: ['Bg5+'],
    contexte: 'Leur roi est sur la colonne f. Quelle pièce bloque ta dame ?',
    pourquoi: 'Ton fou s’écarte, et ta dame donne échec. En g5, il garde aussi h6 et f6.',
    fleches: ['f3f7'],
  }),
  s('attaque', 5, {
    avant: `${ATTAQUE} Bxc3 Bxf4 Ne7 Bxf7+ Kxf7 Bg5+ Kg7`, idee: ['Qf7#'],
    contexte: 'La colonne f est ouverte. Mat en un coup.',
    pourquoi: 'Échec et mat. Ta tour protège ta dame, et ton fou garde h6 et f6.',
    fleches: ['f1f7', 'g5h6'],
  }),
  s('attaque', 6, {
    avant: `${ATTAQUE} Bxc3 Bxf4 Ne7 Bxf7+ Kf8`, idee: ['Bh6#'],
    contexte: 'Leur roi refuse ton fou. Ton autre fou a un coup terrible.',
    pourquoi: 'Échec et mat ! Ton fou de f7 garde e8 et g8, et leur cavalier bloque e7.',
    fleches: ['h6f8', 'f7e8', 'f7g8'],
  }),
  s('attaque', 7, {
    avant: `${ATTAQUE} Bxc3 Bxf4 Ne7 Bxf7+ Kxf7 Bg5+ Ke8`, idee: ['Qf7#'],
    contexte: 'Leur roi est retourné en e8. Où ta dame le termine-t-elle ?',
    pourquoi: 'Échec et mat. Ta tour protège f7, et leurs propres pièces bloquent leur roi.',
    fleches: ['f1f7', 'f7e8'],
  }),
  s('attaque', 8, {
    avant: `${ATTAQUE} Bxc3 Bxf4 f6`, idee: ['Qh5+'],
    contexte: 'Leur pion f a bougé. Regarde la diagonale qui mène à leur roi.',
    pourquoi: 'Échec ! Leur roi doit bouger, et ta dame ira en f7, gardée par ton fou de c4.',
    fleches: ['h5e8', 'c4f7'],
  }),
  s('attaque', 9, {
    avant: `${ATTAQUE} Bxc3 Bxf4 f6 Qh5+ Kf8`, idee: ['Qf7#'],
    contexte: 'Leur roi s’est caché en f8. Mat en un coup.',
    pourquoi: 'Échec et mat. Ton fou de c4 protège ta dame.',
    fleches: ['c4f7'],
  }),
  s('attaque', 10, {
    avant: `${ATTAQUE} Bxe5`, idee: ['Bxf4'],
    contexte: 'Leur fou a pris e5 au lieu de ton cavalier.',
    pourquoi: 'Tu reprends f4 et tu attaques leur fou. Et ton fou de c4 vise toujours f7.',
    fleches: ['f4e5', 'c4f7'],
  }),
  // Il prend en f4, puis il se bat
  s('exf4', 1, {
    avant: `${PRISE} Qe7`, idee: ['Qe2'],
    contexte: 'Leur dame cloue ton pion e5 devant ton roi. Que fais-tu ?',
    pourquoi: 'Ta dame se met devant ton roi. Ton pion peut de nouveau prendre leur cavalier.',
    fleches: ['e5f6'],
  }),
  s('exf4', 2, {
    avant: CLOU, idee: ['d4'],
    contexte: 'Leur cavalier est rentré en g8. Prends de la place.',
    pourquoi: 'Ton pion protège e5 et ouvre la route à ton fou, vers f4.',
    fleches: ['d4e5', 'c1f4'],
  }),
  s('exf4', 3, {
    avant: `${CLOU} d4 d6`, idee: ['Nd5'],
    contexte: 'Leur dame est encore en e7. Quelle pièce peut l’attaquer ?',
    pourquoi: 'Ton cavalier attaque la dame et le pion c7. Ils ne peuvent pas tout sauver.',
    fleches: ['d5e7', 'd5c7'],
  }),
  s('exf4', 4, {
    avant: `${CLOU} d4 d6 Nd5 Qd8`, idee: ['Nxc7+', 'exd6+'],
    contexte: 'Leur dame a reculé en d8. Elle garde c7. Peux-tu prendre quand même ?',
    pourquoi: 'Oui ! S’ils prennent ton cavalier, ton pion prend en d6 : échec, et leur dame est attaquée.',
    aussi: { 'exd6+': 'Ton pion ouvre la colonne e : c’est ta dame qui donne échec. Et ton cavalier vise c7.' },
    fleches: ['c7e8', 'c7a8'],
  }),
  s('exf4', 5, {
    avant: `${CLOU} d4 d6 Nd5 Qd8 Nxc7+ Qxc7`, idee: ['exd6+'],
    contexte: 'Leur dame a pris ton cavalier en c7. Regarde la colonne e.',
    pourquoi: 'Ta dame donne échec, et ton pion attaque la leur. Tu vas la gagner.',
    fleches: ['e2e8', 'd6c7'],
  }),
  s('exf4', 6, {
    avant: `${CLOU} d4 Qh4+`, idee: ['Kd1'],
    contexte: 'Leur dame donne échec en h4. Où va ton roi ?',
    pourquoi: 'Ton roi se décale d’une case. Leur dame est seule, et ton cavalier va la chasser en f3.',
    erreurs: { g3: 'Leur pion prend en g3, et tes pions se défont. Un petit pas du roi suffit.' },
    fleches: ['g1f3'],
  }),
  s('exf4', 7, {
    avant: `${CLOU} d4 d5`, idee: ['Nxd5'],
    contexte: 'Les Noirs avancent en d5. Qui protège ce pion ?',
    pourquoi: 'Personne : ton cavalier le prend et attaque leur dame et c7.',
    fleches: ['d5e7', 'd5c7'],
  }),
  s('exf4', 8, {
    avant: `${CLOU} d4 Nc6`, idee: ['Nf3'],
    contexte: 'Leur cavalier attaque ton pion d4.',
    pourquoi: 'Ton cavalier protège d4 et e5, et il garde h4.',
    fleches: ['f3d4', 'f3e5'],
  }),
  s('exf4', 9, {
    avant: `${CLOU} d4 Nc6 Nf3 d6`, idee: ['Nd5'],
    contexte: 'Ils attaquent ton pion e5. Tu as mieux que défendre.',
    pourquoi: 'Ton cavalier attaque leur dame et c7. C’est toujours le même saut.',
    fleches: ['d5e7', 'd5c7'],
  }),
  s('exf4', 10, {
    avant: `${PRISE} Ng4`, idee: ['Qxg4'],
    contexte: 'Leur cavalier fuit en g4. Est-il protégé ?',
    pourquoi: 'Non, et la route de ta dame est libre jusqu’à g4. Elle le prend gratuitement.',
  }),
  s('exf4', 11, {
    avant: `${PRISE} d5`, idee: ['exf6'],
    contexte: 'Ils laissent leur cavalier en f6 et poussent leur pion d.',
    pourquoi: 'Tu prends le cavalier. S’ils reprennent, tu as une pièce de plus.',
  }),
  // Il joue d5
  s('d5', 1, {
    avant: `${V} d5`, idee: ['fxe5'],
    contexte: 'Les Noirs frappent au centre avec d5. C’est leur meilleure réponse.',
    pourquoi: 'Tu prends e5, et ton pion attaque leur cavalier.',
    fleches: ['e5f6'],
  }),
  s('d5', 2, {
    avant: `${CENTRE} Nxe4`, idee: ['Nf3', 'Qf3'],
    contexte: 'Leur cavalier est en e4. Leur dame peut venir en h4. Que joues-tu ?',
    pourquoi: 'Ton cavalier garde h4 et protège e5.',
    aussi: { Qf3: 'Ta dame attaque leur cavalier, et elle voit f7 au bout de la colonne f.' },
    fleches: ['f3h4', 'f3e5'],
  }),
  s('d5', 3, {
    avant: `${CENTRE} Nxe4 Nf3 Be7`, idee: ['d4', 'd3'],
    contexte: 'Ton pion e5 est avancé. Continue de bâtir ton centre.',
    pourquoi: 'Ton pion d protège e5, et ton fou de c1 peut sortir.',
    aussi: { d3: 'Ton pion attaque leur cavalier : il doit partir ou s’échanger.' },
    fleches: ['d4e5'],
  }),
  s('d5', 4, {
    avant: `${CENTRE} Nxe4 Nf3 Be7 d4 O-O`, idee: ['Bd3'],
    contexte: 'Leur roi a roqué. Sors une pièce en attaquant e4.',
    pourquoi: 'Ton fou et ton cavalier attaquent e4. Et tu pourras roquer au prochain coup.',
    fleches: ['d3e4', 'c3e4'],
  }),
  s('d5', 5, {
    avant: `${CENTRE} Nxe4 Nf3 Be7 d4 O-O Bd3 f5`, idee: ['exf6'],
    contexte: 'Leur pion f avance de deux cases et passe à côté du tien.',
    pourquoi: 'Tu le prends en passant : ton pion arrive en f6, et la colonne f s’ouvre.',
  }),
  s('d5', 6, {
    avant: `${CENTRE} Nxe4 Nf3 Nc6`, idee: ['Bb5'],
    contexte: 'Leur cavalier de c6 attaque ton pion e5. Gêne-le.',
    pourquoi: 'Ton fou cloue ce cavalier devant leur roi. Il ne peut plus prendre e5.',
    fleches: ['b5e8'],
  }),
  s('d5', 7, {
    avant: `${CENTRE} Nxe4 Nf3 Bg4`, idee: ['Qe2', 'Be2'],
    contexte: 'Leur fou cloue ton cavalier devant ta dame.',
    pourquoi: 'Ta dame attaque leur cavalier e4, comme ton cavalier c3. Et elle garde encore f3, avec ton pion g2.',
    aussi: { Be2: 'Ton fou se place entre les deux : ton cavalier n’est plus cloué.' },
    fleches: ['e2e4'],
  }),
  s('d5', 8, {
    avant: `${CENTRE} Nxe4 Nf3 Nxc3`, idee: ['bxc3', 'dxc3'],
    contexte: 'Ils échangent les cavaliers en c3. Avec quel pion reprends-tu ?',
    pourquoi: 'Ton pion b va vers le centre : il soutiendra ton futur pion d4.',
    aussi: { dxc3: 'Ton pion d ouvre la route à ton fou de c1. Tes pièces vont sortir vite.' },
    fleches: ['c3d4'],
  }),
  s('d5', 9, {
    avant: `${CENTRE} Nxe4 Nf3 Bc5`, idee: ['d4'],
    contexte: 'Leur fou et leur cavalier visent f2. Coupe la route au fou.',
    pourquoi: 'Ton pion attaque leur fou et ferme sa diagonale vers f2.',
    fleches: ['d4c5'],
  }),
  s('d5', 10, {
    avant: `${CENTRE} d4`, idee: ['exf6'],
    contexte: 'Leur pion attaque ton cavalier. Et le leur, est-il attaqué ?',
    pourquoi: 'Oui : tu prends leur cavalier. Ils prendront le tien, et tu auras gagné un pion.',
  }),
  s('d5', 11, {
    avant: `${CENTRE} d4 exf6 dxc3`, idee: ['bxc3'],
    contexte: 'Chacun a pris un cavalier. À toi de reprendre.',
    pourquoi: 'Tu reprends leur pion c3. Même s’ils prennent f6, il te reste un pion de plus.',
  }),
  // Il joue Cc6
  s('cc6', 1, {
    avant: 'e4 e5 Nc3 Nc6', idee: ['Bc4', 'Nf3'],
    contexte: 'Les Noirs protègent e5 avec leur cavalier. Quelle pièce sors-tu ?',
    pourquoi: 'Ton fou vise f7. Et ton pion f garde sa route libre.',
    aussi: { Nf3: 'C’est solide. Mais ton cavalier bloque maintenant ton pion f.' },
    fleches: ['c4f7'],
  }),
  s('cc6', 2, {
    avant: CC6, idee: ['d3'],
    contexte: 'Leur cavalier attaque e4. Peux-tu déjà jouer f4 ?',
    pourquoi: 'Pas encore : ce pion rend e4 solide. Ton pion f partira au prochain coup.',
    erreurs: { f4: 'Leur cavalier prend en e4. Si tu reprends, leur pion d5 attaque ton cavalier et ton fou.' },
    fleches: ['d3e4'],
  }),
  s('cc6', 3, {
    avant: `${CC6} d3 Bc5`, idee: ['f4'],
    contexte: 'Ton pion e4 a deux gardiens. Quel pion peut partir ?',
    pourquoi: 'Ton pion f attaque e5. S’ils le prennent, ton fou de c1 reprend.',
    fleches: ['f4e5'],
  }),
  s('cc6', 4, {
    avant: `${CC6} d3 Bc5 f4 d6`, idee: ['Nf3'],
    contexte: 'Ils ont protégé e5 encore une fois. Continue de sortir tes pièces.',
    pourquoi: 'Ton cavalier attaque e5 et garde la case h4.',
    fleches: ['f3e5', 'f3h4'],
  }),
  s('cc6', 5, {
    avant: `${CC6} d3 Bc5 f4 d6 Nf3 O-O`, idee: ['f5', 'Na4'],
    contexte: 'Leur roi a roqué. Leur fou de c8 veut sortir. Comment le gêner ?',
    pourquoi: 'Ton pion f ferme la sortie de leur fou de c8. Et ton fou de c1 peut aller en g5.',
    aussi: { Na4: 'Ton cavalier attaque leur fou de c5, celui qui t’empêche de roquer.' },
    fleches: ['c1g5'],
  }),
  s('cc6', 6, {
    avant: `${CC6} d3 Bc5 f4 d6 Nf3 Bg4`, idee: ['Na4'],
    contexte: 'Leur fou de c5 t’empêche de roquer. Quelle pièce peut l’attaquer ?',
    pourquoi: 'Ton cavalier attaque ce fou. Une fois qu’il sera échangé, tu pourras roquer.',
    fleches: ['a4c5'],
  }),
  s('cc6', 7, {
    avant: `${V} Nc6`, idee: ['fxe5'],
    contexte: 'Tu as déjà joué f4, et ils sortent ce cavalier. Que prends-tu ?',
    pourquoi: 'Tu prends e5. Si leur cavalier reprend, ton pion d va le chasser.',
    fleches: ['e5f6'],
  }),
  s('cc6', 8, {
    avant: PRIS, idee: ['d4'],
    contexte: 'Leur cavalier a repris en e5. Comment gagner du temps ?',
    pourquoi: 'Ton pion attaque le cavalier et prend le centre.',
    fleches: ['d4e5'],
  }),
  s('cc6', 9, {
    avant: `${PRIS} d4 Ng6`, idee: ['e5'],
    contexte: 'Un cavalier chassé. Et l’autre ?',
    pourquoi: 'Ton pion e attaque l’autre cavalier. Tes deux pions tiennent le centre.',
    fleches: ['e5f6'],
  }),
  s('cc6', 10, {
    avant: `${PRIS} d4 Nc6`, idee: ['e5'],
    contexte: 'Leur cavalier est revenu en c6. Continue de chasser leurs cavaliers.',
    pourquoi: 'Ton pion chasse aussi le cavalier de f6, et ton pion d4 le protège.',
    fleches: ['e5f6', 'd4e5'],
  }),
  s('cc6', 11, {
    avant: `${PRIS} d4 Ng6 e5 Ng8`, idee: ['Nf3', 'Bd3'],
    contexte: 'Leurs deux cavaliers ont reculé. Profites-en.',
    pourquoi: 'Ton cavalier sort, garde h4 et soutient ton centre.',
    aussi: { Bd3: 'Ton fou sort et vise leur cavalier de g6.' },
    fleches: ['f3e5', 'f3h4'],
  }),
  // Il joue Fc5
  s('fc5', 1, {
    avant: 'e4 e5 Nc3 Bc5', idee: ['Nf3'],
    contexte: 'Leur fou regarde f2. Ton pion f doit-il partir tout de suite ?',
    pourquoi: 'Non : il ferme la diagonale de leur fou. Ton cavalier attaque e5, que rien ne protège.',
    fleches: ['f3e5'],
  }),
  s('fc5', 2, {
    avant: `${FC5} d6`, idee: ['d4', 'Na4'],
    contexte: 'Ils ont protégé e5. Comment ouvrir le centre ?',
    pourquoi: 'Ton pion attaque leur fou et leur pion e5 en même temps.',
    aussi: { Na4: 'Ton cavalier attaque leur fou, pour l’échanger.' },
    fleches: ['d4c5', 'd4e5'],
  }),
  s('fc5', 3, {
    avant: `${FC5} d6 d4 exd4`, idee: ['Nxd4'],
    contexte: 'Ils ont pris en d4. Reprends.',
    pourquoi: 'Ton cavalier s’installe au centre, et ton fou de c1 peut sortir.',
  }),
  s('fc5', 4, {
    avant: `${FC5} d6 d4 exd4 Nxd4 Nf6`, idee: ['Bg5', 'Be2'],
    contexte: 'Leur cavalier vient de sortir en f6. Quelle pièce sors-tu ?',
    pourquoi: 'Ton fou cloue ce cavalier devant leur dame.',
    aussi: { Be2: 'Ton fou sort, et tu peux roquer au prochain coup.' },
    fleches: ['g5d8'],
  }),
  s('fc5', 5, {
    avant: `${FC5} d6 d4 exd4 Nxd4 Bxd4`, idee: ['Qxd4'],
    contexte: 'Leur fou a pris ton cavalier.',
    pourquoi: 'Ta dame reprend et domine le centre. Elle vise aussi g7.',
    fleches: ['d4g7'],
  }),
  s('fc5', 6, {
    avant: `${FC5} Nc6`, idee: ['Nxe5'],
    contexte: 'Le pion e5 est gardé par leur cavalier. Et si tu prenais quand même ?',
    pourquoi: 'S’ils reprennent, ton pion d4 attaque leur cavalier et leur fou. Tu récupères ta pièce.',
    fleches: ['d2d4'],
  }),
  s('fc5', 7, {
    avant: `${FC5} Nc6 Nxe5 Nxe5`, idee: ['d4'],
    contexte: 'Tu as donné un cavalier. Reprends une pièce.',
    pourquoi: 'Ton pion attaque deux pièces à la fois. Ils ne peuvent pas sauver les deux.',
    fleches: ['d4c5', 'd4e5'],
  }),
  s('fc5', 8, {
    avant: `${FC5} Nc6 Nxe5 Nxe5 d4 Bd6`, idee: ['dxe5'],
    contexte: 'Leur fou a bougé et protège le cavalier.',
    pourquoi: 'Tu prends le cavalier. Leur fou reprend, et les échanges sont égaux.',
  }),
  s('fc5', 9, {
    avant: `${FC5} Nc6 Nxe5 Nxe5 d4 Bxd4`, idee: ['Qxd4'],
    contexte: 'Leur fou a pris ton pion d4.',
    pourquoi: 'Ta dame prend le fou et attaque déjà leur cavalier.',
    fleches: ['d4e5'],
  }),
  s('fc5', 10, {
    avant: `${FC5} Nc6 Nxe5 Bxf2+`, idee: ['Kxf2'],
    contexte: 'Leur fou se donne en f2 avec échec.',
    pourquoi: 'Prends-le. Ils reprendront ton cavalier, et ton pion d4 prendra tout le centre.',
    erreurs: { Ke2: 'Tu laisses vivre leur fou, et ton roi bloque tes pièces. Prends-le, tout simplement.' },
  }),
  s('fc5', 11, {
    avant: `${FC5} Nf6`, idee: ['Nxe5'],
    contexte: 'Ils attaquent e4 et laissent e5. Qui garde ce pion ?',
    pourquoi: 'Personne. Tu le prends, et ton cavalier de c3 garde toujours e4.',
    fleches: ['c3e4'],
  }),
  // Il joue d6
  s('d6', 1, {
    avant: `${V} d6`, idee: ['Nf3'],
    contexte: 'Les Noirs protègent e5 avec un pion. Que sors-tu ?',
    pourquoi: 'Ton cavalier attaque e5 avec ton pion f4, et ton roque se rapproche.',
    fleches: ['f3e5', 'f4e5'],
  }),
  s('d6', 2, {
    avant: `${D6} Be7`, idee: ['Bc4', 'd4'],
    contexte: 'Leur fou sort en e7. Où va le tien ?',
    pourquoi: 'En c4, il vise f7. Et ta tour pourra venir en f1 quand tu roqueras.',
    aussi: { d4: 'Tu prends tout le centre : leur pion e5 a maintenant trois attaquants.' },
    fleches: ['c4f7'],
  }),
  s('d6', 3, {
    avant: `${D6} Be7 Bc4 O-O`, idee: ['d3'],
    contexte: 'Leur cavalier attaque e4. Ton cavalier le garde. Est-ce assez ?',
    pourquoi: 'Un gardien de plus, c’est plus sûr. Et ton fou de c1 protège maintenant f4.',
    fleches: ['d3e4', 'c1f4'],
  }),
  s('d6', 4, {
    avant: `${D6} Be7 Bc4 O-O d3 exf4`, idee: ['Bxf4', 'O-O'],
    contexte: 'Ils ont pris ton pion f4.',
    pourquoi: 'Ton dernier fou sort en reprenant. Il ne reste qu’à roquer.',
    aussi: { 'O-O': 'Tu mets ton roi à l’abri d’abord. Ton fou de c1 reprendra en f4 ensuite.' },
  }),
  s('d6', 5, {
    avant: `${D6} Be7 Bc4 O-O d3 Bg4`, idee: ['O-O', 'h3'],
    contexte: 'Leur fou cloue ton cavalier. Ton roi est encore au centre.',
    pourquoi: 'Ton roi est à l’abri, et ta tour soutient ton cavalier de f3.',
    aussi: { h3: 'Tu demandes à leur fou de choisir : prendre ton cavalier ou reculer.' },
  }),
  s('d6', 6, {
    avant: `${D6} Be7 Bc4 O-O d3 c6`, idee: ['fxe5'],
    contexte: 'Compte les attaquants et les gardiens de e5.',
    pourquoi: 'Deux attaquants, un seul gardien : après l’échange, ton cavalier prend e5 et tu as un pion de plus.',
    fleches: ['f3e5'],
  }),
  s('d6', 7, {
    avant: `${D6} Nc6`, idee: ['Bb5', 'd4'],
    contexte: 'Leur cavalier ajoute un gardien à e5. Gêne-le.',
    pourquoi: 'Ton fou cloue ce cavalier devant leur roi : il ne peut plus bouger.',
    aussi: { d4: 'Tu ajoutes un attaquant sur e5. Tes deux pions et ton cavalier le visent.' },
    fleches: ['b5e8'],
  }),
  s('d6', 8, {
    avant: `${D6} Nc6 Bb5 a6`, idee: ['Bxc6+'],
    contexte: 'Leur pion attaque ton fou. Reculer, ou prendre ?',
    pourquoi: 'Tu prends un gardien de e5, avec échec. Leur pion reprend, et e5 devient faible.',
    fleches: ['f3e5', 'f4e5'],
  }),
  s('d6', 9, {
    avant: `${D6} Bg4`, idee: ['h3', 'Be2'],
    contexte: 'Leur fou cloue ton cavalier devant ta dame.',
    pourquoi: 'Leur fou doit choisir. S’il prend ton cavalier, ta dame reprend et se place bien.',
    aussi: { Be2: 'Ton fou se place entre les deux, et tu peux roquer au prochain coup.' },
    fleches: ['h3g4'],
  }),
  s('d6', 10, {
    avant: `${D6} Bg4 h3 Bxf3`, idee: ['Qxf3'],
    contexte: 'Leur fou a pris ton cavalier. Avec quoi reprends-tu ?',
    pourquoi: 'Ta dame reprend et sort sur la colonne f. Tes pions restent solides.',
    erreurs: { gxf3: 'Ton roi se découvre, et ta dame reste derrière. Reprends avec elle.' },
  }),
  s('d6', 11, {
    avant: `${D6} Bg4 h3 Bh5`, idee: ['g4'],
    contexte: 'Leur fou a reculé en h5. Peux-tu l’attraper ?',
    pourquoi: 'Ton pion le chasse encore. S’il va en g6, ton pion f avance en f5 et l’enferme.',
    fleches: ['g4h5'],
  }),
  s('d6', 12, {
    avant: `${D6} exf4`, idee: ['d4'],
    contexte: 'Ils prennent f4 avec un coup de retard. Occupe le centre.',
    pourquoi: 'Tes deux pions tiennent le centre, et ton fou de c1 vise f4.',
    fleches: ['c1f4'],
  }),
];
