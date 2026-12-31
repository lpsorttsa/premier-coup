import type { Route } from './routes.ts';

/** ouvrir : la carte s'agrandit. fermer : elle se replie. monter, descendre : l'exercice arrive par le bas, puis repart. */
export type Sorte = 'ouvrir' | 'fermer' | 'monter' | 'descendre' | 'aucune';

const niveau = (r: Route): number =>
  r.ecran === 'accueil' ? 0 : r.ecran === 'opening' || r.ecran === 'decouvrir' ? 1 : r.ecran === 'reglages' || r.ecran === 'compte' ? -1 : 2;

export function sorte(de: Route, vers: Route): Sorte {
  const a = niveau(de), b = niveau(vers);
  if (a < 0 || b < 0 || a === b) return 'aucune';
  if (b === 2) return 'monter';
  if (a === 2) return 'descendre';
  return b === 1 ? 'ouvrir' : 'fermer';
}

const DUREES = { ouvrir: 560, fermer: 440, monter: 380, descendre: 260 } as const;
const POSE = 'cubic-bezier(.32, .72, 0, 1)';
const PLEIN = 'inset(0px 0px 0px 0px round 0px)';
const BAS = 'inset(100% 0px 0px 0px round 28px)';

let enCours: ViewTransition | null = null;

/**
 * Change d'écran. `appliquer` pose tout de suite l'écran de l'adresse actuelle : le navigateur anime seulement
 * l'image d'avant vers l'image d'après. S'il ne sait pas le faire, ou si on lui demande du calme, l'écran change d'un coup.
 */
export function changer(choix: Sorte, opening: string | undefined, appliquer: () => void): void {
  const d = document, h = d.documentElement;
  enCours?.skipTransition();
  if (choix === 'aucune' || d.hidden || !d.startViewTransition || matchMedia('(prefers-reduced-motion: reduce)').matches) return appliquer();

  const carte = () => d.querySelector<HTMLElement>(`[data-carte="${opening}"]`);
  const nommer = (photo: Element | null | undefined) => photo?.classList.add('voyage');
  const denommer = () => { for (const x of d.querySelectorAll('.voyage, .sort')) x.classList.remove('voyage', 'sort'); };
  const page = () => d.querySelector('.fiche .photo');
  let genre = choix, cadre = BAS;
  const viser = (c: HTMLElement | null) => {
    const r = c?.getBoundingClientRect();
    // Carte absente ou hors de l'écran : la page monte ou descend simplement.
    if (!c || !r || r.bottom < 0 || r.top > innerHeight) { genre = choix === 'ouvrir' ? 'monter' : 'descendre'; denommer(); return; }
    cadre = `inset(${r.top}px ${innerWidth - r.right}px ${innerHeight - r.bottom}px ${r.left}px round ${getComputedStyle(c).borderRadius})`;
    nommer(c.querySelector('.photo'));
  };

  denommer();
  if (choix === 'ouvrir') viser(carte());
  // Au retour, le texte s'efface d'abord : la photo ne passe pas par-dessus.
  if (choix === 'fermer') { nommer(page()); d.querySelector('.contenu')?.classList.add('sort'); }
  h.dataset.passage = genre;
  const t = enCours = d.startViewTransition(() => {
    denommer();
    appliquer();
    if (choix === 'ouvrir' && genre === 'ouvrir') nommer(page());
    if (choix === 'fermer') viser(carte());
    h.dataset.passage = genre;
  });
  let decoupe: Animation | undefined;
  t.ready.then(() => {
    const arrive = genre === 'ouvrir' || genre === 'monter';
    decoupe = h.animate({ clipPath: arrive ? [cadre, PLEIN] : [PLEIN, cadre] },
      { duration: DUREES[genre as keyof typeof DUREES], easing: POSE, fill: 'both', pseudoElement: `::view-transition-${arrive ? 'new' : 'old'}(root)` });
  }).catch(() => { /* sautée : l'écran final est déjà là */ });
  t.finished.catch(() => {}).then(() => {
    // Sans ça, « fill » la garde sur <html> et elle découpe aussi l'écran de la transition suivante.
    decoupe?.cancel();
    if (enCours !== t) return;
    enCours = null;
    denommer();
    delete h.dataset.passage;
  });
}
