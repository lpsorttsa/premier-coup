import { Chess, type Move, type Square } from 'chess.js';
import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'preact/hooks';
import { NOMS } from '../logique/notation.ts';
import { associer, caseEn, colonne, piecesDe, rangee, vue, type Piece } from './pieces.ts';
import { AU_REPOS, deplacer, toucher, type Selection } from './selection.ts';

interface Props {
  fen: string;
  fleches?: string[] | undefined;
  cases?: string[] | undefined;
  dernierCoup?: string | undefined;
  /** Vrai pendant que l'app joue ou parle : aucun coup n'est accepté. */
  bloque?: boolean;
  /** Rend `false` si le coup est refusé : la pièce revient et on peut rejouer. */
  onCoup?: ((uci: string) => boolean | void) | undefined;
  nom?: string;
  /** Vu du côté des Noirs. */
  retourne?: boolean;
}


export function Echiquier({ fen, fleches = [], cases = [], dernierCoup, bloque = false, onCoup, nom = 'Échiquier', retourne = false }: Props) {
  const lieu = (c: string) => { const [x, y] = vue(c, retourne); return `translate(${x * 100}%, ${y * 100}%)`; };
  const actif = !!onCoup;
  const plateau = useRef<HTMLDivElement>(null);
  const pieces = useRef<Piece[]>([]);
  const lachee = useRef<number | null>(null);
  /** Un coup accepté ferme l'échiquier jusqu'à la prochaine position. */
  const envoye = useRef(false);
  const [sel, setSel] = useState<Selection>(AU_REPOS);
  const [curseur, setCurseur] = useState<string | null>(null);
  const [glisse, setGlisse] = useState<{ de: string; x: number; y: number; vers: string } | null>(null);
  const appui = useRef<{ de: string; x: number; y: number; dejaChoisie: boolean } | null>(null);

  const vues = useMemo(() => (pieces.current = associer(pieces.current, piecesDe(fen))), [fen]);
  const legaux = useMemo<Move[]>(() => (actif ? new Chess(fen).moves({ verbose: true }) : []), [fen, actif]);
  useLayoutEffect(() => { envoye.current = false; setSel(AU_REPOS); setGlisse(null); appui.current = null; }, [fen, bloque]);
  useEffect(() => { lachee.current = null; });

  const ferme = () => bloque || !actif || envoye.current;
  const appliquer = (s: Selection) => {
    setSel({ choisie: s.choisie });
    if (!s.coup || !onCoup) return;
    envoye.current = true;
    if (onCoup(s.coup) === false) { envoye.current = false; lachee.current = null; }
  };

  const caseSous = (e: PointerEvent): string | null => {
    const r = plateau.current!.getBoundingClientRect();
    const x = Math.floor(((e.clientX - r.left) / r.width) * 8), y = Math.floor(((e.clientY - r.top) / r.height) * 8);
    return x >= 0 && x < 8 && y >= 0 && y < 8 ? caseEn(x, y, retourne) : null;
  };
  const appuyer = (e: PointerEvent) => {
    if (e.button !== 0 || !e.isPrimary || ferme()) return;
    const c = caseSous(e);
    if (!c) return;
    setCurseur(null);
    const dejaChoisie = sel.choisie === c;
    if (legaux.some((m) => m.from === c) && !dejaChoisie) { setSel({ choisie: c }); }
    else if (!dejaChoisie) { appliquer(toucher(sel, c, legaux, false)); return; }
    appui.current = { de: c, x: e.clientX, y: e.clientY, dejaChoisie };
    plateau.current!.setPointerCapture(e.pointerId);
  };
  const bouger = (e: PointerEvent) => {
    const a = appui.current;
    if (!a || ferme()) return;
    if (!glisse && Math.hypot(e.clientX - a.x, e.clientY - a.y) < 6) return;
    const r = plateau.current!.getBoundingClientRect();
    setGlisse({ de: a.de, x: ((e.clientX - r.left) / r.width) * 800 - 50, y: ((e.clientY - r.top) / r.height) * 800 - 50, vers: caseSous(e) ?? '' });
  };
  const lacher = (e: PointerEvent) => {
    const a = appui.current;
    appui.current = null;
    if (!a) return;
    if (!glisse) { if (a.dejaChoisie) setSel(AU_REPOS); return; }
    const vers = caseSous(e);
    setGlisse(null);
    if (ferme() || e.type === 'pointercancel') return;
    // La pièce est déjà sous le doigt : on ne la refait pas glisser depuis le départ.
    lachee.current = vues.find((p) => p.case === a.de)?.id ?? null;
    const s = vers ? deplacer(a.de, vers, legaux, false) : { choisie: a.de };
    if (!s.coup) lachee.current = null;
    appliquer(s);
  };
  const clavier = (e: KeyboardEvent) => {
    const pas = ({ ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] } as Record<string, [number, number]>)[e.key];
    if (pas) {
      e.preventDefault();
      setCurseur((c) => {
        if (!c) return sel.choisie ?? (retourne ? 'e7' : 'e2');
        const [x, y] = vue(c, retourne);
        return caseEn(Math.min(7, Math.max(0, x + pas[0])), Math.min(7, Math.max(0, y + pas[1])), retourne);
      });
    } else if ((e.key === 'Enter' || e.key === ' ') && curseur) {
      e.preventDefault();
      if (!ferme()) appliquer(toucher(sel, curseur, legaux, false));
    } else if (e.key === 'Escape') setSel(AU_REPOS);
  };

  const dire = (c: string) => {
    const p = vues.find((x) => x.case === c);
    const quoi = p ? `${NOMS[p.type[1] as keyof typeof NOMS]} ${p.type[0] === 'w' ? 'blanc' : 'noir'}` : 'vide';
    return `${c}, ${quoi}${sel.choisie === c ? ', choisi' : ''}${cibles.has(c) ? ', coup possible' : ''}`;
  };
  const cibles = new Set(sel.choisie && !bloque ? legaux.filter((m) => m.from === sel.choisie).map((m) => m.to as Square as string) : []);
  const joues = dernierCoup ? [dernierCoup.slice(0, 2), dernierCoup.slice(2, 4)] : [];

  return (
    <div
      ref={plateau}
      class={`echiquier${actif && !bloque ? ' actif' : ''}`}
      role={actif ? 'application' : 'img'}
      aria-label={actif ? `${nom}. Flèches pour te déplacer, Entrée pour choisir et jouer.` : nom}
      tabIndex={actif ? 0 : undefined}
      onPointerDown={actif ? appuyer : undefined}
      onPointerMove={actif ? bouger : undefined}
      onPointerUp={actif ? lacher : undefined}
      onPointerCancel={actif ? lacher : undefined}
      onKeyDown={actif ? clavier : undefined}
      onBlur={() => setCurseur(null)}
    >
      <div class="cases" aria-hidden="true">
        {Array.from({ length: 64 }, (_, i) => caseEn(i % 8, Math.floor(i / 8), retourne)).map((c, i) => (
          <div key={c} class={[
            'case', (colonne(c) + rangee(c)) % 2 ? 'foncee' : 'claire',
            joues.includes(c) && 'jouee', sel.choisie === c && 'choisie', cases.includes(c) && 'eclairee',
            curseur === c && 'curseur', glisse?.vers === c && cibles.has(c) && 'survol',
          ].filter(Boolean).join(' ')}>
            {i % 8 === 0 && <span class="rang">{c[1]}</span>}
            {i >= 56 && <span class="col">{c[0]}</span>}
            {cibles.has(c) && <i class={vues.some((p) => p.case === c) ? 'prise' : 'point'} />}
          </div>
        ))}
      </div>
      {vues.map((p) => {
        const enMain = glisse?.de === p.case;
        return (
          <svg key={p.id} class={`piece${enMain ? ' en-main' : ''}${lachee.current === p.id ? ' lachee' : ''}`} aria-hidden="true"
            style={{ transform: enMain ? `translate(${glisse.x}%, ${glisse.y}%) scale(1.08)` : lieu(p.case) }}>
            <use href={`#p-${p.type}`} />
          </svg>
        );
      })}
      {fleches.length > 0 && (
        <svg class="fleches" viewBox="0 0 8 8" aria-hidden="true">
          {/* Une flèche qui part d'une pièce d'en face est une menace : elle est rouge. */}
          {fleches.map((f) => <Fleche key={f} menace={vues.some((p) => p.case === f.slice(0, 2) && p.type[0] === (retourne ? 'w' : 'b'))} de={vue(f.slice(0, 2), retourne)} vers={vue(f.slice(2, 4), retourne)} />)}
        </svg>
      )}
      {actif && <span class="invisible" aria-live="polite">{curseur ? dire(curseur) : ''}</span>}
    </div>
  );
}

function Fleche({ de, vers, menace }: { menace: boolean; de: [number, number]; vers: [number, number] }) {
  const [x1, y1, x2, y2] = [...de, ...vers].map((n) => n + 0.5) as [number, number, number, number];
  const l = Math.hypot(x2 - x1, y2 - y1), dx = (x2 - x1) / l, dy = (y2 - y1) / l;
  const bx = x2 - dx * 0.42, by = y2 - dy * 0.42;
  const pointe = [[x2 - dx * 0.06, y2 - dy * 0.06], [bx - dy * 0.24, by + dx * 0.24], [bx + dy * 0.24, by - dx * 0.24]];
  return (
    <g class={menace ? 'menace' : undefined}>
      <line x1={x1 + dx * 0.3} y1={y1 + dy * 0.3} x2={bx} y2={by} pathLength={1} />
      <polygon points={pointe.map((p) => p.map((n) => n.toFixed(3)).join()).join(' ')} />
    </g>
  );
}
