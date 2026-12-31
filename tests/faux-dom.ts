/** Juste assez de navigateur pour que Preact affiche un écran et reçoive des touches et des clics. */
export class Noeud {
  parentNode: Noeud | null = null;
  childNodes: Noeud[] = [];
  attributs: Record<string, string> = {};
  style: Record<string, unknown> & { setProperty: () => void } = { setProperty: () => {} };
  data = '';
  disabled = false;
  private ecoute: Record<string, (e: unknown) => void> = {};
  nodeType: number;
  localName: string;
  namespaceURI: string;
  constructor(type: number, nom = '', ns = 'http://www.w3.org/1999/xhtml') { this.nodeType = type; this.localName = nom; this.namespaceURI = ns; }
  get ownerDocument() { return faux; }
  get firstChild(): Noeud | null { return this.childNodes[0] ?? null; }
  get nextSibling(): Noeud | null { const f = this.parentNode?.childNodes; return f?.[f.indexOf(this) + 1] ?? null; }
  get attributes() { return Object.entries(this.attributs).map(([name, value]) => ({ name, value })); }
  contains(n: Noeud | null): boolean { return !!n && (n === this || this.contains(n.parentNode)); }
  insertBefore(n: Noeud, avant: Noeud | null) {
    n.remove();
    this.childNodes.splice(avant ? this.childNodes.indexOf(avant) : this.childNodes.length, 0, n);
    n.parentNode = this;
    return n;
  }
  appendChild(n: Noeud) { return this.insertBefore(n, null); }
  removeChild(n: Noeud) { this.childNodes.splice(this.childNodes.indexOf(n), 1); n.parentNode = null; return n; }
  remove() { this.parentNode?.removeChild(this); }
  setAttribute(k: string, v: unknown) { this.attributs[k] = String(v); }
  removeAttribute(k: string) { delete this.attributs[k]; }
  addEventListener(t: string, f: (e: unknown) => void) { this.ecoute[t] = f; }
  removeEventListener(t: string) { delete this.ecoute[t]; }
  envoyer(type: string, plus: object = {}) { this.ecoute[type]?.call(this, { type, target: this, preventDefault: () => {}, ...plus }); }
  classe(c: string) { return (this.attributs.class ?? '').split(' ').includes(c); }
  /** Seulement `nom` ou `.classe`. */
  closest(s: string): Noeud | null { return this.localName === s || this.classe(s.slice(1)) ? this : this.parentNode?.closest(s) ?? null; }
  tous(f: (n: Noeud) => boolean): Noeud[] { return this.childNodes.flatMap((n) => [...(f(n) ? [n] : []), ...n.tous(f)]); }
  /** Regarde la dernière classe nommée, et `:not(.pale)`. */
  querySelector(s: string): Noeud | null { const c = s.replace(/:not.*/, '').split('.').at(-1)!; return this.tous((n) => n.classe(c) && !(s.includes(':not(.pale)') && n.classe('pale')))[0] ?? null; }
  focus() { faux.activeElement = this; }
  get texte(): string { return this.data + this.childNodes.map((n) => n.texte).join(''); }
}
export const faux = {
  activeElement: null as Noeud | null,
  documentElement: { scrollHeight: 0 },
  createElementNS: (ns: string, nom: string) => new Noeud(1, nom, ns),
  createElement: (nom: string) => new Noeud(1, nom),
  createTextNode: (t: string) => Object.assign(new Noeud(3), { data: String(t) }),
};
