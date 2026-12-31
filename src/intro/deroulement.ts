import { Chess } from 'chess.js';
import type { Partition, Point, Rayon, V3 } from './partition.ts';

type XZ = [number, number];
/** `cote` : de combien elle fait le tour, vers le bord. `ecart` : la place que prend la pièce prise. Celle qui frappe s'arrête là, puis avance quand la case se vide. */
interface Trajet { debut: number; t: number; fin: number; de: XZ; vers: XZ; saut: number; ecart: number; genre: 'pose' | 'elan' | 'saut' | 'frappe'; force: number; cote?: number }
/** `chute` : le temps de vol jusqu'à la table ; `tour` : l'angle fait à ce moment, couchée. */
interface Vol { t: number; fin: number; de: XZ; v: V3; tour: number; hc: number; chute: number }
export interface Piste { type: string; case: string; depart: XZ; trajets: Trajet[]; vol: Vol | null; chute: Partition['chute'] }
/** Ce qui s'entend et soulève la poussière. */
export interface Evenement { t: number; quoi: 'pose' | 'prise' | 'envol' | 'roi' | 'rayon'; force: number; x: number; z: number; piece: string }
export interface Deroulement { pistes: Piste[]; fens: { t: number; fen: string; coup: string }[]; evenements: Evenement[]; monde: (t: number) => number }

export const HAUTEUR: Record<string, number> = { p: 1.09, r: 1.19, n: 1.66, b: 1.665, q: 1.855, k: 2.14 };
const RAYON: Record<string, number> = { p: 0.33, r: 0.39, n: 0.41, b: 0.37, q: 0.41, k: 0.42 };
const DUREE = 0.4, SUITE = 0.34, PESANTEUR = 13;
/** Le dessus de la table, sous le plateau ; le bord du cadre ; une pièce couchée, tête et pied au sol ; la hauteur d'où un cavalier frappe. */
const TABLE = -0.345, CADRE = 4.55, PENTE = 0.09, COUCHE = Math.PI / 2 + PENTE, DE_HAUT = 0.4;

/** Au plateau 3D : a1 est en bas à gauche, une case = 1 unité, centre = 0. */
export const lieu3 = (c: string): XZ => [c.charCodeAt(0) - 97 - 3.5, 4.5 - Number(c[1])];
export const borne = (x: number) => Math.min(1, Math.max(0, x));
export const doux = (x: number) => { const k = borne(x); return k * k * (3 - 2 * k); };

/** Le temps des ralentis : il avance comme le film, sauf pendant un ralenti. */
function tempsDuMonde(p: Partition) {
  return (t: number) => p.ralentis.reduce((m, r) => m - (1 - r.vitesse) * Math.max(0, Math.min(t, r.fin) - r.t), t);
}

/** Une pièce prise vole par-dessus les autres, vers le bord le plus proche du sens du coup, et se couche sur la table. */
function envol(t: number, de: XZ, vers: XZ, type: string): Vol {
  const dx = vers[0] - de[0], dz = vers[1] - de[1], l = Math.hypot(dx, dz) || 1, hc = HAUTEUR[type]! * 0.45;
  const [x, z] = vers, coteX = 4 - Math.abs(x) <= 4 - Math.abs(z);
  let vx = dx / l + (coteX ? 2.2 * Math.sign(x) : 0), vz = dz / l + (coteX ? 0 : 2.2 * Math.sign(z));
  const n = Math.hypot(vx, vz) || 1;
  vx /= n; vz /= n;
  const vy = 7.6, sol = TABLE + RAYON[type]! - PENTE * hc, chute = (vy + Math.sqrt(vy * vy + 2 * PESANTEUR * (hc - sol))) / PESANTEUR;
  // Assez loin pour se coucher à côté du plateau, jamais dessus.
  const loin = CADRE + hc + 0.35, bord = coteX ? (loin - Math.abs(x)) / Math.abs(vx) : (loin - Math.abs(z)) / Math.abs(vz), h = Math.max(4.2, bord / chute);
  return { t, fin: Infinity, de: vers, v: [vx * h, vy, vz * h], tour: COUCHE + 2 * Math.PI, hc, chute };
}

