import type { ComponentChildren } from 'preact';
import { useRef, useState } from 'preact/hooks';

/** Sélecteur à pilule : le bord avant part en premier, l'arrière le rattrape. */
export function Onglets({ nom, noms, depart = 0, children }: { nom: string; noms: string[]; depart?: number; children: (i: number) => ComponentChildren }) {
  const [[i, avant], setI] = useState<[number, number]>([depart, depart]);
  const boutons = useRef<(HTMLButtonElement | null)[]>([]);
  const n = noms.length;
  const choisir = (k: number) => { if (k !== i) setI([k, i]); };
  const clavier = (e: KeyboardEvent) => {
    const k = ({ ArrowRight: (i + 1) % n, ArrowLeft: (i + n - 1) % n, Home: 0, End: n - 1 } as Record<string, number>)[e.key];
    if (k === undefined) return;
    e.preventDefault();
    choisir(k);
    boutons.current[k]?.focus();
  };
  return (
    <>
      <div class={`onglets${i > avant ? ' droite' : i < avant ? ' gauche' : ''}`} role="tablist" aria-label={nom} onKeyDown={clavier}
        style={{ '--n': n, '--g': i / n, '--d': 1 - (i + 1) / n }}>
        <span class="pilule" aria-hidden="true" />
        {noms.map((t, k) => (
          <button key={t} ref={(b) => { boutons.current[k] = b; }} role="tab" id={`onglet-${k}`} aria-selected={k === i} aria-controls="volet" tabIndex={k === i ? 0 : -1} onClick={() => choisir(k)}>{t}</button>
        ))}
      </div>
      <div class={`volet${i === avant ? '' : ' change'}`} key={i} id="volet" role="tabpanel" aria-labelledby={`onglet-${i}`}>{children(i)}</div>
    </>
  );
}
