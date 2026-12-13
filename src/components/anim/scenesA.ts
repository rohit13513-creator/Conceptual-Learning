import { THREE, V, std, label, swarm, arrow, studioLights, box, smooth, lerp, frac, clamp, hash, BACKDROPS } from './kit3d';
import type { SceneDef } from './engine';

// Pressure and liquids: force and area, the height of a liquid column, pressure on the sides, a dam.

const WOOD = 0x9a6b3f, STEEL = 0x94a3b8, WATER = 0x38bdf8, SAND = 0xd9b66f, RED = 0xf87171, GOLD = 0xfbbf24, LEAF = 0x4ade80;

// ── 1. The same force on a small and on a big area ──────────────────────────────────────────────
const pressureArea: SceneDef = {
  title: 'Same force, different area',
  duration: 14,
  background: 0x16215e,
  backdrop: BACKDROPS.lab,
  vivid: true,
  camera: { pos: [0, 3.0, 8.8], look: [0, 0.9, 0] },
  captions: [
    { from: 0, to: 3.5, text: 'Two weights of 600 N each. The left one stands on a thin leg, the right one on a broad slab. The sand is shown see-through.' },
    { from: 3.5, to: 8.5, text: 'The force is the same on both sides. On the left it presses on a small area, on the right on a big area.' },
    { from: 8.5, to: 14, text: 'The small area sinks deep into the sand, the big area hardly sinks. Same force, smaller area, more pressure.' },
  ],
  build({ scene }) {
    studioLights(scene);
    box(scene, 8.4, 1.5, 3.0, std(SAND, { rough: 0.95, opacity: 0.45 }), 0, -0.75, 0);
    const mk = (x: number, foot: number, color: number) => {
      const g = new THREE.Group(); g.position.x = x; scene.add(g);
      box(g, foot, 1.0, foot, std(STEEL, { metal: 0.3, rough: 0.35 }), 0, 0.5, 0);
      box(g, 1.5, 1.0, 1.5, std(color, { rough: 0.5 }), 0, 1.5, 0);
      return g;
    };
    const small = mk(-2.1, 0.45, RED), big = mk(2.1, 2.2, 0x60a5fa);
    // the level at which both tops started: the gap below it is how far each one has sunk
    const level = box(scene, 7.2, 0.05, 0.05, std(LEAF, { emissive: LEAF, glow: 0.9 }), 0, 2.0, 0.8);
    const aS = arrow(scene, GOLD, 0.07), aB = arrow(scene, GOLD, 0.07);
    const sunkS = arrow(scene, RED, 0.08);
    const lS = label('Small area: sinks deep', { color: '#fecaca' }), lB = label('Big area: hardly sinks', { color: '#bfdbfe' });
    lS.position.set(-2.1, 3.4, 0); lB.position.set(2.1, 3.4, 0);
    const fS = label('Force = 600 N', { color: '#fde68a' }), fB = label('Force = 600 N', { color: '#fde68a' });
    fS.position.set(-2.1, 2.9, 0); fB.position.set(2.1, 2.9, 0);
    const pS = label('600 N on 0.2 m²: pressure 3000 Pa', { color: '#fecaca' }), pB = label('600 N on 4.8 m²: pressure 125 Pa', { color: '#bfdbfe' });
    pS.position.set(-2.1, 0.05, 1.9); pB.position.set(2.1, 0.05, 1.9);
    scene.add(lS, lB, fS, fB, pS, pB);
    return (t) => {
      const drop = smooth(t, 0.4, 3.0);
      const sink = smooth(t, 8.5, 11.5);
      const y = lerp(1.2, 0, drop);
      small.position.y = y - sink * 0.8;
      big.position.y = y - sink * 0.07;
      level.visible = t > 8.5;
      aS.set(V(-2.1, small.position.y + 3.0, 0), V(-2.1, small.position.y + 2.1, 0), t > 3.5);
      aB.set(V(2.1, big.position.y + 3.0, 0), V(2.1, big.position.y + 2.1, 0), t > 3.5);
      sunkS.set(V(-3.15, 2.0, 0.8), V(-3.15, 2.0 - sink * 0.8, 0.8), sink > 0.15);
      lS.visible = lB.visible = t > 8.5; fS.visible = fB.visible = t > 3.5;
      pS.visible = pB.visible = t > 10.5;
    };
  },
};

