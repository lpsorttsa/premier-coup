import type { ComponentChildren } from 'preact';
import { useEffect, useLayoutEffect, useRef, useState } from 'preact/hooks';
import { aTrier, ficheDe, type Choix } from '../logique/compte.ts';
import { faits } from '../logique/chapitres.ts';
import { lireNom, MAX } from '../logique/nom.ts';
import type { Progression } from '../logique/progression.ts';
import { vide } from '../logique/suite.ts';
import type { Distant, Panne } from '../logique/synchro.ts';
import { dateLisible, type Ctx } from './contexte.ts';
import type { Connexion, Statut } from './connexion.ts';
import { Suite } from './Fin.tsx';
import { Icone } from './Icone.tsx';

type Etape = { a: 'champ' } | { a: 'existe'; distant: Distant } | { a: 'trier'; distant: Distant | null };

const PANNES: Record<Panne, string> = {
  reseau: 'Pas de réseau. Réessaie quand tu seras connecté à Internet.',
  panne: 'Le service ne répond pas. Réessaie dans quelques minutes.',
  trop: 'Trop d’essais d’un coup. Attends une minute, puis réessaie.',
};
const ETATS: Record<Exclude<Statut, 'absent' | 'zero'>, string> = {
  encours: 'Mise à jour…', encore: 'Mise à jour…', ajour: 'À jour',
  reseau: 'Pas de réseau. Ta progression est gardée ici et partira plus tard.',
  panne: 'Le service ne répond pas. Ta progression est gardée ici et partira plus tard.',
  trop: 'Le service est très occupé. Ta progression est gardée ici et partira plus tard.',
};
const contenu = (p: Progression) => {
  const n = Object.keys(p.openings).reduce((t, o) => t + faits(p, o).length, 0);
  return n > 1 ? `${n} leçons finies` : n === 1 ? 'une leçon finie' : vide(p) ? 'rien encore' : 'à peine commencée';
};

export function Compte({ ctx, connexion: c }: { ctx: Ctx; connexion: Connexion }) {
  return (
    <main class="page reglages" tabIndex={-1}>
      <header class="entete">
        <button class="rond" onClick={() => ctx.aller('#/')} aria-label="Retour à l’accueil"><Icone nom="retour" /></button>
        <h1>{c.nom === null ? 'Se connecter' : 'Ton nom'}</h1>
      </header>
      {c.nom === null ? <Entrer key="entrer" ctx={ctx} c={c} /> : c.statut === 'zero' ? <Zero key="zero" ctx={ctx} c={c} /> : <Connecte key="connecte" ctx={ctx} c={c} />}
    </main>
  );
}

/** Une question à la fois. Le titre reçoit le focus : le clavier et le lecteur d'écran suivent. */
function Question({ titre, children }: { titre: string; children: ComponentChildren }) {
  const h = useRef<HTMLHeadingElement>(null);
  useEffect(() => h.current?.focus({ preventScroll: true }), []);
  return <section class="question-compte"><h2 ref={h} tabIndex={-1}>{titre}</h2>{children}</section>;
}

