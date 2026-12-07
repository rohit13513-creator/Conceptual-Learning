import { THREE, V, std, label, swarm, arrow, studioLights, box, smooth, lerp, frac, clamp, hash } from './kit3d';
import type { SceneDef } from './engine';

// Pressure and liquids: force and area, the height of a liquid column, pressure on the sides, a dam.

const WOOD = 0x9a6b3f, STEEL = 0x94a3b8, WATER = 0x38bdf8, SAND = 0xd9b66f, RED = 0xf87171, GOLD = 0xfbbf24, LEAF = 0x4ade80;

// ── 1. The same force on a small and on a big area ──────────────────────────────────────────────
const pressureArea: SceneDef = {
  title: 'Same force, different area',
  duration: 14,
  background: 0x0b1424,
  camera: { pos: [0, 3.4, 7.6], look: [0, 1.3, 0] },
  captions: [
    { from: 0, to: 3.5, text: 'Two identical blocks, each weighing 600 N. One stands on a small base, the other on a large base.' },
    { from: 3.5, to: 8.5, text: 'The weight is the same, but it presses on a small area on the left and a big area on the right.' },
    { from: 8.5, to: 14, text: 'Pressure is force per unit area. Smaller area means more pressure, so the left block sinks deeper into the sand.' },
  ],
  build({ scene }) {
    studioLights(scene);
    const bed = box(scene, 8.4, 0.9, 3.2, std(SAND, { rough: 0.95 }), 0, -0.45, 0);
    bed.receiveShadow = true;
    // two stacks of weights, each with the same mass, standing on a narrow and on a wide foot
    const mk = (x: number, footW: number, footD: number, color: number) => {
      const g = new THREE.Group();
      g.position.x = x;
      const foot = box(g, footW, 0.35, footD, std(STEEL, { metal: 0.4, rough: 0.35 }), 0, 0.175, 0);
      const body = box(g, 1.7, 1.5, 1.7, std(color, { rough: 0.5 }), 0, 1.1, 0);
      scene.add(g);
      return { g, foot, body };
    };
    const small = mk(-2.1, 0.5, 0.5, RED), big = mk(2.1, 2.2, 2.2, 0x60a5fa);
    // the dents in the sand, drawn as dark patches that grow with the depth
    const dentS = box(scene, 0.62, 0.02, 0.62, std(0x8a6a2f), -2.1, 0.012, 0);
    const dentB = box(scene, 2.35, 0.02, 2.35, std(0x8a6a2f), 2.1, 0.012, 0);
    const aS = arrow(scene, GOLD, 0.05), aB = arrow(scene, GOLD, 0.05);
    const lS = label('Small area\nMORE pressure'), lB = label('Big area\nLESS pressure');
    lS.position.set(-2.1, 3.65, 0); lB.position.set(2.1, 3.65, 0);
    const fS = label('Force = 600 N', { color: '#fde68a' }), fB = label('Force = 600 N', { color: '#fde68a' });
    fS.position.set(-2.1, 2.95, 0); fB.position.set(2.1, 2.95, 0);
    const pS = label('600 N on 0.25 m²\nPressure 2400 Pa', { color: '#fecaca' }), pB = label('600 N on 4.8 m²\nPressure 125 Pa', { color: '#bfdbfe' });
    pS.position.set(-2.1, 0.05, 1.9); pB.position.set(2.1, 0.05, 1.9);
    scene.add(lS, lB, fS, fB, pS, pB);
    return (t) => {
      const drop = smooth(t, 0.4, 3.0);                 // blocks come down
      const sink = smooth(t, 8.5, 11.5);                // then they press into the sand
      const y = lerp(2.2, 0, drop);
      small.g.position.y = y - sink * 0.62;
      big.g.position.y = y - sink * 0.08;
      dentS.scale.set(1, 1, 1); dentB.scale.set(1, 1, 1);
      dentS.visible = sink > 0.05; dentB.visible = sink > 0.05;
      aS.set(V(-2.1, 3.0 + 0, 0), V(-2.1, 2.2 - sink * 0.62 + 0.15, 0), t > 3.5);
      aB.set(V(2.1, 3.0, 0), V(2.1, 2.2 - sink * 0.08 + 0.15, 0), t > 3.5);
      lS.visible = lB.visible = t > 8.5; fS.visible = fB.visible = t > 3.5;
      pS.visible = pB.visible = t > 10.5;
    };
  },
};

