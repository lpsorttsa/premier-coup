import { useMemo, useState } from 'preact/hooks';
import { CONTENUS, INFOS } from '../contenu/index.ts';
import { STATIONS, type Station as TStation } from '../contenu/types.ts';
import { tirer } from '../logique/melange.ts';
import { etat, marquerEtape, reussir, terminer } from '../logique/progression.ts';
import { noter } from '../logique/revisions.ts';
import { duPremierCoup, type Seance } from '../logique/seance.ts';
import { routeStation, type Ctx } from './contexte.ts';
import { Exercice } from './Exercice.tsx';
import { Lecon } from './Lecon.tsx';
import { Resultat } from './Resultat.tsx';

const SUR = 12, REQUIS = 10;

/** Leçon puis exercices pour une station ; tirage de 12 pour Mélange et Maîtrisé. */
export function Station({ ctx, opening, station }: { ctx: Ctx; opening: string; station: TStation }) {
  const contenu = CONTENUS[opening]!;
  const tirage = station === 'melange' || station === 'maitrise';
  const lecon = contenu.lecons.find((l) => l.station === station);
  const sauve = ctx.p.openings[opening];
  // Une station déjà franchie se rejoue au complet, sans toucher à ce qui est gagné.
  const [libre] = useState(() => etat(ctx.p, opening, station, ctx.auj) === 'faite');
  const [depart] = useState(() => (libre ? 0 : sauve?.etapes?.[station] ?? 0));
  const [enLecon, setEnLecon] = useState(!!lecon && depart < lecon.etapes.length);
  const [fin, setFin] = useState<Seance | null>(null);
  const [essai, setEssai] = useState(0);

  const toutes = useMemo(() => contenu.situations.filter((s) => s.station === station), [station]);
  const serie = useMemo(() => {
    if (tirage) return tirer(contenu.situations, SUR);
    const reste = toutes.filter((s) => libre || !sauve?.reussies.includes(s.id));
    return reste.length ? reste : toutes.slice(-1);
  }, [station, essai]);
  const quitter = () => ctx.aller(`#/${opening}`);
  const titre = INFOS[station].nom;

  if (fin) {
    const score = duPremierCoup(fin);
    const gagne = !tirage || score >= REQUIS;
    const i = STATIONS.indexOf(station);
    const suivante = STATIONS[i + 1];
    return (
      <Resultat station={station} gagne={gagne} score={score} total={fin.total} requis={tirage ? REQUIS : undefined}
        ratees={fin.ratees.map((id) => contenu.situations.find((s) => s.id === id)!)} ctx={ctx} opening={opening}
        suivante={suivante && etat(ctx.p, opening, suivante, ctx.auj) === 'ouverte' ? suivante : undefined}
        reprendre={() => { setFin(null); setEssai(essai + 1); }}
        aller={(s) => ctx.aller(routeStation(opening, s))} quitter={quitter} />
    );
  }

  if (lecon && enLecon) return (
    <Lecon titre={titre} lecon={lecon} depart={depart} total={lecon.etapes.length} quitter={quitter}
      onEtape={(n) => { if (!libre) ctx.maj((p) => marquerEtape(p, opening, station, n)); }}
      onFini={() => { if (!libre) ctx.maj((p) => marquerEtape(p, opening, station, lecon.etapes.length)); setEnLecon(false); }} />
  );

  return (
    <Exercice key={essai} titre={titre} situations={serie} verdicts={contenu.verdicts} revenir={!tirage} quitter={quitter}
      onVerdict={(id, ok) => ctx.maj((p) => {
        const q = noter(p, id, ok, ctx.auj);
        return ok && !libre && !tirage ? reussir(q, opening, id) : q;
      })}
      onFini={(s) => {
        if (!tirage || duPremierCoup(s) >= REQUIS) ctx.maj((p) => terminer(p, opening, station, ctx.auj));
        setFin(s);
      }} />
  );
}
