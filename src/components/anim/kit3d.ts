import * as THREE from 'three';

// Small helpers shared by every 3D animation scene (see scenes*.ts). A scene is a pure function of time t (in seconds), so a
// scene can be looped, paused and scrubbed without any hidden state.
export { THREE };

export const clamp = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
export const lerp = (a: number, b: number, x: number) => a + (b - a) * x;
/** 0 before a, 1 after b, a smooth ease between */
export const smooth = (t: number, a: number, b: number) => { const x = clamp((t - a) / (b - a)); return x * x * (3 - 2 * x); };
/** a repeating 0..1 ramp */
export const frac = (x: number) => x - Math.floor(x);
export const hash = (n: number) => { const s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };

export interface MatOpts { rough?: number; metal?: number; opacity?: number; emissive?: number; glow?: number; double?: boolean }
export const std = (color: number, o: MatOpts = {}) =>
  new THREE.MeshStandardMaterial({
    color, roughness: o.rough ?? 0.55, metalness: o.metal ?? 0.05,
    transparent: o.opacity !== undefined && o.opacity < 1, opacity: o.opacity ?? 1,
    emissive: o.emissive ?? 0x000000, emissiveIntensity: o.glow ?? (o.emissive !== undefined ? 0.8 : 0),
    side: o.double ? THREE.DoubleSide : THREE.FrontSide, depthWrite: !(o.opacity !== undefined && o.opacity < 0.9),
  });

/** names a thing in the scene. Nothing is drawn inside the 3D picture, so words can never cover what is happening: the player
 *  shows the text in a strip below the picture, on the left, middle or right to match where this point is. */
export function label(text: string, o: { color?: string } = {}): THREE.Object3D {
  const point = new THREE.Object3D();
  point.userData.label = { text: text.split(String.fromCharCode(10)).join(" "), color: o.color ?? "#f8fafc" };
  return point;
}

/** many small glowing balls (air, water, charges) drawn as one object; set() moves ball i, commit() uploads */
export function swarm(parent: THREE.Object3D, count: number, color: number, radius = 0.05, opts: { glow?: number } = {}) {
  const geo = new THREE.SphereGeometry(radius, 10, 8);
  const mat = new THREE.MeshStandardMaterial({ color, emissive: color, emissiveIntensity: opts.glow ?? 0.55, roughness: 0.4 });
  const mesh = new THREE.InstancedMesh(geo, mat, count);
  mesh.frustumCulled = false;
  parent.add(mesh);
  const d = new THREE.Object3D();
  const hide = () => { d.position.set(0, -999, 0); d.scale.setScalar(0.0001); d.updateMatrix(); };
  for (let i = 0; i < count; i++) { hide(); mesh.setMatrixAt(i, d.matrix); }
  return {
    mesh, count,
    set(i: number, x: number, y: number, z: number, s = 1) { d.position.set(x, y, z); d.scale.setScalar(Math.max(s, 0.0001)); d.updateMatrix(); mesh.setMatrixAt(i, d.matrix); },
    hide(i: number) { hide(); mesh.setMatrixAt(i, d.matrix); },
    commit() { mesh.instanceMatrix.needsUpdate = true; },
  };
}

/** an arrow from a to b (a shaft and a cone head); call set() every frame to move it */
export function arrow(parent: THREE.Object3D, color: number, thick = 0.045) {
  const g = new THREE.Group();
  const mat = std(color, { emissive: color, glow: 0.5, rough: 0.4 });
  const shaft = new THREE.Mesh(new THREE.CylinderGeometry(thick, thick, 1, 10), mat);
  const head = new THREE.Mesh(new THREE.ConeGeometry(thick * 2.6, thick * 5.5, 14), mat);
  g.add(shaft, head);
  parent.add(g);
  const up = new THREE.Vector3(0, 1, 0), dir = new THREE.Vector3(), q = new THREE.Quaternion();
  return {
    group: g,
    set(a: THREE.Vector3, b: THREE.Vector3, visible = true) {
      dir.copy(b).sub(a);
      const len = dir.length();
      g.visible = visible && len > 0.02;
      if (!g.visible) return;
      dir.normalize();
      q.setFromUnitVectors(up, dir);
      g.position.copy(a); g.quaternion.copy(q);
      const hl = thick * 5.5;
      const sl = Math.max(len - hl, 0.001);
      shaft.scale.set(1, sl, 1); shaft.position.set(0, sl / 2, 0);
      head.position.set(0, sl + hl / 2, 0);
    },
  };
}

