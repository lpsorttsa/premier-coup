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
  { id: 'kings-gambit', nom: 'King’s Gambit', le: 'le King’s Gambit', camp: 'blancs', coups: 'e4 e5 f4', accroche: 'Tout pour l’attaque. Risqué !',
    style: 'Tu donnes ton pion f pour ouvrir la colonne f à ta tour. Ton fou vise f7. C’est un pari : ton roi se découvre.' },
  { id: 'english', nom: 'English Opening', le: 'l’English', camp: 'blancs', coups: 'c4', accroche: 'Le centre, mais de côté.',
    style: 'Ton pion c4 frappe d5 de côté. Puis ton cavalier et ton fou visent la même case.' },
  { id: 'sicilian', nom: 'Sicilian Defense', le: 'la Sicilian', camp: 'noirs', coups: 'e4 c5', accroche: 'Contre e4, pour se battre.',
    style: 'Ton pion c5 surveille d4 sans copier les Blancs. La partie devient vite déséquilibrée.' },
  { id: 'french', nom: 'French Defense', le: 'la French', camp: 'noirs', coups: 'e4 e6', accroche: 'Un mur, puis une contre-attaque.',
    style: 'Tu prépares d5 avec e6. C’est solide, mais ton fou de c8 reste enfermé au début.' },
  { id: 'caro-kann', nom: 'Caro-Kann', le: 'la Caro-Kann', camp: 'noirs', coups: 'e4 c6', accroche: 'La défense tranquille.',
    style: 'Tu prépares d5 avec c6, et ton fou de c8 garde sa sortie.' },
  { id: 'scandinavian', nom: 'Scandinavian Defense', le: 'la Scandinavian', camp: 'noirs', coups: 'e4 d5', accroche: 'La dame sort tout de suite.',
    style: 'Tu attaques e4 dès le premier coup. Ta dame reprend, puis va en a5, d’où elle regarde le roi blanc.' },
  { id: 'kings-indian', nom: 'King’s Indian', le: 'la King’s Indian', camp: 'noirs', coups: 'd4 Nf6 c4 g6', accroche: 'Contre d4, tout sur le roi.',
    style: 'Tu laisses le centre aux Blancs, ton fou vise la grande diagonale, puis tu attaques leur roi.' },
  { id: 'slav', nom: 'Slav Defense', le: 'la Slav', camp: 'noirs', coups: 'd4 d5 c4 c6', accroche: 'Contre d4, solide et simple.',
    style: 'Ton pion c6 garde d5 sans enfermer ton fou de c8. Puis tu prends c4. Contre a4, ton cavalier ira en b4.' },
  { id: 'nimzo-indian', nom: 'Nimzo-Indian Defense', le: 'la Nimzo-Indian', camp: 'noirs', coups: 'd4 Nf6 c4 e6 Nc3 Bb4', accroche: 'Enlève le gardien, prends la case.',
    style: 'Leur cavalier c3 garde e4. Ton fou le cloue ou le prend, puis ton cavalier s’installe en e4.' },
  { id: 'dutch', nom: 'Dutch Defense', le: 'la Dutch', camp: 'noirs', coups: 'd4 f5', accroche: 'Prends e4, puis vise son roi.',
    style: 'Ton pion f5 garde e4. Ton cavalier s’y pose, puis tes pièces vont vers le roi blanc.' },
  { id: 'alien-gambit', nom: 'Alien Gambit', le: 'l’Alien Gambit', camp: 'blancs', coups: 'e4 c6 d4 d5 Nc3 dxe4 Nxe4 Nf6 Ng5 h6 Nxf7', accroche: 'Contre la Caro-Kann. Risqué !',
    style: 'Contre la Caro-Kann, tu donnes un cavalier en f7 pour sortir le roi noir. C’est risqué : s’il répond bien, il gagne.' },
];
