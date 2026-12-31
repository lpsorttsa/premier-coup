import { useEffect, useRef, useState } from 'preact/hooks';
import type { Ctx } from './contexte.ts';
import { Icone } from './Icone.tsx';
import { Interrupteur } from './Interrupteur.tsx';
import { choisirTheme, sombre } from './theme.ts';

/** Petit menu qui grandit de son bouton. */
export function Menu({ ctx }: { ctx: Ctx }) {
  const [ouvert, setOuvert] = useState(false);
  const [nuit, setNuit] = useState(false);
  const boite = useRef<HTMLDivElement>(null);
  const bouton = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (!ouvert) return;
    const dehors = (e: Event) => { if (!boite.current?.contains(e.target as Node)) setOuvert(false); };
    const touche = (e: KeyboardEvent) => { if (e.key === 'Escape') { setOuvert(false); bouton.current?.focus(); } };
    addEventListener('pointerdown', dehors, true);
    addEventListener('focusin', dehors, true);
    addEventListener('keydown', touche);
    return () => { removeEventListener('pointerdown', dehors, true); removeEventListener('focusin', dehors, true); removeEventListener('keydown', touche); };
  }, [ouvert]);
  return (
    <div class="coin" ref={boite}>
      <button ref={bouton} class="rond" aria-label="Réglages" aria-expanded={ouvert} aria-controls="menu" onClick={() => { setNuit(sombre()); setOuvert(!ouvert); }}><Icone nom="reglages" /></button>
      <div class={`menu${ouvert ? ' ouvert' : ''}`} id="menu" role="group" aria-label="Réglages">
        <Interrupteur nom="Sons" actif={ctx.p.son} onChange={(son) => ctx.maj((p) => ({ ...p, son }))} />
        <Interrupteur nom="Mode sombre" actif={nuit} onChange={(oui) => { choisirTheme(oui); setNuit(oui); }} />
        <button class="rangee" onClick={() => ctx.aller('#/reglages')}>Sauvegarde<Icone nom="suite" /></button>
      </div>
    </div>
  );
}
