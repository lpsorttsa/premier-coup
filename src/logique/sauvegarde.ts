import { STATIONS, type Station } from '../contenu/types.ts';
import { nouvelle, type Progression } from './progression.ts';
import { detasser } from './tasser.ts';

const CLE = 'premier-coup';
const CLE_ABIME = 'premier-coup:abime';
const PREFIXE = 'PC1-';

const objet = (x: unknown): x is Record<string, unknown> => typeof x === 'object' && x !== null && !Array.isArray(x);
const estJour = (x: unknown): x is string => typeof x === 'string' && /^\d{4}-\d\d-\d\d$/.test(x);
const estStation = (x: unknown): x is Station => (STATIONS as readonly unknown[]).includes(x);

function valide(x: unknown): x is Progression {
  if (!objet(x) || x.v !== 1 || typeof x.son !== 'boolean' || !objet(x.openings) || !objet(x.revisions)) return false;
  const openings = Object.values(x.openings).every((e) =>
    objet(e) && Array.isArray(e.faites) && e.faites.every(estStation)
    && Array.isArray(e.reussies) && e.reussies.every((r) => typeof r === 'string')
    && (e.melangeLe === undefined || estJour(e.melangeLe))
    && (e.etapes === undefined || (objet(e.etapes) && Object.entries(e.etapes).every(([s, n]) => estStation(s) && Number.isInteger(n) && (n as number) >= 0))));
  return openings && Object.values(x.revisions).every((r) => objet(r) && [0, 1, 2].includes(r.boite as number) && estJour(r.le));
}

const noms = (x: unknown): string[] | undefined => (Array.isArray(x) && x.every((n) => typeof n === 'string') ? x : undefined);
/** Les champs de la version 3 sont secondaires : abîmés, on les retire sans perdre le reste. */
function nettoyer(p: Progression): Progression {
  const openings = Object.fromEntries(Object.entries(p.openings).map(([id, { chapitres, seuls, ...e }]) => {
    const c = noms(chapitres), s = noms(seuls);
    return [id, { ...e, ...(c && { chapitres: c }), ...(s && { seuls: s }) }];
  }));
  // Une ancienne version a pu garder sur l'appareil ce que le service lui a donné en paquets.
  return detasser({ ...p, openings });
}

/** Une progression venue d'ailleurs (le service en ligne) : vérifiée comme une sauvegarde, ou refusée. */
export const accepter = (x: unknown): Progression | null => (valide(x) ? nettoyer(x) : null);

/** FNV-1a réduit à 4 caractères lisibles : attrape une coupure ou une lettre changée. */
function somme(texte: string): string {
  let h = 0x811c9dc5;
  for (let i = 0; i < texte.length; i++) h = Math.imul(h ^ texte.charCodeAt(i), 0x01000193) >>> 0;
  return (((h ^ (h >>> 16)) >>> 0) % 36 ** 4).toString(36).toUpperCase().padStart(4, '0');
}

export function exporterCode(p: Progression): string {
  const octets = new TextEncoder().encode(JSON.stringify(p));
  let binaire = '';
  for (const o of octets) binaire += String.fromCharCode(o);
  const corps = btoa(binaire).replaceAll('+', '-').replaceAll('/', '_').replace(/=+$/, '');
  return `${PREFIXE}${corps}-${somme(corps)}`;
}

export type Lecture = { ok: true; progression: Progression } | { ok: false; raison: string };

export function lireCode(texte: string): Lecture {
  // Un texto peut couper le code en lignes, y glisser des caractères invisibles ou allonger les tirets.
  const net = texte.replace(/[\u2010-\u2015]/g, '-').replace(/[^A-Za-z0-9_-]/g, '');
  const debut = net.indexOf(PREFIXE);
  if (debut < 0) return { ok: false, raison: 'Ce n’est pas un code de Premier coup. Il commence par « PC1- ».' };
  const reste = net.slice(debut + PREFIXE.length);
  // Du texte peut suivre le code : on cherche la dernière somme de contrôle qui tient.
  for (let i = reste.lastIndexOf('-'); i > 0; i = reste.lastIndexOf('-', i - 1)) {
    const corps = reste.slice(0, i);
    if (reste.slice(i + 1, i + 5) !== somme(corps)) continue;
    try {
      const binaire = atob(corps.replaceAll('-', '+').replaceAll('_', '/'));
      const lu: unknown = JSON.parse(new TextDecoder().decode(Uint8Array.from(binaire, (c) => c.charCodeAt(0))));
      if (valide(lu)) return { ok: true, progression: nettoyer(lu) };
    } catch { /* on essaie la somme précédente */ }
  }
  return { ok: false, raison: 'Il manque un bout du code. Copie-le au complet, du début à la fin, et réessaie.' };
}

export function charger(s: Storage): { progression: Progression; abime: boolean } {
  let texte: string | null;
  try { texte = s.getItem(CLE); } catch { return { progression: nouvelle(), abime: false }; }
  if (texte === null) return { progression: nouvelle(), abime: false };
  try {
    const lu: unknown = JSON.parse(texte);
    if (valide(lu)) return { progression: nettoyer(lu), abime: false };
  } catch { /* traité comme abîmé */ }
  try { s.setItem(CLE_ABIME, texte); } catch { /* plus de place : on repart quand même */ }
  return { progression: nouvelle(), abime: true };
}

export function enregistrer(s: Storage, p: Progression): boolean {
  try { s.setItem(CLE, JSON.stringify(p)); return true; } catch { return false; }
}

/** La progression à jour avant de la changer : un autre onglet a pu avancer sans que celui-ci l'ait su. */
export function relire(s: Storage, p: Progression): Progression {
  try {
    const texte = s.getItem(CLE);
    return texte === null || texte === JSON.stringify(p) ? p : accepter(JSON.parse(texte)) ?? p;
  } catch { return p; }
}
