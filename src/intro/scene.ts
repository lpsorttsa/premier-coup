import {
  ACESFilmicToneMapping, AdditiveBlending, BoxGeometry, CanvasTexture, CircleGeometry, Color, ConeGeometry, CylinderGeometry, DirectionalLight, DoubleSide,
  FogExp2, Group, NormalBlending, HemisphereLight, Mesh, MeshBasicMaterial, MeshStandardMaterial, PCFShadowMap, PerspectiveCamera, PlaneGeometry, PointLight,
  Quaternion, Scene, SpotLight, Sprite, SpriteMaterial, SRGBColorSpace, Vector3, WebGLRenderer, type Blending, type Material, type Object3D,
} from 'three';
import { deroulement, etatA, lieu3 } from './deroulement.ts';
import { geometries, lampadaire } from './modeles.ts';
import type { Partition } from './partition.ts';

const NUIT = 0x0a1019, CHALEUR = 0xffb468;
const doux = (x: number) => { const k = Math.min(1, Math.max(0, x)); return k * k * (3 - 2 * k); };
/** 0 → 1 → 0, avec une montée et une descente courtes. */
const fenetre = (t: number, a: number, b: number, bord = 0.35) => Math.min(doux((t - a) / bord), doux((b - t) / bord));

function halo(): CanvasTexture {
  const c = document.createElement('canvas');
  c.width = c.height = 128;
  const x = c.getContext('2d')!, g = x.createRadialGradient(64, 64, 0, 64, 64, 64);
  g.addColorStop(0, '#fff'); g.addColorStop(0.35, '#ffffff66'); g.addColorStop(1, '#fff0');
  x.fillStyle = g;
  x.fillRect(0, 0, 128, 128);
  return new CanvasTexture(c);
}
/** Rayon de lumière : doux sur les côtés, qui s'efface vers le haut. */
function rayon(): CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 64; c.height = 128;
  const x = c.getContext('2d')!, image = x.createImageData(64, 128);
  for (let j = 0; j < 128; j++) for (let i = 0; i < 64; i++) {
    const u = (i - 31.5) / 31.5, a = Math.max(0, 1 - Math.abs(u)) ** 1.8 * (j / 127) ** 1.6;
    image.data.set([255, 255, 255, 255 * a], (j * 64 + i) * 4);
  }
  x.putImageData(image, 0, 0);
  return new CanvasTexture(c);
}

export interface Scene3D { dessiner: (t: number) => void; taille: (l: number, h: number) => void; fermer: () => void }

