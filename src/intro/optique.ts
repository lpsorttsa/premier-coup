import {
  BufferAttribute, BufferGeometry, DepthTexture, GLSL3, HalfFloatType, LinearFilter, Mesh, NoBlending, OrthographicCamera, RawShaderMaterial,
  Scene, UnsignedIntType, Vector2, WebGLRenderTarget, type IUniform, type PerspectiveCamera, type Texture, type WebGLRenderer,
} from 'three';

/** L'objectif de la caméra : profondeur de champ, lueur des lampes, couleurs de film, grain. */
export interface Reglage { net: number; flou: number; expo: number; choc: number; t: number; vignette: number }

const TETE = 'precision highp float;\nin vec2 vUv;\nout vec4 sortie;\n';
const SOMMET = 'in vec3 position;\nout vec2 vUv;\nvoid main(){ vUv = position.xy * .5 + .5; gl_Position = vec4(position.xy, 0., 1.); }';

/** Moitié de taille ; l'alpha garde le flou de chaque point : négatif devant la zone nette, positif derrière. */
const PREPARE = `${TETE}
uniform sampler2D tImage; uniform highp sampler2D tFond; uniform vec2 pas; uniform float pres, loin, net, flou;
float cercle(vec2 uv){ float d = texture(tFond, uv).r; float z = pres * loin / (loin - d * (loin - pres)); return clamp((z - net) / z * flou, -1., 1.); }
void main(){
  vec4 s = vec4(0.); float w = 0., c = 0.;
  for (int i = 0; i < 4; i++) {
    vec2 o = vec2(float(i & 1) - .5, float(i >> 1) - .5) * pas * 2.;
    vec3 q = min(texture(tImage, vUv + o).rgb, vec3(9.)); float k = 1. / (1. + max(q.r, max(q.g, q.b)) * .25), f = cercle(vUv + o);
    s.rgb += q * k; w += k; if (i == 0 || f < c) c = f;
  }
  sortie = vec4(s.rgb / w, c);
}`;
/** Le flou d'un vrai objectif : des disques, sans que le fond déborde sur ce qui est net. */
const FLOU = `${TETE}
uniform sampler2D tImage; uniform vec2 rayon; uniform int pris;
void main(){
  vec4 c = texture(tImage, vUv); float ici = abs(c.a), devant = 0., w = 1.; vec3 s = c.rgb;
  float a0 = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(.06711056, .00583715)))) * 6.2831853;
  for (int i = 0; i < pris; i++) {
    float r = sqrt((float(i) + .5) / float(pris)), a = float(i) * 2.3999632 + a0;
    vec4 q = texture(tImage, vUv + vec2(cos(a), sin(a)) * r * rayon);
    float f = q.a > c.a + .02 ? min(q.a < 0. ? -q.a : q.a, ici) : abs(q.a);
    float k = smoothstep(r - .14, r + .06, f);
    s += q.rgb * k; w += k; if (q.a < 0.) devant += k;
  }
  sortie = vec4(s / w, max(ici, min(1., devant / float(pris) * 2.2)));
}`;
const REDUIT = `${TETE}
uniform sampler2D tImage; uniform vec2 pas; uniform float seuil;
void main(){
  vec3 s = texture(tImage, vUv).rgb * .25;
  for (int i = 0; i < 4; i++) s += texture(tImage, vUv + vec2(float(i & 1) * 2. - 1., float(i >> 1) * 2. - 1.) * pas).rgb * .1875;
  float l = max(s.r, max(s.g, s.b)); sortie = vec4(s * (seuil > 0. ? smoothstep(seuil * .4, seuil * 1.6, l) : 1.), 1.);
}`;
const GRANDIT = `${TETE}
uniform sampler2D tImage, tPetit; uniform vec2 pas;
void main(){
  vec3 s = vec3(0.);
  for (int i = 0; i < 4; i++) s += texture(tPetit, vUv + vec2(float(i & 1) * 2. - 1., float(i >> 1) * 2. - 1.) * pas).rgb * .25;
  sortie = vec4(texture(tImage, vUv).rgb + s, 1.);
}`;
const TIRAGE = `${TETE}
uniform sampler2D tImage, tFlou, tLueur; uniform vec2 pasFlou; uniform float expo, choc, t, vignette, avecFlou;
vec3 film(vec3 x){ return clamp((x * (2.51 * x + .03)) / (x * (2.43 * x + .59) + .14), 0., 1.); }
float hasard(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
vec3 image(vec2 uv){
  vec3 n = texture(tImage, uv).rgb;
  if (avecFlou < .5) return n;
  vec4 f = vec4(0.);
  for (int i = 0; i < 9; i++) { vec2 o = vec2(float(i % 3), float(i / 3)) - 1.; f += texture(tFlou, uv + o * pasFlou * 1.35) * (2. - abs(o.x)) * (2. - abs(o.y)) / 16.; }
  return mix(n, f.rgb, smoothstep(.05, .22, f.a));
}
void main(){
  vec2 c = vUv - .5; vec3 v;
  if (choc > .002) { vec2 e = c * dot(c, c) * choc * .06; v = vec3(image(vUv - e).r, image(vUv).g, image(vUv + e).b); } else v = image(vUv);
  v += texture(tLueur, vUv).rgb * .13;
  v *= expo * mix(1., smoothstep(1.05, .22, length(c * vec2(1.05, 1.2))), vignette);
  v = film(v);
  // Ombres un peu bleues, lumières un peu chaudes.
  float l = dot(v, vec3(.3, .6, .1));
  v = mix(v * vec3(.93, 1., 1.1), v * vec3(1.03, 1., .95), smoothstep(.0, .55, l));
  v = pow(v, vec3(1. / 2.2));
  v += (hasard(vUv * 917. + fract(t * 7.13)) - .5) * .028;
  sortie = vec4(v, 1.);
}`;

