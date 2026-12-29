import { useEffect, useMemo, useState } from 'preact/hooks';
import type { Lecon as TLecon } from '../contenu/types.ts';
import { position } from '../logique/juger.ts';
import { enFrancais } from '../logique/notation.ts';
import { toc } from './bruit.ts';
import { Cadre } from './Cadre.tsx';
import { Echiquier } from './Echiquier.tsx';

/** Une étape à la fois : le coup se joue tout seul, ou c'est au joueur de le trouver. */
export function Lecon({ titre, lecon, depart, total, onEtape, onFini, quitter }: {
  titre: string; lecon: TLecon; depart: number; total: number;
  onEtape: (n: number) => void; onFini: () => void; quitter: () => void;
}) {
  const [n, setN] = useState(Math.min(depart, lecon.etapes.length - 1));
  const [joue, setJoue] = useState(false);
  const [indice, setIndice] = useState(false);
  const etape = lecon.etapes[n]!;

  const { avant, apres, uci } = useMemo(() => {
    const c = position(etape.avant);
    const avant = c.fen();
    if (!etape.coup) return { avant, apres: avant, uci: undefined };
    const m = c.move(etape.coup);
    return { avant, apres: c.fen(), uci: m.lan };
  }, [etape]);

  useEffect(() => {
    setJoue(false);
    setIndice(false);
    if (!etape.coup || etape.aTrouver) return;
    const t = setTimeout(() => { setJoue(true); toc(); }, 550);
    return () => clearTimeout(t);
  }, [etape]);

  const aller = (k: number) => { setN(k); onEtape(k); };
  const attend = !!etape.aTrouver && !joue;
  const suivant = () => (n + 1 < lecon.etapes.length ? aller(n + 1) : onFini());
  const montrer = !attend && (joue || !etape.coup);

  return (
    <Cadre titre={titre} avance={{ fait: n + 1, total }} quitter={quitter}
      plateau={
        <Echiquier fen={joue ? apres : avant} dernierCoup={joue ? uci : undefined} bloque={!attend}
          cases={montrer ? etape.cases : indice && uci ? [uci.slice(0, 2)] : undefined} fleches={montrer ? etape.fleches : undefined}
          onCoup={etape.aTrouver ? (u) => {
            if (u !== uci) { setIndice(true); return false; }
            setJoue(true);
            toc();
            return true;
          } : undefined} />
      }
      panneau={
        <div class="etape" key={n}>
          <h2>{etape.titre}</h2>
          <p>{etape.texte}</p>
          {etape.aTrouver && !joue && <p class="consigne">{indice ? 'Pas celui-là. La pièce à jouer est éclairée.' : 'À toi : joue ce coup sur l’échiquier.'}</p>}
          {etape.coup && joue && <p class="coup-joue">{enFrancais(etape.coup)}</p>}
        </div>
      }
      actions={<>
        <button class="second" disabled={n === 0} onClick={() => aller(n - 1)}>Précédent</button>
        <button class="principal" disabled={attend} onClick={suivant}>{n + 1 < lecon.etapes.length ? 'Suivant' : 'À toi de jouer'}</button>
      </>}
    />
  );
}
