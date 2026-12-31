import { creerMoteur, type Moteur, type Ouvrier } from '../logique/moteur.ts';

/** Stockfish, dans son propre fil : l'écran ne fige pas pendant qu'il réfléchit. */
export const vraiMoteur = (): Moteur => creerMoteur(() => new Worker(new URL('moteur/stockfish.wasm.js', document.baseURI)) as unknown as Ouvrier);