/** Un cavalier passe au-dessus de ce qui borde son chemin, sans rien toucher. */
function hauteurDuSaut(par: Map<string, Piste>, de: string, vers: string): number {
  const [x, z] = lieu3(de), [vx, vz] = lieu3(vers), dx = vx - x, dz = vz - z, l2 = dx * dx + dz * dz;
  let h = 1.09;
  for (const [c, q] of par) {
    if (c === de || c === vers) continue;
    const [a, b] = lieu3(c), k = borne(((a - x) * dx + (b - z) * dz) / l2);
    if (k > 0 && k < 1 && Math.hypot(x + dx * k - a, z + dz * k - b) < 0.65) h = Math.max(h, HAUTEUR[q.type[1]!]!);
  }
  return (h + 0.14) / 0.9;
}

/** Transforme la partie en trajets, une piste par pièce : on peut demander l'état à n'importe quel instant. */
export function deroulement(p: Partition): Deroulement {
  const c = new Chess(), monde = tempsDuMonde(p), par = new Map<string, Piste>();
  for (const x of c.board().flat()) if (x) par.set(x.square, { type: x.color + x.type, case: x.square, depart: lieu3(x.square), trajets: [], vol: null, chute: undefined });
  const pistes = [...par.values()], fens = [{ t: 0, fen: c.fen(), coup: '' }], evenements: Evenement[] = [];
  const bouger = (de: string, vers: string, j: Omit<Trajet, 'de' | 'vers'>) => {
    const piste = par.get(de)!;
    piste.trajets.push({ ...j, de: lieu3(de), vers: lieu3(vers) });
    par.delete(de);
    par.set(vers, piste);
  };
  /** Au ralenti, la pièce qui frappe attend elle aussi que sa proie parte. */
  const place = (t: number) => { let f = t; while (monde(f) - monde(t) < SUITE) f += 0.01; return f; };
  for (const x of p.coups) {
    const m = c.move(x.san), d = x.d ?? DUREE, debut = x.t - d, force = x.impact ? 1 : 0.45;
    if (m.isEnPassant() || m.isPromotion()) throw new Error(`Coup pas encore filmé : ${x.san}`);
    const [ex, ez] = lieu3(m.to), prise = par.get(m.to);
    if (prise) {
      prise.vol = envol(x.t, lieu3(m.from), lieu3(m.to), prise.type[1]!);
      // Une fois la caméra ailleurs, elle est partie : elle ne traverse pas le plan suivant.
      prise.vol.fin = p.plans.find((q) => q.t > x.t + 0.1)?.t ?? p.duree;
      evenements.push({ t: x.t, quoi: 'prise', force: x.impact ? 1 : 0.7, x: ex, z: ez, piece: m.piece });
    } else evenements.push({ t: x.t, quoi: 'pose', force, x: ex, z: ez, piece: m.piece });
    if (d >= 0.7) evenements.push({ t: debut, quoi: 'envol', force: d, x: ex, z: ez, piece: m.piece });
    const cavalier = m.piece === 'n';
    bouger(m.from, m.to, {
      debut, t: x.t, fin: prise ? place(x.t) : x.t, force,
      ecart: prise ? RAYON[m.piece]! + RAYON[prise.type[1]!]! : 0,
      saut: cavalier ? Math.max(x.saut ?? 0, hauteurDuSaut(par, m.from, m.to)) : x.saut ?? (x.impact ? 0.55 : 0.3), genre: cavalier ? 'saut' : prise ? 'frappe' : x.impact ? 'elan' : 'pose',
    });
    if (m.isKingsideCastle() || m.isQueensideCastle()) {
      // La tour contourne le roi par le bord : par-dessus, elle passait énorme devant la caméra.
      const court = m.isKingsideCastle(), r = m.to[1], z0 = r === '1' ? 1 : -1;
      bouger(`${court ? 'h' : 'a'}${r}`, `${court ? 'f' : 'd'}${r}`, { debut: x.t - d * 0.6, t: x.t + 0.2, fin: x.t + 0.2, saut: 0.45, cote: 0.95 * z0, ecart: 0, genre: 'pose', force: 0.3 });
      evenements.push({ t: x.t + 0.2, quoi: 'pose', force: 0.4, x: court ? 1.5 : -0.5, z: ez, piece: 'r' });
    }
    fens.push({ t: x.t, fen: c.fen(), coup: m.lan });
  }
  // Un rayon qui s'allume tinte ; ceux d'une même case montent d'un ton à la fois.
  p.rayons.forEach((r, i) => {
    let rang = 0;
    for (let k = i - 1; k >= 0 && String(p.rayons[k]!.a) === String(r.a) && r.t - p.rayons[k]!.t < 3; k--) rang++;
    const [x, z] = lieu3(r.de);
    evenements.push({ t: r.t, quoi: 'rayon', force: rang, x, z, piece: '' });
  });
  const roi = p.chute && par.get(p.chute.case);
  if (p.chute && roi) {
    roi.chute = p.chute;
    const [x, z] = lieu3(p.chute.case);
    evenements.push({ t: p.chute.t, quoi: 'roi', force: 1, x: x + p.chute.vers[0] * 1.4, z: z + p.chute.vers[1] * 1.4, piece: 'k' });
  }
  return { pistes, fens, evenements: evenements.sort((a, b) => a.t - b.t), monde };
}