function Entrer({ ctx, c }: { ctx: Ctx; c: Connexion }) {
  const [texte, setTexte] = useState('');
  const [etape, setEtape] = useState<Etape>({ a: 'champ' });
  const [erreur, setErreur] = useState('');
  const [attente, setAttente] = useState(false);
  const la = useRef(true);
  useEffect(() => () => { la.current = false; }, []);
  const n = lireNom(texte), cle = n.ok ? n.cle : '', nom = n.ok ? n.nom : texte;
  /** Le nom reste comme il a été écrit la première fois. */
  const entrer = (choix: Choix, distant: Distant | null) => c.entrer(distant?.nom ?? nom, choix);
  const champ = useRef<HTMLInputElement>(null);
  useLayoutEffect(() => { if (etape.a === 'champ') champ.current?.focus({ preventScroll: true }); }, [etape.a]);
  /** Une seule progression en jeu : rien à demander. */
  const suite = (distant: Distant | null) => {
    if (aTrier(c.compte, cle, ctx.p) && (c.compte.de !== null || (distant && !vide(distant.etat)))) setEtape({ a: 'trier', distant });
    else entrer('reunir', distant);
  };
  const envoyer = async (e: Event) => {
    e.preventDefault();
    if (attente) return;
    if (!n.ok) return setErreur(n.raison);
    setErreur(''); setAttente(true);
    const r = await c.chercher(nom);
    if (!la.current) return;
    setAttente(false);
    if (!r.ok) setErreur(PANNES[r.genre]);
    // Déjà venu sur cet appareil avec ce nom : on le reconnaît.
    else if (r.distant && c.compte.de !== cle) setEtape({ a: 'existe', distant: r.distant });
    else suite(r.distant);
  };

  if (etape.a === 'existe') return (
    <Question key="existe" titre="Ce nom existe. C’est toi ?">
      <p class="note"><strong>{etape.distant.nom}</strong><span>{contenu(etape.distant.etat)}</span><span>dernière visite le {dateLisible(etape.distant.vu)}</span></p>
      <div class="pile">
        <button class="gros" onClick={() => suite(etape.distant)}>Oui, c’est moi</button>
        <button class="gros pale" onClick={() => setEtape({ a: 'champ' })}>Non, un autre nom</button>
      </div>
    </Question>
  );
  if (etape.a === 'trier') {
    const autre = ficheDe(c.compte, c.compte.de)?.nom, sien = etape.distant?.nom ?? nom;
    const reunir = <button key="r" class={autre ? 'gros pale' : 'gros'} onClick={() => entrer('reunir', etape.distant)}>Réunir les deux</button>;
    const seule = <button key="s" class={autre ? 'gros' : 'gros pale'} onClick={() => entrer('seule', etape.distant)}>Prendre seulement celle de {sien}</button>;
    return (
      <Question key="trier" titre={autre ? `Cet appareil servait à ${autre}` : 'Cet appareil a déjà une progression'}>
        <ul class="note deux">
          <li><strong>Ici{autre && `, ${autre}`}</strong><span>{contenu(ctx.p)}</span></li>
          <li><strong>{sien}</strong><span>{etape.distant ? contenu(etape.distant.etat) : 'nouveau nom'}</span></li>
        </ul>
        <p>Rien ne s’efface : si tu en prends une seule, l’autre reste de côté sur cet appareil.</p>
        <div class="pile">{autre ? [seule, reunir] : [reunir, seule]}</div>
        <button class="lien" onClick={() => setEtape({ a: 'champ' })}>Changer de nom</button>
      </Question>
    );
  }
  return (
    <section>
      <p>Écris un nom, et ta progression te suit sur tous tes appareils. Pas de mot de passe.</p>
      <form class="pile" onSubmit={envoyer} noValidate>
        <label class="etiquette" for="nom">Ton nom</label>
        <input ref={champ} id="nom" class="champ" type="text" value={texte} readOnly={attente} maxLength={MAX + 20} autocomplete="nickname" autocapitalize="words" autocorrect="off" spellcheck={false} enterkeyhint="go"
          aria-invalid={!!erreur} aria-describedby="nom-aide nom-erreur" onInput={(e) => { setTexte(e.currentTarget.value); setErreur(''); }} />
        <p id="nom-erreur" class={erreur ? 'note non' : 'cache'} role="alert">{erreur}</p>
        <button class="gros" type="submit" aria-busy={attente} disabled={!texte.trim()}>{attente ? 'Un instant…' : 'Continuer'}</button>
      </form>
      <p id="nom-aide" class="fin">Choisis un surnom, pas ton nom complet : toute personne qui l’écrit voit et change cette progression.</p>
    </section>
  );
}

function Connecte({ ctx, c }: { ctx: Ctx; c: Connexion }) {
  const carte = useRef<HTMLDivElement>(null);
  // Le bouton qu'on vient de toucher a disparu : le clavier reprend ici.
  useEffect(() => { if (!document.activeElement || document.activeElement === document.body) carte.current?.focus({ preventScroll: true }); }, []);
  const s = c.statut === 'absent' || c.statut === 'zero' ? 'encours' : c.statut;
  return (
    <>
      <section>
        <div ref={carte} tabIndex={-1} class={`note identite ${s}`}>
          <strong>{c.nom}</strong>
          <span role="status">{s === 'ajour' && <Icone key="ok" nom="coche" />}{ETATS[s]}</span>
        </div>
        <p>Sur un autre appareil, écris ce nom : ta progression t’y attend.</p>
        <Suite onClick={() => ctx.aller('#/')}>Aller à mes leçons</Suite>
        <button class="gros pale" onClick={c.sortir}>Se déconnecter</button>
        <p class="fin">Ta progression reste ici, même déconnecté.</p>
      </section>
      {c.compte.anonyme && (
        <section>
          <h2>De côté sur cet appareil</h2>
          <p>Une progression sans nom : {contenu(c.compte.anonyme)}.</p>
          <button class="gros pale" onClick={c.reprendre}>L’ajouter à la mienne</button>
        </section>
      )}
    </>
  );
}

function Zero({ ctx, c }: { ctx: Ctx; c: Connexion }) {
  return (
    <Question titre={`« ${c.nom} » est reparti à zéro`}>
      <p>Quelqu’un a tout effacé sur un autre appareil. Ici, il reste ta progression : {contenu(ctx.p)}.</p>
      <div class="pile">
        <button class="gros" onClick={() => c.trancher(true)}>Garder celle d’ici</button>
        <button class="gros pale" onClick={() => c.trancher(false)}>Repartir à zéro ici aussi</button>
      </div>
    </Question>
  );
}
