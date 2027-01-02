import { useEffect, useMemo, useRef, useState } from 'preact/hooks';
import type { Livre } from '../logique/livre.ts';
import type { Moteur } from '../logique/moteur.ts';
import { enFrancais } from '../logique/notation.ts';
import { bilan, jouerUci, noter, peser, rejouer, voir, type Bilan, type Note } from '../logique/partie.ts';
import { faux, juste, toc } from './bruit.ts';
import { Cadre } from './Cadre.tsx';
import { Echiquier } from './Echiquier.tsx';
import { Fin } from './Fin.tsx';
import { Rond } from './Icone.tsx';
import type { Finie } from './Partie.tsx';

const TITRES = { gagne: 'Gagné !', perdu: 'Perdu', nulle: 'Partie nulle' };
/** « coup 12 : Cf3 » */
const numero = (i: number) => Math.floor(i / 2) + 1;

const MOTS: Record<Note, [string, string]> = { excellent: ['excellent', 'excellents'], bon: ['bon', 'bons'], moyen: ['jouable', 'jouables'], mauvais: ['mauvais', 'mauvais'] };
/** « 14 excellents, 3 bons et 1 mauvais » */
const compter = (notes: Bilan['notes']): string => {
  const l = (Object.keys(MOTS) as Note[]).filter((k) => notes[k]).map((k) => `${notes[k]} ${MOTS[k][notes[k] > 1 ? 1 : 0]}`);
  return l.length > 1 ? `${l.slice(0, -1).join(', ')} et ${l.at(-1)}` : l[0] ?? 'Aucun coup jugé';
};

export function BilanPartie({ coups, fin, repris, niveau, livre, camp, moteur, quitter, rejouer: encore }: Finie & { livre: Livre; camp: 'w' | 'b'; moteur: Moteur; quitter: () => void; rejouer: () => void }) {
  const b = useMemo(() => bilan(coups, livre, camp), []), n = b.erreurs.length;
  const [revoir, setRevoir] = useState(false);
  if (revoir) return <Erreurs erreurs={b.erreurs} coups={coups} camp={camp} moteur={moteur} fini={() => setRevoir(false)} />;
  return (
    <Fin gagne={fin.issue === 'gagne'} titre={TITRES[fin.issue]} actions={<>
      {n > 0 && <button class="gros" onClick={() => setRevoir(true)}>{n === 1 ? 'Revoir mon erreur' : `Revoir mes ${n} erreurs`}</button>}
      <button class={n ? 'gros pale' : 'gros'} onClick={encore}>Une autre partie</button>
      <button class="gros pale" onClick={quitter}>J’ai fini</button>
    </>}>
      <p>{fin.raison || 'Tu as abandonné la partie.'}{niveau && <> C’était le niveau <strong>{niveau}</strong>.</>}</p>
      <ul class="liste bilan-partie">
        <li class="rangee"><span class="quoi"><strong>L’ouverture</strong><small>{!b.sortie ? 'Toute la partie était dans tes leçons.'
          : b.sortie.par === 'lui' ? `Tu as suivi tes leçons. Au coup ${b.sortie.numero}, il a joué ${enFrancais(b.sortie.san)}, un coup que tu n’as pas vu.`
            : `Au coup ${b.sortie.numero}, tu as joué ${enFrancais(b.sortie.san)}. À partir de là, tu n’étais plus dans tes leçons.`}</small></span></li>
        <li class="rangee"><span class="quoi"><strong>Tes coups</strong><small>{compter(b.notes)}.{b.incomplet && ' Certains n’ont pas pu être vérifiés.'}{repris > 0 && ` Tu as repris ${repris === 1 ? 'un coup' : `${repris} coups`}.`}</small></span></li>
        <li class="rangee"><span class="quoi"><strong>Tes erreurs</strong><small>{n === 0 ? (b.incomplet ? 'Aucune trouvée.' : 'Aucune grosse erreur.') : n === 1 ? 'Une grosse erreur.' : b.notes.mauvais <= 3 ? `${n} grosses erreurs.` : 'Voici les trois plus grosses.'}</small></span></li>
      </ul>
    </Fin>
  );
}