/** Où est la pièce, et comment elle penche : `angle` autour de l'axe qui la couche vers (`px`, `pz`). */
export interface EtatPiece { type: string; x: number; y: number; z: number; px: number; pz: number; angle: number; visible: boolean }

/** Part du chemin faite, et hauteur, pour un geste rendu à `k` (0 à 1 au contact). */
function geste(j: Trajet, k: number, long: number): [number, number] {
  const but = 1 - j.ecart / long;
  switch (j.genre) {
    case 'pose': return [doux(k * 1.08), j.saut * Math.sin(Math.PI * k ** 0.8) ** 0.8];
    // On la soulève, elle reste une seconde en l'air, puis elle tombe de tout son poids.
    case 'elan': return [doux(k / 0.86), k < 0.72 ? j.saut * doux(k / 0.5) : j.saut * (1 - ((k - 0.72) / 0.28) ** 2)];
    // On le lève d'abord, il passe au-dessus, puis il descend. S'il prend, il arrive d'en haut, à côté de sa proie.
    case 'saut': return [but * doux((k - 0.15) / 0.7), j.saut * Math.sin(Math.PI * k) ** 0.7 + (j.ecart ? DE_HAUT * k * k : 0)];
    // Elle recule un peu, puis fonce ; au contact, il reste la largeur d'une pièce à parcourir.
    default: { const u = Math.max(0, (k - 0.25) / 0.75); return [but * u ** 2.4 - 0.1 / long * Math.sin(Math.PI * borne(k / 0.4)), 0.1 * Math.sin(Math.PI * k)]; }
  }
}

