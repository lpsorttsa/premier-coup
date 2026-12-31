import type { Partition } from './partition.ts';
import lenteur from './lenteur.json';

/**
 * Les partitions sont écrites au rythme de leur musique d'origine (42 s). Le user a trouvé les films trop rapides (2026-12-30) :
 * `base` étire tout, et le temps double en plus dans les passages où les coups se suivent de trop près.
 * La musique lit le même fichier (`outils/musique/orchestre.py`) : après un changement, la refaire pour chaque film.
 */
export const horloge = (film: string) => {
  const zones = (lenteur.double as unknown as Record<string, [number, number][] | undefined>)[film] ?? [];
  return (t: number) => lenteur.base * zones.reduce((s, [a, b]) => s + Math.min(b, Math.max(a, t)) - a, t);
};

export function ralentir(film: string, p: Partition): Partition {
  const h = horloge(film);
  const duree = <T extends { t: number; fin: number }>(x: T): T => ({ ...x, t: h(x.t), fin: h(x.fin) });
  /** Un geste garde sa place dans la musique : il commence et finit aux mêmes notes. */
  const geste = (t: number, d: number) => ({ t: h(t), d: h(t) - h(t - d) });
  return {
    ...p,
    duree: h(p.duree), final: h(p.final), aube: h(p.aube), lieu: duree(p.lieu),
    coups: p.coups.map((x) => ({ ...x, ...geste(x.t, x.d ?? 0.4) })),
    ...(p.chute && { chute: { ...p.chute, ...geste(p.chute.t, p.chute.d) } }),
    textes: p.textes.map(duree), rayons: p.rayons.map(duree), lumieres: p.lumieres.map(duree), ralentis: p.ralentis.map(duree),
    plans: p.plans.map((x) => ({ ...x, t: h(x.t) })),
  };
}
