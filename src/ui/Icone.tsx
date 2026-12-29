const TRACES = {
  retour: 'M15 5l-7 7 7 7', suite: 'M9 5l7 7-7 7', coche: 'M5 12.5l4.5 4.5L19 7.5', croix: 'M6 6l12 12M18 6L6 18',
  cadenas: 'M7 11V8a5 5 0 0110 0v3M5.5 11h13v9h-13z', horloge: 'M12 7v5l3.5 2M12 3.5a8.5 8.5 0 100 17 8.5 8.5 0 000-17z',
  reglages: 'M4 7h9M17 7h3M4 17h3M11 17h9M15 4.5v5M9 14.5v5', refaire: 'M19 12a7 7 0 11-2-4.9M19 4v4h-4',
  presque: 'M5 12h14',
} as const;
export const Icone = ({ nom }: { nom: keyof typeof TRACES }) => (
  <svg class="icone" viewBox="0 0 24 24" aria-hidden="true"><path d={TRACES[nom]} /></svg>
);
