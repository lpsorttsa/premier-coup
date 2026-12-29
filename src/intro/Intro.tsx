import { useEffect, useMemo, useRef, useState } from 'preact/hooks';
import { Echiquier } from '../ui/Echiquier.tsx';
import { deroulement, fenA } from './deroulement.ts';
import { LONDON } from './partition.ts';
import { jouerBande, type Bande } from './son.ts';
import type { Scene3D } from './scene.ts';
import './intro.css';

const P = LONDON;
const calme = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
const FINAL = P.duree - 4.2;

/** La bande-annonce : 3D si possible, sinon la même partition sur l'échiquier 2D. */
export default function Intro({ son, finir, quitter }: { son: boolean; finir: () => void; quitter: () => void }) {
  const [lance, setLance] = useState(() => !son || !!navigator.userActivation?.hasBeenActive);
  const [mode, setMode] = useState<'3d' | '2d'>(() => (calme() ? '2d' : '3d'));
  const [t, setT] = useState(0);
  const temps = useRef(0);
  const toile = useRef<HTMLCanvasElement>(null);
  const passer = useRef<HTMLButtonElement>(null);
  const d = useMemo(() => deroulement(P), []);

  useEffect(() => {
    if (!lance) return;
    let vivant = true, image = 0, avant = 0, scene: Scene3D | null = null, bande: Bande | null = null, audio = 0;
    const taille = () => { const c = toile.current; if (c && scene) scene.taille(c.clientWidth, c.clientHeight); };
    const veille = () => { if (bande) void (document.hidden ? bande.ctx.suspend() : bande.ctx.resume()).catch(() => {}); };
    const boucle = (m: number) => {
      if (!vivant) return;
      image = requestAnimationFrame(boucle);
      const saut = avant ? Math.min(0.1, (m - avant) / 1000) : 0;
      avant = m;
      // Le son mène quand il joue : l'image ne peut pas prendre de retard sur lui.
      if (bande?.ctx.state === 'running') { temps.current += Math.max(0, bande.ctx.currentTime - audio); audio = bande.ctx.currentTime; }
      else temps.current += saut;
      temps.current = Math.min(P.duree, temps.current);
      try { scene?.dessiner(temps.current); } catch { scene = null; setMode('2d'); }
      setT(Math.floor(temps.current * 10) / 10);
      if (temps.current >= P.duree && !scene) cancelAnimationFrame(image);
    };
    void (async () => {
      if (mode === '3d') {
        try {
          const { creerScene } = await import('./scene.ts');
          if (!vivant) return;
          scene = creerScene(toile.current!, P, () => { scene = null; setMode('2d'); });
          taille();
          scene.dessiner(temps.current);
        } catch { if (vivant) setMode('2d'); return; }
      }
      if (son) {
        bande = await jouerBande(P, () => temps.current);
        if (!vivant) { bande?.fermer(); return; }
        if (bande) audio = bande.ctx.currentTime;
      }
      image = requestAnimationFrame(boucle);
    })();
    addEventListener('resize', taille);
    document.addEventListener('visibilitychange', veille);
    return () => {
      vivant = false;
      cancelAnimationFrame(image);
      removeEventListener('resize', taille);
      document.removeEventListener('visibilitychange', veille);
      scene?.fermer();
      bande?.fermer();
    };
  }, [lance, mode]);

  useEffect(() => {
    const touche = (e: KeyboardEvent) => { if (e.key === 'Escape') quitter(); };
    addEventListener('keydown', touche);
    passer.current?.focus({ preventScroll: true });
    return () => removeEventListener('keydown', touche);
  }, []);

  const texte = P.textes.find((x) => t >= x.t && t < x.fin);
  const vue = fenA(d, t);
  const lumiere = P.lumieres.find((x) => t >= x.t && t < x.fin);
  const final = t >= FINAL;
  return (
    <main class={`intro m${mode}${final ? ' final' : ''}`}>
      {mode === '3d'
        ? <canvas ref={toile} aria-hidden="true" />
        : <div class="plat"><Echiquier fen={vue.fen} dernierCoup={vue.coup || undefined} cases={lumiere?.cases} nom="La partie de l’intro" /></div>}
      <div class="bandes" aria-hidden="true" />
      {!lance && <button class="principal lancer" onClick={() => setLance(true)}>Lancer l’intro</button>}
      {texte && !final && <p key={texte.t} class={`legende${texte.grand ? ' geante' : ''}`} style={{ '--d': `${texte.fin - texte.t}s` }}>{texte.texte}</p>}
      {final && (
        <div class="fin">
          <h1>{P.titre}</h1>
          <p>{P.accroche}</p>
          <button class="principal" onClick={finir}>Commencer</button>
        </div>
      )}
      {!final && <button ref={passer} class="passer" onClick={finir}>Passer</button>}
    </main>
  );
}
