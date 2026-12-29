export const STATIONS = ['intro', 'bases', 'c5', 'qb6', 'bf5', 'bd6', 'g6', 'melange', 'maitrise'] as const;
export type Station = (typeof STATIONS)[number];

/** Une position à résoudre : `avant` est la suite de coups (SAN anglais) qui y mène. */
export interface Situation {
  id: string;
  station: Station | 'attaque';
  avant: string;
  /** Coups du plan (SAN anglais). Le premier est celui qu'on montre. */
  idee: string[];
  contexte: string;
  pourquoi: string;
  /** Explication propre à chaque autre coup du plan (`idee[1]` et suivants). */
  aussi?: Record<string, string>;
  /** Explication écrite à la main pour une erreur tentante. */
  erreurs?: Record<string, string>;
  fleches?: string[];
}

/** Une étape de leçon. `coup` est joué à l'écran ; avec `aTrouver`, c'est le joueur qui le joue. */
export interface Etape {
  avant: string;
  coup?: string;
  aTrouver?: boolean;
  titre: string;
  texte: string;
  cases?: string[];
  fleches?: string[];
}

export interface Lecon {
  station: Station;
  etapes: Etape[];
}

export type Verdict = 'idee' | 'bon' | 'moyen' | 'erreur';
export interface CoupJuge {
  v: Verdict;
  cp: number;
  /** Suite jugée après le coup : réponse de l'adversaire, puis jusqu'à 3 coups (UCI). */
  suite: string[];
}
export type Verdicts = Record<string, { meilleur: number; coups: Record<string, CoupJuge> }>;
