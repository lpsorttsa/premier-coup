const TRACES = {
  retour: 'M15 5l-7 7 7 7', suite: 'M9 5l7 7-7 7', fleche: 'M5 12h14M13 6l6 6-6 6', coche: 'M5 12.5l4.5 4.5L19 7.5', croix: 'M6 6l12 12M18 6L6 18',
  reglages: 'M4 7h8.6M17.4 7H20M4 17h2.6M11.4 17H20M12.6 7a2.4 2.4 0 104.8 0 2.4 2.4 0 00-4.8 0M6.6 17a2.4 2.4 0 104.8 0 2.4 2.4 0 00-4.8 0',
  refaire: 'M19 12a7 7 0 11-2-4.9M19 4v4h-4', presque: 'M5 12h14',
} as const;
export const Icone = ({ nom }: { nom: keyof typeof TRACES }) => (
  <svg class="icone" viewBox="0 0 24 24" aria-hidden="true"><path d={TRACES[nom]} pathLength={1} /></svg>
);

/** Le rond de la réponse : son signe se dessine. */
export const Rond = ({ nom }: { nom: keyof typeof TRACES }) => <span class="rondel"><Icone nom={nom} /></span>;

/** Le cavalier de l'app. */
export const Cavalier = () => (
  <svg class="cavalier" viewBox="-46 60 92 165" aria-hidden="true">
    <path d="M-42 225V213Q-37 205-31 202L-30 192H30L31 202Q37 205 42 213V225Z" />
    <path transform="translate(-58.76 59.27) scale(1.13)" d="M83 121C89 96 90 62 72 37C68 31 63 26 57 23C57 16 54 9 49 3C45 8 43 13 42 19C35 24 29 33 24 44C19 54 12 62 8 71C5 78 7 85 13 88C18 90 24 89 28 85C33 83 38 81 44 80C48 79 52 77 55 73C55 82 47 89 38 97C29 105 24 112 22 121Z" />
  </svg>
);
