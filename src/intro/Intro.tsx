import { useEffect, useMemo, useRef, useState } from 'preact/hooks';
import { Echiquier } from '../ui/Echiquier.tsx';
import { ciblesDe, deroulement, fenA } from './deroulement.ts';
import { FILMS } from './films/index.ts';
import { jouerBande, preparerBande, type Bande } from './son.ts';
import type { Scene3D } from './scene.ts';
import './intro.css';

/** « dame : tout » ne se coupe jamais avant le deux-points. */
const insecable = (x: string) => x.replace(/ ([:;!?»])/g, '\u00a0$1');
/** Le temps qu'une pièce met à glisser sur l'échiquier à plat (styles.css). */
const GLISSE = 0.2;
const calme = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Un film : en 3D si possible, sinon la même partition sur l'échiquier à plat. */
export default function Intro({ opening, bouton, son, finir, quitter }: { opening: string; bouton: string; son: boolean; finir: () => void; quitter: () => void }) {
  const P = FILMS[opening]!;
  const [lance, setLance] = useState(() => !son || !!navigator.userActivation?.hasBeenActive);
  const [mode, setMode] = useState<'3d' | '2d'>(() => (calme() ? '2d' : '3d'));
  const [pret, setPret] = useState(false);
  const [t, setT] = useState(0);
  const temps = useRef(0);
  const toile = useRef<HTMLCanvasElement>(null);
  const passer = useRef<HTMLButtonElement>(null);
  const suite = useRef<HTMLButtonElement>(null);
  const d = useMemo(() => deroulement(P), [P]);

  useEffect(() => {
    if (!lance) return;
    let vivant = true, image = 0, avant = 0, scene: Scene3D | null = null, bande: Bande | null = null, pistes: ReturnType<typeof preparerBande> = null;
    // Le son mène : `entendu` et `depuis` disent si son horloge avance, `cale` qu'il a rejoint l'image (elle l'attend au départ), `essais` ce qu'il reste de relances.
    let entendu = 0, depuis = 0, cale = false, essais = 4;
    const taille = () => { const c = toile.current; if (c && scene) { scene.taille(c.clientWidth, c.clientHeight); scene.dessiner(temps.current); } };
    const a2d = () => { const s = scene; scene = null; if (vivant) setMode('2d'); s?.fermer(); };
    const brancher = async () => {
      if (!pistes) return;
      const b = await jouerBande(d, pistes, () => temps.current);
      if (!vivant) { b?.fermer(); return; }
      // Le son est encore pris ailleurs (un appel qui finit) : le film avance, et le son le rejoindra.
      if (!b) { reessayer(); return; }
      bande = b; cale = false; entendu = -Infinity; depuis = performance.now();
    };
    const reessayer = () => { if (essais-- > 0) setTimeout(() => { if (!vivant) return; if (document.hidden) { essais++; reessayer(); } else void brancher(); }, 1000); };
    const veille = () => { if (bande) void (document.hidden ? bande.ctx.suspend() : bande.ctx.resume()).catch(() => {}); };
    const boucle = (m: number) => {
      if (!vivant) return;
      image = requestAnimationFrame(boucle);
      const saut = avant ? Math.min(0.1, (m - avant) / 1000) : 0;
      avant = m;
      const suivant = temps.current + saut;
      if (bande?.ctx.state === 'running') {
        const s = bande.temps(), ecart = s - suivant;
        if (s > entendu + 0.001) { entendu = s; depuis = m; }
        cale ||= ecart > -0.05;
        if (m - depuis > 500 || (cale && ecart < -0.3)) {
          // Un appel, d'autres écouteurs : son horloge s'est arrêtée. Le film continue, et le son repart d'où on est.
          bande.fermer(); bande = null; temps.current = suivant;
          if (essais-- > 0) void brancher();
        } else if (m - depuis > 120) {
          temps.current = suivant;
        } else if (cale) {
          // L'horloge du son avance par petits paquets : on glisse vers elle, sans à-coups et sans jamais figer l'image.
          temps.current = ecart > 0.12 ? s : Math.max(temps.current + saut / 2, suivant + ecart * 0.15);
        }
      } else temps.current = suivant;
      temps.current = Math.min(P.duree, temps.current);
      try { scene?.dessiner(temps.current); } catch { a2d(); }
      setT(Math.floor(temps.current * 10) / 10);
      // La dernière image reste : inutile de la redessiner.
      if (temps.current >= P.duree) cancelAnimationFrame(image);
    };
    // Sur iPhone, le bouton « silencieux » coupe ce genre de son. Un film qu'on a choisi de regarder doit s'entendre, comme une vidéo.
    const session = (navigator as { audioSession?: { type: string } }).audioSession;
    if (session && son) session.type = 'playback';
    void (async () => {
      pistes = son ? preparerBande(P) : null;
      if (mode === '3d') {
        try {
          const { creerScene } = await import('./scene.ts');
          if (!vivant) return;
          const s = await creerScene(toile.current!, P, a2d);
          if (!vivant) { s.fermer(); return; }
          scene = s;
          taille();
        } catch { if (vivant) setMode('2d'); return; }
      }
      // Une connexion lente ne retient pas le film plus de trois secondes : la musique le rejoindra en route.
      if (pistes) await Promise.race([pistes.musique, new Promise((r) => setTimeout(r, 3000))]);
      // Le rideau ne se lève pas dans un onglet caché.
      while (vivant && document.hidden) await new Promise((r) => document.addEventListener('visibilitychange', r, { once: true }));
      if (!vivant) return;
      await brancher();
      if (!vivant) return;
      setPret(true);
      image = requestAnimationFrame(boucle);
    })();
    addEventListener('resize', taille);
    document.addEventListener('visibilitychange', veille);
    return () => {
      vivant = false;
      cancelAnimationFrame(image);
      removeEventListener('resize', taille);
      document.removeEventListener('visibilitychange', veille);
      const s = scene;
      scene = null;
      s?.fermer();
      bande?.fermer();
      if (session) session.type = 'auto';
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
  const rayons = P.rayons.filter((x) => t >= x.t && t < x.fin);
  const eclairees = [...lumiere?.cases ?? [], ...rayons.flatMap(ciblesDe)];
  const final = t >= P.final, lieu = t >= P.lieu.t && t < P.lieu.fin;
  useEffect(() => { if (final) suite.current?.focus({ preventScroll: true }); }, [final]);
  // La même partie, à plat, dans un coin du film : on suit la position même pendant un gros plan. Ses pièces partent un peu avant, pour se poser avec celles du film.
  const suivie = fenA(d, t + GLISSE), traits = rayons.flatMap((x) => ciblesDe(x).map((a) => x.de + a));
  const suivi = useMemo(() => <Echiquier fen={suivie.fen} dernierCoup={suivie.coup || undefined} cases={eclairees} fleches={traits} retourne={P.camp === 'b'} />, [suivie, eclairees.join(), traits.join(), P]);
  return (
    <main class={`intro m${mode}${final ? ' final' : ''}`}>
      {mode === '3d'
        ? <><canvas ref={toile} class={pret ? 'pret' : ''} aria-hidden="true" /><div class={`suivi${t >= P.lieu.fin && !final ? ' visible' : ''}`} aria-hidden="true">{suivi}</div></>
        : <div class="plat"><Echiquier fen={vue.fen} dernierCoup={vue.coup || undefined} cases={eclairees} fleches={traits} retourne={P.camp === 'b'} nom="La partie du film" /></div>}
      <div class="bandes" aria-hidden="true" />
      {lance && !pret && mode === '3d' && <p class="prepare">Préparation du film…</p>}
      {!lance && <button class="gros lancer" onClick={() => setLance(true)}>Lancer le film</button>}
      <p class="invisible" aria-live="polite">{final ? '' : lieu ? P.lieu.texte : texte?.texte.replaceAll('*', '')}</p>
      {lieu && mode === '2d' && <p class="legende geante" aria-hidden="true">{P.lieu.texte}</p>}
      {texte && !final && <p key={texte.t} aria-hidden="true" class={`legende${texte.grand ? ' geante' : ''}`} style={{ '--d': `${texte.fin - texte.t}s` }}>{insecable(texte.texte).split('*').map((m, i) => (i % 2 ? <em key={i}>{m}</em> : m))}</p>}
      {final && (
        <div class="fin">
          <h1 id="titre-film">{P.titre}</h1>
          <p id="accroche-film">{P.accroche}</p>
          <button ref={suite} class="gros" aria-describedby="titre-film accroche-film" onClick={finir}>{bouton}</button>
        </div>
      )}
      {!final && <button ref={passer} class="passer" onClick={finir}>Passer</button>}
    </main>
  );
}
