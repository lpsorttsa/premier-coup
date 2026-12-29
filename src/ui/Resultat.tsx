import { INFOS } from '../contenu/index.ts';
import { STATIONS, type Situation, type Station } from '../contenu/types.ts';
import { ouvertureMaitrise } from '../logique/progression.ts';
import { dateLisible, type Ctx } from './contexte.ts';

export function Resultat({ station, gagne, score, total, requis, ratees, suivante, ctx, opening, reprendre, aller, quitter }: {
  station: Station; gagne: boolean; score: number; total: number; requis: number | undefined; ratees: Situation[];
  suivante: Station | undefined; ctx: Ctx; opening: string; reprendre: () => void; aller: (s: Station) => void; quitter: () => void;
}) {
  const melangeLe = ctx.p.openings[opening]?.melangeLe;
  // Le train roule de la station franchie vers la suivante ; à la fin, il entre au terminus.
  const [de, vers] = station === 'maitrise' ? (['melange', 'maitrise'] as const) : ([station, STATIONS[STATIONS.indexOf(station) + 1]!] as const);
  return (
    <main class="page centre resultat">
      {gagne && (
        <div class="trajet" aria-hidden="true">
          <i class="voie" /><i class="arret depart" /><i class="arret arrivee" /><i class="train" />
          <span>{INFOS[de].nom}</span><span>{INFOS[vers].nom}</span>
        </div>
      )}
      <h1>{station === 'maitrise' && gagne ? 'Tu maîtrises le London' : gagne ? 'Station franchie' : 'Pas encore'}</h1>
      <p class="score"><strong>{score}</strong> sur {total} du premier coup</p>
      {!gagne && <p>Il en faut {requis}. Regarde ce qui a accroché, puis reprends : le tirage sera différent.</p>}
      {gagne && station === 'melange' && melangeLe && <p>Laisse reposer. La dernière station ouvre le {dateLisible(ouvertureMaitrise(melangeLe))} : si tu réussis encore, c’est acquis.</p>}
      {gagne && station === 'maitrise' && <p>Une semaine plus tard, tout est encore là. Il ne reste qu’à le jouer pour vrai.</p>}
      {ratees.length > 0 && (
        <section class="a-revoir">
          <h2>{ratees.length === 1 ? 'Une situation reviendra demain' : `${ratees.length} situations reviendront demain`}</h2>
          <ul>{ratees.map((s) => <li key={s.id}>{s.contexte}</li>)}</ul>
        </section>
      )}
      <div class="actions">
        <button class="second" onClick={quitter}>Voir la ligne</button>
        {!gagne ? <button class="principal" onClick={reprendre}>Nouveau tirage</button>
          : suivante ? <button class="principal" onClick={() => aller(suivante)}>{INFOS[suivante].nom}</button> : null}
      </div>
    </main>
  );
}