type Uniformes = Record<string, IUniform>;
export function creerOptique(rendu: WebGLRenderer) {
  const triangle = new BufferGeometry();
  triangle.setAttribute('position', new BufferAttribute(new Float32Array([-1, -1, 0, 3, -1, 0, -1, 3, 0]), 3));
  const quad = new Mesh(triangle), scene = new Scene(), oeil = new OrthographicCamera(-1, 1, 1, -1, 0, 1);
  quad.frustumCulled = false;
  scene.add(quad);
  const faire = (fragmentShader: string, uniforms: Uniformes) => new RawShaderMaterial({ glslVersion: GLSL3, vertexShader: SOMMET, fragmentShader, uniforms, depthTest: false, depthWrite: false, blending: NoBlending });
  const u = (value: unknown): IUniform => ({ value });
  const prepare = faire(PREPARE, { tImage: u(null), tFond: u(null), pas: u(new Vector2()), pres: u(0), loin: u(0), net: u(1), flou: u(0) });
  const flou = faire(FLOU, { tImage: u(null), rayon: u(new Vector2()), pris: u(26) });
  const reduit = faire(REDUIT, { tImage: u(null), pas: u(new Vector2()), seuil: u(0) });
  const grandit = faire(GRANDIT, { tImage: u(null), tPetit: u(null), pas: u(new Vector2()) });
  const tirage = faire(TIRAGE, { tImage: u(null), tFlou: u(null), tLueur: u(null), pasFlou: u(new Vector2()), expo: u(1), choc: u(0), t: u(0), vignette: u(1), avecFlou: u(1) });
  const cible = (l: number, h: number) => new WebGLRenderTarget(Math.max(1, Math.round(l)), Math.max(1, Math.round(h)), { type: HalfFloatType, minFilter: LinearFilter, magFilter: LinearFilter, depthBuffer: false });
  let grande: WebGLRenderTarget | null = null, demi: WebGLRenderTarget, floue: WebGLRenderTarget, bas: WebGLRenderTarget[] = [], haut: WebGLRenderTarget[] = [];

  const passe = (m: RawShaderMaterial, vers: WebGLRenderTarget | null) => { quad.material = m; rendu.setRenderTarget(vers); rendu.render(scene, oeil); };
  const poser = (m: RawShaderMaterial, v: Record<string, unknown>) => { for (const k in v) m.uniforms[k]!.value = v[k]; };
  const pasDe = (m: RawShaderMaterial, r: WebGLRenderTarget) => (m.uniforms.pas!.value as Vector2).set(1 / r.width, 1 / r.height);
  const vider = () => { grande?.depthTexture?.dispose(); for (const r of [grande, demi, floue, ...bas, ...haut]) r?.dispose(); };

  return {
    taille(l: number, h: number, lissage: number) {
      vider();
      const fond = new DepthTexture(l, h, UnsignedIntType);
      grande = new WebGLRenderTarget(l, h, { type: HalfFloatType, minFilter: LinearFilter, magFilter: LinearFilter, samples: lissage, depthTexture: fond });
      demi = cible(l / 2, h / 2);
      floue = cible(l / 2, h / 2);
      bas = [4, 8, 16, 32].map((n) => cible(l / n, h / n));
      haut = [4, 8, 16].map((n) => cible(l / n, h / n));
    },
    get cible() { return grande!; },
    prises(n: number) { flou.uniforms.pris!.value = n; },
    /** Développe l'image dessinée dans `cible` et l'affiche. */
    tirer(camera: PerspectiveCamera, r: Reglage) {
      const g = grande!;
      const avec = r.flou > 0.01;
      poser(prepare, { tImage: g.texture, tFond: g.depthTexture, pres: camera.near, loin: camera.far, net: r.net, flou: r.flou * 1.5 });
      pasDe(prepare, g);
      passe(prepare, demi);
      if (avec) {
        const max = 0.021;
        poser(flou, { tImage: demi.texture });
        (flou.uniforms.rayon!.value as Vector2).set((max * g.height) / g.width * Math.max(1, g.width / g.height * 0.62), max * Math.max(1, g.width / g.height * 0.62));
        passe(flou, floue);
      }
      let source: Texture = (avec ? floue : demi).texture;
      bas.forEach((b, i) => { poser(reduit, { tImage: source, seuil: i ? 0 : 1.1 }); pasDe(reduit, b); passe(reduit, b); source = b.texture; });
      for (let i = haut.length - 1; i >= 0; i--) { const h = haut[i]!; poser(grandit, { tImage: bas[i]!.texture, tPetit: source }); pasDe(grandit, h); passe(grandit, h); source = h.texture; }
      poser(tirage, { tImage: g.texture, tFlou: floue.texture, tLueur: source, expo: r.expo, choc: r.choc, t: r.t, vignette: r.vignette, avecFlou: avec ? 1 : 0 });
      (tirage.uniforms.pasFlou!.value as Vector2).set(1 / floue.width, 1 / floue.height);
      passe(tirage, null);
    },
    fermer() { vider(); triangle.dispose(); for (const m of [prepare, flou, reduit, grandit, tirage]) m.dispose(); },
  };
}
