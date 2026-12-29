import { useState } from 'preact/hooks';
import { CONTENUS } from '../contenu/index.ts';
import type { Situation, Verdicts } from '../contenu/types.ts';
import { aRevoir, noter } from '../logique/revisions.ts';
import type { Ctx } from './contexte.ts';
import { Exercice } from './Exercice.tsx';

const TOUTES: Situation[] = Object.values(CONTENUS).flatMap((c) => c.situations);
const VERDICTS: Verdicts = Object.assign({}, ...Object.values(CONTENUS).map((c) => c.verdicts));

/** Situations dues aujourd'hui, sans celles qu'une ancienne version de l'app aurait connues. */
export const situationsDues = (ctx: Ctx): Situation[] =>
  aRevoir(ctx.p, ctx.auj).flatMap((id) => TOUTES.find((s) => s.id === id) ?? []);

export function Revision({ ctx }: { ctx: Ctx }) {
  const [serie] = useState(() => situationsDues(ctx));
  const [fini, setFini] = useState(false);
  const quitter = () => ctx.aller('#/');
  if (!serie.length || fini) return (
    <main class="page centre">
      <h1>{fini ? 'Tout est revu' : 'Rien à revoir aujourd’hui'}</h1>
      <p>{fini ? 'Celles que tu as réussies reviendront plus tard, de moins en moins souvent.' : 'Les situations que tu rates apparaissent ici le lendemain.'}</p>
      <button class="principal" onClick={quitter}>Retour à l’accueil</button>
    </main>
  );
  return (
    <Exercice titre="À revoir" situations={serie} verdicts={VERDICTS} revenir quitter={quitter}
      onVerdict={(id, ok) => ctx.maj((p) => noter(p, id, ok, ctx.auj))} onFini={() => setFini(true)} />
  );
}