export function creerScene(toile: HTMLCanvasElement, p: Partition, perdu: () => void): Scene3D {
  const rendu = new WebGLRenderer({ canvas: toile, antialias: true, powerPreference: 'high-performance' });
  rendu.toneMapping = ACESFilmicToneMapping;
  rendu.outputColorSpace = SRGBColorSpace;
  rendu.shadowMap.enabled = true;
  rendu.shadowMap.type = PCFShadowMap;
  let ratio = Math.min(devicePixelRatio || 1, 2);
  rendu.setPixelRatio(ratio);
  toile.addEventListener('webglcontextlost', (e) => { e.preventDefault(); perdu(); });

  const scene = new Scene();
  scene.background = new Color(NUIT);
  scene.fog = new FogExp2(NUIT, 0.05);
  const camera = new PerspectiveCamera(40, 1, 0.1, 80);
  const d = deroulement(p);
  const tex = halo();

  // Lumières : lune bleue derrière, lampadaire chaud, projecteur doux pour les ombres.
  scene.add(new HemisphereLight(0x6f8fc0, 0x141a26, 1.1));
  const lune = new DirectionalLight(0x7fa6e8, 1.5);
  lune.position.set(6, 7, -9);
  scene.add(lune);
  const spot = new SpotLight(CHALEUR, 0, 40, 0.62, 0.6, 1.2);
  spot.position.set(-6.2, 9.2, -3);
  spot.target.position.set(0.4, 0, 0);
  spot.castShadow = true;
  spot.shadow.mapSize.set(2048, 2048);
  spot.shadow.camera.near = 4;
  spot.shadow.camera.far = 22;
  spot.shadow.bias = -0.0006;
  spot.shadow.normalBias = 0.03;
  spot.shadow.radius = 5;
  scene.add(spot, spot.target);

  // Échiquier et pavé mouillé.
  const clair = new MeshStandardMaterial({ color: 0xb9c3cc, roughness: 0.32, metalness: 0.05 });
  const fonce = new MeshStandardMaterial({ color: 0x2b3f55, roughness: 0.28, metalness: 0.12 });
  const carre = new BoxGeometry(1, 0.12, 1);
  for (let i = 0; i < 64; i++) {
    const m = new Mesh(carre, ((i % 8) + Math.floor(i / 8)) % 2 ? fonce : clair);
    m.position.set((i % 8) - 3.5, -0.06, Math.floor(i / 8) - 3.5);
    m.receiveShadow = true;
    scene.add(m);
  }
  const cadre = new Mesh(new BoxGeometry(8.9, 0.34, 8.9), new MeshStandardMaterial({ color: 0x161c26, roughness: 0.4, metalness: 0.3 }));
  cadre.position.y = -0.185;
  cadre.receiveShadow = true;
  const sol = new Mesh(new PlaneGeometry(120, 120), new MeshStandardMaterial({ color: 0x1a2230, roughness: 0.42, metalness: 0.35 }));
  sol.rotation.x = -Math.PI / 2;
  sol.position.y = -0.36;
  sol.receiveShadow = true;
  scene.add(cadre, sol);

  // Londres au loin : une tour d'horloge et des toits, à peine visibles dans la brume.
  const brique = new MeshStandardMaterial({ color: 0x18212f, roughness: 1, emissive: 0x2c3d5a });
  const fenetreMat = new MeshBasicMaterial({ color: 0xffc27a, fog: true });
  const ville = new Group();
  const bloc = (l: number, h: number, x: number, z: number, m: Material = brique) => {
    const b = new Mesh(new BoxGeometry(l, h, 2), m);
    b.position.set(x, h / 2 - 0.4, z);
    ville.add(b);
    return b;
  };
  let graine = 7;
  const hasard = () => ((graine = (graine * 16807) % 2147483647) / 2147483647);
  for (let i = 0; i < 17; i++) {
    const h = 2.2 + hasard() * 2.6, x = -26 + i * 3.2, z = -19 - hasard() * 4;
    bloc(3, h, x, z);
    const toit = new Mesh(new ConeGeometry(2.1, 1.1, 4), brique);
    toit.rotation.y = Math.PI / 4;
    toit.position.set(x, h + 0.1, z);
    ville.add(toit);
    for (let f = 0; f < 3; f++) if (hasard() > 0.45) {
      const v = new Mesh(new PlaneGeometry(0.28, 0.42), fenetreMat);
      v.position.set(x - 0.9 + f * 0.9, h * 0.5, z + 1.02);
      ville.add(v);
    }
  }
  bloc(1.9, 10.5, -3.4, -16);
  bloc(2.3, 2.1, -3.4, -16).position.y = 10.4;
  const fleche = new Mesh(new ConeGeometry(1.55, 3.4, 4), brique);
  fleche.rotation.y = Math.PI / 4;
  fleche.position.set(-3.4, 13.1, -16);
  const cadran = new Mesh(new CircleGeometry(0.78, 40), new MeshBasicMaterial({ color: 0xc9a56a, fog: false }));
  cadran.position.set(-3.4, 10.4, -14.95);
  const aiguille = (l: number, a: number, e: number) => {
    const g = new PlaneGeometry(e, l);
    g.translate(0, l / 2, 0);
    const m = new Mesh(g, new MeshBasicMaterial({ color: 0x1a140c }));
    m.position.set(-3.4, 10.4, -14.92);
    m.rotation.z = a;
    return m;
  };
  ville.add(fleche, cadran, aiguille(0.62, -0.5, 0.07), aiguille(0.42, 1.1, 0.1));
  scene.add(ville);

  // Lampadaire.
  const l = lampadaire();
  const lampe = new Group();
  const verre = new MeshBasicMaterial({ color: 0x2a2018, fog: false });
  const metal = new Mesh(l.metal, new MeshStandardMaterial({ color: 0x10151d, roughness: 0.45, metalness: 0.6 }));
  metal.castShadow = false;
  const lueur = new Sprite(new SpriteMaterial({ map: tex, color: CHALEUR, blending: AdditiveBlending, depthWrite: false, transparent: true, opacity: 0, fog: false, toneMapped: false }));
  lueur.scale.setScalar(7);
  lueur.position.y = 5.2;
  const ampoule = new PointLight(CHALEUR, 0, 26, 1.4);
  ampoule.position.y = 5.2;
  lampe.add(metal, new Mesh(l.verre, verre), lueur, ampoule);
  lampe.position.set(-5.4, -0.36, -5);
  scene.add(lampe);

  // Pièces.
  const geo = geometries();
  const ivoire = new MeshStandardMaterial({ color: 0xe9dfcc, roughness: 0.34, metalness: 0.02 });
  const ebene = new MeshStandardMaterial({ color: 0x1b2029, roughness: 0.24, metalness: 0.3 });
  const maillages = d.pistes.map((q) => {
    const m = new Mesh(geo[q.type[1]!]!, q.type[0] === 'w' ? ivoire : ebene);
    m.castShadow = m.receiveShadow = true;
    // L'extrusion regarde vers -z : c'est déjà le camp noir pour un cavalier blanc.
    if (q.type[0] === 'b') m.rotation.y = Math.PI;
    scene.add(m);
    return m;
  });
  const droit = new Quaternion(), axe = new Vector3(), haut = new Vector3(0, 1, 0);

  // Cases éclairées, faisceaux et trait de la pyramide.
  const rouge = new Color(0xff5a3c);
  const textureFaisceau = rayon();
  const lumieres = p.lumieres.map((x) => {
    const g = new Group(), mats: { m: MeshBasicMaterial | SpriteMaterial; force: number }[] = [];
    const mat = (force: number, melange: Blending = AdditiveBlending) => {
      const m = new MeshBasicMaterial({ color: rouge, transparent: true, opacity: 0, blending: melange, depthWrite: false, side: DoubleSide, toneMapped: false, fog: false });
      mats.push({ m, force });
      return m;
    };
    for (const c of x.cases) {
      const [cx, cz] = lieu3(c);
      const dalle = new Mesh(new PlaneGeometry(0.98, 0.98), mat(0.5));
      dalle.rotation.x = -Math.PI / 2;
      dalle.position.set(cx, 0.012, cz);
      g.add(dalle);
      if (x.faisceau) {
        const lumiere = new SpriteMaterial({ map: textureFaisceau, color: rouge, transparent: true, opacity: 0, blending: AdditiveBlending, depthWrite: false, toneMapped: false, fog: false });
        mats.push({ m: lumiere, force: 0.75 });
        const colonne = new Sprite(lumiere);
        colonne.center.set(0.5, 0.02);
        colonne.scale.set(1.5, 5.5, 1);
        colonne.position.set(cx, 0.02, cz);
        const point = new PointLight(rouge, 0, 6, 1.5);
        point.position.set(cx, 0.8, cz);
        point.name = 'point';
        g.add(colonne, point);
      }
    }
    if (x.lien) for (let i = 1; i < x.cases.length; i++) {
      const [ax, az] = lieu3(x.cases[i - 1]!), [bx, bz] = lieu3(x.cases[i]!);
      const a = new Vector3(ax, 1.15, az), b = new Vector3(bx, 1.15, bz);
      const tube = new Mesh(new CylinderGeometry(0.035, 0.035, a.distanceTo(b), 10), mat(1, NormalBlending));
      tube.position.copy(a).lerp(b, 0.5);
      tube.quaternion.setFromUnitVectors(haut, b.sub(a).normalize());
      g.add(tube);
    }
    scene.add(g);
    return { x, g, mats };
  });

  // Brume.
  const nappes = Array.from({ length: 14 }, (_, i) => {
    const s = new Sprite(new SpriteMaterial({ map: tex, color: 0x5c7599, transparent: true, opacity: 0.075, depthWrite: false }));
    s.scale.set(11 + hasard() * 8, 2.6 + hasard() * 2.4, 1);
    s.userData = { x: -16 + hasard() * 32, v: 0.12 + hasard() * 0.22 };
    s.position.set(0, 0.3 + hasard() * 1.7, i < 4 ? 5 + hasard() * 2 : -5 - hasard() * 9);
    scene.add(s);
    return s;
  });

  const chocs = p.coups.filter((c) => c.impact).map((c) => c.t + (c.d ?? 0.32));
  const pos = new Vector3(), vise = new Vector3(), v = new Vector3();
  let etroit = 1;

  function dessiner(t: number) {
    // La lampe hésite, puis s'allume.
    const s = t - p.lampadaire;
    const allume = s < 0 ? 0 : s < 0.12 ? 0.8 : s < 0.25 ? 0.05 : s < 0.34 ? 0.6 : s < 0.5 ? 0.12 : doux((s - 0.5) / 0.5) * (0.97 + 0.03 * Math.sin(t * 9) * Math.sin(t * 3.7));
    ampoule.intensity = 26 * allume;
    spot.intensity = 210 * allume;
    (lueur.material as SpriteMaterial).opacity = 0.5 * allume;
    verre.color.setRGB(0.16 + 1.5 * allume, 0.12 + 1.05 * allume, 0.09 + 0.6 * allume);

    etatA(d, t).forEach((e, i) => {
      const m = maillages[i]!;
      m.visible = e.visible;
      if (!e.visible) return;
      m.position.set(e.x, e.y, e.z);
      droit.setFromAxisAngle(haut, e.type[0] === 'b' ? Math.PI : 0);
      const angle = e.prise ? e.prise * 1.5 : e.chute * 1.48;
      if (angle) {
        axe.set(e.prise ? 0.3 : 0, 0, e.prise ? -1 : 1).normalize();
        m.quaternion.setFromAxisAngle(axe, angle).multiply(droit);
        m.position.y += e.prise ? -e.prise * 0.9 : e.chute * 0.2;
        m.scale.setScalar(e.prise ? Math.max(0.01, 1 - e.prise * 0.6) : 1);
      } else { m.quaternion.copy(droit); m.scale.setScalar(1); }
    });

    for (const { x, g, mats } of lumieres) {
      const f = fenetre(t, x.t, x.fin);
      g.visible = f > 0;
      for (const { m, force } of mats) m.opacity = force * f * (0.88 + 0.12 * Math.sin(t * 4));
      g.traverse((o: Object3D) => { if (o.name === 'point') (o as PointLight).intensity = 9 * f; });
    }
    for (const n of nappes) n.position.x = ((n.userData.x + n.userData.v * t + 18) % 36) - 18;

    const i = p.plans.findLastIndex((q) => q.t <= t), plan = p.plans[Math.max(0, i)]!;
    const fin = p.plans[i + 1]?.t ?? p.duree;
    const k = (t - plan.t) / (fin - plan.t), adouci = i === p.plans.length - 1 ? doux(k) : k * 0.75 + doux(k) * 0.25;
    pos.fromArray(plan.de).lerp(v.fromArray(plan.a), adouci);
    vise.fromArray(plan.vise);
    if (plan.viseA) vise.lerp(v.fromArray(plan.viseA), adouci);
    // Écran étroit : on recule un peu en plus d'élargir l'angle.
    if (etroit < 1) pos.sub(vise).multiplyScalar(1 + (1 - etroit) * 0.35).add(vise);
    for (const c of chocs) {
      const a = t - c;
      if (a >= 0 && a < 0.4) { const f = (1 - a / 0.4) ** 2 * 0.07; pos.x += Math.sin(a * 90) * f; pos.y += Math.cos(a * 76) * f; }
    }
    camera.position.copy(pos);
    camera.lookAt(vise);
    rendu.toneMappingExposure = 1.25 * Math.min(doux(t / 0.8), 1);
    rendu.render(scene, camera);
  }

  // Si l'appareil peine, on dessine moins de pixels.
  let lentes = 0, avant = 0;
  return {
    dessiner(t) {
      const m = performance.now();
      if (avant && m - avant > 45 && m - avant < 500) lentes++; else if (lentes) lentes -= 0.5;
      avant = m;
      if (lentes > 20 && ratio > 0.75) { ratio = Math.max(0.75, ratio * 0.7); rendu.setPixelRatio(ratio); lentes = 0; }
      dessiner(t);
    },
    taille(largeur, hauteur) {
      const r = largeur / hauteur;
      etroit = Math.min(1, r);
      camera.aspect = r;
      // On garde environ 46° de large, même debout sur un téléphone.
      camera.fov = r >= 1.2 ? 40 : Math.min(68, (2 * Math.atan(Math.tan((46 * Math.PI) / 360) / r) * 180) / Math.PI);
      camera.updateProjectionMatrix();
      rendu.setSize(largeur, hauteur, false);
    },
    fermer() {
      scene.traverse((o) => { if (o instanceof Mesh) { o.geometry.dispose(); for (const m of [o.material].flat()) m.dispose(); } });
      tex.dispose();
      textureFaisceau.dispose();
      rendu.dispose();
    },
  };
}
