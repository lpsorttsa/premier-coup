import { useEffect, useMemo, useRef, useState } from 'preact/hooks';
import { brancher, chargerCompte, CLE_COMPTE, debrancher, enregistrerCompte, ficheDe, marquerZero, oublierBase, type Choix, type Compte } from '../logique/compte.ts';
import { fusionner } from '../logique/fusion.ts';
import { lireNom } from '../logique/nom.ts';
import { nouvelle, type Progression } from '../logique/progression.ts';
import { brancherService } from '../logique/service.ts';
import { dernierEnvoi, synchroniser, type Appareil, type Bilan, type Lu, type Service } from '../logique/synchro.ts';

export type Statut = Bilan | 'encours';
/** Ce que les écrans savent de la connexion. Absente si l'app est bâtie sans service. */
export interface Connexion {
  nom: string | null;
  statut: Statut;
  compte: Compte;
  chercher(nom: string): Promise<Lu>;
  entrer(nom: string, choix: Choix): void;
  sortir(): void;
  /** Ajouter la progression sans nom, mise de côté en se connectant. */
  reprendre(): void;
  /** Remis à zéro ailleurs : garder ce qu'il y a ici, ou repartir à zéro ici aussi. */
  trancher(garder: boolean): void;
  /** Recommencer à zéro : partout si on est connecté, ici sinon. */
  effacer(): void;
  /** Une autre progression vient de remplacer celle d'ici : l'ancienne base ne vaut plus rien. */
  oublier(): void;
}

const REESSAIS = [15_000, 60_000, 300_000];

/** Un seul onglet à la fois, là où le navigateur sait faire. Sinon, le service refuse déjà les écritures croisées. */
async function seul(f: () => Promise<Bilan>): Promise<Bilan> {
  return navigator.locks ? navigator.locks.request('premier-coup', { ifAvailable: true }, (v) => (v ? f() : 'encore')) : f();
}

/** Décide quand synchroniser : au départ, après un changement, au retour, puis de plus en plus rarement si ça échoue. */
export function planifier(a: Appareil, service: Service, dire: (s: Statut) => void) {
  let t: ReturnType<typeof setTimeout> | undefined, occupe = false, refaire = false, echecs = 0, dernier: Statut = 'absent', le = 0;
  const annoncer = (s: Statut) => { dernier = s; dire(s); };
  const prevoir = (ms: number) => { clearTimeout(t); t = setTimeout(lancer, ms); };
  async function lancer(): Promise<void> {
    clearTimeout(t);
    if (occupe) { refaire = true; return; }
    if (a.compte().actif === null) { annoncer('absent'); return; }
    occupe = true; refaire = false;
    // La question « remis à zéro ailleurs » reste à l'écran tant qu'on n'y a pas répondu.
    if (dernier !== 'zero') annoncer('encours');
    let b: Bilan = 'panne';
    try { b = await seul(() => synchroniser(a, service)); } catch { /* une panne de plus */ }
    occupe = false; le = Date.now();
    if (refaire) return lancer();
    if (b === 'encore') return prevoir(1000);
    annoncer(b);
    if (b === 'reseau' || b === 'panne' || b === 'trop') prevoir(REESSAIS[Math.min(echecs++, REESSAIS.length - 1)]!); else echecs = 0;
  }
  return {
    lancer,
    bouge: () => { if (a.compte().actif !== null) prevoir(2000); },
    revenir: () => { if (Date.now() - le > 5000) void lancer(); },
    arreter: () => clearTimeout(t),
  };
}

export function useConnexion(adresse: string | undefined, stockage: Storage | null, p: () => Progression, maj: (f: (p: Progression) => Progression) => void): { connexion: Connexion | undefined; bouge: () => void } {
  const [compte, setCompte] = useState<Compte>(() => (stockage ? chargerCompte(stockage) : { actif: null, de: null, fiches: {} }));
  const [statut, setStatut] = useState<Statut>('encours');
  const bouge = useRef(() => {});
  const moteur = useMemo(() => {
    if (!adresse || !stockage) return null;
    const service = brancherService(adresse);
    const lire = () => chargerCompte(stockage), garder = (c: Compte) => { enregistrerCompte(stockage, c); setCompte(c); };
    const appareil: Appareil = { compte: lire, garder, p, maj };
    const plan = planifier(appareil, service, setStatut);
    bouge.current = plan.bouge;
    return { service, lire, garder, appareil, plan };
  }, []);
  useEffect(() => {
    if (!moteur) return;
    const { plan, appareil, service, lire } = moteur;
    const surVue = () => {
      if (!document.hidden) { plan.revenir(); return; }
      const e = dernierEnvoi(appareil);
      if (e) service.partir(e);
    };
    const surStockage = (e: StorageEvent) => { if (e.key === CLE_COMPTE) setCompte(lire()); };
    const reseau = () => void plan.lancer();
    void plan.lancer();
    document.addEventListener('visibilitychange', surVue);
    addEventListener('focus', plan.revenir);
    addEventListener('online', reseau);
    addEventListener('storage', surStockage);
    return () => { plan.arreter(); document.removeEventListener('visibilitychange', surVue); removeEventListener('focus', plan.revenir); removeEventListener('online', reseau); removeEventListener('storage', surStockage); };
  }, []);

  if (!moteur) return { connexion: undefined, bouge: bouge.current };
  const { lire, garder, plan, service } = moteur;
  const vider = () => maj((q) => ({ ...nouvelle(), son: q.son }));
  const connexion: Connexion = {
    compte, statut, nom: ficheDe(compte, compte.actif)?.nom ?? null,
    chercher: (nom) => service.lire(nom),
    entrer(texte, choix) {
      const n = lireNom(texte);
      if (!n.ok) return;
      const r = brancher(lire(), n.nom, n.cle, p(), choix);
      garder(r.compte); maj(() => r.p); setStatut('encours'); void plan.lancer();
    },
    sortir() { garder(debrancher(lire())); void plan.lancer(); },
    reprendre() {
      const { anonyme, ...c } = lire();
      if (!anonyme) return;
      maj((q) => fusionner(undefined, q, anonyme)); garder(c); void plan.lancer();
    },
    trancher(gardeIci) {
      const c = lire();
      garder(oublierBase(c, c.actif));
      if (!gardeIci) vider();
      setStatut('encours'); void plan.lancer();
    },
    effacer() {
      // Déjà remis à zéro ailleurs, et on le sait : l'effacement d'ici vaut quand même partout.
      const c = lire();
      garder(marquerZero(statut === 'zero' ? oublierBase(c, c.actif) : c, Math.random())); vider(); void plan.lancer(); },
    oublier() { const c = lire(); garder(oublierBase(c, c.de)); void plan.lancer(); },
  };
  return { connexion, bouge: bouge.current };
}
