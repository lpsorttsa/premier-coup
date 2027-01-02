import type { Chapitre, Situation } from '../contenu/types.ts';
import { position } from './juger.ts';
import { trame, trameEpilogue } from './lecon.ts';

export interface Page {
  /** Les coups enseignés (SAN) et pourquoi. */
  eleve: Map<string, string>;
  /** Les coups de l'élève qui mènent à une leçon ou à un exercice. Il les a vus, mais ils ne sont pas toujours bons : le moteur les juge quand même. */
  vus: Set<string>;
  /** Les réponses connues et leur leçon (`null` : vue seulement en exercice). */
  adverse: Map<string, string | null>;
  /** L'exercice posé sur cette position : ses verdicts sont plus sûrs que le moteur de l'app. */
  exercice?: Situation;
}
export type Livre = Map<string, Page>;

/** La position sans ses compteurs : un autre ordre de coups mène à la même page. */
export const cle = (fen: string): string => fen.split(' ').slice(0, 4).join(' ');

interface Matiere { chapitres: readonly Chapitre[]; situations: readonly Situation[] }

/**
 * Le livre d'une ouverture, tiré de ses leçons et de ses exercices.
 * `avant` d'un exercice peut contenir une faute de l'élève (on lui apprend à s'en sortir) :
 * ses coups entrent seulement dans `vus`. `avant` d'une leçon, lui, est le chemin enseigné.
 */
export function faireLivre({ chapitres, situations }: Matiere, camp: 'w' | 'b'): Livre {
  const livre: Livre = new Map();
  const page = (fen: string): Page => {
    const k = cle(fen), p = livre.get(k) ?? { eleve: new Map(), vus: new Set(), adverse: new Map() };
    livre.set(k, p);
    return p;
  };
  /** Rejoue `avant` : ce que l'élève y a vu, et les réponses de l'adversaire. */
  const reponses = (avant: string, lecon: string | null, enseigne: boolean) => {
    const c = position('');
    for (const san of avant.split(' ').filter(Boolean)) {
      const fen = c.fen(), m = c.move(san);
      if (m.color === camp) { page(fen).vus.add(m.san); if (enseigne && !page(fen).eleve.has(m.san)) page(fen).eleve.set(m.san, ''); }
      else if (!page(fen).adverse.get(m.san)) page(fen).adverse.set(m.san, lecon);
    }
  };
  for (const ch of chapitres) {
    const suites = [{ ...trame(ch), avant: ch.avant }];
    const e = ch.epilogue?.piege ? undefined : trameEpilogue(ch);
    if (e) suites.push({ ...e, camp, avant: ch.epilogue!.avant });
    for (const t of suites) {
      reponses(t.avant, ch.id, true);
      let fen = t.depart;
      for (const p of t.plis) {
        const p0 = page(fen);
        if (fen.split(' ')[1] === camp) { if (!p0.eleve.get(p.san)) p0.eleve.set(p.san, p.coup?.dit ?? ''); }
        else if (!p0.adverse.get(p.san)) p0.adverse.set(p.san, ch.id);
        fen = p.fen;
      }
    }
  }
  for (const s of situations) {
    reponses(s.avant, chapitres.find((c) => c.exercices.includes(s.id))?.id ?? null, false);
    const c = position(s.avant), p = page(c.fen());
    p.exercice ??= s;
    s.idee.forEach((san, i) => { p.eleve.set(c.move(san).san, (i && s.aussi?.[san]) || s.pourquoi); c.undo(); });
  }
  return livre;
}
