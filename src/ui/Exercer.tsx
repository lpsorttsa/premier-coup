import { useLayoutEffect, useRef, useState } from 'preact/hooks';
import { chapitre, CONTENUS } from '../contenu/index.ts';
import type { IdChapitre, Situation } from '../contenu/types.ts';
import { finirSeul } from '../logique/chapitres.ts';
import { enFrancais } from '../logique/notation.ts';
import { reussir } from '../logique/progression.ts';
import { noter } from '../logique/revisions.ts';
import { duPremierCoup, type Seance } from '../logique/seance.ts';
import { routePartie, type Ctx } from './contexte.ts';
import { Exercice } from './Exercice.tsx';
import { Fin, Ratees, Score } from './Fin.tsx';
import { Icone } from './Icone.tsx';
import { Lecon } from './Lecon.tsx';

type Vue = { quoi: 'choix' } | { quoi: 'memoire' } | { quoi: 'cas'; cas: Situation[] } | { quoi: 'fin'; fin: Seance };
const dernierCoup = (s: Situation): string => s.avant.split(' ').at(-1) ?? '';

/** Pratiquer une leçon finie : le joueur choisit un cas, tous les cas, la leçon de mémoire, ou une partie qui y mène. */
export function Exercer({ ctx, opening, id }: { ctx: Ctx; opening: string; id: IdChapitre }) {
  const contenu = CONTENUS[opening]!, ch = chapitre(opening, id), e = ctx.p.openings[opening];
  const [vue, setVue] = useState<Vue>({ quoi: 'choix' });
  const [tour, setTour] = useState(0);
  /** Où était la liste, et le cas ouvert : on revient exactement là. */
  const place = useRef<{ y: number; cas?: string }>({ y: 0 }), liste = useRef<HTMLElement>(null);
  const aller = (v: Vue, cas?: string) => { if (vue.quoi === 'choix') place.current = { y: window.scrollY, ...(cas && { cas }) }; setTour(tour + 1); setVue(v); };
  const choix = () => aller({ quoi: 'choix' });
  useLayoutEffect(() => {
    if (!tour) return;
    window.scrollTo(0, vue.quoi === 'choix' ? place.current.y : 0);
    if (vue.quoi === 'choix') (liste.current?.querySelector<HTMLElement>(`[data-cas="${place.current.cas}"]`) ?? liste.current)?.focus({ preventScroll: true });
  }, [vue]);

  const tous = ch.exercices.flatMap((x) => contenu.situations.find((s) => s.id === x) ?? []), reussi = (s: Situation) => !!e?.reussies.includes(s.id);
  const restent = tous.filter((s) => !reussi(s)), serie = restent.length ? restent : tous;
  const combien = serie.length === 1 ? (restent.length ? 'Faire le cas qui reste' : 'Refaire le cas') : restent.length === tous.length ? `Faire les ${tous.length} cas` : restent.length ? `Faire les ${restent.length} cas qui restent` : `Refaire les ${tous.length} cas`;

  if (vue.quoi === 'memoire') return (
    <Lecon key={tour} chapitre={ch} seul quitter={choix} onFini={() => ctx.maj((p) => finirSeul(p, opening, id))}
      bilan={<p>Refaite de mémoire.</p>} actions={<button class="gros" onClick={choix}>J’ai fini</button>} />
  );
  if (vue.quoi === 'cas') return (
    <Exercice key={tour} titre={ch.nom} situations={vue.cas} revenir={vue.cas.length > 1} quitter={choix} dernier={vue.cas.length === 1 ? 'Choisir un autre cas' : undefined}
      onVerdict={(x, ok) => ctx.maj((p) => { const q = noter(p, x, ok, ctx.auj); return ok ? reussir(q, opening, x) : q; })}
      onFini={(s) => (vue.cas.length === 1 ? choix() : aller({ quoi: 'fin', fin: s }))} />
  );
  if (vue.quoi === 'fin') return (
    <Fin gagne={!vue.fin.ratees.length} titre={vue.fin.ratees.length ? 'Série finie' : 'Sans faute'} actions={<button class="gros" onClick={choix}>Retour à la leçon</button>}>
      <Score score={duPremierCoup(vue.fin)} total={vue.fin.total} />
      <Ratees situations={vue.fin.ratees.map((x) => contenu.situations.find((s) => s.id === x)!)} />
    </Fin>
  );
  return (
    <main class="page choix" tabIndex={-1} ref={liste}>
      <header class="entete">
        <button class="rond" onClick={() => ctx.aller(`#/${opening}`)} aria-label="Retour"><Icone nom="retour" /></button>
        <h1>{ch.nom}</h1>
      </header>
      <p class="doux">{ch.detail}.</p>
      <div class="pile">
        {tous.length > 0 && <button class="gros" onClick={() => aller({ quoi: 'cas', cas: serie })}>{combien}</button>}
        <button class={tous.length ? 'gros pale' : 'gros'} onClick={() => aller({ quoi: 'memoire' })}>Refaire la leçon de mémoire</button>
        <button class="gros pale" onClick={() => ctx.aller(routePartie(opening, id))}>Jouer une partie là-dessus</button>
      </div>
      {tous.length > 0 && <>
        <h2 class="sousTitre">Ou choisis un cas</h2>
        <ol class="liste etapes">
          {tous.map((s) => (
            <li key={s.id} class={reussi(s) ? 'fait' : ''}>
              <button class="rangee" data-cas={s.id} onClick={() => aller({ quoi: 'cas', cas: [s] }, s.id)}>
                <span class="puce">{reussi(s) && <Icone nom="coche" />}</span>
                <span class="quoi"><strong>{s.contexte}</strong>{s.avant && <small>{reussi(s) && <span class="invisible">Réussi. </span>}Il vient de jouer {enFrancais(dernierCoup(s))}.</small>}</span>
              </button>
            </li>
          ))}
        </ol>
      </>}
    </main>
  );
}
