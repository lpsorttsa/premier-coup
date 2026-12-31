import type { Chess } from 'chess.js';
import { useEffect, useMemo, useRef, useState } from 'preact/hooks';
import { CONTENUS, verdictsDe } from '../contenu/index.ts';
import type { Verdicts } from '../contenu/types.ts';
import { OPENINGS } from '../contenu/openings.ts';
import { choisirCoup, choisirReponse, choisirSurprise, FORCES, NIVEAUX, tirerSurprise, type Niveau } from '../logique/adversaire.ts';
import { estFait } from '../logique/chapitres.ts';
import { juger, raconter } from '../logique/juger.ts';
import { cle, faireLivre, type Livre } from '../logique/livre.ts';
import type { Ligne, Moteur } from '../logique/moteur.ts';
import { enFrancais, NOMS } from '../logique/notation.ts';
import { aide, attendu, connu, COUPS_AIDES, finDe, jouerUci, peser, PROFONDEUR, rejouer, TROP, type CoupJoue, type Fin as Issue } from '../logique/partie.ts';
import { chargerParties, garderParties, noterVue, type EnCours, type Parties } from '../logique/parties.ts';
import { BilanPartie } from './Bilan.tsx';
import { faux, toc } from './bruit.ts';
import { Cadre } from './Cadre.tsx';
import type { Ctx } from './contexte.ts';
import { Echiquier } from './Echiquier.tsx';
import { Icone, Rond } from './Icone.tsx';
import { vraiMoteur } from './moteur.ts';

const stockage = (): Storage | null => { try { return window.localStorage; } catch { return null; } };
const pause = (ms: number) => new Promise((r) => { setTimeout(r, ms); });
/** L'adversaire ne répond jamais plus vite que ça : on a le temps de voir son coup. */
const REFLEXION = 700;
const vers = (c: Chess, san: string) => { const m = c.move(san); c.undo(); return m.lan; };

export interface Finie { coups: CoupJoue[]; fin: Issue; repris: number }

/** Une partie complète : choisir la force, jouer, puis le bilan. */
export function Partie({ ctx, opening, moteur: ouvrir = vraiMoteur, hasard = Math.random }: { ctx: Ctx; opening: string; moteur?: () => Moteur; hasard?: () => number }) {
  const info = OPENINGS.find((o) => o.id === opening)!, camp = info.camp === 'blancs' ? 'w' : 'b';
  const livre = useMemo(() => faireLivre(CONTENUS[opening]!, camp), [opening]);
  const [parties, setParties] = useState<Parties>(() => chargerParties(stockage()));
  const [jeu, setJeu] = useState<EnCours | null>(null);
  const [finie, setFinie] = useState<Finie | null>(null);
  const moteur = useRef<Moteur | null>(null);
  useEffect(() => () => moteur.current?.fermer(), []);
  const garder = (f: (p: Parties) => Parties) => setParties((p) => { const q = f(p); garderParties(stockage(), q); return q; });
  const quitter = () => ctx.aller(`#/${opening}`);
  const commencer = (e: EnCours) => { moteur.current ??= ouvrir(); setFinie(null); setJeu(e); };
  const neuve = (niveau: Niveau): EnCours => ({ opening, niveau, coups: [], surprise: tirerSurprise(hasard), repris: 0 });
  const sans = (p: Parties): Parties => { const { [opening]: _, ...enCours } = p.enCours; return { ...p, enCours }; };

  if (finie) return <BilanPartie {...finie} livre={livre} camp={camp} moteur={moteur.current!} quitter={quitter} rejouer={() => commencer(neuve(parties.niveau))} />;
  if (jeu) return (
    <Jeu key={jeu.coups.length ? 'reprise' : `neuve${jeu.surprise}`} ctx={ctx} depart={jeu} livre={livre} camp={camp} moteur={moteur.current!} hasard={hasard} quitter={quitter}
      fois={(k) => parties.vues[opening]?.[k] ?? 0} vue={(k) => garder((p) => noterVue(p, opening, k))}
      garder={(enCours) => garder((p) => ({ ...p, enCours: { ...p.enCours, [opening]: enCours } }))}
      finir={(f) => { garder(sans); setJeu(null); setFinie(f); }} />
  );
  const reste = parties.enCours[opening];
  return (
    <main class="page reglages" tabIndex={-1}>
      <header class="entete">
        <button class="rond" onClick={quitter} aria-label="Retour"><Icone nom="retour" /></button>
        <h1>Jouer une partie</h1>
      </header>
      <section>
        <p>Une partie complète, du début à la fin. L’app t’aide pendant l’ouverture. Après, tu joues seul, et elle te montre tes erreurs à la fin.</p>
        {reste && <button class="gros" onClick={() => commencer(reste)}>Reprendre ma partie</button>}
        <fieldset class="niveaux">
          <legend>Ton adversaire</legend>
          {NIVEAUX.map((n) => (
            <label key={n}>
              <input type="radio" name="niveau" value={n} checked={parties.niveau === n} onChange={() => garder((p) => ({ ...p, niveau: n }))} />
              <span class="quoi"><strong>{FORCES[n].nom}</strong><small>{FORCES[n].detail}</small></span>
            </label>
          ))}
        </fieldset>
        <button class={reste ? 'gros pale' : 'gros'} onClick={() => commencer(neuve(parties.niveau))}>{reste ? 'Nouvelle partie' : 'Commencer'}</button>
      </section>
    </main>
  );
}

