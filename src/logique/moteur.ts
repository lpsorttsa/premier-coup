/** La conversation avec Stockfish : une demande à la fois, avec une limite de temps. */
export interface Ligne {
  uci: string;
  /** Centipions, du côté qui joue. Un mat vaut presque 10 000. */
  cp: number;
  /** La suite prévue, `uci` compris. */
  suite: string[];
}
export interface Moteur {
  /** Les meilleurs coups, du meilleur au moins bon. Ne jamais demander une partie finie : Stockfish ne répond pas. */
  analyser: (fen: string, profondeur: number, lignes?: number) => Promise<Ligne[]>;
  fermer: () => void;
}
export interface Ouvrier { postMessage: (m: string) => void; onmessage: ((e: { data: string }) => void) | null; onerror: ((e: unknown) => void) | null; terminate: () => void }

export const MAT = 10000;
/** Sur un appareil lent, il répond avec ce qu'il a trouvé au lieu de dépasser la limite. */
const TEMPS = 1500;
/** « info … multipv 2 score cp 31 … pv e2e4 e7e5 » → rang et ligne. */
export function lireInfo(texte: string): { rang: number; ligne: Ligne } | null {
  const s = / score (cp|mate) (-?\d+)/.exec(texte), pv = / pv (.+)$/.exec(texte);
  if (!s || !pv || /bound/.test(texte)) return null;
  const n = Number(s[2]), suite = pv[1]!.trim().split(' ');
  return { rang: Number(/ multipv (\d+)/.exec(texte)?.[1] ?? 1), ligne: { uci: suite[0]!, cp: s[1] === 'cp' ? n : n > 0 ? MAT - n : -MAT - n, suite } };
}

export function creerMoteur(ouvrir: () => Ouvrier, delai = 12000): Moteur {
  let ouvrier: Ouvrier | null = null, file: Promise<unknown> = Promise.resolve(), ferme = false;
  const jeter = () => { ouvrier?.terminate(); ouvrier = null; };
  /** Envoie, puis écoute jusqu'à la ligne qui commence par `fin`. */
  const dire = (messages: string[], fin: string) => new Promise<string[]>((oui, non) => {
    const o = (ouvrier ??= ouvrir()), lu: string[] = [];
    const rater = () => { clearTimeout(t); jeter(); non(new Error('moteur')); };
    const t = setTimeout(rater, delai);
    o.onerror = rater;
    o.onmessage = ({ data }) => { lu.push(data); if (data.startsWith(fin)) { clearTimeout(t); oui(lu); } };
    for (const m of messages) o.postMessage(m);
  });
  const chercher = async (fen: string, profondeur: number, lignes: number): Promise<Ligne[]> => {
    if (!ouvrier) await dire(['uci'], 'uciok');
    const lu = await dire([`setoption name MultiPV value ${lignes}`, `position fen ${fen}`, `go depth ${profondeur} movetime ${TEMPS}`], 'bestmove');
    const rangs = new Map<number, Ligne>();
    for (const x of lu) { const i = lireInfo(x); if (i) rangs.set(i.rang, i.ligne); }
    if (!rangs.size) throw new Error('moteur');
    return [...rangs].sort(([a], [b]) => a - b).map(([, l]) => l);
  };
  return {
    analyser(fen, profondeur, lignes = 1) {
      const suite = file.then(async () => {
        if (ferme) throw new Error('fermé');
        try { return await chercher(fen, profondeur, lignes); }
        // Une seule reprise, avec un moteur neuf.
        catch (e) { if (ferme) throw e; jeter(); return chercher(fen, profondeur, lignes); }
      });
      file = suite.catch(() => {});
      return suite;
    },
    fermer() { ferme = true; jeter(); },
  };
}
