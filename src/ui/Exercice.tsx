import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'preact/hooks';
import { verdictsDe } from '../contenu/index.ts';
import type { Situation, Verdicts } from '../contenu/types.ts';
import { juger, position, type Jugement } from '../logique/juger.ts';
import { avancer, creer, type Seance } from '../logique/seance.ts';
import { faux, juste, toc } from './bruit.ts';
import { Cadre } from './Cadre.tsx';
import { Echiquier } from './Echiquier.tsx';
import { Chemin } from './Chemin.tsx';
import { Rond } from './Icone.tsx';

type Phase = 'cherche' | 'reussi' | 'rate' | 'corrige' | 'corrige-fait';
const PAS = 850;

export function Exercice({ titre, situations, revenir, lecon, dernier, onVerdict, onFini, quitter }: {
  titre: string; situations: Situation[];
  /** Les situations ratées reviennent à la fin de la série. */
  revenir: boolean;
  /** De quelle leçon vient la position. Absent pendant un examen : il faut la reconnaître. */
  lecon?: ((id: string) => string) | undefined;
  /** Le dernier bouton, s'il ne mène pas à un résultat. */
  dernier?: string | undefined;
  onVerdict: (id: string, reussi: boolean) => void; onFini: (s: Seance) => void; quitter: () => void;
}) {
  const [seance, setSeance] = useState(() => creer(situations.map((s) => s.id), revenir));
  const [tour, setTour] = useState(0);
  const sit = situations.find((s) => s.id === seance.file[0])!;
  const { depart, camp } = useMemo(() => { const c = position(sit.avant); return { depart: c.fen(), camp: c.turn() }; }, [sit]);
  const [verdicts, setVerdicts] = useState<Verdicts | 'panne' | null>(null);
  const [phase, setPhase] = useState<Phase>('cherche');
  const [jugement, setJugement] = useState<Jugement | null>(null);
  const [vue, setVue] = useState<{ fen: string; coup?: string }>({ fen: depart });
  const [refus, setRefus] = useState(false);
  const minuterie = useRef(0);
  const bouton = useRef<HTMLButtonElement>(null);
  const zone = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let la = true;
    verdictsDe(situations).then((v) => { if (la) setVerdicts(v); }, () => { if (la) setVerdicts('panne'); });
    return () => { la = false; };
  }, []);
  useLayoutEffect(() => {
    setPhase('cherche'); setJugement(null); setVue({ fen: depart }); setRefus(false);
    return () => clearTimeout(minuterie.current);
  }, [depart, tour]);
  // Au clavier : l'échiquier quand c'est à toi, sinon l'action suivante.
  useEffect(() => {
    const cible = phase === 'cherche' || phase === 'corrige' ? zone.current?.closest('main')?.querySelector<HTMLElement>('.echiquier') : bouton.current;
    cible?.focus({ preventScroll: true });
  }, [phase, tour]);

  const fenApres = (coups: string[]) => {
    const c = position(sit.avant);
    for (const u of coups) c.move({ from: u.slice(0, 2), to: u.slice(2, 4), promotion: u[4] ?? 'q' });
    return c.fen();
  };

  const jouer = (uci: string): boolean => {
    if (phase === 'cherche') {
      if (!verdicts || verdicts === 'panne') return false;
      const j = juger(sit, verdicts, uci);
      setJugement(j);
      setVue({ fen: fenApres([uci]), coup: uci });
      toc();
      onVerdict(sit.id, j.reussi);
      if (j.reussi) { juste(); setPhase('reussi'); return true; }
      faux();
      setPhase('rate');
      const coups = [uci];
      const derouler = () => {
        const u = j.suite[coups.length - 1];
        if (!u) return;
        coups.push(u);
        setVue({ fen: fenApres(coups), coup: u });
        toc();
        minuterie.current = window.setTimeout(derouler, PAS);
      };
      minuterie.current = window.setTimeout(derouler, PAS);
      return true;
    }
    if (phase === 'corrige' && jugement) {
      if (uci !== jugement.plan.uci) { setRefus(true); return false; }
      setVue({ fen: fenApres([uci]), coup: uci });
      setPhase('corrige-fait');
      toc();
      return true;
    }
    return false;
  };

  const corriger = () => { clearTimeout(minuterie.current); setVue({ fen: depart }); setRefus(false); setPhase('corrige'); };
  const suivant = () => {
    const s = avancer(seance, phase === 'reussi');
    if (!s.file.length) return onFini(s);
    setSeance(s);
    setTour(tour + 1);
  };

  const faits = seance.total - seance.file.length + (phase === 'reussi' ? 1 : 0);
  const classe = phase === 'reussi' ? jugement!.v : phase === 'rate' ? jugement!.v : '';
  const planFleche = jugement ? [jugement.plan.uci] : [];

  return (
    <Cadre titre={titre} avance={{ fait: revenir ? faits : seance.total - seance.file.length + 1, total: seance.total }} quitter={quitter} question={sit.contexte} repondu={phase === 'reussi' || phase === 'rate' || phase === 'corrige-fait'}
      plateau={
        <Echiquier retourne={camp === 'b'} fen={vue.fen} dernierCoup={vue.coup} bloque={!verdicts || verdicts === 'panne' || (phase !== 'cherche' && phase !== 'corrige')} onCoup={jouer}
          fleches={phase === 'corrige' ? planFleche : phase === 'reussi' ? (jugement!.v === 'bon' ? planFleche : vue.coup === jugement!.plan.uci ? sit.fleches : undefined) : phase === 'corrige-fait' ? sit.fleches : undefined} />
      }
      panneau={
        verdicts === 'panne' ? (
          <div class="etape" ref={zone}><p class="consigne">Les réponses ne se chargent pas. Ta connexion est peut-être coupée.</p></div>
        ) : phase === 'cherche' ? (
          <div class="etape" key={`c${tour}`} ref={zone}>
            <p class="consigne">{seance.ratees.includes(sit.id) && <strong>Celle-là revient. </strong>}À toi de jouer, avec les {camp === 'w' ? 'Blancs' : 'Noirs'}.</p>
            {lecon?.(sit.id) && <p class="consigne">Leçon : <strong>{lecon(sit.id)}</strong></p>}
            <Chemin avant={sit.avant} />
          </div>
        ) : phase === 'corrige' ? (
          <div class="etape" key={`r${tour}`} ref={zone}>
            <h2>Le bon coup est {jugement!.plan.nom}</h2>
            <p>{refus ? 'Suis la flèche : c’est ce coup-là.' : 'Joue-le toi-même : on retient mieux avec la main.'}</p>
          </div>
        ) : phase === 'corrige-fait' ? (
          <div class="etape" key={`f${tour}`}>
            <h2>{jugement!.plan.nom}</h2>
            <p>{sit.pourquoi}</p>
            <p class="consigne">{revenir ? 'Cette situation revient à la fin, puis demain.' : 'Cette situation revient demain.'}</p>
          </div>
        ) : (
          <div class={`etape verdict ${classe}`} key={`v${tour}`}>
            <Rond nom={jugement!.reussi ? 'coche' : jugement!.v === 'moyen' ? 'presque' : 'croix'} />
            <div><h2>{jugement!.titre}</h2><p>{jugement!.texte}</p></div>
          </div>
        )
      }
      actions={
        verdicts === 'panne' ? <button class="gros" onClick={() => location.reload()}>Réessayer</button>
          : phase === 'cherche' || phase === 'corrige' ? null
          : phase === 'rate' ? <button ref={bouton} class="gros" onClick={corriger}>Voir le bon coup</button>
            : <button ref={bouton} class="gros" onClick={suivant}>{dernier && seance.file.length === 1 && (phase === 'reussi' || !revenir) ? dernier : 'Suivant'}</button>
      }
    />
  );
}
