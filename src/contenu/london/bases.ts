import type { Lecon, Situation } from '../types.ts';

const L = 'd4 d5 Bf4 Nf6 e3 e6 Nd2 c5 c3 Nc6 Ngf3 Bd6 Bg3 O-O Bd3 Re8 Ne5 Qc7 f4'.split(' ');
const apres = (n: number) => L.slice(0, n).join(' ');

export const lecon: Lecon = {
  station: 'bases',
  etapes: [
    { avant: '', coup: 'd4', titre: 'Prends le centre', texte: 'Le pion avance de deux cases. Il contrôle le milieu et ouvre la route au fou.', cases: ['c5', 'e5'] },
    { avant: apres(2), coup: 'Bf4', titre: 'Le fou sort en premier', texte: 'C’est la signature du London. Il sort avant le pion e3, sinon il resterait enfermé derrière.' },
    { avant: apres(4), coup: 'e3', titre: 'Un pion pour tenir le tout', texte: 'Le pion e3 protège d4 et le fou en f4. Il ouvre aussi la route à ton autre fou.', fleches: ['e3d4', 'e3f4'] },
    { avant: apres(6), coup: 'Nd2', titre: 'Le cavalier en d2, pas en c3', texte: 'Le pion c aura besoin d’avancer. Un cavalier en c3 lui bloquerait le chemin.', cases: ['c3'] },
    { avant: apres(8), coup: 'c3', aTrouver: true, titre: 'La pyramide', texte: 'Ton pion d4 est attaqué. Avance le pion qui complète la pyramide : c3, d4, e3.', cases: ['c3', 'd4', 'e3'] },
    { avant: apres(10), coup: 'Ngf3', titre: 'Le deuxième cavalier', texte: 'Il sort vers le centre et regarde la case e5. Elle va devenir très importante.', fleches: ['f3e5'] },
    { avant: apres(12), coup: 'Bg3', titre: 'Le fou recule d’un pas', texte: 'Les Noirs proposent l’échange. Recule : s’ils prennent, ton pion h reprend et ta tour a une colonne ouverte.', fleches: ['h2g3'] },
    { avant: apres(14), coup: 'Bd3', titre: 'Vise le roi', texte: 'Ton fou s’installe derrière la pyramide. Il regarde la case h7, juste à côté du roi noir.', fleches: ['d3h7'], cases: ['h7'] },
    { avant: apres(16), coup: 'Ne5', aTrouver: true, titre: 'Le saut', texte: 'La case e5 est à toi : un pion et un fou la gardent. Installe ton cavalier dessus.', cases: ['e5'] },
    { avant: apres(17), titre: 'Ton camp de base', texte: 'En e5, ton cavalier gêne tout le monde. Et il ouvre la route à ta dame, pour plus tard.', cases: ['e5'], fleches: ['d4e5', 'g3e5'] },
    { avant: apres(18), coup: 'f4', titre: 'Verrouille', texte: 'Un deuxième pion soutient le cavalier. S’il est pris, un pion prend sa place et chasse les défenseurs.', fleches: ['f4e5', 'd4e5'] },
    { avant: apres(19), titre: 'Maintenant, tu attaques', texte: 'Ton fou vise h7. Le cavalier noir en f6 garde encore la case h5 : s’il s’en va, ta dame y saute et vise h7 avec ton fou.', fleches: ['d3h7'], cases: ['f6', 'h7'] },
    { avant: 'd4 d5 Bf4', titre: 'Regarde ce qu’il fait', texte: 'L’adversaire ne joue pas toujours la même chose. Il a cinq grandes réponses. Tu vas les apprendre une par une.' },
  ],
};

