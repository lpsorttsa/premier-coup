import type { Chess } from 'chess.js';
import { useEffect, useMemo, useRef, useState } from 'preact/hooks';
import { CONTENUS, verdictsDe } from '../contenu/index.ts';
import type { IdChapitre, Verdicts } from '../contenu/types.ts';
import { OPENINGS } from '../contenu/openings.ts';
import { choisirCoup, choisirSurprise, FORCES, NIVEAUX, tirerNiveau, tirerSurprise, type Choix } from '../logique/adversaire.ts';
import { eloigne, faireCas, versLaLecon, viser, type Plan } from '../logique/cas.ts';
import { estFait } from '../logique/chapitres.ts';
import { juger } from '../logique/juger.ts';
import { cle, faireLivre, type Livre } from '../logique/livre.ts';
import type { Moteur } from '../logique/moteur.ts';
import { enFrancais, NOMS } from '../logique/notation.ts';
import { attendu, chances, chercherMieux, connu, finDe, jouerUci, noter, peser, rejouer, type CoupJoue, type Fin as Issue, type Meilleur, type Note } from '../logique/partie.ts';
import { chargerParties, garderParties, noterVue, type EnCours, type Parties } from '../logique/parties.ts';
import { derouler, type Suite } from '../logique/suites.ts';
import { BilanPartie } from './Bilan.tsx';
import { faux, toc } from './bruit.ts';
import { Cadre } from './Cadre.tsx';
import { routeExercer, type Ctx } from './contexte.ts';
import { Echiquier } from './Echiquier.tsx';
import { Icone, Rond } from './Icone.tsx';
import { vraiMoteur } from './moteur.ts';

const stockage = (): Storage | null => { try { return window.localStorage; } catch { return null; } };
const pause = (ms: number) => new Promise((r) => { setTimeout(r, ms); });
/** L'adversaire ne répond jamais plus vite que ça : on a le temps de voir son coup. */
const REFLEXION = 700;
const vers = (c: Chess, san: string) => { const m = c.move(san); c.undo(); return m.lan; };

export interface Finie { coups: CoupJoue[]; fin: Issue; repris: number; /** Le niveau caché, à révéler. */ niveau?: string }

