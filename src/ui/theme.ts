/** Clair ou sombre : celui de l'appareil, tant que le joueur n'en a pas choisi un autre. */
const CLE = 'premier-coup:theme';
type Theme = 'light' | 'dark';
const appareil = (): Theme => (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
const choisi = (): Theme | null => {
  try { const t = localStorage.getItem(CLE); return t === 'light' || t === 'dark' ? t : null; } catch { return null; }
};

function poser(t: Theme) {
  document.documentElement.dataset.theme = t;
  const fond = getComputedStyle(document.documentElement).getPropertyValue('--fond').trim();
  if (fond) for (const m of document.querySelectorAll<HTMLMetaElement>('meta[name=theme-color]')) m.content = fond;
}
export const sombre = (): boolean => document.documentElement.dataset.theme === 'dark';
export function choisirTheme(oui: boolean): void {
  const t: Theme = oui ? 'dark' : 'light';
  // Revenir au thème de l'appareil, c'est aussi recommencer à le suivre.
  try { if (t === appareil()) localStorage.removeItem(CLE); else localStorage.setItem(CLE, t); } catch { /* navigation privée */ }
  poser(t);
}
export function demarrerTheme(): void {
  poser(choisi() ?? appareil());
  matchMedia('(prefers-color-scheme: dark)').addEventListener('change', () => poser(choisi() ?? appareil()));
}
