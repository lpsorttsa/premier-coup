/** Barre de progression : « 4 sur 9 ». `avant` : d'où elle part quand elle avance à l'écran. */
export function Pas({ fait, total, avant, mot = '', children }: { fait: number; total: number; mot?: string; avant?: number | undefined; children?: string }) {
  const part = (n: number) => (total ? n / total : 0);
  return (
    <span class={`pas${avant === undefined ? '' : ' avance'}`}>
      {children && <span class="quoi">{children}</span>}
      <span class="tube" aria-hidden="true"><i style={{ transform: `scaleX(${part(fait)})`, '--avant': part(avant ?? fait) }} /></span>
      <span class="sur">{fait}{mot} sur {total}</span>
    </span>
  );
}
