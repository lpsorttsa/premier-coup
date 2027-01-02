import { Component, render, type ComponentChildren } from 'preact';
import { flushSync, lazy, Suspense } from 'preact/compat';
import { useCallback, useEffect, useRef, useState } from 'preact/hooks';
import { recaler, terminer, type Progression } from './logique/progression.ts';
import { jour } from './logique/revisions.ts';
import { charger, enregistrer, relire } from './logique/sauvegarde.ts';
import { Accueil } from './ui/Accueil.tsx';
import { Compte } from './ui/Compte.tsx';
import { useConnexion } from './ui/connexion.ts';
import { debloquer, reglerSon } from './ui/bruit.ts';
import { chapitre, CONTENUS } from './contenu/index.ts';
import { leconsDe } from './contenu/lecons.ts';
import type { IdChapitre } from './contenu/types.ts';
import { estFait, faits, finir, prochain, rattraper } from './logique/chapitres.ts';
import { routeExercer, routeLecon, type Ctx } from './ui/contexte.ts';
import { Examen } from './ui/Examen.tsx';
import { Exercer } from './ui/Exercer.tsx';
import { Fin } from './ui/Fin.tsx';
import { Opening } from './ui/Opening.tsx';
import pieces from './ui/pieces.svg?raw';
import { Partie } from './ui/Partie.tsx';
import { Pratique } from './ui/Pratique.tsx';
import { Reglages } from './ui/Reglages.tsx';
import { Revision } from './ui/Revision.tsx';
import { lireRoute, type Route } from './ui/routes.ts';
import { Lecon } from './ui/Lecon.tsx';
import { Suite } from './ui/Fin.tsx';
import { demarrerTheme } from './ui/theme.ts';
import { changer, sorte } from './ui/transition.ts';
import './ui/styles.css';

const Intro = lazy(() => import('./intro/Intro.tsx'));

let stockage: Storage | null = null;
try { stockage = window.localStorage; } catch { /* navigation privée stricte */ }
const depart = stockage ? charger(stockage) : { progression: undefined, abime: false };
const CLE_DERNIER = 'premier-coup:dernier';
demarrerTheme();
history.scrollRestoration = 'manual';

/** Toute progression qui entre dans l'app passe par ici : lue, importée, venue d'un autre onglet ou d'une leçon finie. */
const aJour = (p: Progression, auj: string): Progression => Object.keys(p.openings).filter((o) => Object.hasOwn(CONTENUS, o)).reduce((q, o) => rattraper(q, o, auj), recaler(p, auj));

