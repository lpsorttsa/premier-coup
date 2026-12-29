import { Chess } from 'chess.js';
import type { Partition } from './partition.ts';

interface Trajet { t: number; fin: number; de: [number, number]; vers: [number, number]; saut: number }
interface Piste { type: string; depart: [number, number]; trajets: Trajet[]; prise: number; chute: number }
export interface Deroulement { pistes: Piste[]; fens: { t: number; fen: string; coup: string }[] }

/** Au plateau 3D : a1 est en bas à gauche, une case = 1 unité, centre = 0. */
export const lieu3 = (c: string): [number, number] => [c.charCodeAt(0) - 97 - 3.5, 4.5 - Number(c[1])];
const DUREE = 0.32;

/** Transforme la partie en trajets, une piste par pièce : on peut demander l'état à n'importe quel instant. */
export function deroulement(p: Partition): Deroulement {
  const c = new Chess();
  const par = new Map<string, Piste>();
  for (const x of c.board().flat()) if (x) par.set(x.square, { type: x.color + x.type, depart: lieu3(x.square), trajets: [], prise: Infinity, chute: Infinity });
  const pistes = [...par.values()];
  const fens = [{ t: 0, fen: c.fen(), coup: '' }];
  const bouger = (de: string, vers: string, t: number, fin: number, saut: number) => {
    const piste = par.get(de)!;
    piste.trajets.push({ t, fin, de: lieu3(de), vers: lieu3(vers), saut });
    par.delete(de);
    par.set(vers, piste);
  };
  for (const x of p.coups) {
    const m = c.move(x.san), fin = x.t + (x.d ?? DUREE);
    const visee = par.get(m.to);
    if (visee) visee.prise = fin - 0.05;
    bouger(m.from, m.to, x.t, fin, m.piece === 'n' ? 0.9 : 0.12);
    if (m.isKingsideCastle()) bouger(`h${m.to[1]}`, `f${m.to[1]}`, x.t, fin, 0.7);
    fens.push({ t: fin, fen: c.fen(), coup: m.lan });
  }
  const roi = par.get(p.chute.case);
  if (roi) roi.chute = p.chute.t;
  return { pistes, fens };
}

const doux = (x: number) => { const k = Math.min(1, Math.max(0, x)); return k * k * (3 - 2 * k); };
export interface EtatPiece { type: string; x: number; y: number; z: number; visible: boolean; prise: number; chute: number }

export function etatA(d: Deroulement, t: number): EtatPiece[] {
  return d.pistes.map((p) => {
    let [x, z] = p.depart, y = 0;
    for (const j of p.trajets) {
      if (t < j.t) break;
      const k = doux((t - j.t) / (j.fin - j.t));
      x = j.de[0] + (j.vers[0] - j.de[0]) * k;
      z = j.de[1] + (j.vers[1] - j.de[1]) * k;
      y = Math.sin(Math.PI * k) * j.saut;
    }
    // `prise` et `chute` avancent de 0 à 1 : la pièce bascule, puis disparaît (prise) ou reste couchée (chute).
    return { type: p.type, x, y, z, visible: t < p.prise + 0.4, prise: Math.max(0, (t - p.prise) / 0.4), chute: doux((t - p.chute) / 0.7) };
  });
}
export const fenA = (d: Deroulement, t: number) => d.fens.findLast((f) => f.t <= t)!;
