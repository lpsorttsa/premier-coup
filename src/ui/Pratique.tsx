import { useMemo, useState } from 'preact/hooks';
import { CONTENUS } from '../contenu/index.ts';
import { tirer } from '../logique/melange.ts';
import { noter } from '../logique/revisions.ts';
import { duPremierCoup, type Seance } from '../logique/seance.ts';
import { aPratiquer, POSITIONS } from '../logique/suite.ts';
import type { Ctx } from './contexte.ts';
import { Exercice } from './Exercice.tsx';
import { Fin, Ratees, Score } from './Fin.tsx';

/** Dix positions des leçons finies, dans le désordre. */
export function Pratique({ ctx, opening }: { ctx: Ctx; opening: string }) {
  const contenu = CONTENUS[opening]!;
  const [essai, setEssai] = useState(0);
  const [fin, setFin] = useState<Seance | null>(null);
  const serie = useMemo(() => tirer(aPratiquer(ctx.p, opening, contenu), POSITIONS), [essai]);
  const quitter = () => ctx.aller(`#/${opening}`);
  if (fin) return (
    <Fin gagne={!fin.ratees.length} titre={fin.ratees.length ? 'Série finie' : 'Sans faute'} actions={<>
      <button class="gros" onClick={() => { setFin(null); setEssai(essai + 1); }}>Une autre série</button>
      <button class="gros pale" onClick={quitter}>J’ai fini</button>
    </>}>
      <Score score={duPremierCoup(fin)} total={fin.total} />
      <Ratees situations={fin.ratees.map((id) => contenu.situations.find((s) => s.id === id)!)} />
    </Fin>
  );
  return (
    <Exercice key={essai} titre="Au hasard" situations={serie} verdicts={contenu.verdicts} revenir={false} quitter={quitter}
      onVerdict={(id, ok) => ctx.maj((p) => noter(p, id, ok, ctx.auj))} onFini={setFin} />
  );
}