// ── 2. The pressure of a liquid depends on its height ───────────────────────────────────────────
const liquidHeight: SceneDef = {
  title: 'Liquid pressure depends on height, not width',
  duration: 18,
  background: 0x16215e,
  backdrop: BACKDROPS.lab,
  vivid: true,
  camera: { pos: [0, 3.2, 9.6], look: [0, 2.8, 0] },
  captions: [
    { from: 0, to: 4, text: 'A narrow pipe and a wide pipe, each with a balloon tied at the bottom. Water is poured into both to the same height.' },
    { from: 4, to: 9, text: 'Both balloons bulge down by the same amount (see the green line), although the wide pipe holds much more water.' },
    { from: 9, to: 18, text: 'Now pour more water into the narrow pipe only. Its balloon bulges more, although it still holds less water than the wide pipe. Pressure depends on the height of the water, not on its amount.' },
  ],
  build({ scene }) {
    studioLights(scene);
    box(scene, 9, 0.2, 3, std(0x334155, { rough: 0.9 }), 0, -0.1, 0);
    box(scene, 0.18, 5.4, 0.18, std(STEEL, { metal: 0.6, rough: 0.3 }), 0, 2.7, -1.3);
    box(scene, 7.2, 0.16, 0.16, std(STEEL, { metal: 0.6, rough: 0.3 }), 0, 3.2, -1.3);
    const BOT = 2.1;
    const mkTube = (x: number, r: number) => {
      const g = new THREE.Group(); g.position.set(x, BOT, 0); scene.add(g);
      const tube = new THREE.Mesh(new THREE.CylinderGeometry(r, r, 3.4, 40, 1, true), std(0xcbd5e1, { opacity: 0.26, double: true, rough: 0.1 }));
      tube.position.y = 1.7; g.add(tube);
      const water = new THREE.Mesh(new THREE.CylinderGeometry(r * 0.97, r * 0.97, 1, 40), std(WATER, { opacity: 0.8, rough: 0.2 }));
      g.add(water);
      // the lower half of a ball, stretched down by the amount of the bulge
      const balloon = new THREE.Mesh(new THREE.SphereGeometry(r * 0.97, 40, 16, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), std(RED, { rough: 0.25, double: true }));
      g.add(balloon);
      const ring = new THREE.Mesh(new THREE.TorusGeometry(r, 0.05, 10, 40), std(STEEL, { metal: 0.5 }));
      ring.rotation.x = Math.PI / 2; g.add(ring);
      box(scene, 0.12, 0.12, 1.3, std(STEEL, { metal: 0.6 }), x, 3.2, -0.7);
      return { water, balloon, r };
    };
    const A = mkTube(-2.2, 0.5), B = mkTube(2.2, 1.15);
    const depthOf = (h: number) => 0.04 + h * 0.44;
    const same = box(scene, 7.4, 0.05, 0.05, std(LEAF, { emissive: LEAF, glow: 0.9 }), 0, BOT - depthOf(1.5), 1.25);
    const pour = swarm(scene, 16, WATER, 0.08, { glow: 0.8 });
    const at = (text: string, color: string, x: number, y: number) => { const l = label(text, { color }); l.position.set(x, y, 0); scene.add(l); return l; };
    const la = at('Narrow pipe', '#f8fafc', -2.2, 5.9), lb = at('Wide pipe', '#f8fafc', 2.2, 5.9);
    const eq = at('Same height, same bulge', '#bbf7d0', 0, 1.0);
    const more = at('Taller water: bigger bulge, with less water', '#fecaca', -2.2, 1.0);
    const less = at('More water, but lower: smaller bulge', '#bfdbfe', 2.2, 1.0);
    const set = (tube: typeof A, h: number) => {
      tube.water.scale.set(1, Math.max(h, 0.01), 1); tube.water.position.y = h / 2;
      tube.balloon.scale.set(1, depthOf(h) / (tube.r * 0.97), 1);
    };
    return (t) => {
      const h1 = 1.5 * smooth(t, 0.8, 3.8);
      const extra = 1.4 * smooth(t, 9.8, 13.5);
      set(A, h1 + extra); set(B, h1);
      for (let i = 0; i < 16; i++) {
        const top = 6.2, bottom = BOT + h1 + extra;
        pour.set(i, -2.2 + (hash(i) - 0.5) * 0.08, top - frac(t * 1.4 + i / 16) * (top - bottom), 0, t > 9.4 && t < 13.5 ? 1 : 0);
      }
      pour.commit();
      same.visible = t > 4.3;
      la.visible = lb.visible = t < 9; eq.visible = t > 4.3 && t < 9; more.visible = less.visible = t > 12;
    };
  },
};

