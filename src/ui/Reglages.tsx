import { useRef, useState } from 'preact/hooks';
import { nouvelle, pourcent, type Progression } from '../logique/progression.ts';
import { exporterCode, lireCode } from '../logique/sauvegarde.ts';
import type { Ctx } from './contexte.ts';
import { Icone } from './Icone.tsx';

const vide = (p: Progression) => !Object.values(p.openings).some((o) => o.faites.length || o.reussies.length) && !Object.keys(p.revisions).length;

export function Reglages({ ctx }: { ctx: Ctx }) {
  const code = exporterCode(ctx.p);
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
    ctx.maj(() => ({ ...q, son: ctx.p.son }));
    setRecu(null); setTexte('');
    setMessage({ ok: true, texte: 'Progression reprise. Tu peux continuer où tu étais.' });
  };
  const coller = () => {
    const r = lireCode(texte);
    if (!r.ok) return setMessage({ ok: false, texte: r.raison });
    setMessage(null);
    if (vide(ctx.p)) installer(r.progression); else setRecu(r.progression);
  };

  return (
    <main class="page reglages">
      <header class="entete">
        <button class="rond" onClick={() => ctx.aller('#/')} aria-label="Retour à l’accueil"><Icone nom="retour" /></button>
        <h1>Réglages</h1>
      </header>

      <section>
        <label class="interrupteur">
          <span><strong>Son</strong><small>L’intro et le bruit des pièces</small></span>
          <input type="checkbox" role="switch" checked={ctx.p.son} onChange={(e) => { const oui = e.currentTarget.checked; ctx.maj((p) => ({ ...p, son: oui })); }} />
          <i aria-hidden="true" />
        </label>
      </section>

      <section>
        <h2>Garder ta progression</h2>
        <p>Elle est enregistrée sur cet appareil seulement. Sur iPhone et iPad, Safari peut l’effacer si tu passes une semaine sans ouvrir l’app.</p>
        <p><strong>Pour l’éviter :</strong> touche le bouton Partager de Safari, puis « Sur l’écran d’accueil ». Ouvre ensuite l’app avec son icône.</p>
        <p>Tu peux aussi copier ce code et te l’envoyer. Il sert à tout retrouver, ici ou sur un autre appareil.</p>
        <textarea ref={zone} class="code" readOnly rows={3} value={code} aria-label="Ton code de sauvegarde" onFocus={(e) => e.currentTarget.select()} />
        <button class={`principal copier ${copie}`} onClick={copier}>{copie === 'oui' ? <><Icone nom="coche" />Copié</> : 'Copier mon code'}</button>
        {copie === 'main' && <p class="note" role="status">Ton navigateur bloque la copie automatique. Le code est sélectionné : copie-le à la main.</p>}
      </section>

      <section>
        <h2>Reprendre avec un code</h2>
        <textarea class="code" rows={3} value={texte} placeholder="PC1-…" aria-label="Colle ton code ici" onInput={(e) => { setTexte(e.currentTarget.value); setRecu(null); }} />
        {recu ? (
          <div class="note" role="alert">
            <p>Ta progression ici ({pourcent(ctx.p, 'london')} %) sera remplacée par celle du code ({pourcent(recu, 'london')} %).</p>
            <div class="boutons"><button class="principal" onClick={() => installer(recu)}>Remplacer</button><button class="second" onClick={() => setRecu(null)}>Garder la mienne</button></div>
          </div>
        ) : <button class="second" disabled={!texte.trim()} onClick={coller}>Reprendre</button>}
        {message && <p class={`note ${message.ok ? 'ok' : 'non'}`} role="status">{message.texte}</p>}
      </section>

      <section>
        <h2>Recommencer à zéro</h2>
        <p>Efface toute ta progression sur cet appareil.</p>
        <Maintenir vide={vide(ctx.p)} onFait={() => { ctx.maj((p) => ({ ...nouvelle(), son: p.son })); setMessage(null); }} />
      </section>

      <section class="credits">
        <h2>Crédits</h2>
        <p>Pièces : Cburnett et Rfc1394, Wikimedia Commons, <a href="https://creativecommons.org/licenses/by-sa/3.0/deed.fr" target="_blank" rel="noreferrer">CC BY-SA 3.0</a>, adaptées par shaack et par cette app.</p>
        <p>Positions vérifiées avec Stockfish. Règles du jeu : chess.js. Polices : Hammersmith One et Cabin. <a href="./licences.txt" target="_blank" rel="noreferrer">Toutes les licences</a></p>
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
    <div class="boutons">
      <button class={`second maintenir${tenu ? ' tenu' : ''}`}
        onPointerDown={(e) => { if (e.button) return; setTenu(true); t.current = window.setTimeout(finir, 1100); }}
        onPointerUp={lacher} onPointerLeave={lacher} onPointerCancel={lacher} onContextMenu={(e) => e.preventDefault()}
        onClick={(e) => { if (e.detail === 0) setDemande(true); }}>
        <span>Maintiens pour effacer</span>
      </button>
      {demande && <button class="principal" onClick={finir}>Confirmer</button>}
    </div>
  );
}