export const V = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z);

export function studioLights(root: THREE.Object3D, o: { sun?: number; ambient?: number } = {}) {
  // a bright sky above and a warm, light bounce from below, so that no side of an object is left black
  root.add(new THREE.HemisphereLight(0xffffff, 0xb8c4e8, o.ambient ?? 1.45));
  const sun = new THREE.DirectionalLight(0xfff4dd, o.sun ?? 1.9);
  sun.position.set(4, 9, 6);
  root.add(sun);
  const fill = new THREE.DirectionalLight(0xbcd4ff, 0.7);
  fill.position.set(-6, 3, 5);
  root.add(fill);
}

/** a flat or slightly raised block */
export function box(parent: THREE.Object3D, w: number, h: number, d: number, mat: THREE.Material, x = 0, y = 0, z = 0) {
  const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
  m.position.set(x, y, z);
  parent.add(m);
  return m;
}

/** a jagged lightning bolt from a to b; the jagged shape is fixed by seed */
export function boltPoints(a: THREE.Vector3, b: THREE.Vector3, seed: number, jag = 0.35, segs = 14) {
  const pts: THREE.Vector3[] = [];
  for (let i = 0; i <= segs; i++) {
    const f = i / segs;
    const p = a.clone().lerp(b, f);
    const edge = i === 0 || i === segs ? 0 : 1;
    p.x += (hash(seed + i * 3.1) - 0.5) * jag * edge;
    p.z += (hash(seed + i * 5.3) - 0.5) * jag * edge * 0.5;
    pts.push(p);
  }
  return pts;
}
export function boltLine(color = 0xfff7c2) {
  // a bright core with a soft glow around it; both are thin tubes along the jagged path
  const g = new THREE.Group();
  const core = new THREE.Mesh(new THREE.BufferGeometry(), new THREE.MeshBasicMaterial({ color }));
  const glow = new THREE.Mesh(new THREE.BufferGeometry(), new THREE.MeshBasicMaterial({ color: 0xfde047, transparent: true, opacity: 0.32, depthWrite: false }));
  g.add(core, glow);
  g.visible = false;
  return {
    line: g,
    set(pts: THREE.Vector3[]) {
      core.geometry.dispose(); glow.geometry.dispose();
      const c = new THREE.CatmullRomCurve3(pts);
      core.geometry = new THREE.TubeGeometry(c, pts.length * 3, 0.07, 5);
      glow.geometry = new THREE.TubeGeometry(c, pts.length * 3, 0.26, 6);
    },
  };
}
export function dispose(root: THREE.Object3D) {
  root.traverse((o: any) => {
    o.geometry?.dispose?.();
    const m = o.material;
    if (Array.isArray(m)) m.forEach((x) => { x.map?.dispose?.(); x.dispose?.(); }); else if (m) { m.map?.dispose?.(); m.dispose?.(); }
  });
}

/** many plus or minus signs (electric charges), so that the sign itself is seen and not only a colour */
export function signs(parent: THREE.Object3D, count: number, color: number, plus: boolean, size = 0.34) {
  const mat = new THREE.MeshStandardMaterial({ color, emissive: color, emissiveIntensity: 0.9, roughness: 0.4 });
  const mk = (w: number, h: number) => {
    const m = new THREE.InstancedMesh(new THREE.BoxGeometry(w, h, size * 0.3), mat, count);
    m.frustumCulled = false; parent.add(m); return m;
  };
  const bars = plus ? [mk(size, size * 0.3), mk(size * 0.3, size)] : [mk(size, size * 0.3)];
  const d = new THREE.Object3D();
  const set = (i: number, x: number, y: number, z: number, s = 1) => {
    d.position.set(x, y, z); d.scale.setScalar(Math.max(s, 0.0001)); d.updateMatrix(); bars.forEach((b) => b.setMatrixAt(i, d.matrix));
  };
  for (let i = 0; i < count; i++) set(i, 0, -999, 0, 0);
  return { set, commit() { bars.forEach((b) => { b.instanceMatrix.needsUpdate = true; }); } };
}

// ── colour helpers: a gradient backdrop, a painted Earth and Moon, stars and a glowing Sun ─────────────────────

const hexCss = (c: number) => "#" + c.toString(16).padStart(6, "0");

