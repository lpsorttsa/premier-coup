import { useMemo } from 'preact/hooks';
import { CONTENUS, INFOS } from '../contenu/index.ts';
import { OPENINGS } from '../contenu/openings.ts';
import { STATIONS, type Station } from '../contenu/types.ts';
import { position } from '../logique/juger.ts';
import { etat, ouvertureMaitrise, pourcent, type EtatStation } from '../logique/progression.ts';
import { dateLisible, routeStation, type Ctx } from './contexte.ts';
import { Echiquier } from './Echiquier.tsx';
import { Icone } from './Icone.tsx';

/** Première station qu'on peut jouer, s'il en reste une. */
export const prochaine = (ctx: Ctx, opening: string): Station | undefined =>
  STATIONS.find((s) => etat(ctx.p, opening, s, ctx.auj) === 'ouverte');

/** Position qui résume une station : le coup adverse, ou la position rêvée. */
export function apercu(opening: string, s: Station | undefined): string {
  const [bases, ...reponses] = CONTENUS[opening]!.lecons;
  // Une réponse montre le coup de l'adversaire ; tout le reste montre la position rêvée.
  const e = reponses.find((l) => l.station === s)?.etapes[0] ?? bases!.etapes.findLast((x) => x.coup)!;
  const c = position(e.avant);
  if (e.coup) c.move(e.coup);
  return c.fen();
}

export function Ligne({ ctx, opening }: { ctx: Ctx; opening: string }) {
  const info = OPENINGS.find((o) => o.id === opening)!;
  const suite = prochaine(ctx, opening);
  const e = ctx.p.openings[opening];
  const fen = useMemo(() => apercu(opening, suite), [opening, suite]);
  const pc = pourcent(ctx.p, opening);
  const mot = (s: Station, x: EtatStation) =>
    x === 'faite' ? 'Fait' : x === 'attente' ? `Ouvre le ${dateLisible(ouvertureMaitrise(e!.melangeLe!))}`
      : x === 'ouverte' ? (e?.etapes?.[s] || e?.reussies.some((r) => r.startsWith(`${opening}-${s}-`)) ? 'Continuer' : 'Commencer') : 'Fermée';

  return (
    <main class="page ligne">
      <header class="entete">
        <button class="rond" onClick={() => ctx.aller('#/')} aria-label="Retour à l’accueil"><Icone nom="retour" /></button>
        <h1>{info.nom}</h1>
        <span class="pc" aria-label={`${pc} pour cent`}>{pc} %</span>
      </header>
      <ol class="stations">
        {STATIONS.map((s) => {
          const x = etat(ctx.p, opening, s, ctx.auj);
          const jouable = x === 'ouverte' || x === 'faite';
          return (
            <li key={s} class={`station ${x}${s === suite ? ' ici' : ''}`}>
              <button disabled={!jouable} onClick={() => ctx.aller(routeStation(opening, s))}>
                <span class="arret">{x === 'faite' && <Icone nom="coche" />}{x === 'fermee' && <Icone nom="cadenas" />}{x === 'attente' && <Icone nom="horloge" />}</span>
                <span class="texte"><strong>{INFOS[s].nom}</strong><small>{INFOS[s].detail}</small></span>
                <span class={x === 'fermee' ? 'invisible' : 'etat'}>{mot(s, x)}</span>
              </button>
            </li>
          );
        })}
      </ol>
      <aside class="apercu">
        <Echiquier fen={fen} nom={`Position : ${suite ? INFOS[suite].nom : info.nom}`} />
        {suite && <button class="principal large" onClick={() => ctx.aller(routeStation(opening, suite))}>{INFOS[suite].nom}<Icone nom="suite" /></button>}
      </aside>
    </main>
  );
}
