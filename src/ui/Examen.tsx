import { useMemo, useState } from 'preact/hooks';
import { CONTENUS, EXAMENS, type Examen as TExamen } from '../contenu/index.ts';
import { OPENINGS } from '../contenu/openings.ts';
import { tirer } from '../logique/melange.ts';
import { ouvertureMaitrise, terminer } from '../logique/progression.ts';
import { noter } from '../logique/revisions.ts';
import { duPremierCoup, type Seance } from '../logique/seance.ts';
import { dateLisible, type Ctx } from './contexte.ts';
import { Exercice } from './Exercice.tsx';
import { Fin, Ratees, Score } from './Fin.tsx';

const SUR = 12, REQUIS = 10;

/** Mélange et Maîtrisé : douze positions, dix bonnes du premier coup. */
export function Examen({ ctx, opening, station }: { ctx: Ctx; opening: string; station: TExamen }) {
  const contenu = CONTENUS[opening]!;
  const [essai, setEssai] = useState(0);
  const [fin, setFin] = useState<Seance | null>(null);
  const serie = useMemo(() => tirer(contenu.situations, SUR), [essai]);
  const quitter = () => ctx.aller(`#/${opening}`);
  if (fin) {
    const score = duPremierCoup(fin), gagne = score >= REQUIS, maitrise = station === 'maitrise' && gagne;
    const e = ctx.p.openings[opening];
    return (
      <Fin gagne={gagne} titre={maitrise ? `Tu maîtrises ${OPENINGS.find((o) => o.id === opening)!.le}` : gagne ? 'Mélange réussi' : 'Pas encore'} actions={<>
        {!gagne && <button class="gros" onClick={() => { setFin(null); setEssai(essai + 1); }}>Nouveau tirage</button>}
        <button class={gagne ? 'gros' : 'gros pale'} onClick={quitter}>J’ai fini</button>
      </>}>
        <Score score={score} total={fin.total} />
        {!gagne && <p>Il en faut {REQUIS}. Regarde ce qui a accroché, puis reprends : le tirage sera différent.</p>}
        {gagne && station === 'melange' && !e?.faites.includes('maitrise') && e?.melangeLe && <p>Laisse reposer. « Maîtrisé » ouvre le {dateLisible(ouvertureMaitrise(e.melangeLe))} : si tu réussis encore, c’est acquis.</p>}
        {maitrise && <p>Une semaine plus tard, tout est encore là. Il ne reste qu’à le jouer pour vrai.</p>}
        <Ratees situations={fin.ratees.map((id) => contenu.situations.find((s) => s.id === id)!)} />
      </Fin>
    );
  }
  return (
    <Exercice key={essai} titre={EXAMENS[station].nom} situations={serie} revenir={false} quitter={quitter}
      onVerdict={(id, ok) => ctx.maj((p) => noter(p, id, ok, ctx.auj))}
      onFini={(s) => { if (duPremierCoup(s) >= REQUIS) ctx.maj((p) => terminer(p, opening, station, ctx.auj)); setFin(s); }} />
  );
}
