import { useMemo, useState } from 'preact/hooks';
import { chapitre, CONTENUS } from '../contenu/index.ts';
import type { IdChapitre } from '../contenu/types.ts';
import { finirSeul } from '../logique/chapitres.ts';
import { reussir } from '../logique/progression.ts';
import { noter } from '../logique/revisions.ts';
import { duPremierCoup, type Seance } from '../logique/seance.ts';
import { serie } from '../logique/suite.ts';
import type { Ctx } from './contexte.ts';
import { Exercice } from './Exercice.tsx';
import { Fin, Ratees, Score } from './Fin.tsx';
import { Lecon } from './Lecon.tsx';

/** Les exercices d'une leçon finie : d'abord la refaire sans les flèches, puis des séries de cinq, seulement sur demande. */
export function Exercer({ ctx, opening, id }: { ctx: Ctx; opening: string; id: IdChapitre }) {
  const contenu = CONTENUS[opening]!, ch = chapitre(opening, id);
  const [seul, setSeul] = useState(() => !ch.exercices.length || !ctx.p.openings[opening]?.seuls?.includes(id));
  const [essai, setEssai] = useState(0);
  const [fin, setFin] = useState<Seance | null>(null);
  const positions = useMemo(() => serie(ctx.p, opening, ch, contenu.situations), [essai, seul]);
  const quitter = () => ctx.aller(`#/${opening}`);
  const encore = (deMemoire: boolean) => { setFin(null); setSeul(deMemoire); setEssai(essai + 1); };
  const fini = <button class={ch.exercices.length ? 'gros pale' : 'gros'} onClick={quitter}>J’ai fini</button>;

  if (seul) return (
    <Lecon key={essai} chapitre={ch} seul quitter={quitter} onFini={() => ctx.maj((p) => finirSeul(p, opening, id))}
      bilan={<p>Refaite de mémoire.</p>}
      actions={<>{fini}{ch.exercices.length > 0 && <button class="gros" onClick={() => encore(false)}>{Math.min(5, ch.exercices.length)} positions</button>}</>} />
  );
  if (fin) return (
    <Fin gagne={!fin.ratees.length} titre={fin.ratees.length ? 'Série finie' : 'Sans faute'} actions={<>
      <button class="gros" onClick={() => encore(false)}>Une autre série</button>
      <button class="gros pale" onClick={() => encore(true)}>Refaire sans les flèches</button>
      {fini}
    </>}>
      <Score score={duPremierCoup(fin)} total={fin.total} />
      <Ratees situations={fin.ratees.map((x) => contenu.situations.find((s) => s.id === x)!)} />
    </Fin>
  );
  return (
    <Exercice key={essai} titre={ch.nom} situations={positions} verdicts={contenu.verdicts} revenir quitter={quitter}
      onVerdict={(x, ok) => ctx.maj((p) => { const q = noter(p, x, ok, ctx.auj); return ok ? reussir(q, opening, x) : q; })} onFini={setFin} />
  );
}