function App() {
  const [auj, setAuj] = useState(() => jour(new Date()));
  const [p, setP] = useState<Progression>(() => aJour(depart.progression ?? { v: 1, openings: {}, revisions: {}, son: true }, auj));
  const [[route, avant], setRoute] = useState<[Route, Route | null]>(() => [lireRoute(location.hash, p, auj), null]);
  const [abime, setAbime] = useState(depart.abime);
  const [sauve, setSauve] = useState(true);
  const courant = useRef(p);
  const ici = useRef(route);
  const garde = useRef(true), dire = useRef(() => {});

  // Si l'appareil refuse d'enregistrer, seule la mémoire est à jour.
  const fraiche = useCallback(() => (stockage && garde.current ? relire(stockage, courant.current) : courant.current), []);
  const maj = useCallback((f: (p: Progression) => Progression) => {
    const q = aJour(f(fraiche()), jour(new Date()));
    if (q === courant.current) return;
    courant.current = q;
    setP(q);
    setSauve(garde.current = !!stockage && enregistrer(stockage, q));
    dire.current();
  }, []);
  const aller = useCallback((r: string) => { location.hash = r.slice(1); }, []);

  useEffect(() => { reglerSon(p.son); }, [p.son]);
  useEffect(() => {
    let hauteur = 0, dejaAnime = false;
    // Le geste « revenir » d'un téléphone fait déjà glisser la page.
    const surRetourArriere = (e: PopStateEvent) => { dejaAnime = !!e.hasUAVisualTransition; };
    const surRoute = () => {
      const de = ici.current, vers = lireRoute(location.hash, courant.current, jour(new Date()));
      if (de.ecran === 'accueil') hauteur = window.scrollY;
      const opening = (x: Route) => ('opening' in x ? x.opening : undefined);
      const choix = dejaAnime ? 'aucune' : sorte(de, vers);
      dejaAnime = false;
      changer(choix, opening(vers) ?? opening(de), () => {
        // L'adresse a pu changer encore : c'est toujours elle qui décide.
        const r = lireRoute(location.hash, courant.current, jour(new Date())), quitte = ici.current;
        ici.current = r;
        flushSync(() => { setAuj(jour(new Date())); setRoute([r, quitte]); });
        window.scrollTo(0, r.ecran === 'accueil' ? hauteur : 0);
        const cible = r.ecran === 'accueil' && document.querySelector<HTMLElement>(`[data-carte="${opening(quitte)}"]`);
        const main = document.querySelector<HTMLElement>('main');
        if (cible) cible.focus({ preventScroll: true });
        else if (!main?.contains(document.activeElement)) main?.focus({ preventScroll: true });
      });
    };
    const surRetour = () => { if (!document.hidden) setAuj(jour(new Date())); };
    // Un autre onglet a avancé : on le suit au lieu de l'écraser.
    const surStockage = (e: StorageEvent) => {
      if (e.key !== 'premier-coup' || !e.newValue || !stockage) return;
      const lu = charger(stockage);
      if (!lu.abime) { courant.current = aJour(lu.progression, jour(new Date())); setP(courant.current); }
    };
    addEventListener('popstate', surRetourArriere);
    addEventListener('hashchange', surRoute);
    for (const g of ['pointerup', 'click', 'keydown']) addEventListener(g, debloquer, true);
    document.addEventListener('visibilitychange', surRetour);
    addEventListener('storage', surStockage);
    return () => { for (const g of ['pointerup', 'click', 'keydown']) removeEventListener(g, debloquer, true); removeEventListener('popstate', surRetourArriere); removeEventListener('hashchange', surRoute); document.removeEventListener('visibilitychange', surRetour); removeEventListener('storage', surStockage); };
  }, []);

  const { connexion, bouge } = useConnexion(import.meta.env.VITE_SERVICE as string | undefined, stockage, fraiche, maj);
  dire.current = bouge;
  // Pour que le gros bouton de l'accueil revienne au même opening. À part de la progression : c'est l'habitude de cet appareil.
  const dernier = useRef<string | null>(null);
  if (dernier.current === null) try { dernier.current = stockage?.getItem(CLE_DERNIER) ?? ''; } catch { dernier.current = ''; }
  if ('opening' in route && route.ecran !== 'opening' && route.opening && route.opening !== dernier.current) {
    dernier.current = route.opening;
    try { stockage?.setItem(CLE_DERNIER, route.opening); } catch { /* on s'en souvient jusqu'à la fermeture */ }
  }
  const ctx: Ctx = { p, auj, maj, aller, dernier: dernier.current, connexion };
  return (
    <>
      <div dangerouslySetInnerHTML={{ __html: pieces }} />
      {abime && <Bandeau fermer={() => setAbime(false)}>Ta sauvegarde était illisible, alors l’app repart à zéro. L’ancienne est gardée de côté. Si tu as un code, colle-le dans le menu, sous « Sauvegarde ».</Bandeau>}
      {!sauve && <Bandeau>Cet appareil refuse d’enregistrer ta progression. Copie ton code dans le menu, sous « Sauvegarde », avant de fermer.</Bandeau>}
      {connexion?.statut === 'zero' && route.ecran === 'accueil' && <Bandeau fermer={() => aller('#/compte')} bouton="Voir">« {connexion.nom} » a été remis à zéro sur un autre appareil. Ta progression d’ici est encore là.</Bandeau>}
      <Ecran ctx={ctx} route={route} avant={avant} />
    </>
  );
}

