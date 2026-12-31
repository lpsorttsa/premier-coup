import {
  AdditiveBlending, BoxGeometry, BufferAttribute, BufferGeometry, Color, ConeGeometry, DirectionalLight, DoubleSide, FogExp2, HemisphereLight,
  InstancedBufferAttribute, InstancedMesh, LinearFilter, LinearMipmapLinearFilter, HalfFloatType, Matrix4, Mesh, MeshBasicMaterial, MeshStandardMaterial, MultiplyBlending, NoToneMapping,
  Group, Object3D, PCFShadowMap, ShaderChunk, PerspectiveCamera, PlaneGeometry, PMREMGenerator, Points, Quaternion, Scene, ShaderMaterial, SpotLight, Vector3,
  WebGLRenderer, WebGLRenderTarget, type IUniform, type Material, type Texture,
} from 'three';
import { borne, ciblesDe, deroulement, doux, etatA, lieu3, lieuDe } from './deroulement.ts';
import { DECORS } from './decors/index.ts';
import { des, lirePieces, PIED, plateau, studio, toile } from './modeles.ts';
import { creerOptique } from './optique.ts';
import { DOUCHES, type Partition, type Plan, type Point } from './partition.ts';
import pieces from './pieces.bin?url';

/** À qui est la pièce posée là, dans cette position (`w`, `b`, ou rien). */
const pieceSur = (fen: string, c: string) => { const x = fen.split(' ')[0]!.split('/')[8 - Number(c[1])]!.replace(/\d/g, (n) => ' '.repeat(+n))[c.charCodeAt(0) - 97]!; return x === ' ' ? '' : x < 'a' ? 'w' : 'b'; };

/** 0 → 1 → 0, avec une montée et une descente courtes. */
const fenetre = (t: number, a: number, b: number, bord = 0.45) => Math.min(doux((t - a) / bord), doux((b - t) / bord));

/** Du plus beau au plus léger. `pixels` : au plus, en millions. */
const QUALITES = [
  { pixels: 2.6, lissage: 4, prises: 30, reflet: 0.5, ombre: 2048 },
  { pixels: 1.5, lissage: 4, prises: 24, reflet: 0.5, ombre: 2048 },
  { pixels: 1, lissage: 4, prises: 18, reflet: 0.4, ombre: 1024 },
  { pixels: 0.7, lissage: 2, prises: 14, reflet: 0, ombre: 1024 },
  { pixels: 0.42, lissage: 0, prises: 10, reflet: 0, ombre: 1024 },
] as const;

