import { useEffect, useMemo, useState } from 'preact/hooks';
import { OPENINGS } from '../contenu/openings.ts';
import { position } from '../logique/juger.ts';
import { enFrancais } from '../logique/notation.ts';
import { toc } from './bruit.ts';
import type { Ctx } from './contexte.ts';
import { Echiquier } from './Echiquier.tsx';
import { Fiche } from './Fiche.tsx';
import { Icone } from './Icone.tsx';

const AVANT = 700, PAS = 620;

/** Un opening sans leçons : ses premiers coups se jouent, et son idée tient en une phrase. */
export function Decouvrir({ ctx, opening }: { ctx: Ctx; opening: string }) {
  const o = OPENINGS.find((x) => x.id === opening)!;
  const coups = useMemo(() => o.coups.split(' '), [o]);
  const [n, setN] = useState(0);
  const [essai, setEssai] = useState(0);
  const { fen, uci } = useMemo(() => {
    const c = position(coups.slice(0, n).join(' '));
    return { fen: c.fen(), uci: c.history({ verbose: true }).at(-1)?.lan };
  }, [coups, n]);
  useEffect(() => {
    if (n >= coups.length) return;
    const t = setTimeout(() => { setN(n + 1); toc(); }, n ? PAS : AVANT);
    return () => clearTimeout(t);
  }, [n, essai]);
  return (
    <Fiche info={o} classe="decouvre" retour={() => ctx.aller('#/')}>
      <ol class="coups" aria-label="Premiers coups">
        {coups.map((c, i) => <li key={i} class={i < n - 1 ? 'vu' : i === n - 1 ? 'la' : ''}>{enFrancais(c)}</li>)}
      </ol>
      <Echiquier fen={fen} dernierCoup={uci} retourne={o.camp === 'noirs'} nom={`Premiers coups : ${coups.map(enFrancais).join(', ')}`} />
      <p class="style">{o.style}</p>
      <button class="gros" onClick={() => ctx.aller(`#/${opening}/intro`)}>Voir le film</button>
      <button class="gros pale" onClick={() => { setN(0); setEssai(essai + 1); }}><Icone nom="refaire" />Rejouer les coups</button>
      <p class="petit">Les leçons de cet opening ne sont pas encore prêtes.</p>
    </Fiche>
  );
}
