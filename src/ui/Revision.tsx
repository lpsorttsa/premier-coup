import { useState } from 'preact/hooks';
import { CONTENUS } from '../contenu/index.ts';
import type { Situation, Verdicts } from '../contenu/types.ts';
import { aRevoir, noter } from '../logique/revisions.ts';
import type { Ctx } from './contexte.ts';
import { Exercice } from './Exercice.tsx';
import { Fin } from './Fin.tsx';

const TOUTES: Situation[] = Object.values(CONTENUS).flatMap((c) => c.situations);
const VERDICTS: Verdicts = Object.assign({}, ...Object.values(CONTENUS).map((c) => c.verdicts));

/** Positions dues aujourd'hui, sans celles qu'une ancienne version de l'app aurait connues. */
export const situationsDues = (ctx: Ctx, opening?: string): Situation[] =>
  aRevoir(ctx.p, ctx.auj).flatMap((id) => (opening && !CONTENUS[opening]!.situations.some((s) => s.id === id) ? [] : TOUTES.find((s) => s.id === id) ?? []));

/** Sans `opening`, tout ce qui est dû (depuis l'accueil). */
export function Revision({ ctx, opening }: { ctx: Ctx; opening?: string | undefined }) {
  const [serie] = useState(() => situationsDues(ctx, opening));
  const [fini, setFini] = useState(false);
  const quitter = () => ctx.aller(opening ? `#/${opening}` : '#/');
  if (!serie.length || fini) return (
    <Fin gagne={fini} titre={fini ? 'Tout est revu' : 'Rien à revoir aujourd’hui'} actions={<button class="gros" onClick={quitter}>{opening ? 'J’ai fini' : 'Retour à l’accueil'}</button>}>
      <p>{fini ? 'Celles que tu as réussies reviendront plus tard, de moins en moins souvent.' : 'Les positions que tu rates apparaissent ici le lendemain.'}</p>
    </Fin>
  );
  return (
    <Exercice titre="À revoir" situations={serie} verdicts={VERDICTS} revenir quitter={quitter}
      onVerdict={(id, ok) => ctx.maj((p) => noter(p, id, ok, ctx.auj))} onFini={() => setFini(true)} />
  );
}
