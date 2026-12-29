/** Une série d'exercices : la tête de file est la situation à l'écran. */
export interface Seance {
  file: string[];
  total: number;
  ratees: string[];
  revenir: boolean;
}
export const creer = (ids: string[], revenir: boolean): Seance => ({ file: ids, total: ids.length, ratees: [], revenir });

export function avancer(s: Seance, reussi: boolean): Seance {
  const [id, ...reste] = s.file;
  if (id === undefined) return s;
  if (reussi) return { ...s, file: reste };
  return {
    ...s,
    file: s.revenir ? [...reste, id] : reste,
    ratees: s.ratees.includes(id) ? s.ratees : [...s.ratees, id],
  };
}
export const duPremierCoup = (s: Seance): number => s.total - s.file.filter((id) => !s.ratees.includes(id)).length - s.ratees.length;