/** Une partie complète : choisir la force, jouer, puis le bilan. */
export function Partie({ ctx, opening, vise, moteur: ouvrir = vraiMoteur, hasard = Math.random }: { ctx: Ctx; opening: string; /** La leçon choisie : l'adversaire y va. */ vise?: IdChapitre | undefined; moteur?: () => Moteur; hasard?: () => number }) {
  const info = OPENINGS.find((o) => o.id === opening)!, camp = info.camp === 'blancs' ? 'w' : 'b';
  const livre = useMemo(() => faireLivre(CONTENUS[opening]!, camp), [opening]), plan = useMemo(() => faireCas(CONTENUS[opening]!, livre, camp), [livre]);
  const [parties, setParties] = useState<Parties>(() => chargerParties(stockage()));
  const [jeu, setJeu] = useState<EnCours | null>(null);
  const [finie, setFinie] = useState<Finie | null>(null);
  const moteur = useRef<Moteur | null>(null);
  useEffect(() => () => moteur.current?.fermer(), []);
  const garder = (f: (p: Parties) => Parties) => setParties((p) => { const q = f(p); garderParties(stockage(), q); return q; });
  const quitter = () => ctx.aller(vise ? routeExercer(opening, vise) : `#/${opening}`), visee = vise && CONTENUS[opening]!.chapitres.find((x) => x.id === vise)!;
  const commencer = (e: EnCours) => { moteur.current ??= ouvrir(); setFinie(null); setJeu(e); };
  const neuve = (choix: Choix): EnCours => ({ opening, niveau: tirerNiveau(choix, hasard), coups: [], surprise: vise ? null : tirerSurprise(hasard), repris: 0, ...(vise && { vise }), ...(choix === 'cache' && { cache: true }), ...(parties.derniere[opening] && { derniere: parties.derniere[opening] }) });
  const sans = (p: Parties): Parties => { const { [opening]: _, ...enCours } = p.enCours; return { ...p, enCours }; };

  if (finie) return <BilanPartie {...finie} livre={livre} camp={camp} moteur={moteur.current!} quitter={quitter} rejouer={() => commencer(neuve(parties.niveau))} />;
  if (jeu) return (
    <Jeu ctx={ctx} depart={jeu} livre={livre} plan={plan} camp={camp} moteur={moteur.current!} hasard={hasard} quitter={quitter}
      fois={(k) => parties.vues[opening]?.[k] ?? 0} vue={(k, lecon) => garder((p) => { const q = noterVue(p, opening, k); return lecon ? { ...q, derniere: { ...q.derniere, [opening]: lecon } } : q; })}
      garder={(enCours) => garder((p) => ({ ...p, enCours: { ...p.enCours, [opening]: enCours } }))}
      finir={(f) => { garder(sans); setJeu(null); setFinie(f); }} />
  );
  /** `autre` : la partie en pause n'allait pas vers la leçon choisie. */
  const reste = parties.enCours[opening], autre = !!vise && reste?.vise !== vise, vus = plan.tous.filter((k) => parties.vues[opening]?.[`cas ${k.id}`]).length;
  return (
    <main class="page reglages" tabIndex={-1}>
      <header class="entete">
        <button class="rond" onClick={quitter} aria-label="Retour"><Icone nom="retour" /></button>
        <h1>Jouer une partie</h1>
      </header>
      <section>
        <p>Une partie complète, du début à la fin. Après chaque coup, l’app te dit s’il était bon, et tu peux le reprendre.</p>
        {visee ? <p><strong>L’adversaire va vers ta leçon « {visee.nom} ».</strong></p> : <p class="doux">L’adversaire te prépare les cas de tes leçons que tu as le moins vus en partie. {vus ? `Déjà vus : ${vus} sur ${plan.tous.length}.` : `Il y en a ${plan.tous.length}.`}</p>}
        {reste && <button class={autre ? 'gros pale' : 'gros'} onClick={() => commencer(reste)}>{autre ? 'Reprendre ma partie en pause' : 'Reprendre ma partie'}</button>}
        <fieldset class="niveaux">
          <legend>Ton adversaire</legend>
          {NIVEAUX.map((n) => (
            <label key={n}>
              <input type="radio" name="niveau" value={n} checked={parties.niveau === n} onChange={() => garder((p) => ({ ...p, niveau: n }))} />
              <span class="quoi"><strong>{FORCES[n].nom}</strong><small>{FORCES[n].detail}</small></span>
            </label>
          ))}
          <label>
            <input type="radio" name="niveau" value="cache" checked={parties.niveau === 'cache'} onChange={() => garder((p) => ({ ...p, niveau: 'cache' }))} />
            <span class="quoi"><strong>Surprise</strong><small>Un des trois, sans te dire lequel</small></span>
          </label>
        </fieldset>
        <button class={reste && !autre ? 'gros pale' : 'gros'} onClick={() => commencer(neuve(parties.niveau))}>{reste ? 'Nouvelle partie' : 'Commencer'}</button>
      </section>
    </main>
  );
}

type Phase = 'lui' | 'toi' | 'juge' | 'avis' | 'suite' | 'promotion' | 'abandon' | 'finie' | 'panne';
interface Mot { titre?: string; texte: string }
/** Le coup que l'élève vient d'essayer et qui n'est pas le meilleur. Il décide : le garder ou le reprendre. */
interface Essai { coup: CoupJoue; note: Exclude<Note, 'excellent'>; texte: string; sienne: Suite; mieux: () => Suite }

