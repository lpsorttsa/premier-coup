import type { ComponentChildren } from 'preact';
import { useEffect, useMemo, useRef, useState } from 'preact/hooks';
import type { Chapitre } from '../contenu/types.ts';
import { trame, trameEpilogue } from '../logique/lecon.ts';
import { enFrancais } from '../logique/notation.ts';
import { juste, prise, toc } from './bruit.ts';
import { Cadre } from './Cadre.tsx';
import { Echiquier } from './Echiquier.tsx';
import { Rond } from './Icone.tsx';

type Phase = 'but' | 'jeu' | 'epilogue' | 'fin';
/** Le temps de voir ce que ton coup change, avant la réponse. */
const REGARDER = 1100, DEPART = 700, PAS = 1000;

/** Une leçon : le but, puis chaque coup joué par l'élève, de son côté de l'échiquier. `seul` : la même chose de mémoire, sans flèche ni phrase. */
export function Lecon({ chapitre: ch, seul = false, onFini, quitter, bilan, actions }: {
  chapitre: Chapitre; seul?: boolean; onFini: () => void; quitter: () => void;
  /** Sous la phrase à retenir. */
  bilan: ComponentChildren; actions: ComponentChildren;
}) {
  const { depart, plis, camp } = useMemo(() => trame(ch), [ch]);
  const apres = useMemo(() => (seul ? undefined : trameEpilogue(ch)), [ch, seul]);
  const [phase, setPhase] = useState<Phase>(seul ? 'jeu' : 'but');
  const [n, setN] = useState(0); // demi-coups joués dans la leçon
  const [k, setK] = useState(0); // demi-coups joués dans l'épilogue
  const [refus, setRefus] = useState(0);
  const [aide, setAide] = useState(false);
  const zone = useRef<HTMLDivElement>(null);

  const cherche = seul || !!ch.sansFleche;
  const pli = plis[n], joue = plis[n - 1];
  const aToi = phase === 'jeu' && !!pli?.coup;
  const numero = plis.slice(0, n + 1).filter((p) => p.coup).length; // ton coup en cours, ou le dernier joué
  const faits = plis.slice(0, n).filter((p) => p.coup).length;

  useEffect(() => {
    if (phase !== 'jeu' || pli?.coup) return;
    const t = setTimeout(() => {
      if (pli) { setN(n + 1); (pli.san.includes('x') ? prise : toc)(); return; }
      if (apres) { setPhase('epilogue'); return; }
      setPhase('fin');
      juste();
    }, n ? REGARDER : DEPART);
    return () => clearTimeout(t);
  }, [phase, n]);
  // La leçon compte dès le dernier coup joué : partir pendant l'épilogue ne la perd pas.
  useEffect(() => { if (n === plis.length) onFini(); }, [n]);
  useEffect(() => {
    const p = phase === 'epilogue' ? apres?.plis[k] : undefined;
    if (!p) return;
    const t = setTimeout(() => { setK(k + 1); (p.san.includes('x') ? prise : toc)(); }, PAS);
    return () => clearTimeout(t);
  }, [phase, k]);
  // Au clavier : l'échiquier quand c'est à toi, sinon le bouton principal.
  useEffect(() => {
    zone.current?.closest('main')?.querySelector<HTMLElement>(phase === 'jeu' ? '.echiquier' : '.actions .gros:not(.pale)')?.focus({ preventScroll: true });
  }, [phase, aide]);

  const jouer = (uci: string): boolean => {
    if (!aToi) return false;
    if (uci !== pli!.uci) { setRefus(refus + 1); return false; }
    setRefus(0);
    setAide(false);
    setN(n + 1);
    (pli!.san.includes('x') ? prise : toc)();
    return true;
  };

  const vueBut = phase === 'but', vueApres = phase === 'epilogue' && apres;
  const finApres = vueApres && k === apres.plis.length;
  const fleche = aToi && (!cherche || aide || refus > 1);
  const position = vueApres ? { fen: apres.plis[k - 1]?.fen ?? apres.depart, uci: apres.plis[k - 1]?.uci }
    : vueBut ? { fen: plis.at(-1)!.fen, uci: undefined } : { fen: joue?.fen ?? depart, uci: joue?.uci };
  const reponse = aToi && joue && !joue.coup ? `Il joue ${enFrancais(joue.san)}. ` : '';
  const montre = vueBut || phase === 'fin' ? ch.but : finApres ? ch.epilogue : phase === 'jeu' && !seul ? joue?.coup : undefined;
  const cases = aToi ? (cherche && refus === 1 ? [pli!.uci.slice(0, 2)] : undefined) : montre?.cases;

  const question = vueBut ? ch.but.dit : vueApres ? ch.epilogue!.dit : phase === 'fin' ? ch.retenir
    : seul ? 'De mémoire : rejoue la leçon sans les flèches.' : plis.find((p, i) => i >= n && p.coup)?.coup?.dit ?? ch.coups.at(-1)!.dit;

  return (
    <Cadre titre={ch.nom} avance={{ fait: phase === 'fin' ? ch.coups.length : faits, total: ch.coups.length }} quitter={quitter}
      question={phase === 'jeu' && !seul && !aToi && joue?.coup ? joue.coup.dit : question} repondu={phase === 'fin' || phase === 'epilogue'}
      plateau={
        <Echiquier retourne={camp === 'b'} fen={position.fen} dernierCoup={position.uci} bloque={!aToi} onCoup={phase === 'jeu' ? jouer : undefined}
          cases={cases} fleches={aToi ? [...(seul ? [] : pli!.coup!.menace ?? []), ...(fleche ? [pli!.uci.slice(0, 4)] : [])] : montre?.fleches} />
      }
      panneau={
        <div class={`etape${phase === 'fin' ? ' verdict idee' : ''}`} ref={zone}>
          {vueBut ? <p class="consigne">Voilà le but. Tu as {ch.coups.length} coups à jouer.</p>
            : vueApres ? <p class="consigne">{ch.epilogue!.piege ? 'Le piège : ce coup-là, on ne le joue pas.' : 'Ça arrive aussi.'}</p>
              : phase === 'fin' ? <><Rond nom="coche" /><div class="bilan">{bilan}</div></>
                : <>
                  <ol class="coups" aria-label="Coups de la leçon">
                    {ch.coups.map((c, i) => (i < faits || !cherche) && (
                      <li key={i} class={i < faits ? 'vu' : i === numero - 1 ? 'la' : ''} aria-current={i === faits ? 'step' : undefined}>{enFrancais(c.san)}</li>
                    ))}
                  </ol>
                  <p class="consigne" aria-live="polite">
                    {reponse && <span class={cherche && !refus && !fleche ? undefined : 'invisible'}>{reponse}</span>}
                    {fleche && (cherche || refus) ? `${refus ? 'Pas celui-là. ' : ''}Le coup est ${enFrancais(pli!.san)} : suis la flèche.`
                      : refus > 0 && aToi ? 'Pas celui-là. La pièce à jouer est éclairée.'
                      : cherche ? `Coup ${numero || 1} sur ${ch.coups.length}` : ch.id === 'depart' && aToi && !faits ? 'Touche le pion, puis la case au bout de la flèche.' : ''}
                  </p>
                </>}
        </div>
      }
      actions={
        vueBut ? <button class="gros" onClick={() => setPhase('jeu')}>Commencer</button>
          : vueApres ? <button class="gros" onClick={() => { setPhase('fin'); juste(); }}>Compris</button>
            : phase === 'fin' ? actions
              : cherche ? <button class="gros pale" disabled={!aToi || fleche} onClick={() => setAide(true)}>Montre-moi</button> : null
      }
    />
  );
}
