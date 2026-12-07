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

/** a text label that always faces the viewer; a line break in the text starts a second line. Its size on screen does not depend on how far it is:
 *  the engine sizes every label from the width of the picture, so the words stay readable on a laptop and on a phone. */
export function label(text: string, o: { color?: string; bg?: string } = {}): THREE.Sprite {
  const lines = text.split(String.fromCharCode(10));
  const font = 48, line = 58, padX = 26, padY = 18;
  const face = `800 ${font}px system-ui, "Segoe UI", Arial, sans-serif`;
  const c = document.createElement("canvas");
  let g = c.getContext("2d")!;
  g.font = face;
  const W = Math.ceil(Math.max(...lines.map((l) => g.measureText(l).width))) + padX * 2;
  const H = lines.length * line + padY * 2;
  c.width = W; c.height = H;
  g = c.getContext("2d")!;
  g.fillStyle = o.bg ?? "rgba(8,15,30,0.82)";
  const r = 22;
  g.beginPath(); g.moveTo(r, 2); g.arcTo(W - 2, 2, W - 2, H - 2, r); g.arcTo(W - 2, H - 2, 2, H - 2, r); g.arcTo(2, H - 2, 2, 2, r); g.arcTo(2, 2, W - 2, 2, r); g.closePath(); g.fill();
  g.font = face;
  g.textAlign = "center"; g.textBaseline = "middle"; g.fillStyle = o.color ?? "#f8fafc";
  lines.forEach((ln, i) => g.fillText(ln, W / 2, padY + line * (i + 0.5)));
  const tex = new THREE.CanvasTexture(c);
  tex.anisotropy = 4; tex.colorSpace = THREE.SRGBColorSpace;
  const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, transparent: true, depthTest: false, sizeAttenuation: false }));
  sp.userData.em = { w: W / font, h: H / font }; // size of the box measured in letters heights
  sp.renderOrder = 20;
  return sp;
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
  root.add(new THREE.HemisphereLight(0xdfeaff, 0x2a3345, o.ambient ?? 1.05));
  const sun = new THREE.DirectionalLight(0xffffff, o.sun ?? 1.5);
  sun.position.set(4, 9, 6);
  root.add(sun);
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
