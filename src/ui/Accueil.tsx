import { chapitre, EXAMENS } from '../contenu/index.ts';
import { leconsDe } from '../contenu/lecons.ts';
import { OPENINGS, type Opening } from '../contenu/openings.ts';
import { faits, prochain } from '../logique/chapitres.ts';
import { action, enTete, rang, vide, type Action } from '../logique/suite.ts';
import { dateLisible, routeLecon, type Ctx } from './contexte.ts';
import { Suite } from './Fin.tsx';
import { Cavalier, Icone } from './Icone.tsx';
import { Menu } from './Menu.tsx';
import { Pas } from './Pas.tsx';
import { Photo } from './Photo.tsx';
import { SCENE } from './photos.ts';
import { situationsDues } from './Revision.tsx';

/** Ce que dit la vedette, et où mène son bouton. */
function vedette(o: Opening, a: Action, premier: boolean): { titre: string; texte: string; bouton: string; route: string } {
  switch (a.type) {
    case 'commencer': return { titre: o.nom, texte: `${o.accroche} ${premier ? 'Ton premier opening' : 'Un nouvel opening'}, une petite leçon à la fois.`, bouton: 'Commencer', route: `#/${o.id}/intro` };
    case 'lecon': { const c = chapitre(o.id, a.chapitre); return { titre: c.nom, texte: `${c.detail}.`, bouton: 'Continuer', route: routeLecon(o.id, c.id) }; }
    case 'examen': return { titre: EXAMENS[a.station].nom, texte: `${EXAMENS[a.station].detail}.`, bouton: 'Essayer', route: `#/${o.id}/${a.station}` };
    case 'revoir': return { titre: a.n === 1 ? 'Une position à revoir' : `${a.n} positions à revoir`, texte: 'Ce que tu as raté revient, jusqu’à ce que ce soit facile.', bouton: 'Revoir', route: '#/revoir' };
    case 'attendre': return { titre: 'Garde la main', texte: `« Maîtrisé » ouvre le ${dateLisible(a.le)}. D’ici là, dix positions au hasard.`, bouton: 'Pratiquer', route: `#/${o.id}/pratiquer` };
    case 'fini': return { titre: 'C’est acquis', texte: 'Tu maîtrises cet opening. Dix positions pour garder la main ?', bouton: 'Pratiquer', route: `#/${o.id}/pratiquer` };
  }
}

/** « À découvrir », rangé par la question que tu te poses : quelle couleur, et contre quel premier coup. */
const FAMILLES: readonly [string, (o: Opening) => boolean][] = [
  ['Avec les Blancs', (o) => o.camp === 'blancs'],
  ['Avec les Noirs, contre e4', (o) => o.camp === 'noirs' && o.coups.startsWith('e4')],
  ['Avec les Noirs, contre d4', (o) => o.camp === 'noirs' && !o.coups.startsWith('e4')],
];
/** Des rangées sans trou, peu importe le nombre : deux colonnes sur un téléphone (`pleine`), quatre en grand écran (`double`). */
const largeur = (i: number, n: number): string =>
  n === 1 ? 'seule' : [i === 0 && n % 2 === 1 && 'pleine', i < (4 - (n % 4)) % 4 && 'double'].filter(Boolean).join(' ');

export function Accueil({ ctx }: { ctx: Ctx }) {
  const tete = enTete(ctx.p, OPENINGS.map((x) => x.id), ctx.auj, ctx.dernier), o = OPENINGS.find((x) => x.id === tete)!;
  const a = action(ctx.p, o.id, ctx.auj, situationsDues(ctx).length);
  const v = vedette(o, a, vide(ctx.p));
  const neuf = a.type === 'commencer', revoir = a.type === 'revoir';
  const finies = (x: Opening) => faits(ctx.p, x.id).length;
  const cours = OPENINGS.filter((x) => rang(ctx.p, x.id) === 'cours');
  const sus = OPENINGS.filter((x) => rang(ctx.p, x.id) === 'su');
  const neufs = OPENINGS.filter((x) => x !== o && rang(ctx.p, x.id) === 'neuf');
  const carte = (x: Opening, classe = '') => {
    const s = rang(ctx.p, x.id) === 'cours' ? prochain(ctx.p, x.id) : undefined;
    return (
      <button key={x.id} class={`carte ${classe}`} data-carte={x.id} onClick={() => ctx.aller(`#/${x.id}`)}>
        <Photo id={x.id} />
        <span class="nom">
          <strong>{x.nom}</strong>
          {classe !== 'seule' || !s ? null : <small>Prochaine leçon : {chapitre(x.id, s).nom}</small>}
          {rang(ctx.p, x.id) === 'neuf' ? <small>{x.accroche}</small>
            : rang(ctx.p, x.id) === 'su' ? <span class="sceau"><Icone nom="coche" />Maîtrisé</span>
              : <Pas fait={finies(x)} total={leconsDe(x.id).length} />}
        </span>
      </button>
    );
  };
  return (
    <main class="page accueil" tabIndex={-1}>
      <header class="entete"><p class="marque"><Cavalier />Premier coup</p><span class="droite">{ctx.connexion && <button class="qui" onClick={() => ctx.aller('#/compte')}>{ctx.connexion.nom === null ? 'Se connecter' : <><span class="cache">Connecté : </span><span class="court">{ctx.connexion.nom}</span></>}</button>}<Menu ctx={ctx} /></span></header>
      <section class="hero">
        <div class="scene"><img src={SCENE} alt="" width={1280} height={800} fetchpriority="high" draggable={false} /></div>
        <div class="texte">
          {!neuf && !revoir && <p class="de">{o.nom}</p>}
          <h1>{v.titre}</h1>
          <p>{v.texte}</p>
          {!neuf && !revoir && a.type !== 'fini' && <Pas fait={finies(o)} total={leconsDe(o.id).length} mot={finies(o) > 1 ? ' leçons' : ' leçon'} />}
          <Suite onClick={() => ctx.aller(v.route)}>{v.bouton}</Suite>
          {neuf && <button class="lien" onClick={() => ctx.aller(`#/${o.id}`)}>Voir les leçons</button>}
        </div>
      </section>
      {([['En cours', cours], ['Maîtrisés', sus]] as const).map(([titre, liste]) => liste.length > 0 && (
        <section key={titre}><h2>{titre}</h2><div class="grille">{liste.map((x) => carte(x, liste.length === 1 ? 'seule' : ''))}</div></section>
      ))}
      {neufs.length > 0 && <section>
        <h2>À découvrir</h2>
        {FAMILLES.map(([titre, est]) => [titre, neufs.filter(est)] as const).map(([titre, liste]) => liste.length > 0 && (
          <div class="famille" key={titre}><h3>{titre}</h3><div class="grille neufs">{liste.map((x, i) => carte(x, largeur(i, liste.length)))}</div></div>
        ))}
      </section>}
    </main>
  );
}
