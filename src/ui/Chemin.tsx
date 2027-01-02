import { enFrancais } from '../logique/notation.ts';

/** Les coups qui mènent à une position : « 1. d4 d5 2. Ff4 c5 ». Le dernier, celui auquel on répond, ressort. */
export function Chemin({ avant }: { avant: string }) {
  const coups = avant.split(' ').filter(Boolean).map(enFrancais);
  if (!coups.length) return null;
  const tours = Array.from({ length: Math.ceil(coups.length / 2) }, (_, i) => coups.slice(2 * i, 2 * i + 2));
  return (
    <p class="chemin"><span class="invisible">Coups joués : </span>
      {tours.map((t, i) => <span key={i}>{i + 1}. {t.map((x, j) => <>{j ? ' ' : ''}{2 * i + j === coups.length - 1 ? <strong>{x}</strong> : x}</>)}</span>).flatMap((x, i) => (i ? [' ', x] : [x]))}
    </p>
  );
}
