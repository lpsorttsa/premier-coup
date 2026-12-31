export interface Opening {
  id: string;
  /** Nom anglais, comme dans les vidéos et les livres. */
  nom: string;
  /** Avec son article, dans une phrase. */
  le: string;
  camp: 'blancs' | 'noirs';
  coups: string;
  accroche: string;
  /** L'idée en une ou deux phrases, sur la page d'un opening pas encore commencé. */
  style: string;
}

export const OPENINGS: Opening[] = [
  { id: 'london', nom: 'London System', le: 'le London', camp: 'blancs', coups: 'd4 d5 Bf4', accroche: 'Solide, puis brutal.',
    style: 'Ton fou sort en premier, une pyramide de pions tient le centre, puis tu attaques le roi.' },
  { id: 'italian', nom: 'Italian Game', le: 'l’Italian Game', camp: 'blancs', coups: 'e4 e5 Nf3 Nc6 Bc4', accroche: 'Simple et direct.',
    style: 'Ton fou vise f7, la case que seul le roi noir protège. Tu roques vite, puis tu attaques.' },
  { id: 'scotch', nom: 'Scotch Game', le: 'la Scotch Game', camp: 'blancs', coups: 'e4 e5 Nf3 Nc6 d4', accroche: 'Le centre s’ouvre vite.',
    style: 'Ton pion d4 attaque le sien tout de suite. Les pièces sortent, et ça joue vite.' },
  { id: 'vienna', nom: 'Vienna Game', le: 'la Vienna Game', camp: 'blancs', coups: 'e4 e5 Nc3', accroche: 'Une surprise élégante.',
    style: 'Ton cavalier garde e4 et laisse le passage au pion f. Tu pourras le lancer vers le roi noir.' },
  { id: 'ruy-lopez', nom: 'Ruy Lopez', le: 'la Ruy Lopez', camp: 'blancs', coups: 'e4 e5 Nf3 Nc6 Bb5', accroche: 'Le grand classique.',
    style: 'Ton fou met la pression sur le cavalier qui défend e5.' },
  { id: 'queens-gambit', nom: 'Queen’s Gambit', le: 'le Queen’s Gambit', camp: 'blancs', coups: 'd4 d5 c4', accroche: 'Un pion prêté pour le centre.',
    style: 'Tu offres le pion c4. S’il le prend, le centre est à toi.' },
  { id: 'sicilian', nom: 'Sicilian Defense', le: 'la Sicilian', camp: 'noirs', coups: 'e4 c5', accroche: 'Contre e4, pour se battre.',
    style: 'Ton pion c5 surveille d4 sans copier les Blancs. La partie devient vite déséquilibrée.' },
  { id: 'french', nom: 'French Defense', le: 'la French', camp: 'noirs', coups: 'e4 e6', accroche: 'Un mur, puis une contre-attaque.',
    style: 'Tu prépares d5 avec e6. C’est solide, mais ton fou de c8 reste enfermé au début.' },
  { id: 'caro-kann', nom: 'Caro-Kann', le: 'la Caro-Kann', camp: 'noirs', coups: 'e4 c6', accroche: 'La défense tranquille.',
    style: 'Tu prépares d5 avec c6, et ton fou de c8 garde sa sortie.' },
  { id: 'kings-indian', nom: 'King’s Indian', le: 'la King’s Indian', camp: 'noirs', coups: 'd4 Nf6 c4 g6', accroche: 'Contre d4, tout sur le roi.',
    style: 'Tu laisses le centre aux Blancs, ton fou vise la grande diagonale, puis tu attaques leur roi.' },
  { id: 'alien-gambit', nom: 'Alien Gambit', le: 'l’Alien Gambit', camp: 'blancs', coups: 'e4 c6 d4 d5 Nc3 dxe4 Nxe4 Nf6 Ng5 h6 Nxf7', accroche: 'Contre la Caro-Kann. Risqué !',
    style: 'Contre la Caro-Kann, tu donnes un cavalier en f7 pour sortir le roi noir. C’est risqué : s’il répond bien, il gagne.' },
];