type Phase = 'lui' | 'toi' | 'juge' | 'refus' | 'promotion' | 'abandon' | 'finie' | 'panne';
interface Mot { titre?: string; texte: string }

function Jeu({ ctx, depart, livre, camp, moteur, hasard, fois, vue, garder, finir, quitter }: {
  ctx: Ctx; depart: EnCours; livre: Livre; camp: 'w' | 'b'; moteur: Moteur; hasard: () => number;
  fois: (cle: string) => number; vue: (cle: string) => void; garder: (e: EnCours) => void; finir: (f: Finie) => void; quitter: () => void;
}) {
  const info = OPENINGS.find((o) => o.id === depart.opening)!, chapitres = CONTENUS[depart.opening]!.chapitres;
  /** La partie. Les coups y sont complétés plus tard par leur jugement : on ne redessine pas pour ça. */
  const partie = useRef<EnCours>({ ...depart, coups: depart.coups.map((x) => ({ ...x })) });
  const attente = useRef<Promise<unknown>[]>([]);
  const vivant = useRef(true), fini = useRef(false);
  const [n, setN] = useState(partie.current.coups.length);
  const [phase, setPhase] = useState<Phase>('lui');
  const [mot, setMot] = useState<Mot | null>(null);
  const [fleche, setFleche] = useState<string | null>(null);
  const [essaye, setEssaye] = useState<{ uci: string; perte?: number; mieux?: string; raison?: string } | null>(null);
  const [choix, setChoix] = useState<string | null>(null);
  const mieux = useRef<Promise<Ligne> | null>(null);
  const bouton = useRef<HTMLButtonElement>(null), zone = useRef<HTMLDivElement>(null);
  const { coups } = partie.current;
  const c = useMemo(() => rejouer(coups), [n]);
  const fen = c.fen(), page = livre.get(cle(fen)), aidee = aide(coups, fen, livre), requis = attendu(info.coups, coups);

  /** Les verdicts des exercices, s'ils arrivent. Sinon, le moteur juge seul. */
  const verdicts = useRef<Verdicts | null>(null);
  useEffect(() => { verdictsDe(CONTENUS[depart.opening]!.situations).then((v) => { verdicts.current = v; }, () => {}); noterRestes(); }, []);
  useEffect(() => { vivant.current = true; return () => { vivant.current = false; }; }, []);
  /** Rien ne change après avoir quitté l'écran. Une panne du moteur se dit, elle ne fige pas la partie. */
  const suivre = (f: () => Promise<void>) => { f().catch(() => { if (vivant.current) setPhase('panne'); }); };
  const ajouter = (x: CoupJoue) => {
    if (!vivant.current) return;
    coups.push(x); garder({ ...partie.current }); toc();
    setPhase('lui'); setFleche(null); setEssaye(null); setN(coups.length);
  };
  const terminer = async (fin: Issue) => {
    setPhase('finie');
    // Un moteur tombé a pu laisser des coups sans jugement : on les redemande une fois.
    const juges = async () => { await Promise.all(attente.current); if (manque()) { noterRestes(); await Promise.all(attente.current); } };
    await Promise.all([Promise.race([juges(), pause(15000)]), pause(fin.raison ? 1200 : 0)]);
    fini.current = true;
    if (vivant.current) finir({ coups, fin, repris: partie.current.repris });
  };

  /** Juge un coup en arrière-plan, pour le bilan. */
  const noter = (x: CoupJoue, avant: Chess, meilleur?: Promise<Ligne>) => {
    const suite = (meilleur ?? moteur.analyser(avant.fen(), PROFONDEUR).then(([l]) => l!)).then((l) => peser(moteur, avant, x.uci, l))
      .then((a) => { x.perte = a.perte; x.mieux = a.mieux.uci; if (vivant.current && !fini.current) garder({ ...partie.current }); }).catch(() => {});
    attente.current.push(suite);
  };
  const manque = () => coups.some((x, i) => (i % 2 === 0) === (camp === 'w') && x.perte === undefined);
  const noterRestes = () => { const q = rejouer([]); for (const x of coups) { if (q.turn() === camp && x.perte === undefined) noter(x, rejouer(q.history({ verbose: true }).map((m) => ({ uci: m.lan })))); jouerUci(q, x.uci); } };

  const repondre = async () => {
    const debut = pause(REFLEXION), connus = [...page?.adverse.keys() ?? []];
    const rang = Math.floor(n / 2) - Math.floor((info.coups.split(' ').length + (camp === 'w' ? 0 : 1)) / 2);
    let uci: string | null = null, dit: Mot | null = null;
    const suivait = dansLivre(coups, livre);
    if (!requis && connus.length && suivait && partie.current.surprise !== null && rang >= partie.current.surprise) {
      uci = choisirSurprise(await moteur.analyser(fen, 8, 40), new Set(connus.map((s) => vers(c, s))), hasard);
      partie.current.surprise = null;
    }
    if (!uci && connus.length) {
      const san = choisirReponse(connus, (s) => fois(`${cle(fen)} ${s}`), hasard), lecon = chapitres.find((x) => x.id === page!.adverse.get(san));
      uci = vers(c, san);
      vue(`${cle(fen)} ${san}`);
      if (connus.length > 1 && lecon) dit = { texte: estFait(ctx.p, depart.opening, lecon.id) ? `Tu as vu ça dans la leçon « ${lecon.nom} ».` : `C’est dans la leçon « ${lecon.nom} ». Tu ne l’as pas encore faite.` };
    }
    if (!uci) {
      const f = FORCES[partie.current.niveau];
      uci = choisirCoup(await moteur.analyser(fen, f.profondeur, f.lignes), partie.current.niveau, hasard);
    }
    if (suivait && !requis && coups.length && !connus.some((s) => vers(c, s) === uci)) dit = { titre: 'Ce coup n’est pas dans tes leçons', texte: `Pense à ton idée. ${info.style}` };
    await debut;
    if (!vivant.current) return;
    const san = jouerUci(rejouer(coups), uci).san;
    setMot(dit);
    ajouter({ uci, san });
  };

  useEffect(() => {
    const fin = finDe(c, camp);
    if (fin) { void terminer(fin); return; }
    if (c.turn() !== camp) { setPhase('lui'); suivre(repondre); return; }
    setPhase('toi');
    // On y pense pendant que l'élève réfléchit : la réponse arrive plus vite.
    mieux.current = moteur.analyser(fen, PROFONDEUR).then(([l]) => l!);
    mieux.current.catch(() => {});
  }, [n]);
  useEffect(() => {
    const cible = phase === 'toi' ? zone.current?.closest('main')?.querySelector<HTMLElement>('.echiquier') : ['refus', 'promotion', 'abandon', 'panne'].includes(phase) ? bouton.current : null;
    cible?.focus({ preventScroll: true });
  }, [phase, n]);

  const essayer = async (uci: string) => {
    const san = jouerUci(rejouer(coups), uci).san;
    if (requis && san !== requis) {
      faux(); setFleche(vers(c, requis)); setPhase('toi');
      return setMot({ titre: `Ici, c’est ${enFrancais(requis)}`, texte: `Tu as choisi de jouer ${info.le} : suis la flèche.` });
    }
    setMot(null); setFleche(null);
    if (page?.eleve.has(san) || requis) return ajouter({ uci, san, perte: 0 });
    const avant = rejouer(coups), le = mieux.current!, x: CoupJoue = { uci, san };
    const passer = () => { ajouter(x); noter(x, avant, le); };
    if (!aidee) return passer();
    const autre = page?.eleve.size && !connu(page, san) ? { texte: `Bon coup aussi. Celui de tes leçons est ${enFrancais([...page.eleve.keys()][0]!)}.` } : null;
    // La position est un exercice : ses verdicts viennent d'un Stockfish bien plus fort, et ses explications sont écrites à la main.
    const ex = page?.exercice;
    if (ex && verdicts.current) {
      const j = juger(ex, verdicts.current, uci);
      if (j.v === 'erreur' || ex.erreurs?.[san]) { faux(); setEssaye({ uci, raison: j.texte }); setPhase('refus'); return; }
      if (j.v === 'bon') setMot(autre);
      return passer();
    }
    setEssaye({ uci }); setPhase('juge');
    const avis = await peser(moteur, avant, uci, await le);
    if (!vivant.current) return;
    if (avis.perte > TROP) {
      faux();
      const q = rejouer(coups); jouerUci(q, uci);
      setEssaye({ uci, perte: avis.perte, mieux: avis.mieux.uci, raison: raconter(q, avis.suite, avis.cp, avis.meilleur, camp) }); setPhase('refus');
      return;
    }
    setMot(autre);
    ajouter({ uci, san, perte: avis.perte, mieux: avis.mieux.uci });
  };
  const jouer = (uci: string): boolean => {
    if (phase !== 'toi') return false;
    if (uci.length === 5) { setChoix(uci.slice(0, 4)); setPhase('promotion'); return false; }
    // Avant d'essayer : un coup accepté entre tout de suite dans `coups`.
    const accepte = !requis || jouerUci(rejouer(coups), uci).san === requis;
    suivre(() => essayer(uci));
    return accepte;
  };
  const promouvoir = (p: string) => { const u = choix! + p; setChoix(null); suivre(() => essayer(u)); };
  const reprendre = () => { partie.current.repris++; garder({ ...partie.current }); setEssaye(null); setPhase('toi'); };
  const maintenir = () => {
    const { uci, perte, mieux: m } = essaye!, avant = rejouer(coups), x: CoupJoue = { uci, san: jouerUci(rejouer(coups), uci).san };
    if (perte !== undefined && m) return ajouter({ ...x, perte, mieux: m });
    const le = mieux.current!;
    ajouter(x); noter(x, avant, le);
  };
  const indice = () => suivre(async () => {
    const [san, raison] = requis ? [requis, ''] : [...page?.eleve ?? []][0] ?? [null, ''];
    const uci = san ? vers(c, san) : (await mieux.current!).uci;
    if (!vivant.current || partie.current.coups.length !== n) return;
    setFleche(uci);
    setMot({ titre: `Joue ${enFrancais(jouerUci(rejouer(coups), uci).san)}`, texte: raison || (san ? 'C’est le coup de tes leçons.' : 'C’est le meilleur coup ici.') });
  });
  const reessayer = () => { setPhase(c.turn() === camp ? 'toi' : 'lui'); if (c.turn() !== camp) suivre(repondre); else { mieux.current = moteur.analyser(fen, PROFONDEUR).then(([l]) => l!); mieux.current.catch(() => {}); } setEssaye(null); };

  const dernier = coups.at(-1), montre = essaye ? (() => { const q = rejouer(coups); jouerUci(q, essaye.uci); return q; })() : c;
  const question = phase === 'finie' ? 'La partie est finie.' : phase === 'lui' ? 'Il réfléchit…' : phase === 'juge' ? 'Je regarde ton coup…'
    : phase === 'refus' ? `Tu veux jouer ${enFrancais(jouerUci(rejouer(coups), essaye!.uci).san)}.`
      : dernier ? `Il joue ${enFrancais(dernier.san)}. À toi.` : `À toi, avec les ${camp === 'w' ? 'Blancs' : 'Noirs'}.`;
  const faits = Math.min(COUPS_AIDES, Math.ceil(n / 2));

  return (
    <Cadre titre={aidee ? 'Ouverture' : 'À toi seul'} avance={aidee ? { fait: faits, total: COUPS_AIDES } : undefined} quitter={quitter} question={question} repondu={phase === 'refus'}
      plateau={<Echiquier retourne={camp === 'b'} fen={montre.fen()} dernierCoup={essaye?.uci ?? dernier?.uci} bloque={phase !== 'toi'} onCoup={jouer} fleches={fleche ? [fleche] : undefined} />}
      panneau={
        phase === 'panne' ? <div class="etape" ref={zone}><h2>L’adversaire ne répond plus</h2><p>Ta partie est gardée. Réessaie, ou reviens plus tard.</p></div>
          : phase === 'promotion' ? <div class="etape" ref={zone}><h2>Ton pion arrive au bout</h2><p>En quoi le changes-tu ?</p></div>
            : phase === 'abandon' ? <div class="etape" ref={zone}><h2>Abandonner la partie ?</h2><p>Tu verras quand même ton bilan.</p></div>
              : phase === 'refus' ? <div class="etape verdict erreur"><Rond nom="croix" /><div><h2>Pas ici</h2><p>{essaye?.raison}</p></div></div>
                : <div class="etape" key={n} ref={zone}>{mot && <>{mot.titre && <h2>{mot.titre}</h2>}<p class={mot.titre ? undefined : 'consigne'}>{mot.texte}</p></>}</div>
      }
      actions={
        phase === 'panne' ? <button ref={bouton} class="gros" onClick={reessayer}>Réessayer</button>
          : phase === 'promotion' ? <div class="promotion">{(['q', 'r', 'b', 'n'] as const).map((p, i) => <button key={p} ref={i ? undefined : bouton} class="gros pale" aria-label={NOMS[p]} onClick={() => promouvoir(p)}><svg class="piece" aria-hidden="true"><use href={`#p-${camp}${p}`} /></svg></button>)}</div>
            : phase === 'abandon' ? <><button class="gros pale" onClick={() => void terminer({ issue: 'perdu', raison: '' })}>Abandonner</button><button ref={bouton} class="gros" onClick={() => setPhase('toi')}>Continuer</button></>
              : phase === 'refus' ? <><button class="gros pale" onClick={maintenir}>Le garder</button><button ref={bouton} class="gros" onClick={reprendre}>Reprendre mon coup</button></>
                : phase === 'toi' ? <><button class="gros pale" onClick={() => setPhase('abandon')}>Abandonner</button>{aidee && <button class="gros pale" onClick={indice}>Un indice</button>}</> : null
      }
    />
  );
}

/** Vrai tant que chaque coup joué était dans les leçons. */
function dansLivre(coups: readonly CoupJoue[], livre: Livre): boolean {
  const c = rejouer([]);
  return coups.every((x) => { const ok = connu(livre.get(cle(c.fen())), x.san); jouerUci(c, x.uci); return ok; });
}