/** a top-to-bottom colour gradient to use as the scene background (two or three hex colours) */
export function gradientTexture(stops: number[]): THREE.Texture {
  const cv = document.createElement("canvas");
  cv.width = 4; cv.height = 256;
  const x = cv.getContext("2d")!;
  const g = x.createLinearGradient(0, 0, 0, 256);
  stops.forEach((c, i) => g.addColorStop(stops.length === 1 ? 0 : i / (stops.length - 1), hexCss(c)));
  x.fillStyle = g; x.fillRect(0, 0, 4, 256);
  const t = new THREE.CanvasTexture(cv);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

/** a ball painted like the Earth: blue seas, green and brown land, white ice at the poles. The picture wraps around the ball. */
export function earthTexture(): THREE.Texture {
  const W = 512, H = 256;
  const cv = document.createElement("canvas"); cv.width = W; cv.height = H;
  const x = cv.getContext("2d")!;
  const sea = x.createLinearGradient(0, 0, 0, H);
  sea.addColorStop(0, "#1e6fd9"); sea.addColorStop(0.5, "#2aa5ee"); sea.addColorStop(1, "#1e6fd9");
  x.fillStyle = sea; x.fillRect(0, 0, W, H);
  const land = (cx: number, cy: number, rx: number, ry: number, col: string, seed: number) => {
    x.fillStyle = col;
    for (let i = 0; i < 9; i++) {
      const a = hash(seed + i) * 6.28, r = hash(seed + i + 20);
      x.beginPath();
      x.ellipse(cx + Math.cos(a) * rx * r * 0.7, cy + Math.sin(a) * ry * r * 0.7, rx * (0.35 + hash(seed + i + 40) * 0.4), ry * (0.35 + hash(seed + i + 60) * 0.4), hash(seed + i + 80) * 3, 0, 6.28);
      x.fill();
    }
  };
  land(110, 110, 70, 45, "#3fae4f", 1); land(120, 175, 35, 35, "#6dbd45", 7);
  land(270, 100, 55, 40, "#4cb04a", 13); land(285, 165, 40, 38, "#c9a14a", 19);
  land(390, 90, 85, 40, "#58b84a", 25); land(430, 175, 40, 22, "#d9b25a", 31);
  x.fillStyle = "#f8fafc"; x.fillRect(0, 0, W, 16); x.fillRect(0, H - 18, W, 18);
  const t = new THREE.CanvasTexture(cv);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

/** a ball painted like the Moon: warm grey with darker seas and round craters */
export function moonTexture(): THREE.Texture {
  const W = 256, H = 128;
  const cv = document.createElement("canvas"); cv.width = W; cv.height = H;
  const x = cv.getContext("2d")!;
  x.fillStyle = "#d8d2c4"; x.fillRect(0, 0, W, H);
  for (let i = 0; i < 9; i++) { x.fillStyle = "rgba(120,112,100,0.32)"; x.beginPath(); x.ellipse(hash(i) * W, 20 + hash(i + 30) * 90, 16 + hash(i + 60) * 22, 10 + hash(i + 90) * 14, hash(i + 120) * 3, 0, 6.28); x.fill(); }
  for (let i = 0; i < 40; i++) {
    const cx = hash(i + 200) * W, cy = 8 + hash(i + 300) * (H - 16), r = 2 + hash(i + 400) * 6;
    x.fillStyle = "rgba(90,84,74,0.35)"; x.beginPath(); x.arc(cx, cy, r, 0, 6.28); x.fill();
    x.strokeStyle = "rgba(255,255,255,0.45)"; x.lineWidth = 1; x.beginPath(); x.arc(cx - 0.6, cy - 0.6, r, 3.6, 5.5); x.stroke();
  }
  const t = new THREE.CanvasTexture(cv);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

/** the Earth as a ball; spin it by changing mesh.rotation.y */
export function earthBall(parent: THREE.Object3D, r = 1) {
  const m = new THREE.Mesh(new THREE.SphereGeometry(r, 40, 28), new THREE.MeshStandardMaterial({ map: earthTexture(), roughness: 0.75 }));
  parent.add(m);
  return m;
}
export function moonBall(parent: THREE.Object3D, r = 0.3) {
  const m = new THREE.Mesh(new THREE.SphereGeometry(r, 32, 24), new THREE.MeshStandardMaterial({ map: moonTexture(), roughness: 0.95 }));
  parent.add(m);
  return m;
}
/** a bright Sun that lights nothing itself (the scene is lit by a separate light) */
export function sunBall(parent: THREE.Object3D, r = 1.2) {
  const g = new THREE.Group();
  g.add(new THREE.Mesh(new THREE.SphereGeometry(r, 32, 24), new THREE.MeshBasicMaterial({ color: 0xffd23f })));
  g.add(new THREE.Mesh(new THREE.SphereGeometry(r * 1.35, 32, 24), new THREE.MeshBasicMaterial({ color: 0xff9f1c, transparent: true, opacity: 0.28, depthWrite: false })));
  g.add(new THREE.Mesh(new THREE.SphereGeometry(r * 1.8, 32, 24), new THREE.MeshBasicMaterial({ color: 0xff7b00, transparent: true, opacity: 0.12, depthWrite: false })));
  parent.add(g);
  return g;
}
/** coloured stars scattered on a big sphere around the scene */
export function stars(parent: THREE.Object3D, count = 220, radius = 40) {
  const geo = new THREE.BufferGeometry();
  const pos = new Float32Array(count * 3), col = new Float32Array(count * 3);
  const palette = [[1, 1, 1], [1, 0.85, 0.5], [0.6, 0.8, 1], [1, 0.6, 0.7]];
  for (let i = 0; i < count; i++) {
    const a = hash(i) * 6.283, b = Math.acos(2 * hash(i + 500) - 1);
    pos.set([radius * Math.sin(b) * Math.cos(a), radius * Math.cos(b), radius * Math.sin(b) * Math.sin(a)], i * 3);
    col.set(palette[Math.floor(hash(i + 900) * palette.length)], i * 3);
  }
  geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
  geo.setAttribute("color", new THREE.BufferAttribute(col, 3));
  const pts = new THREE.Points(geo, new THREE.PointsMaterial({ size: 0.28, vertexColors: true, sizeAttenuation: true }));
  pts.frustumCulled = false;
  parent.add(pts);
  return pts;
}

// ── colourful backdrops for the first sixteen scenes (a gradient behind the picture; the player panel keeps a deep colour) ──
export const BACKDROPS = {
  /** a clear blue sky fading to a warm horizon */
  sky: [0x5aaef5, 0xb9e3ff, 0xfff0c9] as [number, number, number],
  /** deep sea water */
  sea: [0x1d7fe0, 0x1ea6c8, 0x0d5f9e] as [number, number, number],
  /** a dusk sky for storms: violet to rose */
  dusk: [0x4a3aa8, 0x8b5cc6, 0xf6a08c] as [number, number, number],
  /** a thunderstorm: indigo to steel blue */
  storm: [0x1d1b6e, 0x4a3aa8, 0x3d7fcf] as [number, number, number],
  /** a teal and violet studio backdrop for indoor experiments */
  lab: [0xbcd6ff, 0xe4dcff, 0xfff1d2] as [number, number, number],
};

/**
 * Makes the colours of a scene lively: dull, dark or grey paint is lifted to a clear, saturated colour. It changes each material once,
 * so it runs after the scene is built. Glowing and see-through parts keep their own look.
 */
export function vivid(root: THREE.Object3D) {
  const hsl = { h: 0, s: 0, l: 0 };
  const done = new Set<THREE.Material>();
  root.traverse((o: any) => {
    const list: THREE.Material[] = Array.isArray(o.material) ? o.material : o.material ? [o.material] : [];
    list.forEach((m: any) => {
      if (done.has(m) || !m.color || !(m instanceof THREE.MeshStandardMaterial)) return;
      done.add(m);
      if ((m.emissiveIntensity ?? 0) > 0.3 && m.emissive && m.emissive.getHex() !== 0) return;
      m.color.getHSL(hsl);
      if (hsl.s < 0.12) { hsl.h = 0.6; hsl.s = 0.28; hsl.l = Math.min(0.78, Math.max(hsl.l, 0.5)); }   // dull greys become a clean blue-grey
      else { hsl.s = Math.min(1, hsl.s * 1.2 + 0.08); hsl.l = Math.min(0.72, Math.max(hsl.l, 0.46)); }
      if (m.transparent && hsl.s > 0.3) { hsl.l = Math.min(hsl.l, 0.52); m.opacity = Math.min(0.86, m.opacity + 0.28); }   // coloured see-through parts (water, sand) get deeper
      m.color.setHSL(hsl.h, hsl.s, hsl.l);
    });
  });
}