// ── 2. The pressure of a liquid depends on its height ───────────────────────────────────────────
const liquidHeight: SceneDef = {
  title: 'Liquid pressure depends on height, not width',
  duration: 16,
  background: 0x0b1424,
  camera: { pos: [0, 3.2, 9.4], look: [0, 2.7, 0] },
  captions: [
    { from: 0, to: 4, text: 'A narrow pipe and a wide pipe, each with a balloon fixed at the bottom. Water is poured in to the same height.' },
    { from: 4, to: 9, text: 'Both balloons bulge equally, although the wide pipe holds much more water.' },
    { from: 9, to: 16, text: 'Pour more water and both bulge more. The pressure depends on the height of the water column.' },
  ],
  build({ scene }) {
    studioLights(scene);
    // a stand: a pole, a bar and two clamps hold the pipes in the air so that the balloons can hang below them
    box(scene, 9, 0.2, 3, std(0x334155, { rough: 0.9 }), 0, -0.1, 0);
    box(scene, 0.18, 5.4, 0.18, std(STEEL, { metal: 0.6, rough: 0.3 }), 0, 2.7, -1.1);
    box(scene, 7.2, 0.16, 0.16, std(STEEL, { metal: 0.6, rough: 0.3 }), 0, 3.0, -1.1);
    const BOT = 1.7;
    const mkTube = (x: number, r: number) => {
      const g = new THREE.Group(); g.position.set(x, BOT, 0); scene.add(g);
      const tube = new THREE.Mesh(new THREE.CylinderGeometry(r, r, 3.4, 40, 1, true), std(0xcbd5e1, { opacity: 0.26, double: true, rough: 0.1 }));
      tube.position.y = 1.7; g.add(tube);
      const water = new THREE.Mesh(new THREE.CylinderGeometry(r * 0.97, r * 0.97, 1, 40), std(WATER, { opacity: 0.8, rough: 0.2 }));
      g.add(water);
      const balloon = new THREE.Mesh(new THREE.SphereGeometry(r * 0.97, 40, 24), std(RED, { rough: 0.25 }));
      g.add(balloon);
      const ring = new THREE.Mesh(new THREE.TorusGeometry(r, 0.045, 10, 40), std(STEEL, { metal: 0.5 }));
      ring.rotation.x = Math.PI / 2; g.add(ring);
      const clamp = box(scene, 0.12, 0.12, 1.1, std(STEEL, { metal: 0.6 }), x, 3.0, -0.55);
      void clamp;
      return { g, water, balloon, r };
    };
    const A = mkTube(-2.2, 0.5), B = mkTube(2.2, 1.1);
    const la = label('Narrow pipe'), lb = label('Wide pipe');
    la.position.set(-2.2, 5.5, 0); lb.position.set(2.2, 5.5, 0);
    const note = label('Equal height = equal pressure = equal bulge', { color: '#bbf7d0' });
    note.position.set(0, 0.55, 0.6);
    const arrowH = arrow(scene, GOLD, 0.04);
    scene.add(la, lb, note);
    const set = (tube: typeof A, h: number, bulge: number) => {
      tube.water.scale.set(1, Math.max(h, 0.01), 1); tube.water.position.y = h / 2 + 0.02;
      // the balloon sticks out by the same depth in both pipes, whatever their width
      const depth = 0.12 + bulge * 0.85;
      const sy = depth / (tube.r * 0.97);
      tube.balloon.scale.set(1, sy, 1); tube.balloon.position.y = -depth * 0.55;
    };
    return (t) => {
      const fill1 = smooth(t, 1.0, 4.0);
      const fill2 = smooth(t, 9.0, 12.5);
      const h = 1.5 * fill1 + 1.2 * fill2;
      const bulge = h / 2.7;
      set(A, h, bulge); set(B, h, bulge);
      note.visible = t > 4.5 && t < 9;
      arrowH.set(V(0, BOT, 0.9), V(0, BOT + h, 0.9), t > 4);
    };
  },
};

