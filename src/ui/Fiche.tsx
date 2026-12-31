import type { ComponentChildren } from 'preact';
import type { Opening } from '../contenu/openings.ts';
import { Icone } from './Icone.tsx';
import { Photo } from './Photo.tsx';

/** La page d'un opening : sa photo, puis son contenu. */
export const Fiche = ({ info, retour, children, classe = '' }: { info: Opening; retour: () => void; children: ComponentChildren; classe?: string }) => (
  <main class={`fiche ${classe}`} tabIndex={-1}>
    <button class="rond retour" onClick={retour} aria-label="Retour à l’accueil"><Icone nom="retour" /></button>
    <div class="affiche"><Photo id={info.id} /></div>
    <div class="contenu">
      <h1>{info.nom}</h1>
      <p class="sous">{info.accroche} Tu joues les {info.camp === 'blancs' ? 'Blancs' : 'Noirs'}.</p>
      {children}
    </div>
  </main>
);