export const situations: Situation[] = [
  {
    id: 'london-bases-01', station: 'bases', avant: '', idee: ['d4'],
    contexte: 'La partie commence. Quel est le premier coup du London ?',
    pourquoi: 'Le pion prend sa place au centre et ouvre la route à ton fou.',
  },
  {
    id: 'london-bases-02', station: 'bases', avant: apres(2), idee: ['Bf4'],
    contexte: 'Les Noirs ont répondu d5. Quelle pièce sort en premier ?',
    pourquoi: 'Le fou sort tout de suite, avant e3. Après, le pion lui fermerait la porte.',
    fleches: ['c1f4'],
  },
  {
    id: 'london-bases-03', station: 'bases', avant: apres(4), idee: ['e3'],
    contexte: 'Ton fou est sorti. Rends ta position solide.',
    pourquoi: 'Le pion e3 protège d4 et f4, et il ouvre la route à ton autre fou.',
    erreurs: { Bxc7: 'La dame noire prend ton fou. Tu as donné une pièce pour un pion.' },
    fleches: ['e3d4', 'e3f4'],
  },
  {
    id: 'london-bases-04', station: 'bases', avant: apres(6), idee: ['Nd2', 'Nf3'],
    contexte: 'Les Noirs ont joué e6. Sors un cavalier, sans bloquer ton pion c.',
    pourquoi: 'Un cavalier de plus en jeu, et le pion c reste libre d’avancer en c3.',
    aussi: { Nf3: 'Ton cavalier sort vers le centre, et le pion c reste libre d’avancer en c3. L’autre ira en d2.' },
    erreurs: { Bxc7: 'La dame noire prend ton fou. Tu as donné une pièce pour un pion.' },
  },
  {
    id: 'london-bases-05', station: 'bases', avant: apres(8), idee: ['c3'],
    contexte: 'Le pion c5 attaque ton pion d4.',
    pourquoi: 'La pyramide c3, d4, e3 est complète. Si les Noirs prennent en d4, un pion reprend.',
    fleches: ['c3d4', 'e3d4'],
  },
  {
    id: 'london-bases-06', station: 'bases', avant: apres(12), idee: ['Bg3'],
    contexte: 'Le fou noir vient en d6 et propose l’échange.',
    pourquoi: 'Tu gardes ton fou sur sa diagonale. Si les Noirs prennent, ton pion h reprend et ta tour s’ouvre.',
    fleches: ['h2g3'],
  },
  {
    id: 'london-bases-07', station: 'bases', avant: apres(14), idee: ['Bd3'],
    contexte: 'Le roi noir vient de roquer. Où va ton dernier fou ?',
    pourquoi: 'En d3, il vise h7, la case à côté du roi noir.',
    fleches: ['d3h7'],
  },
  {
    id: 'london-bases-08', station: 'bases', avant: apres(16), idee: ['Ne5'],
    contexte: 'Toutes tes pièces sont prêtes. C’est le moment clé du London.',
    pourquoi: 'Le cavalier s’installe en e5, bien protégé, et ouvre la route à ta dame pour la suite.',
    erreurs: { 'O-O': 'Les Noirs échangent en g3, puis jouent e5 : c’est eux qui prennent le centre. Prends la case e5 avant eux.' },
    fleches: ['f3e5'],
  },
  {
    id: 'london-bases-09', station: 'bases', avant: apres(18), idee: ['f4'],
    contexte: 'La dame noire attaque ton cavalier en e5. Soutiens-le.',
    pourquoi: 'Le pion f4 verrouille le cavalier. S’il est pris, un pion reprend et chasse le cavalier noir de f6.',
    erreurs: {
      'O-O': 'Ton cavalier n’est plus assez protégé : les Noirs échangent en e5 et gagnent un pion.',
      'Bxh7+': 'Trop tôt : ta tour h1 est encore bloquée par ton pion h. Le cavalier noir prend, puis revient défendre.',
    },
    fleches: ['f4e5'],
  },
  {
    id: 'london-bases-10', station: 'bases', avant: 'd4 d5 Bf4 Nc6', idee: ['e3', 'Nf3'],
    contexte: 'Cette fois, les Noirs sortent leur cavalier en c6. Ton plan change-t-il ?',
    pourquoi: 'Non : tu construis la même position. Le plan du London marche contre presque tout.',
    aussi: { Nf3: 'Non, ton plan reste le même. Ton cavalier sort d’abord, et le pion e3 viendra juste après.' },
  },
];