// ── 3. A liquid presses on the sides, and more where it is deeper ───────────────────────────────
// The bottle stands on a tall stool, so every jet has room to fall and the deepest one really lands farthest.
const liquidSides: SceneDef = {
  title: 'Liquids press in all directions, and more when deeper',
  duration: 22,
  background: 0x16215e,
  backdrop: BACKDROPS.lab,
  vivid: true,
  camera: { pos: [0, 6.6, 13.5], look: [-0.2, 3.4, 0] },
  captions: [
    { from: 0, to: 3.5, text: 'A bottle full of water stands on a tall stool. Holes at the same height, all round it, are closed with tape.' },
    { from: 3.5, to: 10, text: 'Remove the tape. Water spurts out sideways from every hole and lands equally far: at the same depth, water presses equally in all directions.' },
    { from: 10, to: 13, text: 'Now take three holes at different heights: one near the top, one in the middle and one near the bottom.' },
    { from: 13, to: 22, text: 'The lower the hole, the farther its water lands. Compare the three coloured lines on the floor. The deeper the water, the greater its pressure.' },
  ],
  build({ scene }) {
    studioLights(scene);
    box(scene, 15, 0.3, 8, std(0x334155, { rough: 0.9 }), 0, -0.15, 0);
    const BX = -2.2, S = 4.0, R = 0.8, LEVEL = 3.7;
    box(scene, 2.1, 0.22, 2.1, std(WOOD, { rough: 0.8 }), BX, S - 0.11, 0);
    [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([a, b]) => box(scene, 0.18, S - 0.2, 0.18, std(WOOD, { rough: 0.8 }), BX + a * 0.85, (S - 0.2) / 2, b * 0.85));
    const bottle = new THREE.Mesh(new THREE.CylinderGeometry(R, R, 4.0, 40, 1, true), std(0xcbd5e1, { opacity: 0.3, double: true, rough: 0.1 }));
    bottle.position.set(BX, S + 2.0, 0); scene.add(bottle);
    const water = new THREE.Mesh(new THREE.CylinderGeometry(R * 0.97, R * 0.97, LEVEL, 40), std(WATER, { opacity: 0.75 }));
    water.position.set(BX, S + LEVEL / 2, 0); scene.add(water);
    const N = 34;
    // how far a jet lands: twice the square root of (depth of the hole below the water) x (height of the hole above the floor)
    const reach = (hole: number, k: number) => 2 * Math.sqrt((LEVEL - hole) * (S + hole)) * k;
    const mkJet = (hole: number, angle: number, range: number, color: number) => {
      const dx = Math.cos(angle), dz = Math.sin(angle);
      const mouth = box(scene, 0.2, 0.2, 0.2, std(0x0f172a), BX + dx * R, S + hole, dz * R);
      const tape = box(scene, 0.3, 0.3, 0.3, std(GOLD), BX + dx * R, S + hole, dz * R);
      const drops = swarm(scene, N, color, 0.1, { glow: 0.8 });
      return (on: boolean, taped: boolean, t: number) => {
        mouth.visible = on || taped; tape.visible = taped;
        for (let i = 0; i < N; i++) {
          if (!on) { drops.hide(i); continue; }
          const f = frac(t * 0.8 + i / N);
          const out = R + f * range;
          drops.set(i, BX + dx * out, (S + hole) * (1 - f * f) + 0.08 * f * f, dz * out);
        }
        drops.commit();
      };
    };
    // part 1: four holes at one height
    const LOW = 0.45, round = reach(LOW, 0.46);
    const same = [0, Math.PI, 1.0, Math.PI - 1.0].map((a) => mkJet(LOW, a, round, WATER));
    const ring = new THREE.Mesh(new THREE.TorusGeometry(R + round, 0.07, 8, 96), std(LEAF, { emissive: LEAF, glow: 0.9 }));
    ring.rotation.x = Math.PI / 2; ring.position.set(BX, 0.06, 0); scene.add(ring);
    // part 2: three holes one below another
    const heights = [3.0, 1.9, LOW], colours = [0xfde047, 0x4ade80, 0xf472b6];
    const down = heights.map((h, i) => mkJet(h, 0, reach(h, 0.82), colours[i]));
    const bars = heights.map((h, i) => {
      const len = R + reach(h, 0.82), z = 0.7 + i * 0.7;
      const g = new THREE.Group(); scene.add(g);
      box(g, len, 0.1, 0.22, std(colours[i], { emissive: colours[i], glow: 0.8 }), BX + len / 2, 0.06, z);
      box(g, 0.14, 0.8, 0.22, std(colours[i], { emissive: colours[i], glow: 0.8 }), BX + len, 0.4, z);
      return g;
    });
    const at = (text: string, color: string, x: number, y: number) => { const l = label(text, { color }); l.position.set(x, y, 0); scene.add(l); return l; };
    const allSame = at('All the jets land equally far', '#bbf7d0', BX, 1.0);
    const top = at('Top hole: nearest', '#fde047', -7, 3), mid = at('Middle hole: farther', '#86efac', 0, 3), low = at('Bottom hole: farthest', '#f9a8d4', 6, 3);
    return (t) => {
      const one = t < 10;
      same.forEach((jet) => jet(one && t > 3.7, one && t <= 3.7, t));
      ring.visible = one && t > 5;
      down.forEach((jet) => jet(!one && t > 12.5, !one && t <= 12.5, t));
      bars.forEach((g, i) => { g.visible = t > 13.5 + i * 0.7; });
      allSame.visible = one && t > 5; top.visible = t > 13.5; mid.visible = t > 14.2; low.visible = t > 14.9;
    };
  },
};

// ── 4. Why a dam is broad at the bottom ─────────────────────────────────────────────────────────
const dam: SceneDef = {
  title: 'Why the base of a dam is broad',
  duration: 12,
  background: 0x16215e,
  backdrop: BACKDROPS.lab,
  vivid: true,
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