function Ecran({ ctx, route: r, avant }: { ctx: Ctx; route: Route; avant: Route | null }) {
  switch (r.ecran) {
    case 'accueil': return <Accueil ctx={ctx} />;
    case 'compte': return ctx.connexion ? <Compte ctx={ctx} connexion={ctx.connexion} /> : <Accueil ctx={ctx} />;
    case 'reglages': return <Reglages ctx={ctx} />;
    case 'revoir': return <Revision ctx={ctx} opening={'opening' in r ? r.opening : undefined} />;
    // On revient sur l'onglet d'où on est parti.
    case 'opening': return <Opening key={r.opening} ctx={ctx} opening={r.opening} onglet={avant && ['pratiquer', 'partie', 'exercer', 'examen'].includes(avant.ecran) ? 1 : avant?.ecran === 'revoir' ? 2 : 0} />;
    case 'pratiquer': return <Pratique key={r.opening} ctx={ctx} opening={r.opening} />;
    case 'partie': return <Partie key={`${r.opening} ${r.chapitre ?? ''}`} ctx={ctx} opening={r.opening} vise={r.chapitre} />;
    case 'lecon': return <UneLecon key={`${r.opening} ${r.chapitre}`} ctx={ctx} opening={r.opening} id={r.chapitre} />;
    case 'exercer': return <Exercer key={`${r.opening} ${r.chapitre}`} ctx={ctx} opening={r.opening} id={r.chapitre} />;
    case 'examen': return <Examen key={`${r.opening} ${r.station}`} ctx={ctx} opening={r.opening} station={r.station} />;
    case 'intro': {
      const finir = () => { ctx.maj((p) => terminer(p, r.opening, 'intro', ctx.auj)); ctx.aller(faits(ctx.p, r.opening).length ? `#/${r.opening}` : routeLecon(r.opening, leconsDe(r.opening)[0]!)); };
      return (
        <Filet key={r.opening} repli={
          <Fin gagne={false} titre="Le film ne s’ouvre pas" actions={<><button class="gros" onClick={finir}>Passer à la suite</button><button class="gros pale" onClick={() => ctx.aller(`#/${r.opening}`)}>Retour</button></>}>
            <p>Ta connexion est peut-être coupée. Tu pourras revoir le film plus tard.</p>
          </Fin>}>
          <Suspense fallback={<main class="nuit"><button class="passer" onClick={finir}>Passer</button></main>}><Intro opening={r.opening} son={ctx.p.son} finir={finir} quitter={() => ctx.aller(`#/${r.opening}`)} /></Suspense>
        </Filet>
      );
    }
  }
}

/** Une leçon, puis la suivante. Les exercices attendent : on y va si on veut. */
function UneLecon({ ctx, opening, id }: { ctx: Ctx; opening: string; id: IdChapitre }) {
  const toutes = leconsDe(opening), n = faits(ctx.p, opening).length, apres = CONTENUS[opening]!.chapitres.slice(toutes.indexOf(id) + 1);
  // La prochaine pas encore faite, plus loin puis plus tôt ; quand tout est fait, simplement la suivante.
  const reste = apres.find((c) => !estFait(ctx.p, opening, c.id))?.id ?? prochain(ctx.p, opening) ?? apres[0]?.id;
  const suivante = reste && reste !== id ? chapitre(opening, reste) : undefined;
  const quitter = () => ctx.aller(`#/${opening}`);
  return (
    <Lecon chapitre={chapitre(opening, id)} quitter={quitter} onFini={() => ctx.maj((p) => finir(p, opening, id, ctx.auj))}
      bilan={<p>{n === toutes.length ? 'Toutes les leçons sont finies.' : n > 1 ? `${n} leçons sur ${toutes.length}.` : `Une leçon sur ${toutes.length}.`}</p>}
      actions={<>
        <button class={suivante ? 'gros pale' : 'gros'} onClick={() => ctx.aller(routeExercer(opening, id))}>M’exercer</button>
        {suivante && <Suite onClick={() => ctx.aller(routeLecon(opening, suivante.id))}>{suivante.nom}</Suite>}
      </>} />
  );
}

const Bandeau = ({ children, fermer, bouton = 'Compris' }: { children: ComponentChildren; fermer?: () => void; bouton?: string }) => (
  <div class="bandeau" role="alert"><p>{children}</p>{fermer && <button class="gros pale" onClick={fermer}>{bouton}</button>}</div>
);

class Filet extends Component<{ repli: ComponentChildren; children: ComponentChildren }, { casse: boolean }> {
  override state = { casse: false };
  static override getDerivedStateFromError() { return { casse: true }; }
  render() { return this.state.casse ? this.props.repli : this.props.children; }
}

render(<App />, document.getElementById('app')!);

// Hors ligne après la première visite. Sans ça (fichier local, navigation privée), l'app marche quand même.
if (import.meta.env.PROD && 'serviceWorker' in navigator) navigator.serviceWorker.register('./sw.js').catch(() => {});
