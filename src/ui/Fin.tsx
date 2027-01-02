import type { ComponentChildren } from 'preact';
import { useLayoutEffect, useRef } from 'preact/hooks';
import { CONTENUS } from '../contenu/index.ts';
import type { Situation } from '../contenu/types.ts';
import { Icone, Rond } from './Icone.tsx';

/** Fin d'une série : un grand signe qui se dessine, le résultat, puis quoi faire. */
export function Fin({ gagne, titre, children, actions }: { gagne: boolean; titre: string; children: ComponentChildren; actions: ComponentChildren }) {
  const main = useRef<HTMLElement>(null);
  // L'exercice a pu laisser la page défilée, et son bouton vient de disparaître.
  useLayoutEffect(() => { window.scrollTo(0, 0); main.current?.focus({ preventScroll: true }); }, []);
  return (
    <main ref={main} class={`page fini${gagne ? ' gagne' : ''}`} tabIndex={-1}>
      <Rond nom={gagne ? 'coche' : 'refaire'} />
      <h1>{titre}</h1>
      {children}
      <div class="pile">{actions}</div>
    </main>
  );
}
export const Score = ({ score, total }: { score: number; total: number }) => <p class="score"><strong>{score}</strong> sur {total} du premier coup</p>;

const LECONS = Object.values(CONTENUS).flatMap((c) => c.chapitres);
export const nomLecon = (id: string): string => LECONS.find((c) => c.exercices.includes(id))?.nom ?? '';
/** Positions rangées par leçon : « Il joue c5 · 2 positions ». */
export function Groupes({ situations }: { situations: readonly Situation[] }) {
  const n = new Map<string, number>();
  for (const s of situations) n.set(nomLecon(s.id), (n.get(nomLecon(s.id)) ?? 0) + 1);
  return <ul class="liste">{[...n].map(([nom, k]) => <li key={nom} class="rangee">{nom}<em>{k === 1 ? '1 position' : `${k} positions`}</em></li>)}</ul>;
}
export function Ratees({ situations }: { situations: readonly Situation[] }) {
  if (!situations.length) return null;
  return (
    <section class="ratees">
      <h2>{situations.length === 1 ? 'Une position reviendra demain' : `${situations.length} positions reviendront demain`}</h2>
      <ul class="liste">{situations.map((s) => <li key={s.id}>{s.contexte}</li>)}</ul>
    </section>
  );
}
export const Suite = ({ children, onClick }: { children: ComponentChildren; onClick: () => void }) => <button class="gros" onClick={onClick}>{children}<Icone nom="fleche" /></button>;
