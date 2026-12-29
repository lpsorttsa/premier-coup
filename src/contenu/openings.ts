export interface Opening {
  id: string;
  /** Nom anglais, comme dans les vidéos et les livres. */
  nom: string;
  camp: 'blancs' | 'noirs';
  coups: string;
  accroche: string;
  couleur: string;
  pret: boolean;
}

export const OPENINGS: Opening[] = [
  { id: 'london', nom: 'London System', camp: 'blancs', coups: 'd4 d5 Bf4', accroche: 'Solide, puis brutal.', couleur: '#c8321f', pret: true },
  { id: 'italian', nom: 'Italian Game', camp: 'blancs', coups: 'e4 e5 Nf3 Nc6 Bc4', accroche: 'Simple et direct.', couleur: '#1f7a4d', pret: false },
  { id: 'scotch', nom: 'Scotch Game', camp: 'blancs', coups: 'e4 e5 Nf3 Nc6 d4', accroche: 'Le centre s’ouvre vite.', couleur: '#1d5fa8', pret: false },
  { id: 'vienna', nom: 'Vienna Game', camp: 'blancs', coups: 'e4 e5 Nc3', accroche: 'Une surprise élégante.', couleur: '#8a5a16', pret: false },
  { id: 'ruy-lopez', nom: 'Ruy Lopez', camp: 'blancs', coups: 'e4 e5 Nf3 Nc6 Bb5', accroche: 'Le grand classique.', couleur: '#a8590f', pret: false },
  { id: 'queens-gambit', nom: 'Queen’s Gambit', camp: 'blancs', coups: 'd4 d5 c4', accroche: 'Un pion prêté pour le centre.', couleur: '#1b6f78', pret: false },
  { id: 'sicilian', nom: 'Sicilian Defense', camp: 'noirs', coups: 'e4 c5', accroche: 'Contre e4, pour se battre.', couleur: '#94620a', pret: false },
  { id: 'french', nom: 'French Defense', camp: 'noirs', coups: 'e4 e6', accroche: 'Un mur, puis une contre-attaque.', couleur: '#34508c', pret: false },
  { id: 'caro-kann', nom: 'Caro-Kann', camp: 'noirs', coups: 'e4 c6', accroche: 'La défense tranquille.', couleur: '#5c6470', pret: false },
  { id: 'kings-indian', nom: 'King’s Indian', camp: 'noirs', coups: 'd4 Nf6 c4 g6', accroche: 'Contre d4, tout sur le roi.', couleur: '#8c2f56', pret: false },
];