/** Chaque erreur se rejoue : on cherche mieux, puis on voit le meilleur coup. */
function Erreurs({ erreurs, coups, camp, moteur, fini }: { erreurs: Bilan['erreurs']; coups: Finie['coups']; camp: 'w' | 'b'; moteur: Moteur; fini: () => void }) {
  const [k, setK] = useState(0);
  const [etat, setEtat] = useState<'cherche' | 'juge' | 'bon' | 'rate'>('cherche');
  const [joue, setJoue] = useState<string | null>(null);
  const bouton = useRef<HTMLButtonElement>(null), zone = useRef<HTMLDivElement>(null), vivant = useRef(true);
  useEffect(() => { vivant.current = true; return () => { vivant.current = false; }; }, []);
  const { i, coup } = erreurs[k]!, avant = useMemo(() => rejouer(coups.slice(0, i)), [k]);
  const nom = (uci: string) => { const m = jouerUci(avant, uci); avant.undo(); return enFrancais(m.san); };
  useEffect(() => { (etat === 'cherche' ? zone.current?.closest('main')?.querySelector<HTMLElement>('.echiquier') : bouton.current)?.focus({ preventScroll: true }); }, [etat, k]);
  const essayer = (uci: string): boolean => {
    if (etat !== 'cherche') return false;
    toc(); setJoue(uci); setEtat('juge');
    const conclure = (bon: boolean) => { if (!vivant.current) return; (bon ? juste : faux)(); setEtat(bon ? 'bon' : 'rate'); };
    if (uci === coup.mieux) conclure(true);
    // Sans moteur, seul le meilleur coup compte.
    else voir(moteur, avant, coup.mieux!).then((m) => peser(moteur, avant, uci, { uci: coup.mieux!, ...m })).then((a) => conclure(noter(a.perte) === 'excellent' || noter(a.perte) === 'bon'), () => conclure(false));
    return true;
  };
  const suivante = () => { if (k + 1 === erreurs.length) return fini(); setK(k + 1); setJoue(null); setEtat('cherche'); };
  const fen = useMemo(() => { if (!joue || etat === 'rate') return avant.fen(); const c = rejouer(coups.slice(0, i)); jouerUci(c, joue); return c.fen(); }, [joue, etat, k]);
  return (
    <Cadre titre="Tes erreurs" avance={{ fait: k + 1, total: erreurs.length }} quitter={fini} question={`Coup ${numero(i)} : tu as joué ${enFrancais(coup.san)}. Cherche mieux.`} repondu={etat === 'bon' || etat === 'rate'}
      plateau={<Echiquier retourne={camp === 'b'} fen={fen} dernierCoup={etat === 'cherche' || etat === 'rate' ? coups[i - 1]?.uci : joue ?? undefined} bloque={etat !== 'cherche'} onCoup={essayer} fleches={etat === 'rate' || (etat === 'bon' && joue !== coup.mieux) ? [coup.mieux!] : undefined} />}
      panneau={etat === 'bon' ? <div class="etape verdict idee"><Rond nom="coche" /><div><h2>Bien mieux</h2><p>{joue === coup.mieux ? 'C’est le meilleur coup.' : `${nom(coup.mieux!)} était encore un peu mieux.`}</p></div></div>
        : etat === 'rate' ? <div class="etape verdict erreur"><Rond nom="croix" /><div><h2>Le meilleur coup est {nom(coup.mieux!)}</h2><p>Suis la flèche, et regarde ce que ce coup change.</p></div></div>
          : <div class="etape" ref={zone}><p class="consigne">{etat === 'juge' ? 'Je regarde ton coup…' : 'À toi de jouer.'}</p></div>}
      actions={etat === 'bon' || etat === 'rate' ? <button ref={bouton} class="gros" onClick={suivante}>{k + 1 === erreurs.length ? 'Terminer' : 'Suivante'}</button> : null}
    />
  );
}