function etat(p: Piste, t: number, monde: (t: number) => number): EtatPiece {
  const e: EtatPiece = { type: p.type, x: p.depart[0], y: 0, z: p.depart[1], px: 1, pz: 0, angle: 0, visible: true };
  const R = RAYON[p.type[1]!]!;
  /** Penche sur le bord de son pied, sans entrer dans le bois. */
  const pencher = (px: number, pz: number, a: number) => {
    const s = Math.sign(a) || 1;
    e.px = px; e.pz = pz; e.angle = a;
    e.x += px * s * R * (1 - Math.cos(a)); e.z += pz * s * R * (1 - Math.cos(a)); e.y += R * Math.abs(Math.sin(a));
  };
  const j = p.trajets.findLast((q) => q.debut <= t);
  if (j) {
    const dx = j.vers[0] - j.de[0], dz = j.vers[1] - j.de[1], long = Math.hypot(dx, dz);
    let s = 1, y = 0, a = 0;
    if (t < j.t) {
      const k = (t - j.debut) / (j.t - j.debut);
      [s, y] = geste(j, k, long);
      // Elle penche vers l'avant au départ, vers l'arrière au freinage ; une pièce qui frappe reste penchée.
      a = j.genre === 'frappe' ? 0.2 * doux((k - 0.3) / 0.6) - 0.1 * Math.sin(Math.PI * borne(k / 0.4)) : (j.genre === 'saut' ? 0.26 : 0.1) * Math.sin(2 * Math.PI * k ** 0.9) * Math.min(1, y * 6);
    } else if (t < j.fin) {
      const u = (t - j.t) / (j.fin - j.t), but = 1 - j.ecart / long, saute = j.genre === 'saut';
      s = but + (1 - but) * doux((u - 0.25) / 0.75);
      y = saute ? DE_HAUT * (1 - u * u) : 0;
      a = saute ? 0 : 0.2 - 0.32 * doux(u);
    } else {
      // Posée : elle oscille un peu, puis se tait.
      const u = t - j.fin;
      a = (j.genre === 'frappe' ? -0.12 : -0.07 * j.force) * Math.exp(-7 * u) * Math.cos(24 * u);
      if (u > 0.9) a = 0;
    }
    e.x = j.de[0] + dx * s; e.z = j.de[1] + dz * s + (j.cote && s < 1 ? j.cote * Math.sin(Math.PI * s) ** 0.7 : 0); e.y = y;
    if (a) { if (y > 0.05) { e.px = dx / long; e.pz = dz / long; e.angle = a; } else pencher(dx / long, dz / long, a); }
  }
  if (p.chute && t > p.chute.t - p.chute.d) {
    const { vers, d, t: contact } = p.chute, u = (t - contact + d) / d, plein = COUCHE;
    const apres = t - contact;
    // Un roi qui tomberait la tête dans le vide recule en tombant : il finit couché sur l'échiquier.
    for (const [c, v] of [['x', vers[0]], ['z', vers[1]]] as const) e[c] -= Math.sign(v) * Math.max(0, Math.sign(v) * e[c] + Math.abs(v) * (HAUTEUR.k! + RAYON.k!) - CADRE + 0.05) * doux(u);
    pencher(vers[0], vers[1], u < 1 ? plein * (Math.cosh(3.4 * u) - 1) / (Math.cosh(3.4) - 1) : plein - 0.13 * Math.exp(-5 * apres) * Math.abs(Math.sin(apres * 9)));
  }
  if (p.vol && t >= p.vol.t) {
    const u = monde(t) - monde(p.vol.t), [vx, vy, vz] = p.vol.v, l = Math.hypot(vx, vz), { chute, hc: h } = p.vol, apres = Math.max(0, u - chute);
    // En l'air, elle tourne autour de son milieu et son pied suit ; puis elle rebondit une fois, glisse un peu et reste là.
    const a = p.vol.tour * Math.min(1, u / chute), glisse = Math.min(u, chute) + 0.16 * (1 - Math.exp(-4 * apres)), bond = Math.max(0, 1.5 * apres - PESANTEUR / 2 * apres * apres);
    const air = Math.min(u, chute);
    e.px = vx / l; e.pz = vz / l; e.angle = a;
    e.x = p.vol.de[0] + vx * glisse - e.px * Math.sin(a) * h;
    e.z = p.vol.de[1] + vz * glisse - e.pz * Math.sin(a) * h;
    e.y = h + vy * air - PESANTEUR / 2 * air * air - Math.cos(a) * h + bond;
    e.visible = t < p.vol.fin;
  }
  return e;
}
export const etatA = (d: Deroulement, t: number): EtatPiece[] => d.pistes.map((p) => etat(p, t, d.monde));
export const fenA = (d: Deroulement, t: number) => d.fens.findLast((f) => f.t <= t)!;

/** Les cases qu'un rayon touche. */
export const ciblesDe = (r: Rayon): string[] => [r.a].flat();

/** Un endroit de la partition, à l'instant `t`. */
export function lieuDe(d: Deroulement, q: Point, t: number): V3 {
  if (Array.isArray(q)) return q;
  if ('case' in q) { const [x, z] = lieu3(q.case); return [x, q.h ?? 0, z]; }
  const piste = d.pistes.find((p) => p.case === q.piece);
  if (!piste) throw new Error(`Aucune pièce ne part de ${q.piece}`);
  const e = etat(piste, t, d.monde);
  return [e.x, e.y + (q.h ?? 0), e.z];
}