// ── 3. A liquid presses on the sides and more at the bottom ─────────────────────────────────────
const liquidSides: SceneDef = {
  title: 'Liquids press in all directions',
  duration: 14,
  background: 0x0b1424,
  camera: { pos: [0.5, 3.4, 8.6], look: [0.8, 2.2, 0] },
  captions: [
    { from: 0, to: 3.5, text: 'A plastic bottle is filled with water. Holes at different heights are sealed with tape.' },
    { from: 3.5, to: 8.5, text: 'Remove the tape. Water spurts out sideways from every hole, so a liquid presses on the sides of its container.' },
    { from: 8.5, to: 14, text: 'The deeper hole throws the water farther: the pressure is greater where the water is deeper.' },
  ],
  build({ scene }) {
    studioLights(scene);
    box(scene, 11, 0.3, 4, std(0x334155, { rough: 0.9 }), 1.5, -0.15, 0);
    const bottle = new THREE.Mesh(new THREE.CylinderGeometry(0.8, 0.8, 4.2, 32, 1, true), std(0xcbd5e1, { opacity: 0.3, double: true, rough: 0.1 }));
    bottle.position.y = 2.1; scene.add(bottle);
    const water = new THREE.Mesh(new THREE.CylinderGeometry(0.77, 0.77, 1, 32), std(WATER, { opacity: 0.75 }));
    scene.add(water);
    const holes = [3.2, 2.2, 1.2, 0.4];
    holes.forEach((y) => {
      const h = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, 0.1, 12), std(0x0f172a));
      h.rotation.z = Math.PI / 2; h.position.set(0.8, y, 0); scene.add(h);
    });
    const tapes = holes.map((y) => box(scene, 0.04, 0.22, 0.22, std(GOLD), 0.82, y, 0));
    const N = 14;
    const jets = holes.map(() => swarm(scene, N, WATER, 0.055, { glow: 0.7 }));
    const lab = label('Water presses on the walls', { color: '#bae6fd' }); lab.position.set(-1.6, 3.3, 0); scene.add(lab);
    const lab2 = label('Deeper = more pressure', { color: '#fde68a' }); lab2.position.set(-1.8, 0.7, 0); scene.add(lab2);
    return (t) => {
      const open = smooth(t, 3.5, 4.0);
      tapes.forEach((m) => { m.visible = open < 0.5; });
      const level = 4.0 - 0.45 * smooth(t, 3.5, 14);
      water.scale.y = level; water.position.y = level / 2;
      lab.visible = t > 5 && t < 8.5; lab2.visible = t > 8.5;
      holes.forEach((hy, k) => {
        const depth = Math.max(level - hy, 0);
        const v = Math.sqrt(depth) * 1.0 + 0.2;           // speed grows with depth
        const range = v * Math.sqrt((2 * hy) / 9.8) * 1.6; // how far it lands (hy is the height of the hole)
        for (let i = 0; i < N; i++) {
          const ph = frac(t * 0.9 + i / N + k * 0.13);
          if (open < 0.5 || depth <= 0.02) { jets[k].hide(i); continue; }
          const x = 0.8 + ph * range;
          const y = hy - (ph * ph) * hy * 0.98 * 1;
          jets[k].set(i, x, Math.max(y, 0.05), (hash(i + k * 9) - 0.5) * 0.03, 1);
        }
        jets[k].commit();
      });
    };
  },
};

// ── 4. Why a dam is broad at the bottom ─────────────────────────────────────────────────────────
const dam: SceneDef = {
  title: 'Why the base of a dam is broad',
  duration: 12,
  background: 0x0b1424,
  camera: { pos: [-0.5, 3.6, 8.8], look: [0, 2.2, 0] },
  captions: [
    { from: 0, to: 4, text: 'A dam holds back a lake. Water presses sideways on the dam wall.' },
    { from: 4, to: 8.5, text: 'The arrows grow longer with depth: the pressure of the water is greatest near the bottom.' },
    { from: 8.5, to: 12, text: 'So the wall is made thick and broad at the base, to bear the large pressure at the bottom.' },
  ],
  build({ scene }) {
    studioLights(scene);
    box(scene, 12, 0.3, 4, std(0x3f6212, { rough: 0.95 }), 0, -0.15, 0);
    // the lake on the left
    const lake = box(scene, 6, 4, 3.4, std(WATER, { opacity: 0.55, rough: 0.2 }), -3.9, 2.0, 0);
    // the dam wall: a trapezoid seen from the side, made from an extruded shape
    const shape = new THREE.Shape();
    shape.moveTo(-0.9, 0); shape.lineTo(1.5, 0); shape.lineTo(0.5, 4.4); shape.lineTo(-0.9, 4.4); shape.closePath();
    const wall = new THREE.Mesh(new THREE.ExtrudeGeometry(shape, { depth: 3.4, bevelEnabled: false }), std(0x9ca3af, { rough: 0.9 }));
    wall.position.set(0, 0, -1.7);
    scene.add(wall);
    const levels = [0.5, 1.3, 2.1, 2.9, 3.6];
    const arrows = levels.map(() => arrow(scene, RED, 0.05));
    const lt = label('Little pressure near the top', { color: '#bbf7d0' }); lt.position.set(-3.8, 4.7, 0);
    const lb = label('Great pressure at the bottom', { color: '#fecaca' }); lb.position.set(-3.8, 0.0, 1.9);
    const lw = label('Broad base', { color: '#fde68a' }); lw.position.set(0.9, 0.4, 1.9);
    scene.add(lt, lb, lw);
    return (t) => {
      const grow = smooth(t, 4.0, 6.0);
      levels.forEach((y, i) => {
        const depth = 4.2 - y;
        const len = 0.25 + depth * 0.42;
        arrows[i].set(V(-0.9 - len * grow, y, 1.78), V(-0.9, y, 1.78), t > 4.0);
      });
      lake.material.opacity = 0.5 + 0.05 * Math.sin(t * 2);
      lt.visible = t > 4.5 && t < 8.5; lb.visible = t > 5.5 && t < 8.5; lw.visible = t > 8.5;
    };
  },
};

export const SCENES_A: Record<string, SceneDef> = {
  'pressure-area': pressureArea,
  'liquid-height': liquidHeight,
  'liquid-sides': liquidSides,
  'dam': dam,
};
void clamp; void LEAF;
