import type { ComponentChildren } from 'preact';
import { useEffect } from 'preact/hooks';
import { Icone } from './Icone.tsx';
import { Pas } from './Pas.tsx';

/** Écran de jeu : la question au-dessus de l'échiquier, la réponse dessous, l'action principale toujours visible en bas. */
export function Cadre({ titre, avance, etiquette, quitter, question, repondu, plateau, panneau, actions }: {
  titre: string;
  /** Sans lui, le titre seul : on ne sait pas quand une partie finit. */
  avance?: { fait: number; total: number } | undefined;
  /** Un mot à droite du titre, toujours visible. `plein` : il compte plus. */
  etiquette?: { texte: string; plein: boolean } | undefined;
  quitter: () => void;
  question: string;
  /** Le texte sous l'échiquier vient de changer et compte : sur un petit téléphone, on descend pour le montrer au complet. */
  repondu: boolean;
  plateau: ComponentChildren;
  panneau: ComponentChildren;
  actions: ComponentChildren;
}) {
  useEffect(() => {
    const calme = matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: repondu ? document.documentElement.scrollHeight : 0, behavior: calme ? 'auto' : 'smooth' });
  }, [repondu, question]);
  return (
    <main class="jeu" tabIndex={-1}>
      <header class="barre">
        <button class="rond" onClick={quitter} aria-label="Quitter"><Icone nom="croix" /></button>
        {avance ? <Pas fait={avance.fait} total={avance.total}>{titre}</Pas> : <span class="pas"><span class="quoi">{titre}</span>{etiquette && <span class={etiquette.plein ? 'etiquette plein' : 'etiquette'}>{etiquette.texte}</span>}</span>}
      </header>
      <h1 class="question" aria-live="polite">{question}</h1>
      <div class="plateau">{plateau}</div>
      <section class="panneau">
        <div class="propos" aria-live="polite">{panneau}</div>
        <div class="actions">{actions}</div>
      </section>
    </main>
  );
}
