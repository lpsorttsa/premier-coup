import { CONTENUS, EXAMENS } from '../contenu/index.ts';
import { leconsDe } from '../contenu/lecons.ts';
import { OPENINGS } from '../contenu/openings.ts';
import { estFait, prochain } from '../logique/chapitres.ts';
import { etat, ouvertureMaitrise } from '../logique/progression.ts';
import { aPratiquer, POSITIONS, rang } from '../logique/suite.ts';
import { dateLisible, routeExercer, routeLecon, type Ctx } from './contexte.ts';
import { Fiche } from './Fiche.tsx';
import { Groupes } from './Fin.tsx';
import { Icone } from './Icone.tsx';
import { Onglets } from './Onglets.tsx';
import { situationsDues } from './Revision.tsx';

/** Apprendre, pratiquer, réviser. `onglet` : celui d'où le joueur revient. */
export function Opening({ ctx, opening, onglet = 0 }: { ctx: Ctx; opening: string; onglet?: number }) {
  return (
    <Fiche info={OPENINGS.find((o) => o.id === opening)!} retour={() => ctx.aller('#/')}>
      <Onglets nom="Que veux-tu faire ?" noms={['Apprendre', 'Pratiquer', 'Réviser']} depart={onglet}>
        {(i) => (i === 0 ? <Apprendre ctx={ctx} opening={opening} /> : i === 1 ? <Pratiquer ctx={ctx} opening={opening} /> : <Reviser ctx={ctx} opening={opening} />)}
      </Onglets>
    </Fiche>
  );
}
type Volet = { ctx: Ctx; opening: string };

function VersLecon({ ctx, opening }: Volet) {
  const id = prochain(ctx.p, opening);
  if (!id) return null;
  if (rang(ctx.p, opening) === 'neuf') return <button class="gros" onClick={() => ctx.aller(`#/${opening}/intro`)}>Commencer</button>;
  return <button class="gros" onClick={() => ctx.aller(routeLecon(opening, id))}>{CONTENUS[opening]!.chapitres.find((c) => c.id === id)!.nom}</button>;
}

function Rangee({ nom, detail, note, classe = '', fait = false, onClick }: { nom: string; detail: string; note?: string | undefined; classe?: string; fait?: boolean; onClick?: (() => void) | undefined }) {
  const dedans = <>
    <span class="puce">{fait && <Icone nom="coche" />}</span>
    <span class="quoi"><strong>{nom}</strong><small>{detail}</small></span>
    {note && <em>{note}</em>}
  </>;
  return <li class={fait ? 'fait' : classe}>{onClick ? <button class="rangee" onClick={onClick}>{dedans}</button> : <div class="rangee">{dedans}</div>}</li>;
}

function Apprendre({ ctx, opening }: Volet) {
  const ici = prochain(ctx.p, opening), intro = ctx.p.openings[opening]?.faites.includes('intro') ?? false;
  return <>
    {rang(ctx.p, opening) === 'neuf' && <p class="style">{OPENINGS.find((o) => o.id === opening)!.style}</p>}
    <VersLecon ctx={ctx} opening={opening} />
    <ol class="liste etapes">
      <Rangee nom="Le film" detail="Toute l’idée en une minute" fait={intro} note={intro ? 'Revoir' : undefined} onClick={() => ctx.aller(`#/${opening}/intro`)} />
      {CONTENUS[opening]!.chapitres.map((c, i) => {
        const fait = estFait(ctx.p, opening, c.id), la = c.id === ici && rang(ctx.p, opening) !== 'neuf';
        return <Rangee key={c.id} nom={`${i + 1}. ${c.nom}`} detail={c.detail} fait={fait} classe={la ? 'ici' : ''} note={fait ? 'Refaire' : la ? 'Tu es ici' : undefined} onClick={() => ctx.aller(routeLecon(opening, c.id))} />;
      })}
    </ol>
  </>;
}

function Pratiquer({ ctx, opening }: Volet) {
  const contenu = CONTENUS[opening]!, e = ctx.p.openings[opening];
  const finies = contenu.chapitres.filter((c) => estFait(ctx.p, opening, c.id));
  if (!finies.length) return <>
    <p class="grand">D’abord, une première leçon</p>
    <p>Chaque leçon finie ajoute ses exercices ici. Tu viens quand tu veux.</p>
    <VersLecon ctx={ctx} opening={opening} />
  </>;
  const n = Math.min(POSITIONS, aPratiquer(ctx.p, opening, contenu).length);
  const examen = (s: keyof typeof EXAMENS) => {
    const x = etat(ctx.p, opening, s, ctx.auj);
    const note = x === 'faite' ? 'Refaire' : x === 'attente' ? `Ouvre le ${dateLisible(ouvertureMaitrise(e!.melangeLe!))}` : undefined;
    const detail = x !== 'fermee' ? EXAMENS[s].detail : s === 'melange' ? `S’ouvre après la leçon ${leconsDe(opening).length - 1}` : 'S’ouvre une semaine après le Mélange';
    return <Rangee nom={EXAMENS[s].nom} detail={detail} fait={x === 'faite'} classe={x === 'ouverte' ? '' : 'apres'} note={note} onClick={x === 'faite' || x === 'ouverte' ? () => ctx.aller(`#/${opening}/${s}`) : undefined} />;
  };
  return <>
    <div class="pile">
      <button class="gros" onClick={() => ctx.aller(`#/${opening}/partie`)}>Jouer une partie</button>
      {n > 0 && <button class="gros pale" onClick={() => ctx.aller(`#/${opening}/pratiquer`)}>{n} positions au hasard</button>}
    </div>
    <ol class="liste etapes sans">
      {finies.map((c) => {
        const seul = e?.seuls?.includes(c.id);
        return <Rangee key={c.id} nom={c.nom} detail={seul && c.exercices.length ? 'Trouve le bon coup' : 'Refais-la sans les flèches'} onClick={() => ctx.aller(routeExercer(opening, c.id))} />;
      })}
    </ol>
    <h2 class="sousTitre">Pour finir</h2>
    <ol class="liste etapes">{examen('melange')}{examen('maitrise')}</ol>
  </>;
}

function Reviser({ ctx, opening }: Volet) {
  const dues = situationsDues(ctx, opening), n = dues.length;
  if (n) return <>
    <p class="grand">{n > 1 ? `${n} positions reviennent` : 'Une position revient'} aujourd’hui</p>
    <p>Ce que tu as raté revient jusqu’à ce que ce soit facile.</p>
    <button class="gros" onClick={() => ctx.aller(`#/${opening}/revoir`)}>{n > 1 ? `Revoir les ${n}` : 'La revoir'}</button>
    <Groupes situations={dues} />
  </>;
  const plusTard = CONTENUS[opening]!.situations.flatMap((s) => ctx.p.revisions[s.id]?.le ?? []).sort();
  return <>
    <p class="grand">Rien à revoir aujourd’hui</p>
    <p>{plusTard.length ? `${plusTard.length === 1 ? 'Une position revient' : `${plusTard.length} positions reviennent bientôt. La prochaine arrive`} le ${dateLisible(plusTard[0]!)}.` : 'Quand tu rates une position, elle revient ici le lendemain.'}</p>
  </>;
}
