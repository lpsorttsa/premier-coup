import type { ComponentChildren } from 'preact';
import { Icone } from './Icone.tsx';

/** Écran de jeu : barre du haut, échiquier, panneau de texte avec l'action principale en bas. */
export function Cadre({ titre, avance, quitter, plateau, panneau, actions }: {
  titre: string;
  avance: { fait: number; total: number };
  quitter: () => void;
  plateau: ComponentChildren;
  panneau: ComponentChildren;
  actions: ComponentChildren;
}) {
  return (
    <main class="jeu">
      <header class="barre">
        <button class="rond" onClick={quitter} aria-label="Quitter et revenir à la ligne"><Icone nom="croix" /></button>
        <h1>{titre}</h1>
        <span class="compte" aria-label={`${avance.fait} sur ${avance.total}`}>{avance.fait}/{avance.total}</span>
        <div class="rail" aria-hidden="true"><i style={{ transform: `scaleX(${avance.total ? avance.fait / avance.total : 0})` }} /></div>
      </header>
      <div class="plateau">{plateau}</div>
      <section class="panneau">
        <div class="propos" aria-live="polite">{panneau}</div>
        <div class="actions">{actions}</div>
      </section>
    </main>
  );
}
