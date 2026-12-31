import type { Chapitre } from '../types.ts';

const ex = (groupe: string, ...n: number[]) => n.map((k) => `sicilian-${groupe}-${String(k).padStart(2, '0')}`);
const OUVERTE = 'e4 c5 Nf3 Nc6 d4 cxd4 Nxd4 e6';
const MAISON = `${OUVERTE} Nc3 Qc7 Be2 a6 O-O Nf6`;
/** Le gambit Morra du film : il finit en h2. */
const MORRA = 'e4 c5 d4 cxd4 c3 dxc3 Nxc3 Nc6 Nf3 e6 Bc4 Nf6';
const H2 = `${MORRA} Qe2 Qc7 O-O Ng4 h3 Nd4`;

export const CHAPITRES_SICILIAN: Chapitre[] = [
  {
    id: 'depart', nom: 'Les premiers coups', detail: 'Ton pion c5 surveille d4',
    but: { dit: 'Il lui reste un pion au centre. Toi, tu en as deux.', cases: ['e4', 'd7', 'e6'] },
    avant: '', reponse: 'e4',
    coups: [
      { san: 'c5', dit: 'Il prend le centre. Réponds de côté, et surveille d4.', fleches: ['c5d4'], reponse: 'Nf3' },
      { san: 'Nc6', dit: 'Ton cavalier surveille d4, lui aussi.', fleches: ['c6d4', 'c5d4'], reponse: 'd4' },
      { san: 'cxd4', dit: 'Il avance quand même. Prends : un pion c contre un pion d.', reponse: 'Nxd4' },
      { san: 'e6', dit: 'Ce petit pion garde d5 et ouvre la porte à ton fou.', cases: ['d5'], fleches: ['e6d5'] },
    ],
    retenir: 'c5, cavalier c6, échange en d4, puis e6.',
    exercices: ex('bases', 1, 2, 3, 4, 5, 6),
  },
  {
    id: 'maison', nom: 'Ta maison', detail: 'Dame en c7, pion en a6, cavalier en f6',
    but: { dit: 'Ta dame et ton cavalier surveillent e5. Tout se tient.', cases: ['e5'], fleches: ['c7e5', 'c6e5'] },
    avant: OUVERTE, reponse: 'Nc3',
    coups: [
      { san: 'Qc7', dit: 'Mets ta dame en c7. Elle surveille la case e5.', fleches: ['c7e5'], reponse: 'Be2' },
      { san: 'a6', dit: 'Ce petit pion interdit la case b5 à ses cavaliers.', menace: ['d4b5', 'c3b5'], fleches: ['a6b5'], reponse: 'O-O' },
      { san: 'Nf6', dit: 'Sors ton cavalier. Il attaque son pion e4.', fleches: ['f6e4'] },
    ],
    epilogue: {
      piege: true, avant: `${OUVERTE} Nb5`, coups: ['a6', 'Nd6+'], fleches: ['d6e8'],
      dit: 'Il saute déjà en b5 ? Joue d6. Avec a6, il te fait échec.',
    },
    retenir: 'Dame c7, pion a6, cavalier f6 : ta maison est prête.',
    exercices: ex('bases', 7, 8, 9, 10, 11, 12, 13, 14),
  },
  {
    id: 'roque', nom: 'Le roi à l’abri', detail: 'Le fou, un pion, et tu roques',
    but: { dit: 'Ton roi est à l’abri, et sa poussée en e5 est surveillée.', cases: ['g8', 'e5'] },
    avant: MAISON, reponse: 'Be3',
    coups: [
      { san: 'Be7', dit: 'Ton fou sort. La route est libre pour roquer.', cases: ['f8', 'g8'], reponse: 'f4' },
      { san: 'd6', dit: 'Il veut pousser en e5. Ajoute un gardien sur cette case.', menace: ['e4e5'], fleches: ['d6e5', 'c6e5'], reponse: 'Qe1' },
      { san: 'O-O', dit: 'Mets ton roi à l’abri.', cases: ['g8'] },
    ],
    retenir: 'Fou e7, pion d6, roque. Le pion b5 viendra ensuite.',
    exercices: ex('bases', 15, 16, 17, 18),
  },
  {
    id: 'attaque', nom: 'L’attaque', detail: 'Un saut en d4, et mat en h2',
    but: { dit: 'Échec et mat en h2. Tout est parti d’un saut en d4.', cases: ['g1', 'h2'] },
    avant: MORRA, reponse: 'Qe2',
    coups: [
      { san: 'Qc7', dit: 'Mets ta dame à sa place. De là, elle voit h2.', fleches: ['c7h2'], reponse: 'O-O' },
      { san: 'Ng4', dit: 'Son roi arrive près de h2. Vise cette case à deux.', fleches: ['g4h2', 'c7h2'], reponse: 'h3' },
      { san: 'Nd4', dit: 'Son cavalier garde h2. Attaque-le, et sa dame aussi !', menace: ['h3g4', 'f3h2'], fleches: ['d4f3', 'd4e2'], reponse: 'Nxd4' },
      { san: 'Qh2#', dit: 'Son cavalier est parti. Seul son roi garde encore h2.', cases: ['g1'] },
    ],
    epilogue: {
      avant: `${H2} hxg4`, coups: ['Nxe2+'], cases: ['e2'],
      dit: 'S’il prend en g4, ton autre cavalier prend sa dame.',
    },
    retenir: 'Dame c7 et cavalier g4 visent h2. Il reste à chasser le gardien.',
    exercices: ex('attaque', 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11),
  },
  {
    id: 'd4', nom: 'Il joue d4 tout de suite', detail: 'Sa dame sort trop tôt',
    but: { dit: 'Deux cavaliers dehors contre un : tu es en avance.', cases: ['c6', 'f6'] },
    avant: 'e4 c5', reponse: 'd4',
    coups: [
      { san: 'cxd4', dit: 'Il ouvre le centre au deuxième coup. Prends.', reponse: 'Qxd4' },
      { san: 'Nc6', dit: 'Sa dame est sortie trop tôt. Attaque-la.', fleches: ['c6d4'], reponse: 'Qd1' },
      { san: 'Nf6', dit: 'Elle rentre : il a perdu du temps. Sors l’autre cavalier.', fleches: ['f6e4'], reponse: 'Nc3' },
      { san: 'e6', dit: 'Ton pion e6, comme d’habitude. Ton fou peut sortir.', fleches: ['f8b4'] },
    ],
    epilogue: {
      avant: 'e4 c5 d4 cxd4 Qxd4 Nc6 Qd1 Nf6 e5', coups: ['Nxe5'], cases: ['e5'],
      dit: 'S’il pousse en e5, prends : ton cavalier surveille cette case.',
    },
    retenir: 'Sa dame arrive en d4 ? Ton cavalier sort en l’attaquant.',
    exercices: ex('d4', 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11),
  },
  {
    id: 'fc4', nom: 'Il joue Fc4', detail: 'Tu fermes la route, puis tu le chasses',
    but: { dit: 'Son fou a dû fuir, et ton pion d5 tient le centre.', cases: ['d5', 'c6'] },
    avant: 'e4 c5', reponse: 'Bc4',
    coups: [
      { san: 'e6', dit: 'Son fou vise f7. Ce petit pion lui ferme la route.', menace: ['c4f7'], cases: ['f7'], reponse: 'Nf3' },
      { san: 'd5', dit: 'Pousse ! Tu attaques son fou et son pion.', fleches: ['d5c4', 'd5e4'], reponse: 'exd5' },
      { san: 'exd5', dit: 'Reprends avec ton pion : son fou est encore attaqué.', fleches: ['d5c4'], reponse: 'Bb5+' },
      { san: 'Nc6', dit: 'Échec ! Bloque en sortant ton cavalier.', menace: ['b5e8'], cases: ['c6'] },
    ],
    epilogue: {
      piege: true, avant: 'e4 c5 Bc4 Nc6 Qh5', coups: ['Nf6', 'Qxf7#'], fleches: ['c4f7'],
      dit: 'Sans e6, sa dame et son fou visent f7. Ici, tu es mat.',
    },
    retenir: 'Fou en c4 ? Joue e6, puis d5 : il doit partir.',
    exercices: ex('fc4', 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12),
  },
  {
    id: 'c3', nom: 'Il joue c3', detail: 'Il prépare d4, tu réponds d5',
    but: { dit: 'Ta dame est au centre : son cavalier ne peut pas sortir en c3.', cases: ['d5', 'c3'] },
    avant: 'e4 c5', reponse: 'c3',
    coups: [
      { san: 'd5', dit: 'Il prépare d4. Attaque e4 tout de suite.', fleches: ['d5e4'], reponse: 'exd5' },
      { san: 'Qxd5', dit: 'Reprends avec ta dame. Son pion bloque la case c3.', cases: ['c3'], reponse: 'd4' },
      { san: 'Nc6', dit: 'Ton cavalier vise d4, avec ton pion et ta dame.', fleches: ['c6d4', 'c5d4', 'd5d4'], reponse: 'Nf3' },
      { san: 'e6', dit: 'Ton pion protège ta dame. Ton fou garde maintenant c5.', fleches: ['e6d5', 'f8c5'] },
    ],
    epilogue: {
      avant: 'e4 c5 c3 d5 e5', coups: ['Nc6', 'd4', 'Bf5'], cases: ['f5'],
      dit: 'Il avance en e5 ? Sors ton fou avant de jouer e6.',
    },
    retenir: 'Il joue c3 ? Réponds d5, et reprends avec ta dame.',
    exercices: ex('c3', 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12),
  },
  {
    id: 'cc3', nom: 'Il joue Cc3', detail: 'Il garde le centre fermé, tu l’ouvres',
    but: { dit: 'Il avançait sur le côté. Toi, tu tiens le centre.', cases: ['c5', 'd5'] },
    avant: 'e4 c5', reponse: 'Nc3',
    coups: [
      { san: 'Nc6', dit: 'Il ne joue pas d4. Surveille quand même cette case.', fleches: ['c6d4', 'c5d4'], reponse: 'f4' },
      { san: 'e6', dit: 'Il avance sur le côté. Prépare ta réponse au centre.', fleches: ['e6d5'], reponse: 'Nf3' },
      { san: 'd5', dit: 'Pousse au centre : tu attaques e4.', fleches: ['d5e4'], reponse: 'exd5' },
      { san: 'exd5', dit: 'Reprends avec ton pion. Ton fou de c8 a une sortie.', fleches: ['c8g4'] },
    ],
    epilogue: {
      avant: 'e4 c5 Nc3 Nc6 g3 e6 Bg2 Nf6 d3', coups: ['d5'], fleches: ['d5e4'],
      dit: 'Il joue g3 et Fg2 ? Sors ton cavalier en f6, puis pousse d5.',
    },
    retenir: 'S’il laisse d4 tranquille, joue e6, puis d5.',
    exercices: ex('cc3', 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12),
  },
  {
    id: 'morra', nom: 'Il offre un pion', detail: 'Le gambit Morra : d4, puis c3',
    but: { dit: 'Tu as un pion de plus, et tes deux cavaliers sont sortis.', cases: ['c6', 'f6'] },
    avant: 'e4 c5 d4 cxd4', reponse: 'c3',
    coups: [
      { san: 'dxc3', dit: 'Il t’offre un pion pour sortir plus vite. Prends-le.', reponse: 'Nxc3' },
      { san: 'Nc6', dit: 'Tu as un pion de plus. Maintenant, sors tes pièces.', cases: ['c6'], reponse: 'Nf3' },
      { san: 'e6', dit: 'Son fou voudra viser f7. Ferme-lui la route d’avance.', cases: ['f7'], reponse: 'Bc4' },
      { san: 'Nf6', dit: 'Sors l’autre cavalier : il attaque e4.', fleches: ['f6e4'] },
    ],
    epilogue: {
      piege: true, avant: `${MORRA} e5`, coups: ['Nd5', 'Nxd5'], fleches: ['d1d5'],
      dit: 'S’il pousse en e5, va en g4. En d5, tu perdrais ton pion de plus.',
    },
    retenir: 'Prends le pion, joue e6, sors tes cavaliers. Ensuite, attaque !',
    exercices: ex('morra', 1, 2, 3, 4, 5, 6, 7, 8, 9, 10),
  },
  {
    id: 'partie', nom: 'Une partie complète', detail: 'Du premier coup au mat, sans flèche',
    but: { dit: 'Joue la partie du film, jusqu’au mat en h2.', cases: ['g1', 'h2'] },
    avant: '', reponse: 'e4', sansFleche: true,
    coups: [
      { san: 'c5', dit: 'Surveille d4, sans copier son coup.', reponse: 'd4' },
      { san: 'cxd4', dit: 'Prends au centre.', reponse: 'c3' },
      { san: 'dxc3', dit: 'Il t’offre un pion.', reponse: 'Nxc3' },
      { san: 'Nc6', dit: 'Sors ton premier cavalier.', reponse: 'Nf3' },
      { san: 'e6', dit: 'Ferme la route qui mène à f7.', reponse: 'Bc4' },
      { san: 'Nf6', dit: 'Sors ton autre cavalier.', reponse: 'Qe2' },
      { san: 'Qc7', dit: 'Ta dame va à sa place habituelle.', reponse: 'O-O' },
      { san: 'Ng4', dit: 'Son roi est en g1. Vise la case à côté.', reponse: 'h3' },
      { san: 'Nd4', dit: 'Un cavalier garde h2. Attaque-le.', menace: ['h3g4', 'f3h2'], reponse: 'Nxd4' },
      { san: 'Qh2#', dit: 'Mat en un coup. Trouve-le.', cases: ['g1'] },
    ],
    retenir: 'Tu viens de jouer une Sicilian au complet.',
    exercices: [],
  },
];
