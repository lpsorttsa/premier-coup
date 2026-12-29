import { useMemo } from 'preact/hooks';
import { INFOS } from '../contenu/index.ts';
import { OPENINGS } from '../contenu/openings.ts';
import { STATIONS } from '../contenu/types.ts';
import { etat, ouvertureMaitrise, pourcent } from '../logique/progression.ts';
import { dateLisible, routeStation, type Ctx } from './contexte.ts';
import { Echiquier } from './Echiquier.tsx';
import { Icone } from './Icone.tsx';
import { apercu, prochaine } from './Ligne.tsx';
import { situationsDues } from './Revision.tsx';

export function Accueil({ ctx }: { ctx: Ctx }) {
  const o = OPENINGS[0]!;
  const suite = prochaine(ctx, o.id);
  const e = ctx.p.openings[o.id];
  const dues = situationsDues(ctx).length;
  const fen = useMemo(() => apercu(o.id, suite), [suite]);
  const pc = pourcent(ctx.p, o.id);
  const attente = etat(ctx.p, o.id, 'maitrise', ctx.auj) === 'attente';
  const debut = !e?.faites.length;

  return (
    <main class="page accueil">
      <header class="entete">
        <p class="marque"><svg viewBox="4 3 32 34" aria-hidden="true"><use href="#p-wp" /></svg>Premier coup</p>
        <button class="rond" onClick={() => ctx.aller('#/reglages')} aria-label="Sauvegarde et réglages"><Icone nom="reglages" /></button>
      </header>

      <section class="vedette">
        <div class="annonce">
          <h1>{o.nom}</h1>
          <p>{debut ? o.accroche : attente ? `Dernière station le ${dateLisible(ouvertureMaitrise(e!.melangeLe!))}.` : suite ? `Prochaine station : ${INFOS[suite].nom}` : 'Ligne complétée.'}</p>
          <button class="fil" onClick={() => ctx.aller(`#/${o.id}`)} aria-label={`Voir la ligne. ${pc} pour cent.`}>
            {STATIONS.map((s) => <i key={s} class={etat(ctx.p, o.id, s, ctx.auj)} />)}
            <b>{pc} %</b>
          </button>
          <div class="boutons">
            <button class="principal large" onClick={() => ctx.aller(routeStation(o.id, suite ?? 'melange'))}>
              {debut ? 'Commencer' : suite ? 'Continuer' : 'S’entraîner au mélange'}<Icone nom="suite" />
            </button>
            <button class="second" onClick={() => ctx.aller(`#/${o.id}`)}>Voir la ligne</button>
          </div>
        </div>
        <Echiquier fen={fen} nom="Position de la prochaine station" />
      </section>

      {dues > 0 && (
        <button class="revoir" onClick={() => ctx.aller('#/revoir')}>
          <span class="nombre">{dues}</span>
          <span><strong>À revoir aujourd’hui</strong><small>{dues === 1 ? 'Une situation ratée revient te voir.' : 'Des situations ratées reviennent te voir.'}</small></span>
          <Icone nom="suite" />
        </button>
      )}

      <section class="reseau">
        <h2>Autres destinations</h2>
        <ul>
          {OPENINGS.slice(1).map((x) => (
            <li key={x.id} style={{ '--c': x.couleur }}>
              <i class="chantier" /><span><strong>{x.nom}</strong><small>{x.accroche}</small></span><em>Bientôt</em>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
