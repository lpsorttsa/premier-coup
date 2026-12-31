import { useRef, useState } from 'preact/hooks';
import { nouvelle, pourcent, type Progression } from '../logique/progression.ts';
import { fusionner } from '../logique/fusion.ts';
import { exporterCode, lireCode } from '../logique/sauvegarde.ts';
import { vide } from '../logique/suite.ts';
import type { Ctx } from './contexte.ts';
import { Icone } from './Icone.tsx';

export function Reglages({ ctx }: { ctx: Ctx }) {
  const code = exporterCode(ctx.p), nom = ctx.connexion?.nom;
  const [copie, setCopie] = useState<'non' | 'oui' | 'main'>('non');
  const [texte, setTexte] = useState('');
  const [message, setMessage] = useState<{ ok: boolean; texte: string } | null>(null);
  const [recu, setRecu] = useState<Progression | null>(null);
  const zone = useRef<HTMLTextAreaElement>(null);

  const copier = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopie('oui');
      setTimeout(() => setCopie('non'), 2200);
    } catch {
      // Copie interdite par le navigateur : on sélectionne le code pour la faire à la main.
      zone.current?.select();
      setCopie('main');
    }
  };
  const installer = (q: Progression) => {
    // Connecté, remplacer n'aurait pas de sens : tout reviendrait des autres appareils.
    ctx.maj((p) => (nom ? fusionner(undefined, p, q) : { ...q, son: p.son }));
    if (!nom) ctx.connexion?.oublier();
    setRecu(null); setTexte('');
    setMessage({ ok: true, texte: nom ? 'Progression ajoutée à la tienne.' : 'Progression reprise. Tu peux continuer où tu étais.' });
  };
  const coller = () => {
    const r = lireCode(texte);
    if (!r.ok) return setMessage({ ok: false, texte: r.raison });
    setMessage(null);
    if (nom || vide(ctx.p)) installer(r.progression); else setRecu(r.progression);
  };

  return (
    <main class="page reglages" tabIndex={-1}>
      <header class="entete">
        <button class="rond" onClick={() => ctx.aller('#/')} aria-label="Retour à l’accueil"><Icone nom="retour" /></button>
        <h1>Sauvegarde</h1>
      </header>

      <section>
        <h2>Garder ta progression</h2>
        {nom ? <p>Elle est gardée sous ton nom, « {nom} ». Si Safari efface l’app après une semaine sans l’ouvrir, écris ton nom de nouveau : tout revient.</p>
          : <p>Elle est enregistrée sur cet appareil seulement. Sur iPhone et iPad, Safari peut l’effacer si tu passes une semaine sans ouvrir l’app.</p>}
        <p><strong>Pour l’éviter :</strong> touche le bouton Partager de Safari, puis « Sur l’écran d’accueil ». Ouvre ensuite l’app avec son icône.</p>
        <p>Tu peux aussi copier ce code et te l’envoyer. Il sert à tout retrouver, ici ou sur un autre appareil.</p>
        <textarea ref={zone} class="code" readOnly rows={3} value={code} aria-label="Ton code de sauvegarde" onFocus={(e) => e.currentTarget.select()} />
        <button class={`gros copier ${copie}`} onClick={copier}>{copie === 'oui' ? <span key="oui"><Icone nom="coche" />Copié</span> : <span key="non">Copier mon code</span>}</button>
        {copie === 'main' && <p class="note" role="status">Ton navigateur bloque la copie automatique. Le code est sélectionné : copie-le à la main.</p>}
      </section>

      <section>
        <h2>Reprendre avec un code</h2>
        <textarea class="code" rows={3} value={texte} placeholder="PC1-…" aria-label="Colle ton code ici" onInput={(e) => { setTexte(e.currentTarget.value); setRecu(null); }} />
        {recu ? (
          <div class="note" role="alert">
            <p>Ta progression ici ({pourcent(ctx.p, 'london')} %) sera remplacée par celle du code ({pourcent(recu, 'london')} %).</p>
            <div class="pile"><button class="gros" onClick={() => installer(recu)}>Remplacer</button><button class="gros pale" onClick={() => setRecu(null)}>Garder la mienne</button></div>
          </div>
        ) : <button class="gros pale" disabled={!texte.trim()} onClick={coller}>Reprendre</button>}
        {message && <p class={`note ${message.ok ? 'ok' : 'non'}`} role="status">{message.texte}</p>}
      </section>

      <section>
        <h2>Recommencer à zéro</h2>
        <p>{nom ? `Efface toute ta progression, ici et sous le nom « ${nom} » en ligne. Pour effacer seulement ici, déconnecte-toi d’abord.` : 'Efface toute ta progression sur cet appareil.'}</p>
        <Maintenir vide={vide(ctx.p)} onFait={() => { if (ctx.connexion) ctx.connexion.effacer(); else ctx.maj((p) => ({ ...nouvelle(), son: p.son })); setMessage(null); }} />
      </section>

      <section class="credits">
        <h2>Crédits</h2>
        <p>Pièces : Cburnett et Rfc1394, Wikimedia Commons, <a href="https://creativecommons.org/licenses/by-sa/3.0/deed.fr" target="_blank" rel="noreferrer">CC BY-SA 3.0</a>, adaptées par shaack et par cette app.</p>
        <p>Positions vérifiées avec Stockfish. Règles du jeu : chess.js. Polices : Instrument Sans, Hammersmith One et Cabin. <a href="./licences.txt" target="_blank" rel="noreferrer">Toutes les licences</a></p>
      </section>
    </main>
  );
}

/** Souris ou doigt : maintenir. Clavier et lecteur d'écran : un deuxième bouton confirme. */
function Maintenir({ vide, onFait }: { vide: boolean; onFait: () => void }) {
  const [tenu, setTenu] = useState(false);
  const [demande, setDemande] = useState(false);
  const [fait, setFait] = useState(false);
  const t = useRef(0);
  const finir = () => { setTenu(false); setDemande(false); setFait(true); onFait(); };
  const lacher = () => { clearTimeout(t.current); setTenu(false); };
  if (fait && vide) return <p class="note ok" role="status">C’est effacé. Tu repars du début.</p>;
  return (
    <div class="pile">
      <button class={`gros pale maintenir${tenu ? ' tenu' : ''}`}
        onPointerDown={(e) => { if (e.button) return; setTenu(true); t.current = window.setTimeout(finir, 1100); }}
        onPointerUp={lacher} onPointerLeave={lacher} onPointerCancel={lacher} onContextMenu={(e) => e.preventDefault()}
        onClick={(e) => { if (e.detail === 0) setDemande(true); }}>
        <span>Maintiens pour effacer</span>
      </button>
      {demande && <button class="gros" onClick={finir}>Confirmer</button>}
    </div>
  );
}
