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

/** L'ordre des leçons. Ces noms sont écrits dans les sauvegardes : on en ajoute, on n'en renomme jamais. */
export const CHAPITRES = ['depart', 'pyramide', 'saut', 'attaque', 'c5', 'qb6', 'bf5', 'bd6', 'g6', 'partie'] as const;
export type IdChapitre = (typeof CHAPITRES)[number];

/** Ce qu'on éclaire sur l'échiquier : cases et flèches. */
export interface Vue { cases?: string[]; fleches?: string[] }

/** Un coup des Blancs, joué par l'élève, puis la réponse des Noirs, jouée par l'app (SAN anglais). */
export interface Coup extends Vue {
  san: string;
  /** La seule phrase à lire avant de jouer. */
  dit: string;
  /** Ce que les Noirs menacent pendant que l'élève réfléchit. */
  menace?: string[];
  noir?: string;
}

/** Une leçon : une seule idée. `cases` et `fleches` d'un coup s'éclairent une fois le coup joué. */
export interface Chapitre {
  id: IdChapitre;
  nom: string;
  detail: string;
  /** La position à atteindre, montrée d'abord. */
  but: Vue & { dit: string };
  avant: string;
  /** Coup noir joué sous les yeux de l'élève au départ. */
  noir?: string;
  coups: Coup[];
  /** Joué par l'app après la leçon : une erreur à ne pas faire (`piege`), ou l'autre réponse fréquente. */
  epilogue?: Vue & { piege?: boolean; avant: string; coups: string[]; dit: string };
  retenir: string;
  /** Sans flèche dès le début : l'élève cherche, et demande de l'aide s'il veut. */
  sansFleche?: boolean;
  /** Situations de l'onglet Pratiquer qui vont avec cette leçon. */
  exercices: string[];
}

export type Verdict = 'idee' | 'bon' | 'moyen' | 'erreur';
export interface CoupJuge {
  v: Verdict;
  cp: number;
  /** Suite jugée après le coup : réponse de l'adversaire, puis jusqu'à 3 coups (UCI). */
  suite: string[];
}
export type Verdicts = Record<string, { meilleur: number; coups: Record<string, CoupJuge> }>;
