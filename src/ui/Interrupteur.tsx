import { useState } from 'preact/hooks';

/** Le bouton s'étire en glissant, puis redevient rond. */
export function Interrupteur({ nom, actif, onChange }: { nom: string; actif: boolean; onChange: (oui: boolean) => void }) {
  const [touche, setTouche] = useState(false);
  return (
    <button type="button" role="switch" aria-checked={actif} class={`rangee interrupteur${touche ? (actif ? ' va' : ' vient') : ''}`}
      onClick={() => { setTouche(true); onChange(!actif); }}>
      {nom}<i aria-hidden="true" />
    </button>
  );
}