const TITRES: Record<Essai['note'], string> = { bon: 'Bon coup', moyen: 'Jouable, mais il y a mieux', mauvais: 'Mauvais coup' };
const MOTS: Record<Note, string> = { excellent: 'excellent coup', bon: 'bon coup', moyen: 'jouable', mauvais: 'mauvais coup' };
const CLASSES: Record<Essai['note'], string> = { bon: 'bon', moyen: 'moyen', mauvais: 'erreur' };
const SIGNES: Record<Essai['note'], 'coche' | 'presque' | 'croix'> = { bon: 'coche', moyen: 'presque', mauvais: 'croix' };

function Jeu({ ctx, depart, livre, plan, camp, moteur, hasard, fois, vue, garder, finir, quitter }: {
  ctx: Ctx; depart: EnCours; livre: Livre; plan: Plan; camp: 'w' | 'b'; moteur: Moteur; hasard: () => number;
  fois: (cle: string) => number; vue: (cle: string, lecon?: string | null) => void; garder: (e: EnCours) => void; finir: (f: Finie) => void; quitter: () => void;
}) {
  const info = OPENINGS.find((o) => o.id === depart.opening)!, chapitres = CONTENUS[depart.opening]!.chapitres;
  const partie = useRef<EnCours>({ ...depart, coups: depart.coups.map((x) => ({ ...x })) });
  const attente = useRef<Promise<unknown>[]>([]);
  const vivant = useRef(true), fini = useRef(false);
  /** Change à chaque coup joué ou repris : la position se recalcule. */
  const [tour, setTour] = useState(0);
  const [phase, setPhase] = useState<Phase>('lui');
  const [mot, setMot] = useState<Mot | null>(null);
  const [fleche, setFleche] = useState<string | null>(null);
  const [essaye, setEssaye] = useState<string | null>(null);
  const [essai, setEssai] = useState<Essai | null>(null);
  /** La suite montrée sur l'échiquier, et où on en est. */
  const [film, setFilm] = useState<{ suite: Suite; k: number; mieux: boolean } | null>(null);
  const [choix, setChoix] = useState<string | null>(null);
  const mieux = useRef<Promise<Meilleur> | null>(null), casVus = useRef(new Set<string>());
  const bouton = useRef<HTMLButtonElement>(null), zone = useRef<HTMLDivElement>(null);
  const { coups } = partie.current, n = coups.length;
  const c = useMemo(() => rejouer(coups), [tour]);
  const fen = c.fen(), page = livre.get(cle(fen)), requis = attendu(info.coups, coups);

  /** Toutes les positions de la partie, du début à maintenant. */
  const fens = (): string[] => { const q = rejouer([]); return [q.fen(), ...coups.map((x) => { jouerUci(q, x.uci); return q.fen(); })]; };
  /** Les verdicts des exercices, s'ils arrivent. Sinon, le moteur juge seul. */
  const verdicts = useRef<Verdicts | null>(null);
  useEffect(() => { verdictsDe(CONTENUS[depart.opening]!.situations).then((v) => { verdicts.current = v; }, () => {}); jugerRestes(); }, []);
  useEffect(() => { vivant.current = true; return () => { vivant.current = false; }; }, []);
  /** Rien ne change après avoir quitté l'écran. Une panne du moteur se dit, elle ne fige pas la partie. */
  const suivre = (f: () => Promise<void>) => { f().catch(() => { if (vivant.current) setPhase('panne'); }); };
  const changer = () => { garder({ ...partie.current }); setFleche(null); setEssaye(null); setEssai(null); setFilm(null); setTour((t) => t + 1); };
  const ajouter = (x: CoupJoue) => { if (!vivant.current) return; coups.push(x); toc(); setPhase('lui'); changer(); };
  const terminer = async (fin: Issue) => {
    setPhase('finie');
    await Promise.all([Promise.race([Promise.all(attente.current), pause(15000)]), pause(fin.raison ? 1200 : 0)]);
    fini.current = true;
    if (vivant.current) finir({ coups, fin, repris: partie.current.repris, ...(partie.current.cache && { niveau: FORCES[partie.current.niveau].nom }) });
  };
  /** Une partie commencée avec l'ancienne version peut avoir des coups sans jugement : on les rattrape pour le bilan. */
  const jugerRestes = () => {
    const q = rejouer([]);
    for (const x of coups) {
      if (q.turn() === camp && x.perte === undefined) {
        const avant = rejouer(q.history({ verbose: true }).map((m) => ({ uci: m.lan })));
        attente.current.push(chercherMieux(moteur, avant).then((m) => peser(moteur, avant, x.uci, m)).then((a) => { x.perte = a.perte; x.mieux = a.mieux.uci; if (vivant.current && !fini.current) garder({ ...partie.current }); }).catch(() => {}));
      }
      jouerUci(q, x.uci);
    }
  };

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
      const san = viser(fen, plan, (k) => fois(`cas ${k}`), (x) => fois(`${cle(fen)} ${x}`), (l) => estFait(ctx.p, depart.opening, l), partie.current.derniere, hasard, partie.current.vise);
      uci = vers(c, san);
      vue(`${cle(fen)} ${san}`);
      const lecon = chapitres.find((x) => x.id === page!.adverse.get(san));
      if (connus.length > 1 && lecon) dit = { texte: estFait(ctx.p, depart.opening, lecon.id) ? `Tu as vu ça dans la leçon « ${lecon.nom} ».` : `C’est dans la leçon « ${lecon.nom} ». Tu ne l’as pas encore faite.` };
    }
    if (!uci) {
      const f = FORCES[partie.current.niveau];
      uci = choisirCoup(await moteur.analyser(fen, f.profondeur, f.lignes), partie.current.niveau, hasard);
    }
    if (suivait && !requis && coups.length && !connus.some((s) => vers(c, s) === uci)) dit = { titre: 'Ce coup n’est pas dans tes leçons', texte: `Pense à ton idée. ${info.style}` };
    const but = partie.current.vise && chapitres.find((x) => x.id === partie.current.vise);
    if (but && eloigne(plan, but.id, fens())) dit = { titre: `On s’éloigne de « ${but.nom} »`, texte: 'Ton dernier coup mène ailleurs. Recule si tu veux y aller, ou continue.' };
    await debut;
    if (!vivant.current) return;
    const san = jouerUci(rejouer(coups), uci).san;
    setMot(dit);
    ajouter({ uci, san });
  };
  /** On y pense pendant que l'élève réfléchit : la réponse arrive plus vite. */
  const penser = () => { mieux.current = chercherMieux(moteur, c); mieux.current.catch(() => {}); };

  useEffect(() => {
    const fin = finDe(c, camp);
    if (fin) { void terminer(fin); return; }
    if (c.turn() !== camp) { setPhase('lui'); suivre(repondre); return; }
    setPhase('toi');
    const cas = plan.ici.get(cle(fen));
    if (cas && !casVus.current.has(cas.id)) { casVus.current.add(cas.id); vue(`cas ${cas.id}`, cas.lecon); }
    penser();
  }, [tour]);
  useEffect(() => {
    const cible = phase === 'toi' ? zone.current?.closest('main')?.querySelector<HTMLElement>('.echiquier') : ['avis', 'suite', 'promotion', 'abandon', 'panne'].includes(phase) ? bouton.current : null;
    cible?.focus({ preventScroll: true });
  }, [phase, tour, film?.mieux]);

  /** Le coup que l'indice vient de montrer : deux calculs du moteur peuvent différer un peu, et l'app ne se contredit pas. */
  const indique = useRef('');

  const essayer = async (uci: string) => {
    const san = jouerUci(rejouer(coups), uci).san;
    if (requis && san !== requis) {
      faux(); setFleche(vers(c, requis)); setPhase('toi');
      return setMot({ titre: `Ici, c’est ${enFrancais(requis)}`, texte: `Tu as choisi de jouer ${info.le} : suis la flèche.` });
    }
    setMot(null); setFleche(null);
    // Sans `mieux` : c'est un coup des leçons.
    if (page?.eleve.has(san) || requis) return ajouter({ uci, san, perte: 0 });
    setEssaye(uci); setPhase('juge');
    const avant = rejouer(coups), avis = await peser(moteur, avant, uci, await mieux.current!);
    if (!vivant.current) return;
    let { perte, cp, suite } = avis, le = avis.mieux, note = noter(perte), ecrit = '';
    // La position est un exercice : ses verdicts viennent d'un Stockfish bien plus fort, et ses explications sont écrites à la main.
    const ex = page?.exercice, v = ex && verdicts.current?.[ex.id];
    if (ex && v) {
      const j = juger(ex, verdicts.current!, uci), plus = v.coups[j.plan.uci]!;
      perte = Math.max(0, chances(v.meilleur) - chances(v.coups[uci]!.cp)); cp = v.coups[uci]!.cp;
      le = { uci: j.plan.uci, cp: plus.cp, suite: plus.suite };
      note = ex.erreurs?.[san] || j.v === 'erreur' ? 'mauvais' : j.v === 'moyen' ? 'moyen' : perte <= 3 ? 'excellent' : 'bon';
      // La suite courte des exercices va avec leur texte. Celle du moteur, plus longue, la remplace si elle commence pareil.
      if (suite[0] !== j.suite[0]) suite = j.suite;
      if (note === 'mauvais' || note === 'moyen') ecrit = ex.erreurs?.[san] ?? '';
    }
    const coup: CoupJoue = { uci, san, perte, mieux: le.uci };
    // Un bon coup qui mène à un cas de ses leçons ne l'arrête pas, ni celui de l'indice.
    if (note === 'excellent' || indique.current === `${cle(fen)} ${uci}` || (note === 'bon' && connu(page, san))) return ajouter(coup);
    const sienne = derouler(avant, uci, suite, cp, le.cp);
    if (note !== 'bon') faux();
    setEssai({ coup, note, sienne, texte: ecrit || (note === 'bon' ? 'Il y a encore un peu mieux ici.' : sienne.conclusion + (note === 'moyen' && sienne.conclusion.startsWith('La position') ? ' Tu pouvais avoir mieux.' : '')), mieux: () => derouler(avant, le.uci, le.suite, le.cp, le.cp) });
    setPhase('avis');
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
  /** Rend le coup essayé, sans rien avoir joué. */
  const rendre = () => { partie.current.repris++; garder({ ...partie.current }); setEssaye(null); setEssai(null); setFilm(null); setPhase('toi'); };
  /** Le rang du dernier coup de l'élève, s'il y en a un à reprendre. */
  const sien = n - 2, recule = sien >= 0;
  /** Revient avant son dernier coup : la réponse de l'adversaire s'efface aussi. */
  const reculer = () => { partie.current.repris++; coups.splice(sien); setMot(null); setPhase('toi'); changer(); };
  const indice = () => suivre(async () => {
    const sus = [...page?.eleve.keys() ?? []], bon = partie.current.vise ? versLaLecon(plan, partie.current.vise, fens(), sus) : sus[0];
    let [san, raison]: readonly [string | null, string] = requis ? [requis, ''] : bon ? [bon, page!.eleve.get(bon)!] : [null, ''];
    // Un coup vu en exercice seulement : on le propose s'il est bon.
    for (const s of san ? [] : page?.vus ?? []) if (['excellent', 'bon'].includes(noter((await peser(moteur, c, vers(c, s), await mieux.current!)).perte))) { san = s; raison = ''; break; }
    const uci = san ? vers(c, san) : (await mieux.current!).uci;
    if (!vivant.current || partie.current.coups.length !== n) return;
    setFleche(uci); indique.current = `${cle(fen)} ${uci}`;
    setMot({ titre: `Joue ${enFrancais(jouerUci(rejouer(coups), uci).san)}`, texte: raison || (san ? 'C’est le coup de tes leçons.' : 'C’est le meilleur coup ici.') });
  });
  const reessayer = () => { setEssaye(null); if (c.turn() === camp) { setPhase('toi'); penser(); } else { setPhase('lui'); suivre(repondre); } };
  const montrer = (suite: Suite, mieux: boolean) => { setFilm({ suite, k: mieux || suite.etapes.length === 1 ? 0 : 1, mieux }); setPhase('suite'); };
  const aller = (k: number) => { toc(); setFilm({ ...film!, k }); };

  /** Ce que valait le dernier coup de l'élève : ça reste écrit pendant qu'il pense au suivant. */
  const souvenir = useMemo(() => {
    const i = c.turn() === camp ? n - 2 : n - 1, x = coups[i];
    if (!x || x.perte === undefined) return null;
    const note = noter(x.perte);
    if (note === 'excellent') return { note, nom: enFrancais(x.san), texte: !x.mieux ? 'le coup de tes leçons.' : x.mieux === x.uci ? 'le meilleur coup.' : 'excellent coup.' };
    return { note, nom: enFrancais(x.san), texte: `${MOTS[note]}. Le meilleur était ${enFrancais(jouerUci(rejouer(coups.slice(0, i)), x.mieux!).san)}.` };
  }, [tour]);

  /** La position est dans une leçon ou un exercice, ou le dernier coup d'une leçon vient d'y mener. Un autre ordre de coups compte aussi. */
  const dedans = useMemo(() => !!page || (n > 0 && connu(livre.get(cle(rejouer(coups.slice(0, -1)).fen())), coups.at(-1)!.san)), [tour]);
  const dernier = coups.at(-1), etape = film?.suite.etapes[film.k], bout = !!film && film.k === film.suite.etapes.length - 1;
  const montre = essaye ? (() => { const q = rejouer(coups); jouerUci(q, essaye); return q; })() : c;
  const question = phase === 'finie' ? 'La partie est finie.' : phase === 'lui' ? 'Il réfléchit…' : phase === 'juge' ? 'Je regarde ton coup…'
    : phase === 'suite' ? `${film!.mieux ? 'Le meilleur' : 'Si tu joues'} ${film!.mieux ? ': ' : ''}${film!.suite.etapes[0]!.nom} (${film!.k + 1} sur ${film!.suite.etapes.length})`
      : phase === 'avis' ? `Tu veux jouer ${enFrancais(essai!.coup.san)}.`
        : dernier ? `Il joue ${enFrancais(dernier.san)}. À toi.` : `À toi, avec les ${camp === 'w' ? 'Blancs' : 'Noirs'}.`;

  return (
    <Cadre titre={`Coup ${Math.floor(n / 2) + 1}`} etiquette={{ texte: dedans ? 'Dans tes leçons' : 'Hors leçons', plein: dedans }} quitter={quitter} question={question} repondu={phase === 'avis' || phase === 'suite'}
      plateau={<Echiquier retourne={camp === 'b'} fen={etape?.fen ?? montre.fen()} dernierCoup={etape?.uci ?? essaye ?? dernier?.uci} bloque={phase !== 'toi'} onCoup={jouer} fleches={etape ? [etape.uci] : fleche ? [fleche] : undefined} />}
      panneau={
        phase === 'panne' ? <div class="etape" ref={zone}><h2>L’adversaire ne répond plus</h2><p>Ta partie est gardée. Réessaie, ou reviens plus tard.</p></div>
          : phase === 'promotion' ? <div class="etape" ref={zone}><h2>Ton pion arrive au bout</h2><p>En quoi le changes-tu ?</p></div>
            : phase === 'abandon' ? <div class="etape" ref={zone}><h2>Abandonner la partie ?</h2><p>Tu verras quand même ton bilan.</p></div>
              : phase === 'avis' ? <div class={`etape verdict ${CLASSES[essai!.note]}`}><Rond nom={SIGNES[essai!.note]} /><div><h2>{TITRES[essai!.note]}</h2><p>{essai!.texte}</p></div></div>
                : phase === 'suite' ? <div class="suite-coups"><ol class="coups" aria-hidden="true">{film!.suite.etapes.map((e, i) => <li key={i} class={i === film!.k ? 'la' : i < film!.k ? 'vu' : undefined}>{e.nom}</li>)}</ol><p>{etape!.texte}{bout && <> <strong>{film!.suite.conclusion}</strong></>}</p></div>
                  : <div class="etape" key={tour} ref={zone}>{souvenir && <p class={`souvenir ${souvenir.note}`}><strong>{souvenir.nom}</strong> : {souvenir.texte}</p>}{mot && <>{mot.titre && <h2>{mot.titre}</h2>}<p class={mot.titre ? undefined : 'consigne'}>{mot.texte}</p></>}</div>
      }
      actions={
        phase === 'panne' ? <button ref={bouton} class="gros" onClick={reessayer}>Réessayer</button>
          : phase === 'promotion' ? <div class="promotion">{(['q', 'r', 'b', 'n'] as const).map((p, i) => <button key={p} ref={i ? undefined : bouton} class="gros pale" aria-label={NOMS[p]} onClick={() => promouvoir(p)}><svg class="piece" aria-hidden="true"><use href={`#p-${camp}${p}`} /></svg></button>)}</div>
            : phase === 'abandon' ? <><button class="gros pale" onClick={() => void terminer({ issue: 'perdu', raison: '' })}>Abandonner</button><button ref={bouton} class="gros" onClick={() => setPhase('toi')}>Continuer</button></>
              : phase === 'avis' ? (essai!.note === 'bon'
                ? <><button class="gros pale court" onClick={rendre}>Reprendre</button><button class="gros pale court" onClick={() => montrer(essai!.mieux(), true)}>Voir mieux</button><button ref={bouton} class="gros court" onClick={() => ajouter(essai!.coup)}>Garder</button></>
                : <><button class="gros pale court" onClick={() => ajouter(essai!.coup)}>Garder</button><button class="gros pale court" onClick={rendre}>Reprendre</button><button ref={bouton} class="gros court" onClick={() => montrer(essai!.sienne, false)}>Pourquoi ?</button></>)
                : phase === 'suite' ? <><button class="gros pale court" aria-label={film!.k ? 'Coup précédent' : 'Revenir au choix'} onClick={() => (film!.k ? aller(film!.k - 1) : (setFilm(null), setPhase('avis')))}><Icone nom="retour" /></button>
                  {!bout ? <button key="suivant" ref={bouton} class="gros court" onClick={() => aller(film!.k + 1)}>Coup suivant</button>
                    : <>{!film!.mieux && <button class="gros pale court" onClick={() => montrer(essai!.mieux(), true)}>Voir mieux</button>}<button key="suivant" ref={bouton} class="gros court" onClick={rendre}>Reprendre</button></>}</>
                  : phase === 'toi' ? <><button class="gros pale court" onClick={() => setPhase('abandon')}>Abandonner</button>{recule && <button class="gros pale court" aria-label="Reprendre mon dernier coup" onClick={reculer}>Reculer</button>}<button class="gros pale court" onClick={indice}>Indice</button></> : null
      }
    />
  );
}

/** Vrai tant que chaque coup joué était dans les leçons. */
function dansLivre(coups: readonly CoupJoue[], livre: Livre): boolean {
  const c = rejouer([]);
  return coups.every((x) => { const ok = connu(livre.get(cle(c.fen())), x.san); jouerUci(c, x.uci); return ok; });
}