/** Three lit cinq points de l'ombre par pixel : au bord d'une ombre douce, ça fait une trame de journal. On en lit seize. */
const PRISES_OMBRE = 16;
ShaderChunk.shadowmap_pars_fragment = ShaderChunk.shadowmap_pars_fragment.replace(
  /shadow = \(\s*texture\( shadowMap, vec3\( shadowCoord\.xy \+ vogelDiskSample\( 0, 5, phi \)[\s\S]*?\) \* 0\.2;/,
  `shadow = 0.; for (int i = 0; i < ${PRISES_OMBRE}; i++) shadow += texture(shadowMap, vec3(shadowCoord.xy + vogelDiskSample(i, ${PRISES_OMBRE}, phi) * radius, shadowCoord.z)); shadow /= ${PRISES_OMBRE}.;`,
);

export interface Scene3D { dessiner: (t: number) => void; taille: (l: number, h: number) => void; fermer: () => void; qualite: () => number }

const ALLURES = {
  egal: (k: number) => k,
  doux,
  freine: (k: number) => 1 - (1 - k) ** 2.4,
  elance: (k: number) => k * k * k,
};

/** Des points de lumière : lampes de la ville au loin, poussières. Le flou de l'objectif en fait des disques. */
function points(n: number, remplir: (i: number, p: number[], c: number[], v: number[]) => number, uniforms: Record<string, IUniform>, bouge: string): Points {
  const g = new BufferGeometry(), P = new Float32Array(n * 3), C = new Float32Array(n * 3), V = new Float32Array(n * 4);
  for (let i = 0; i < n; i++) {
    const p: number[] = [], c: number[] = [], v: number[] = [], t = remplir(i, p, c, v);
    P.set(p, i * 3); C.set(c, i * 3); V.set([v[0] ?? 0, v[1] ?? 0, v[2] ?? 0, t], i * 4);
  }
  g.setAttribute('position', new BufferAttribute(P, 3));
  g.setAttribute('teinte', new BufferAttribute(C, 3));
  g.setAttribute('vie', new BufferAttribute(V, 4));
  const m = new Points(g, new ShaderMaterial({
    uniforms, transparent: true, depthWrite: false, blending: AdditiveBlending,
    vertexShader: `attribute vec3 teinte; attribute vec4 vie; uniform float monde, net, flou, haut, jour; varying vec3 vC; varying float vNet;
      void main(){ vec3 p = position; float a = 1., taille = vie.w; ${bouge}
        vec4 q = viewMatrix * vec4(p, 1.); float z = max(.05, -q.z);
        float grain = taille / z * projectionMatrix[1][1] * .5 * haut, disque = abs(z - net) / z * flou * .032 * haut;
        float d = max(1.6, grain + disque); vNet = clamp(grain * 1.4 / d, 0., 1.);
        vC = teinte * a * min(1., pow(max(grain, .6) / d, 1.55) * 2.2); gl_PointSize = min(d, 190.); gl_Position = projectionMatrix * q; if (a <= 0.) gl_Position = vec4(2., 2., 2., 1.); }`,
    fragmentShader: `varying vec3 vC; varying float vNet; void main(){ float r = length(gl_PointCoord - .5) * 2.;
      float k = mix(smoothstep(1., .86, r) * (.72 + .28 * r), exp(-r * r * 5.), vNet); if (k < .004) discard; gl_FragColor = vec4(vC * k, 1.); }`,
  }));
  m.frustumCulled = false;
  return m;
}

export async function creerScene(ecran: HTMLCanvasElement, p: Partition, perdu: () => void, depart?: number): Promise<Scene3D> {
  const donnees = lirePieces(await (await fetch(pieces)).arrayBuffer());
  const rendu = new WebGLRenderer({ canvas: ecran, antialias: false, alpha: false, stencil: false, powerPreference: 'high-performance' });
  rendu.toneMapping = NoToneMapping;
  rendu.setPixelRatio(1);
  rendu.shadowMap.enabled = true;
  rendu.shadowMap.type = PCFShadowMap;
  rendu.shadowMap.autoUpdate = false;
  rendu.info.autoReset = false;
  ecran.addEventListener('webglcontextlost', (e) => { e.preventDefault(); perdu(); });
  const optique = creerOptique(rendu), d = deroulement(p), jeter: { dispose: () => void }[] = [];
  const garder = <T extends { dispose: () => void }>(x: T): T => { jeter.push(x); return x; };

  /** Pour un film des Noirs, la lumière, le décor et le mot font un demi-tour : l'élève voit la même beauté de son côté. */
  const cote = p.camp === 'b' ? -1 : 1;

  const scene = new Scene(), fond = new Color(p.ambiance.fond);
  scene.background = fond.clone();
  scene.fog = new FogExp2(fond, 0.032);
  const camera = new PerspectiveCamera(40, 1, 0.08, 90), miroir = new PerspectiveCamera();
  miroir.layers.set(1);
  /** Ce qui se voit aussi dans le vernis. */
  const reflechi = <T extends Object3D>(o: T): T => { o.layers.enable(1); return o; };

  // Lumières : une clé chaude et basse, deux contre-jours froids, et des douches qui tombent sur une case.
  const pm = new PMREMGenerator(rendu), eq = studio(), env = garder(pm.fromEquirectangular(eq));
  eq.dispose(); pm.dispose();
  scene.environment = env.texture;
  if (cote < 0) scene.environmentRotation.y = Math.PI;
  const cle = reflechi(new SpotLight(p.ambiance.cle, 0, 0, 0.5, 0.7, 0));
  cle.position.set(-9.5 * cote, 9, -4.5 * cote);
  cle.castShadow = true;
  cle.shadow.camera.near = 5; cle.shadow.camera.far = 24;
  cle.shadow.bias = -0.0004; cle.shadow.normalBias = 0.025; cle.shadow.radius = 7;
  const contre = reflechi(new DirectionalLight(p.ambiance.contre, 0));
  contre.position.set(4.5 * cote, 5, -9 * cote);
  const ciel = reflechi(new HemisphereLight(0x5d7fb5, 0x1a120c, 0));
  scene.add(cle, cle.target, contre, ciel);
  const douches = Array.from({ length: DOUCHES }, () => {
    const s = reflechi(new SpotLight(0xffe6c2, 0, 0, 0.105, 0.55, 0));
    scene.add(s, s.target);
    return s;
  });

  // Le reflet : la scène vue par-dessous le plateau.
  const reflet = new WebGLRenderTarget(4, 4, { type: HalfFloatType, generateMipmaps: true, minFilter: LinearMipmapLinearFilter, magFilter: LinearFilter });
  garder(reflet);
  const uReflet = { tReflet: { value: reflet.texture as Texture }, mReflet: { value: new Matrix4() }, kReflet: { value: 1 } };
  const vernir = (m: MeshStandardMaterial, force: number, flou: number): MeshStandardMaterial => {
    m.onBeforeCompile = (s) => {
      Object.assign(s.uniforms, uReflet);
      s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nuniform mat4 mReflet; varying vec4 vReflet;')
        .replace('#include <fog_vertex>', '#include <fog_vertex>\nvReflet = mReflet * modelMatrix * vec4(transformed, 1.);');
      s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nuniform sampler2D tReflet; uniform float kReflet; varying vec4 vReflet;')
        .replace('#include <aomap_fragment>', 'reflectedLight.indirectDiffuse *= .4;')
        .replace('#include <opaque_fragment>', `
          { vec2 r = vReflet.xy / vReflet.w; float f = pow(1. - clamp(dot(normalize(vViewPosition), normal), 0., 1.), 4.);
            vec3 m = vec3(0.); for (int i = 0; i < 4; i++) m += textureLod(tReflet, r + vec2(float(i & 1) - .5, float(i >> 1) - .5) * ${(flou * 0.006).toFixed(4)}, ${flou.toFixed(1)}).rgb * .25;
            outgoingLight += min(m, vec3(6.)) * kReflet * (${force.toFixed(2)} + .62 * f); }
          #include <opaque_fragment>`);
    };
    return m;
  };

  // Le plateau, son cadre, la table.
  const bois = garder(plateau());
  const dessus = new Mesh(new PlaneGeometry(8, 8), vernir(new MeshStandardMaterial({ map: bois, roughness: 0.5, envMapIntensity: 0.3 }), 0.07, 1.6));
  dessus.rotation.x = -Math.PI / 2;
  const cadre = new Mesh(new BoxGeometry(9.1, 0.34, 9.1), new MeshStandardMaterial({ color: 0x1b0f09, roughness: 0.3, envMapIntensity: 0.8 }));
  cadre.position.y = -0.174;
  const filet = new Mesh(new PlaneGeometry(8.24, 8.24), new MeshStandardMaterial({ color: 0xb98a4a, roughness: 0.32, metalness: 0.9 }));
  filet.rotation.x = -Math.PI / 2;
  filet.position.y = -0.0025;
  const table = new Mesh(new PlaneGeometry(90, 90), vernir(new MeshStandardMaterial({ color: 0x0c121b, roughness: 0.5, metalness: 0.2, envMapIntensity: 0.25 }), 0.2, 2.6));
  table.rotation.x = -Math.PI / 2;
  table.position.y = -0.345;
  for (const m of [dessus, cadre, filet, table]) { m.receiveShadow = true; scene.add(m); }

  // Les pièces. `ombre` : l'ombre propre, cuite d'avance.
  const matiere = (color: number, roughness: number, envMapIntensity: number, eclat: number) => {
    const m = new MeshStandardMaterial({ color, roughness, envMapIntensity, shadowSide: DoubleSide });
    m.onBeforeCompile = (s) => {
      s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute float ombre; varying float vOmbre; varying float vHaut;')
        .replace('#include <begin_vertex>', '#include <begin_vertex>\nvOmbre = ombre; vHaut = position.y;');
      s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying float vOmbre; varying float vHaut;')
        .replace('#include <color_fragment>', '#include <color_fragment>\nfloat feutre = step(vHaut, .0218); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.42, .035, .016), feutre);')
        .replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\nroughnessFactor = mix(roughnessFactor, 1., feutre);')
        .replace('#include <aomap_fragment>', `float ao = vOmbre * vOmbre; reflectedLight.indirectDiffuse *= ao * .3; reflectedLight.indirectSpecular = min(reflectedLight.indirectSpecular * mix(ao, 1., .15) * (1. - feutre), vec3(${(eclat * 1.6).toFixed(2)})); reflectedLight.directDiffuse *= mix(.55, 1., vOmbre); reflectedLight.directSpecular = min(reflectedLight.directSpecular * smoothstep(.1, .7, vOmbre), vec3(${eclat.toFixed(2)}));`);
    };
    return m;
  };
  const claire = matiere(0xead0a4, 0.32, 0.5, 0.35), noire = matiere(0x120a08, 0.2, 1.15, 0.6);
  const maillages = d.pistes.map((q) => {
    const m = reflechi(new Mesh(donnees[q.type[1]!]!, q.type[0] === 'w' ? claire : noire));
    m.castShadow = m.receiveShadow = true;
    m.frustumCulled = false;
    scene.add(m);
    return m;
  });
  // L'ombre douce sous chaque pied : c'est elle qui pose la pièce sur le bois.
  const taches = new InstancedMesh(new PlaneGeometry(1, 1), new ShaderMaterial({
    transparent: true, depthWrite: false, blending: MultiplyBlending, premultipliedAlpha: true, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2,
    vertexShader: 'attribute float force; varying vec2 vUv; varying float vF; void main(){ vUv = uv * 2. - 1.; vF = force; gl_Position = projectionMatrix * viewMatrix * instanceMatrix * vec4(position, 1.); }',
    fragmentShader: 'varying vec2 vUv; varying float vF; void main(){ float r = length(vUv); float k = vF * pow(clamp(1. - r, 0., 1.), 1.5) * 1.5; gl_FragColor = vec4(vec3(1. - min(.88, k)), 1.); }',
  }), d.pistes.length);
  const forceTache = new InstancedBufferAttribute(new Float32Array(d.pistes.length), 1);
  taches.geometry.setAttribute('force', forceTache);
  taches.frustumCulled = false;
  taches.renderOrder = 1;
  scene.add(taches);

  // Le décor au loin, propre à chaque film.
  const decor = DECORS[p.decor](p.ambiance);
  garder(decor);
  const loin = new Group();
  if (cote < 0) loin.rotation.y = Math.PI;
  for (const o of decor.objets) loin.add(reflechi(o));
  scene.add(loin);
  const uPoints = { monde: { value: 0 }, net: { value: 1 }, flou: { value: 0 }, haut: { value: 800 }, jour: { value: 0 } };
  const al = des(31), chaud = new Color(p.ambiance.ville), froid = new Color(p.ambiance.contre);
  const lampes = reflechi(points(150, (_, q, c, v) => {
    const a = al() * Math.PI * 2, r = 21 + al() * 9, k = al();
    q.push(Math.cos(a) * r, 0.1 + al() ** 1.8 * 5.2, Math.sin(a) * r);
    const teinte = k < 0.7 ? chaud : k < 0.86 ? froid : new Color(k < 0.94 ? 0xff3b22 : 0xfff0d0);
    const f = 1.1 + al() * 2.6;
    c.push(teinte.r * f, teinte.g * f, teinte.b * f);
    v.push(al() * 6.28, 0.4 + al() * 1.4, 0);
    return 0.16 + al() * 0.16;
  }, uPoints, 'a = jour * (.82 + .18 * sin(monde * vie.y + vie.x));'));
  // Poussières : quelques-unes flottent toujours, une bouffée part de chaque choc.
  const chocs = d.evenements.filter((e) => e.quoi !== 'envol' && e.quoi !== 'rayon'), FLOTTE = 260, PAR = 26;
  const poussieres = points(FLOTTE + chocs.length * PAR, (i, q, c, v) => {
    if (i < FLOTTE) {
      q.push(al() * 12 - 6, al() * 5, al() * 12 - 6); v.push(al() * 6.28, -1, 0);
      const f = 0.12 + al() * 0.3; c.push(f, f * 0.84, f * 0.62);
      return 0.012 + al() * 0.014;
    }
    const e = chocs[Math.floor((i - FLOTTE) / PAR)]!, a = al() * 6.28, r = 0.3 + al() * 0.12, dur = e.quoi === 'prise' || e.force >= 1 || e.quoi === 'roi';
    q.push(e.x + Math.cos(a) * r, 0.03 + (e.quoi === 'prise' ? al() * 0.7 : 0), e.z + Math.sin(a) * r);
    v.push(a, d.monde(e.t), (dur ? 0.9 : 0.25) * (0.4 + al()));
    const f = (dur ? 1.1 : 0.25) * (0.3 + al() * 0.7); c.push(f, f * 0.8, f * 0.55);
    return 0.012 + al() * (dur ? 0.022 : 0.01);
  }, uPoints, `
    if (vie.y < 0.) { p += vec3(sin(monde * .21 + vie.x), sin(monde * .16 + vie.x * 3.) * .7, cos(monde * .18 + vie.x * 2.)) * .5; p.y = mod(p.y + monde * .05, 5.); a = jour * (.6 + .4 * sin(monde * .9 + vie.x * 7.)); }
    else { float u = monde - vie.y; a = u < 0. ? 0. : max(0., 1. - u / 1.5); a *= a; float s = (1. - exp(-2.6 * u)) * vie.z; p += vec3(cos(vie.x) * s, s * (.35 + .5 * fract(vie.x * 7.)) - .12 * u * u, sin(vie.x) * s); p.y = max(p.y, .02); }`);
  poussieres.renderOrder = 4;
  scene.add(lampes, poussieres);

  // Le mot géant, debout dans la brume derrière les pièces.
  await document.fonts?.load('650 200px "Instrument Sans"').catch(() => {});
  const mot = garder(toile(2048, 480, (x) => {
    x.font = '650 470px "Instrument Sans", system-ui, sans-serif';
    x.textAlign = 'center'; x.textBaseline = 'alphabetic';
    // Éclairé d'en haut, perdu dans la brume en bas.
    const g = x.createLinearGradient(0, -350, 0, 0);
    g.addColorStop(0, '#fff'); g.addColorStop(0.45, '#d9d4cc'); g.addColorStop(1, '#4d5a70');
    x.fillStyle = g;
    const l = x.measureText(p.lieu.texte).width;
    x.translate(1024, 408); x.scale(Math.min(1, 1980 / l), 1);
    x.fillText(p.lieu.texte, 0, 0);
  }));
  const matMot = new MeshBasicMaterial({ map: mot, alphaTest: 0.4, alphaToCoverage: true, fog: false });
  const lettres = reflechi(new Mesh(new PlaneGeometry(17, 17 * 480 / 2048), matMot));
  lettres.geometry.translate(0, 2, 0);
  lettres.position.set(0, 2.3, -9 * cote);
  if (cote < 0) lettres.rotation.y = Math.PI;
  scene.add(lettres);

  // Les faisceaux des douches. Ils s'effacent à hauteur des pièces : sinon une pièce noire a l'air grise.
  const faisceaux = douches.map(() => {
    const u = { force: { value: 0 }, monde: uPoints.monde };
    const g = new ConeGeometry(0.92, 9, 40, 1, true);
    g.translate(0, 4.5, 0);
    const m = reflechi(new Mesh(g, new ShaderMaterial({
      uniforms: u, transparent: true, depthWrite: false, blending: AdditiveBlending, side: DoubleSide,
      vertexShader: 'varying vec3 vN, vV; varying float vY; void main(){ vec4 q = modelViewMatrix * vec4(position, 1.); vN = normalMatrix * normal; vV = -q.xyz; vY = position.y / 9.; gl_Position = projectionMatrix * q; }',
      fragmentShader: 'uniform float force; varying vec3 vN, vV; varying float vY; void main(){ float f = abs(dot(normalize(vN), normalize(vV))); gl_FragColor = vec4(vec3(1., .84, .62) * force * pow(f, 2.2) * (.03 * smoothstep(.1, .35, vY) + .15 * smoothstep(.2, .8, vY)) * smoothstep(1., .75, vY), 1.); }',
    })));
    m.renderOrder = 3;
    scene.add(m);
    return { m, u };
  });

  // Les rayons : un trait au ras du bois, un voile debout au-dessus (vu de bas, le trait seul disparaît), et le cadre de la case gardée.
  const lumineux = (uniforms: Record<string, IUniform>, corps: string, dessous = 0) => new ShaderMaterial({
    uniforms, depthTest: !dessous, transparent: true, depthWrite: false, blending: AdditiveBlending, side: DoubleSide, polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -3,
    vertexShader: 'varying vec2 q; void main(){ q = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }',
    fragmentShader: `uniform vec3 teinte; uniform float age, force, portee; varying vec2 q; void main(){ float k = 0.; ${corps} gl_FragColor = vec4(teinte * k * force * ${(dessous || 1).toFixed(2)}, 1.); }`,
  });
  const TRAIT = `float x = q.x * portee, tete = portee * (1. - pow(1. - clamp(age / .4, 0., 1.), 3.));
    float bout = smoothstep(0., .25, x) * smoothstep(tete + .02, tete - .12, x), onde = .72 + .28 * sin(x * 5. - age * 8.);
    float eclat = exp(-pow((x - tete) / .16, 2.)) * smoothstep(.55, .3, age);`;
  const rayons = p.rayons.flatMap((r) => ciblesDe(r).map((a, i) => {
    const [x, z] = lieu3(r.de), [cx, cz] = lieu3(a), long = Math.hypot(cx - x, cz - z) - 0.3, dx = (cx - x) / (long + 0.3), dz = (cz - z) / (long + 0.3);
    const ami = d.fens.findLast((f) => f.t <= r.t)!.fen, piece = pieceSur(ami, r.de);
    const u = { teinte: { value: new Color(piece === p.camp ? 0xff9a2a : 0xff2410).multiplyScalar(piece === p.camp ? 2.6 : 3) }, age: { value: 0 }, force: { value: 0 }, portee: { value: long } };
    const g = new Group(), sol = new PlaneGeometry(long, 0.6), voile = new PlaneGeometry(long, 0.5), cadre = new PlaneGeometry(1.1, 1.1);
    sol.rotateX(-Math.PI / 2); sol.translate(long / 2 + 0.3, 0.012, 0);
    voile.translate(long / 2 + 0.3, 0.25, 0);
    cadre.rotateX(-Math.PI / 2); cadre.rotateY(Math.atan2(dz, dx)); cadre.translate(long + 0.3, 0.014, 0);
    const TRACE = `${TRAIT} float y = abs(q.y - .5) * .6; k = bout * onde * (1.3 * exp(-y * y / .0022) + .5 * exp(-y * y / .014)) + eclat * exp(-y * y / .014) * 2.;`;
    const CADRE = 'vec2 c = abs(q - .5) * 1.1; float m = max(c.x, c.y) - .45; float a = smoothstep(.28, .5, age); k = a * (1.2 * exp(-m * m / .0011) + .4 * exp(-abs(m) / .07) * step(m, 0.) + .1 * step(m, 0.)) * (.85 + .15 * sin(age * 5.)) * (1. + 1.2 * exp(-pow((age - .45) / .16, 2.)));';
    g.add(
      new Mesh(sol, lumineux(u, TRACE)), new Mesh(cadre, lumineux(u, CADRE)),
      new Mesh(voile, lumineux(u, `${TRAIT} float y = q.y * .5; k = (bout * onde * .6 + eclat * .7) * exp(-y / .085) * smoothstep(.5, .3, y);`)),
      // On devine le trait à travers les pièces : aucune ne cache l'idée.
      new Mesh(sol, lumineux(u, TRACE, 0.16)), new Mesh(cadre, lumineux(u, CADRE, 0.05)),
    );
    for (const m of g.children) m.renderOrder = 2;
    g.position.set(x, 0, z);
    g.rotation.y = -Math.atan2(dz, dx);
    scene.add(g);
    return { g, u, t: r.t + i * 0.12, fin: r.fin };
  }));

  const position = new Vector3(), vise = new Vector3(), net = new Vector3(), v = new Vector3(), droit = new Quaternion(), penche = new Quaternion(), axe = new Vector3(), HAUT = new Vector3(0, 1, 0), porte = new Object3D();
  const placer = (q: Point, t: number, r: Vector3) => r.fromArray(lieuDe(d, q, t));
  let qualite = depart ?? 1, large = 4, haut = 4, format = 1, L = 4, H = 4;

  /** L'angle vertical : le carré central garde toujours le même cadrage. */
  const angle = (focale: number) => { const k = Math.tan((focale * Math.PI) / 360); return Math.min(84, (2 * Math.atan(format >= 1 ? k : k / Math.max(format, 0.42)) * 180) / Math.PI); };
  const melange = (q: Plan, k: number, t: number) => {
    position.fromArray(q.de).lerp(v.fromArray(q.a ?? q.de), k);
    placer(q.vise, t, vise);
    if (q.viseA) vise.lerp(placer(q.viseA, t, v), k);
    placer(q.net ?? q.vise, t, net);
    if (q.netA) net.lerp(placer(q.netA, t, v), k);
    else if (!q.net && q.viseA) net.copy(vise);
  };

  function dessiner(t: number) {
    const monde = d.monde(t), aube = doux((t - p.aube) / 2.2);
    uPoints.monde.value = monde;
    uPoints.jour.value = 0.25 + 0.75 * aube;

    // Lumières.
    let nuit = 0;
    p.lumieres.forEach((x) => { nuit = Math.max(nuit, x.nuit * fenetre(t, x.t, x.fin)); });
    nuit *= 0.85;
    const actives = p.lumieres.filter((x) => t >= x.t && t <= x.fin).flatMap((x) => x.cases.map((c, i) => ({ c, f: fenetre(t, x.t + i * 0.12, x.fin) })));
    douches.forEach((s, i) => {
      const a = actives[i], { m, u } = faisceaux[i]!;
      s.intensity = a ? 7 * a.f : 0;
      u.force.value = a?.f ?? 0;
      m.visible = !!a;
      if (!a) return;
      const [x, z] = lieu3(a.c);
      s.position.set(x, 9, z); s.target.position.set(x, 0, z); s.target.updateMatrixWorld();
      m.position.set(x, 0.01, z);
    });
    for (const r of rayons) {
      r.g.visible = t >= r.t && t < r.fin;
      r.u.age.value = t - r.t;
      r.u.force.value = Math.min(1, (r.fin - t) / 0.3);
    }
    const reste = 1 - nuit;
    cle.intensity = 5 * aube * reste;
    contre.intensity = (0.25 + 0.75 * aube) * (0.7 + 0.9 * nuit);
    ciel.intensity = 0.22 * aube * reste;
    scene.environmentIntensity = (0.12 + 0.88 * aube) * (0.12 + 0.88 * reste);

    // Pièces.
    etatA(d, t).forEach((e, i) => {
      const m = maillages[i]!;
      m.visible = e.visible;
      m.position.set(e.x, e.y, e.z);
      // La croix du roi se montre de face.
      // La croix du roi se montre de face, la fente du fou regarde l'adversaire.
      droit.setFromAxisAngle(HAUT, e.type[1] === 'k' ? Math.PI / 2 : (e.type[0] === 'b' ? Math.PI : 0) + (e.type[1] === 'b' ? Math.PI / 2 : 0));
      m.quaternion.copy(e.angle ? penche.setFromAxisAngle(axe.set(e.pz, 0, -e.px), e.angle).multiply(droit) : droit);
      const r = PIED[e.type[1]!]! * 3.1;
      porte.position.set(e.x, 0.002, e.z); porte.rotation.set(-Math.PI / 2, 0, 0); porte.scale.set(r, r, 1); porte.updateMatrix();
      taches.setMatrixAt(i, porte.matrix);
      forceTache.setX(i, e.visible && Math.max(Math.abs(e.x), Math.abs(e.z)) < 4 ? borne(1 - e.y / 0.7) * borne(1.25 - Math.abs(e.angle)) : 0);
    });
    taches.instanceMatrix.needsUpdate = forceTache.needsUpdate = true;

    // Mot géant et ville.
    const mo = t < p.lieu.fin ? doux((t - p.lieu.t) / 0.25) : 0;
    lettres.visible = mo > 0;
    matMot.color.setRGB(0.95 * mo, 0.86 * mo, 0.74 * mo);
    const j = 0.35 + 0.65 * aube, s = (0.4 + 0.6 * reste) * j;
    decor.eclairer(s, t);
    scene.background = fond.clone().multiplyScalar(0.45 + 0.55 * reste * j);

    // Caméra.
    const i = Math.max(0, p.plans.findLastIndex((q) => q.t <= t)), plan = p.plans[i]!, fin = p.plans[i + 1]?.t ?? p.duree;
    melange(plan, ALLURES[plan.allure ?? 'egal'](borne((t - plan.t) / (fin - plan.t))), t);
    // Une main tient la caméra ; les chocs la secouent.
    let choc = 0;
    for (const e of d.evenements) {
      const a = t - e.t;
      if (a >= 0 && a < 0.6 && e.quoi !== 'envol' && e.quoi !== 'rayon') choc += (e.quoi === 'prise' ? 1 : e.quoi === 'roi' ? 0.8 : e.force >= 1 ? 0.9 : 0.12) * Math.exp(-7.5 * a);
    }
    choc = Math.min(1.3, choc);
    const portee = Math.tan((plan.focale * Math.PI) / 360) * position.distanceTo(vise);
    position.x += portee * (0.006 * Math.sin(t * 1.3) + 0.03 * choc * Math.sin(t * 71));
    position.y += portee * (0.005 * Math.sin(t * 1.7 + 1) + 0.035 * choc * Math.cos(t * 83));
    camera.position.copy(position);
    camera.up.set(0, 1, 0);
    if (Math.abs(position.x - vise.x) + Math.abs(position.z - vise.z) < 0.5) camera.up.set(0, 0, -cote);
    // Vu d'en haut, un faisceau n'est plus qu'une traînée couchée sur la table.
    if (camera.up.z) for (const x of faisceaux) x.m.visible = false;
    camera.lookAt(vise);
    camera.rotateZ(((plan.roulis ?? 0) * Math.PI) / 180 + 0.006 * choc * Math.sin(t * 47));
    camera.fov = angle(plan.focale * (1 - 0.025 * choc));
    camera.updateProjectionMatrix();
    camera.updateMatrixWorld();

    const recul = v.copy(net).sub(position).dot(camera.getWorldDirection(axe)), flou = (plan.flou ?? 1) * (t < p.lieu.fin ? 1 : 0.7);
    uPoints.net.value = Math.max(0.3, recul); uPoints.flou.value = flou;

    rendu.info.reset();
    rendu.shadowMap.needsUpdate = true;
    const q = QUALITES[qualite]!;
    if (q.reflet) {
      // Le miroir : même objectif, sous le plateau, tête en bas.
      miroir.projectionMatrix.copy(camera.projectionMatrix);
      miroir.projectionMatrixInverse.copy(camera.projectionMatrixInverse);
      miroir.position.set(position.x, -position.y, position.z);
      const cible = camera.getWorldDirection(axe).multiply(v.set(1, -1, 1)).add(miroir.position);
      miroir.up.copy(camera.up).multiply(v.set(-1, 1, -1)).multiplyScalar(-1);
      if (camera.up.y) miroir.up.set(0, -1, 0);
      miroir.lookAt(cible);
      miroir.updateMatrixWorld();
      uReflet.mReflet.value.set(0.5, 0, 0, 0.5, 0, 0.5, 0, 0.5, 0, 0, 0.5, 0.5, 0, 0, 0, 1).multiply(miroir.projectionMatrix).multiply(miroir.matrixWorldInverse);
      uReflet.kReflet.value = 0;
      // Les lampes se dessinent en pixels : le miroir en a moins.
      uPoints.haut.value = reflet.height;
      rendu.setRenderTarget(reflet);
      rendu.render(scene, miroir);
    }
    uReflet.kReflet.value = q.reflet ? 1 : 0;
    uPoints.haut.value = H;
    rendu.setRenderTarget(optique.cible);
    rendu.render(scene, camera);
    optique.tirer(camera, { net: Math.max(0.3, recul), flou, expo: 1.12 * doux(t / 0.9) * (1 + 0.28 * choc * choc), choc, t, vignette: 1 });
  }

  function regler() {
    const q = QUALITES[qualite]!, k = Math.min(1, Math.sqrt((q.pixels * 1e6) / (large * haut)));
    L = Math.max(2, Math.round((large * k) / 2) * 2); H = Math.max(2, Math.round((haut * k) / 2) * 2);
    rendu.setSize(L, H, false);
    optique.taille(L, H, q.lissage);
    optique.prises(q.prises);
    if (q.reflet) reflet.setSize(Math.round(L * q.reflet), Math.round(H * q.reflet));
    if (cle.shadow.mapSize.x !== q.ombre) { cle.shadow.mapSize.set(q.ombre, q.ombre); cle.shadow.radius = 7 * q.ombre / 2048; cle.shadow.map?.dispose(); cle.shadow.map = null; }
  }
  const alleger = () => { if (qualite < QUALITES.length - 1) { qualite++; regler(); } };

  let lentes = 0, images = 0, avant = 0, repos = 45;
  const api: Scene3D = {
    qualite: () => qualite,
    dessiner(t) {
      // Si l'appareil peine, on allège. Certains téléphones se limitent à 30 images par seconde pour ménager la pile
      // sans être débordés : on chronomètre une image avant de toucher à la qualité.
      const m = performance.now(), ecart = m - avant;
      if (avant && ecart < 400) { images++; if (ecart > 24) lentes++; }
      avant = m;
      if (images >= repos) {
        if (lentes > images * 0.45) { mesurer(t); if (mesurer(t) > 13) { alleger(); repos = 45; } else repos = 360; avant = 0; }
        images = lentes = 0;
      }
      dessiner(t);
    },
    taille(l, h) {
      const r = Math.min(devicePixelRatio || 1, 2);
      large = Math.max(2, l * r); haut = Math.max(2, h * r);
      format = camera.aspect = l / Math.max(1, h);
      // Le mot tient dans la largeur, même sur un téléphone debout.
      const serre = Math.min(1, 0.6 * Math.max(1, format));
      lettres.scale.setScalar(serre);
      lettres.position.y = 2.3 + (1 - serre) * 2.2;
      regler();
    },
    fermer() {
      scene.traverse((o) => { if (o instanceof Mesh || o instanceof Points) { o.geometry.dispose(); for (const m of [o.material as Material | Material[]].flat()) m.dispose(); } });
      taches.dispose();
      for (const x of jeter) x.dispose();
      cle.shadow.map?.dispose();
      optique.fermer();
      rendu.dispose();
      // Sans ça, le navigateur garde la place de chaque film vu.
      rendu.forceContextLoss();
    },
  };

  /** Répétition générale, avant le lever du rideau : tout est compilé, et on choisit la qualité que l'appareil tient. */
  api.taille(ecran.clientWidth || 640, ecran.clientHeight || 360);
  const gl = rendu.getContext(), un = new Uint8Array(4), essais = [0, 5, 17.5, 23, 29.1, 33].map((k) => (k / 42) * p.duree);
  const mesurer = (t: number) => { const m = performance.now(); dessiner(t); rendu.setRenderTarget(null); gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, un); return performance.now() - m; };
  lettres.visible = true;
  rendu.setRenderTarget(optique.cible);
  await rendu.compileAsync(scene, camera).catch(() => {});
  for (const t of essais) { mesurer(t); await new Promise((r) => setTimeout(r)); }
  if (depart === undefined) for (let tour_ = 0; tour_ < 4; tour_++) {
    const m = [essais[1]!, essais[3]!, essais[4]!].map((t) => { mesurer(t); return mesurer(t); }).sort((a, b) => a - b)[1]!;
    if (m > 13) alleger();
    else { if (tour_ === 0 && m < 5 && qualite === 1) { qualite = 0; regler(); mesurer(5); continue; } break; }
    await new Promise((r) => setTimeout(r));
  }
  dessiner(0);
  return api;
}
