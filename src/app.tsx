import { Component, render, type ComponentChildren } from 'preact';
import { lazy, Suspense } from 'preact/compat';
import { useCallback, useEffect, useRef, useState } from 'preact/hooks';
import { CONTENUS } from './contenu/index.ts';
import { STATIONS, type Station as TStation } from './contenu/types.ts';
import { etat, recaler, terminer, type Progression } from './logique/progression.ts';
import { jour } from './logique/revisions.ts';
import { charger, enregistrer } from './logique/sauvegarde.ts';
import { Accueil } from './ui/Accueil.tsx';
import { debloquer, reglerSon } from './ui/bruit.ts';
import { routeStation, type Ctx } from './ui/contexte.ts';
import { Ligne } from './ui/Ligne.tsx';
import pieces from './ui/pieces.svg?raw';
import { Reglages } from './ui/Reglages.tsx';
import { Revision } from './ui/Revision.tsx';
import { Station } from './ui/Station.tsx';
import './ui/styles.css';

const Intro = lazy(() => import('./intro/Intro.tsx'));

let stockage: Storage | null = null;
try { stockage = window.localStorage; } catch { /* navigation privée stricte */ }
const depart = stockage ? charger(stockage) : { progression: undefined, abime: false };

function App() {
  const [auj, setAuj] = useState(() => jour(new Date()));
  const [p, setP] = useState<Progression>(() => recaler(depart.progression ?? { v: 1, openings: {}, revisions: {}, son: true }, auj));
  const [route, setRoute] = useState(location.hash || '#/');
  const [abime, setAbime] = useState(depart.abime);
  const [sauve, setSauve] = useState(true);
  const courant = useRef(p);

  const maj = useCallback((f: (p: Progression) => Progression) => {
    const q = f(courant.current);
    if (q === courant.current) return;
    courant.current = q;
    setP(q);
    setSauve(!!stockage && enregistrer(stockage, q));
  }, []);
  const aller = useCallback((r: string) => { location.hash = r.slice(1); }, []);

  useEffect(() => { reglerSon(p.son); }, [p.son]);
  useEffect(() => {
    const surRoute = () => { setRoute(location.hash || '#/'); window.scrollTo(0, 0); };
    const surRetour = () => { if (!document.hidden) setAuj(jour(new Date())); };
    // Un autre onglet a avancé : on le suit au lieu de l'écraser.
    const surStockage = (e: StorageEvent) => {
      if (e.key !== 'premier-coup' || !e.newValue || !stockage) return;
      const lu = charger(stockage);
      if (!lu.abime) { courant.current = lu.progression; setP(lu.progression); }
    };
    addEventListener('hashchange', surRoute);
    for (const g of ['pointerup', 'click', 'keydown']) addEventListener(g, debloquer, true);
    document.addEventListener('visibilitychange', surRetour);
    addEventListener('storage', surStockage);
    return () => { for (const g of ['pointerup', 'click', 'keydown']) removeEventListener(g, debloquer, true); removeEventListener('hashchange', surRoute); document.removeEventListener('visibilitychange', surRetour); removeEventListener('storage', surStockage); };
  }, []);

  const ctx: Ctx = { p, auj, maj, aller };
  return (
    <>
      <div dangerouslySetInnerHTML={{ __html: pieces }} />
      {abime && <Bandeau fermer={() => setAbime(false)}>Ta sauvegarde était illisible, alors l’app repart à zéro. L’ancienne est gardée de côté. Si tu as un code, colle-le dans les réglages.</Bandeau>}
      {!sauve && <Bandeau>Cet appareil refuse d’enregistrer ta progression. Copie ton code dans les réglages avant de fermer.</Bandeau>}
      <Ecran ctx={ctx} route={route} />
    </>
  );
}

function Ecran({ ctx, route }: { ctx: Ctx; route: string }) {
  const [, un = '', deux] = route.split('/');
  if (un === 'reglages') return <Reglages ctx={ctx} />;
  if (un === 'revoir') return <Revision ctx={ctx} />;
  if (Object.hasOwn(CONTENUS, un)) {
    const s = STATIONS.find((x) => x === deux) as TStation | undefined;
    const x = s && etat(ctx.p, un, s, ctx.auj);
    if (s === 'intro') {
      const finir = () => { ctx.maj((p) => terminer(p, un, 'intro', ctx.auj)); ctx.aller(routeStation(un, 'bases')); };
      return (
        <Filet repli={<Ligne ctx={ctx} opening={un} />}>
          <Suspense fallback={<div class="nuit"><button class="passer" onClick={finir}>Passer</button></div>}><Intro son={ctx.p.son} finir={finir} quitter={() => ctx.aller(`#/${un}`)} /></Suspense>
        </Filet>
      );
    }
    if (s && (x === 'ouverte' || x === 'faite')) return <Station key={`${un}/${s}`} ctx={ctx} opening={un} station={s} />;
    return <Ligne ctx={ctx} opening={un} />;
  }
  return <Accueil ctx={ctx} />;
}

const Bandeau = ({ children, fermer }: { children: ComponentChildren; fermer?: () => void }) => (
  <div class="bandeau" role="alert"><p>{children}</p>{fermer && <button class="second" onClick={fermer}>Compris</button>}</div>
);

class Filet extends Component<{ repli: ComponentChildren; children: ComponentChildren }, { casse: boolean }> {
  override state = { casse: false };
  static override getDerivedStateFromError() { return { casse: true }; }
  render() { return this.state.casse ? this.props.repli : this.props.children; }
}

render(<App />, document.getElementById('app')!);

// Hors ligne après la première visite. Sans ça (fichier local, navigation privée), l'app marche quand même.
if (import.meta.env.PROD && 'serviceWorker' in navigator) navigator.serviceWorker.register('./sw.js').catch(() => {});
