import { THREE, V, std, label, swarm, arrow, studioLights, box, smooth, lerp, frac, hash, BACKDROPS } from './kit3d';
import type { SceneDef } from './engine';

// Air: it presses on everything, it moves from high to low pressure, fast air has low pressure, roofs in a storm.

const STEEL = 0x94a3b8, RED = 0xf87171, GOLD = 0xfbbf24, SKY = 0x7dd3fc, WOOD = 0x9a6b3f, GREEN = 0x4ade80, ORANGE = 0xfb923c;

// ── 5. A rubber sucker ──────────────────────────────────────────────────────────────────────────
const sucker: SceneDef = {
  title: 'Why a rubber sucker sticks',
  duration: 18,
  background: 0x16215e,
  backdrop: BACKDROPS.sky,
  vivid: true,
  camera: { pos: [0, 3.2, 8.4], look: [0, 1.8, 0] },
  captions: [
    { from: 0, to: 3.5, text: 'Two identical rubber suckers, one over a smooth surface and one over a rough surface. They are shown see-through, so the air inside can be seen.' },
    { from: 3.5, to: 8, text: 'Press them down: the air is squeezed out. The smooth surface seals the rim. On the rough surface air leaks back in through the gaps.' },
    { from: 8, to: 13, text: 'Smooth: little air is left inside, so the higher air pressure outside (blue) holds the sucker down. Rough: the pushes inside (red) and outside are equal again.' },
    { from: 13, to: 18, text: 'The sucker on the smooth surface holds even against a big pull. The one on the rough surface comes off with a small pull.' },
  ],
  build({ scene }) {
    studioLights(scene);
    box(scene, 12, 0.3, 4, std(0x334155, { rough: 0.9 }), 0, -0.15, 0);
    box(scene, 4, 0.5, 2.8, std(0xe2e8f0, { rough: 0.08, metal: 0.2 }), -3, 0.25, 0);
    box(scene, 4, 0.5, 2.8, std(0x78716c, { rough: 1 }), 3, 0.25, 0);
    for (let i = 0; i < 46; i++) box(scene, 0.24, 0.14 + hash(i) * 0.16, 0.24, std(0x57534e, { rough: 1 }), 3 + (hash(i + 7) - 0.5) * 3.7, 0.55, (hash(i + 3) - 0.5) * 2.5);
    const mkCup = (x: number) => {
      const g = new THREE.Group(); g.position.x = x; scene.add(g);
      const cup = new THREE.Mesh(new THREE.SphereGeometry(1.25, 36, 18, 0, Math.PI * 2, 0, Math.PI / 2), std(RED, { rough: 0.3, double: true, opacity: 0.42 }));
      g.add(cup);
      const lip = new THREE.Mesh(new THREE.TorusGeometry(1.25, 0.07, 10, 48), std(RED, { rough: 0.3 })); lip.rotation.x = Math.PI / 2; g.add(lip);
      const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.14, 0.8, 16), std(0x64748b)); g.add(stem);
      const knob = new THREE.Mesh(new THREE.SphereGeometry(0.28, 16, 12), std(0x64748b)); g.add(knob);
      /** tall = 1 is the resting shape, smaller is squashed */
      const shape = (y: number, tall: number) => {
        g.position.y = y; cup.scale.y = tall;
        stem.position.y = 1.25 * tall + 0.4; knob.position.y = 1.25 * tall + 0.85;
      };
      return { shape };
    };
    const L = mkCup(-3), R = mkCup(3);
    const air = swarm(scene, 80, SKY, 0.045, { glow: 0.8 });
    const N = 22;
    const inL = swarm(scene, N, 0xe0f2fe, 0.075, { glow: 1.0 }), inR = swarm(scene, N, 0xe0f2fe, 0.075, { glow: 1.0 });
    const outL = [-0.65, 0, 0.65].map(() => arrow(scene, 0x60a5fa, 0.08)), outR = [-0.65, 0, 0.65].map(() => arrow(scene, 0x60a5fa, 0.08));
    const pushL = arrow(scene, RED, 0.04), pushR = [-0.55, 0, 0.55].map(() => arrow(scene, RED, 0.08));
    const pullL = arrow(scene, GOLD, 0.14), pullR = arrow(scene, GOLD, 0.06);
    const at = (text: string, color: string, x: number, y: number, z = 0) => { const l = label(text, { color }); l.position.set(x, y, z); scene.add(l); return l; };
    at('Smooth surface', '#f8fafc', -3, 5.2); at('Rough surface', '#f8fafc', 3, 5.2);
    const lo = at('Little air inside: LOW pressure', '#fecaca', -3, 1.0, 1.5);
    const eq = at('Air is back inside: equal pushes', '#fde68a', 3, 1.0, 1.5);
    const big = at('Big pull, still stuck', '#fde68a', -3, 4.8), small = at('Small pull, comes off', '#fde68a', 3, 4.8);
    return (t) => {
      const down = smooth(t, 2.4, 3.6), squash = smooth(t, 3.6, 4.8);
      const backL = smooth(t, 4.8, 5.8), backR = smooth(t, 5.2, 8.0);
      const pull = smooth(t, 13.4, 15.6);
      const yL = lerp(1.3, 0.55, down), tallL = 1 - 0.62 * squash + 0.14 * backL + 0.28 * pull;
      const yR = lerp(1.3, 0.66, down) + pull * 2.0, tallR = 1 - 0.62 * squash + 0.62 * backR;
      L.shape(yL, tallL); R.shape(yR, tallR);
      for (let i = 0; i < 80; i++) {
        const side = i % 2 ? 1 : -1;
        const x = side * (4.5 + hash(i) * 1.9) + Math.sin(t * 0.8 + i) * 0.25 - (i % 5 === 0 ? side * 3.4 : 0);
        const y = (i % 5 === 0 ? 3.2 : 0.9) + 2.0 * hash(i + 11) + Math.cos(t * 0.9 + i * 1.3) * 0.25;
        air.set(i, x, y, -1.2 + 2.4 * hash(i + 23));
      }
      air.commit();
      for (let i = 0; i < N; i++) {
        const a = hash(i + 40) * Math.PI * 2, r = 0.95 * Math.sqrt(hash(i + 50)), h = 0.15 + hash(i + 60) * 0.75 * Math.sqrt(1 - Math.min(r / 1.2, 1) ** 2);
        const jit = Math.sin(t * 3 + i) * 0.04;
        // squeezed out under the rim, sideways
        const leave = smooth(t, 3.6 + hash(i) * 0.7, 4.4 + hash(i) * 0.7);
        const flyX = Math.cos(a) * (r + leave * 1.5), flyZ = Math.sin(a) * (r + leave * 1.5);
        if (i < 3) inL.set(i, -3 + Math.cos(a) * r + jit, yL + h * 1.25 * tallL, Math.sin(a) * r);
        else if (leave < 1) inL.set(i, -3 + flyX, yL + h * 1.25 * tallL * (1 - leave) + 0.08, flyZ);
        else inL.hide(i);
        // the rough one: the same air goes out, then comes back in through the gaps
        const comeBack = smooth(t, 5.0 + hash(i + 5) * 2.2, 6.0 + hash(i + 5) * 2.2);
        const out = leave * (1 - comeBack);
        inR.set(i, 3 + Math.cos(a) * (r + out * 1.5) + jit, yR + h * 1.25 * tallR * (1 - out) + 0.06, Math.sin(a) * (r + out * 1.5));
      }
      inL.commit(); inR.commit();
      const showForces = t > 8 && t < 18;
      [-0.65, 0, 0.65].forEach((dx, k) => {
        const topL = yL + 1.25 * tallL * Math.sqrt(1 - (dx / 1.25) ** 2) + 0.1;
        outL[k].set(V(-3 + dx * 1.35, topL + 1.25, 0.9), V(-3 + dx * 1.35, topL, 0.9), showForces);
        const topR = yR + 1.25 * tallR + 0.1;
        outR[k].set(V(3 + dx * 1.35, topR + 0.75, 0.9), V(3 + dx * 1.35, topR, 0.9), showForces && t < 13);
      });
      pushL.set(V(-3, yL + 0.1, 0.9), V(-3, yL + 0.4, 0.9), showForces);
      [-0.55, 0, 0.55].forEach((dx, k) => pushR[k].set(V(3 + dx, yR + 0.1, 0.9), V(3 + dx, yR + 0.85, 0.9), showForces && t < 13));
      const knobL = yL + 1.25 * tallL + 1.15, knobR = yR + 1.25 * tallR + 1.15;
      pullL.set(V(-3, knobL, 0), V(-3, knobL + 1.7, 0), t > 13.2);
      pullR.set(V(3, knobR, 0), V(3, knobR + 0.7, 0), t > 13.2);
      lo.visible = t > 5.5 && t < 13; eq.visible = t > 7.5 && t < 13; big.visible = small.visible = t > 14;
    };
  },
};

// ── 6. Two balloons joined by a straw: air moves from high to low pressure ──────────────────────
const balloonStraw: SceneDef = {
  title: 'Air moves from high pressure to low pressure',
  duration: 14,
  background: 0x16215e,
  backdrop: BACKDROPS.sky,
  vivid: true,
  camera: { pos: [0, 2.2, 9.0], look: [0, 1.6, 0] },
  captions: [
    { from: 0, to: 3.5, text: 'A big inflated balloon (high pressure) is joined to an empty balloon (low pressure) by a straw.' },
    { from: 3.5, to: 10, text: 'Let go: the air flows from the high pressure balloon to the low pressure balloon.' },
    { from: 10, to: 14, text: 'The flow stops when the pressure in both balloons becomes equal. Both are almost the same size.' },
  ],
  build({ scene }) {
    studioLights(scene);
    box(scene, 12, 0.2, 3.4, std(0x334155, { rough: 0.9 }), 0, -0.1, 0);
    const bal = (color: number) => new THREE.Mesh(new THREE.SphereGeometry(1, 40, 24), std(color, { rough: 0.15, opacity: 0.38 }));
    const A = bal(0xf472b6), B = bal(0x60a5fa);
    A.position.set(-3, 1.6, 0); B.position.set(3, 1.6, 0);
    scene.add(A, B);
    const straw = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.1, 6, 12), std(0xfde68a, { rough: 0.3 }));
    straw.rotation.z = Math.PI / 2; straw.position.y = 1.6; scene.add(straw);
    const NG = 80, NM = 21;            // 59 particles start in the big balloon (21 of them will cross), 21 start in the small one
    const gas = swarm(scene, NG, 0xe0f2fe, 0.06, { glow: 0.9 });
    const la = label('HIGH pressure', { color: '#fecaca' }), lb = label('LOW pressure', { color: '#bfdbfe' }), le = label('Pressure equal: flow stops', { color: '#bbf7d0' });
    la.position.set(-3, 3.7, 0); lb.position.set(3, 3.7, 0); le.position.set(0, 4.0, 0);
    scene.add(la, lb, le);
    const arr = arrow(scene, GOLD, 0.07);
    const release = (i: number) => 3.5 + (i / NM) * 6.3;      // when particle i enters the straw
    return (t) => {
      let crossed = 0;
      for (let i = 0; i < NM; i++) if (t > release(i) + 1.2) crossed++;
      const kk = crossed / NM;
      const rA = lerp(1.55, 1.05, kk), rB = lerp(0.55, 1.1, kk);
      A.scale.setScalar(rA); B.scale.setScalar(rB);
      A.position.x = -2.6 - rA * 0.4; B.position.x = 2.6 + rB * 0.4;
      A.position.y = B.position.y = 1.6 + Math.max(rA, rB) * 0.1;
      straw.position.y = A.position.y;
      straw.scale.y = (B.position.x - rB * 0.9 - (A.position.x + rA * 0.9)) / 6;
      straw.position.x = (B.position.x - rB * 0.9 + A.position.x + rA * 0.9) / 2;
      const flowing = t > 3.5 && t < 10.5;
      for (let i = 0; i < NG; i++) {
        const homeA = i < 59, mover = i < NM;
        const ang = hash(i) * 6.28, ang2 = hash(i + 31) * 6.28, rad = Math.cbrt(hash(i + 3)) * 0.72;
        const jit = (o: number) => Math.sin(t * (1.5 + hash(i + o)) + i * 3) * 0.06;
        const inBall = (cx: number, r: number) => V(cx + Math.cos(ang) * Math.sin(ang2) * rad * r + jit(1), A.position.y + Math.cos(ang2) * rad * r + jit(2), Math.sin(ang) * Math.sin(ang2) * rad * r * 0.8 + jit(3));
        let pos: THREE.Vector3;
        if (mover && t >= release(i) && t < release(i) + 1.2) {
          const f = (t - release(i)) / 1.2;
          pos = V(lerp(A.position.x + rA * 0.5, B.position.x - rB * 0.5, f), A.position.y, 0);
        } else if (mover && t >= release(i) + 1.2) pos = inBall(B.position.x, rB);
        else pos = homeA ? inBall(A.position.x, rA) : inBall(B.position.x, rB);
        gas.set(i, pos.x, pos.y, pos.z, mover && t >= release(i) && t < release(i) + 1.2 ? 1.25 : 1);
      }
      gas.commit();
      la.visible = t < 10.5; lb.visible = t < 10.5; le.visible = t >= 10.5;
      arr.set(V(-1.2, 3.2, 0), V(1.2, 3.2, 0), flowing);
    };
  },
};

// ── 7. Air presses on everything, in every direction ────────────────────────────────────────────
const airAllDirections: SceneDef = {
  title: 'Air presses in all directions',
  duration: 14,
  background: 0x16215e,
  backdrop: BACKDROPS.sky,
  vivid: true,
  camera: { pos: [4.2, 4.6, 8.2], look: [0, 2.5, 0] },
  captions: [
    { from: 0, to: 4, text: 'A box is held in the air. The tiny particles of air around it are always moving, and they keep hitting every one of its faces.' },
    { from: 4, to: 8.5, text: 'So the air pushes on it from above, from below and from every side: this is atmospheric pressure.' },
    { from: 8.5, to: 14, text: 'Why are we not crushed? The air and liquids inside our body push outward (red) just as hard as the air outside pushes inward (blue), so the pushes balance.' },
  ],
  build({ scene }) {
    studioLights(scene);
    const C = V(0, 2.6, 0);
    const cube = box(scene, 1.7, 1.7, 1.7, std(0xfbbf24, { rough: 0.4 }), C.x, C.y, C.z);
    const dirs: [number, number, number][] = [[0, 1, 0], [0, -1, 0], [1, 0, 0], [-1, 0, 0], [0, 0, 1], [0, 0, -1]];
    const hits = swarm(scene, 168, SKY, 0.065, { glow: 0.9 });
    const arrows = dirs.map(() => arrow(scene, 0x60a5fa, 0.1));
    // a simple see-through person for the last step
    const person = new THREE.Group(); scene.add(person);
    const skin = std(0xfbbf24, { rough: 0.5, opacity: 0.35, double: true });
    const head = new THREE.Mesh(new THREE.SphereGeometry(0.55, 28, 20), skin); head.position.set(0, 4.15, 0); person.add(head);
    const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.85, 0.75, 2.1, 32), skin); trunk.position.set(0, 2.5, 0); person.add(trunk);
    [-0.38, 0.38].forEach((x) => { const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.24, 1.5, 20), skin); leg.position.set(x, 0.7, 0); person.add(leg); });
    const levels = [3.2, 2.5, 1.8];
    const pushIn: ReturnType<typeof arrow>[] = [], pushOut: ReturnType<typeof arrow>[] = [];
    for (let i = 0; i < 6; i++) { pushIn.push(arrow(scene, 0x60a5fa, 0.09)); pushOut.push(arrow(scene, RED, 0.09)); }
    const at = (text: string, color: string, x: number, y: number, z = 0) => { const l = label(text, { color }); l.position.set(x, y, z); scene.add(l); return l; };
    const l0 = at('Air particles hit every face', '#bae6fd', 0, 5);
    const l1 = at('Air pushes from all six sides', '#bfdbfe', 0, 5);
    const lin = at('Blue: air outside pushes in', '#bfdbfe', -4, 4), lout = at('Red: body pushes out', '#fecaca', 4, 4);
    return (t) => {
      const body = t >= 8.5;
      cube.visible = !body; person.visible = body;
      for (let i = 0; i < 168; i++) {
        const n = dirs[i % 6];
        // distance from the surface: comes in, strikes, bounces away
        const d = Math.abs(frac(t * (0.45 + hash(i) * 0.4) + hash(i + 9)) * 2 - 1) * 1.9;
        const u = (hash(i + 1) - 0.5) * 1.6, v = (hash(i + 2) - 0.5) * 1.6;
        if (!body) {
          const out = 0.92 + d;
          hits.set(i, C.x + (n[0] ? n[0] * out : u), C.y + (n[1] ? n[1] * out : n[0] ? u : v), C.z + (n[2] ? n[2] * out : v));
        } else {
          const a = hash(i + 3) * 6.28, r = 0.95 + d * 1.2;
          hits.set(i, Math.cos(a) * r, 0.4 + hash(i + 4) * 4.2, Math.sin(a) * r, 0.8);
        }
      }
      hits.commit();
      const beat = Math.sin(t * 4) * 0.05;
      dirs.forEach((n, k) => {
        const from = V(C.x + n[0] * 2.6, C.y + n[1] * 2.5, C.z + n[2] * 2.6);
        const to = V(C.x + n[0] * (0.92 + beat), C.y + n[1] * (0.92 + beat), C.z + n[2] * (0.92 + beat));
        arrows[k].set(from, to, !body && t > 4);
      });
      for (let i = 0; i < 6; i++) {
        const side = i < 3 ? -1 : 1, y = levels[i % 3];
        pushIn[i].set(V(side * 2.05, y, 0.9), V(side * 0.9, y, 0.9), body);
        pushOut[i].set(V(side * 0.06, y - 0.22, 0.9), V(side * 0.82, y - 0.22, 0.9), body && t > 10);
      }
      l0.visible = t < 4; l1.visible = t >= 4 && !body; lin.visible = body; lout.visible = t > 10;
    };
  },
};

// ── 8. Fast air has low pressure: two hanging balloons ──────────────────────────────────────────
const fastAir: SceneDef = {
  title: 'Fast-moving air has low pressure',
  duration: 15,
  background: 0x16215e,
  backdrop: BACKDROPS.sky,
  vivid: true,
  camera: { pos: [0, 2.9, 9.0], look: [0, 2.2, 0] },
  captions: [
    { from: 0, to: 3.5, text: 'Two inflated balloons hang from a stick, a little apart. The air around them is still.' },
    { from: 3.5, to: 9, text: 'Blow air into the gap between them. The fast air in the gap has LOW pressure.' },
    { from: 9, to: 15, text: 'The higher pressure of the still air outside pushes the balloons together. Blowing harder brings them closer faster.' },
  ],
  build({ scene }) {
    studioLights(scene);
    box(scene, 10, 0.2, 4, std(0x334155, { rough: 0.9 }), 0, -0.1, 0);
    box(scene, 0.14, 5.2, 0.14, std(STEEL, { metal: 0.6 }), -3.4, 2.6, 0);
    box(scene, 0.14, 5.2, 0.14, std(STEEL, { metal: 0.6 }), 3.4, 2.6, 0);
    box(scene, 6.9, 0.14, 0.14, std(STEEL, { metal: 0.6 }), 0, 5.1, 0);
    const mk = (color: number, px: number) => { const g = new THREE.Group(); scene.add(g); g.position.set(px, 5.1, 0);
      const s = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 2.4, 6), std(0xe2e8f0)); s.position.y = -1.2; g.add(s);
      const b = new THREE.Mesh(new THREE.SphereGeometry(0.95, 36, 22), std(color, { rough: 0.2 })); b.position.y = -3.3; g.add(b); return g; };
    const L = mk(0xf472b6, -1.7), R = mk(0x60a5fa, 1.7);
    const stream = swarm(scene, 70, 0xe0f2fe, 0.07, { glow: 1.0 });
    const pipe = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.12, 1.2, 14), std(0xfde68a, { rough: 0.3 })); pipe.position.y = 0.3; scene.add(pipe);
    const lo = label('FAST air: LOW pressure', { color: '#fecaca' }); lo.position.set(0, 4.6, 0.6);
    const hi = label('Still air: HIGH pressure', { color: '#bfdbfe' }); hi.position.set(-6, 6.0, 0);
    const aL = arrow(scene, 0x60a5fa, 0.08), aR = arrow(scene, 0x60a5fa, 0.08);
    scene.add(lo, hi);
    return (t) => {
      const blow = smooth(t, 3.5, 4.5);
      const harder = smooth(t, 9.5, 11);
      const dist = lerp(3.4, 2.5, smooth(t, 5, 8)) - harder * 0.35 - smooth(t, 12, 14) * 0.15;   // distance between the balloon centres
      const th = Math.asin(Math.min((3.4 - dist) / 2 / 3.3, 0.9));
      L.rotation.z = th; R.rotation.z = -th;                // each balloon swings towards the other
      const cl = -dist / 2, cr = dist / 2;                  // where the balloons now hang
      for (let i = 0; i < 70; i++) {
        const f = frac(t * (0.9 + harder * 0.7) + i / 70);
        if (blow < 0.5) { stream.hide(i); continue; }
        stream.set(i, (hash(i) - 0.5) * Math.max(dist - 1.6, 0.3), 0.7 + f * 4.0, (hash(i + 4) - 0.5) * 0.5, 0.8 + f * 0.5);
      }
      stream.commit();
      aL.set(V(cl - 2.6, 1.8, 0), V(cl - 1.15, 1.8, 0), t > 5);
      aR.set(V(cr + 2.6, 1.8, 0), V(cr + 1.15, 1.8, 0), t > 5);
      lo.visible = blow > 0.5; hi.visible = t > 5; pipe.visible = blow > 0.5;
    };
  },
};

// ── 9. A roof in a storm ────────────────────────────────────────────────────────────────────────
// Both houses are cut open at the front, so that the air inside them can be seen.
const roofWind: SceneDef = {
  title: 'Why roofs are blown away in a storm',
  duration: 20,
  background: 0x16215e,
  backdrop: BACKDROPS.sky,
  vivid: true,
  camera: { pos: [0, 4.0, 12.2], look: [0, 2.5, 0] },
  captions: [
    { from: 0, to: 4, text: 'A storm wind blows fast over two houses (cut open so you can see inside). The left house is shut; the right house has its doors and windows open.' },
    { from: 4, to: 9, text: 'Fast wind means LOW pressure above the roof (short blue arrow). The still air shut inside has higher pressure and pushes up harder (long red arrows).' },
    { from: 9, to: 14, text: 'If the difference is large and the roof is weak, the roof is lifted and blown away.' },
    { from: 14, to: 20, text: 'In the open house the wind rushes through inside too. The pushes from above and below are nearly equal, so the roof stays safe.' },
  ],
  build({ scene }) {
    studioLights(scene);
    box(scene, 17, 0.2, 6, std(0x3f6212, { rough: 0.95 }), 0, -0.1, 0);
    const wallM = std(0xfde68a, { rough: 0.8 }), inner = std(0xa8874a, { rough: 0.9 });
    const house = (x: number, open: boolean) => {
      const g = new THREE.Group(); g.position.x = x; scene.add(g);
      box(g, 3.8, 2.7, 0.16, inner, 0, 1.35, -1.45);                       // back wall
      [-1.82, 1.82].forEach((wx) => {
        if (!open) box(g, 0.18, 2.7, 3.0, wallM, wx, 1.35, 0);
        else { box(g, 0.18, 0.5, 3.0, wallM, wx, 2.45, 0); box(g, 0.18, 0.3, 3.0, wallM, wx, 0.15, 0); }
      });
      const roof = new THREE.Group(); roof.position.y = 2.7; g.add(roof);
      const sh = new THREE.Shape(); sh.moveTo(-2.15, 0); sh.lineTo(2.15, 0); sh.lineTo(0, 1.3); sh.closePath();
      const rm = new THREE.Mesh(new THREE.ExtrudeGeometry(sh, { depth: 3.4, bevelEnabled: false }), std(0xb91c1c, { rough: 0.6 }));
      rm.position.z = -1.7; roof.add(rm);
      return { roof };
    };
    const A = house(-4, false); const B = house(4, true);
    const wind = swarm(scene, 110, 0xe0f2fe, 0.065, { glow: 0.9 });
    const still = swarm(scene, 40, RED, 0.07, { glow: 0.9 });
    const through = swarm(scene, 60, 0xe0f2fe, 0.065, { glow: 0.9 });
    const upA = [-1.0, 0, 1.0].map(() => arrow(scene, RED, 0.1)), upB = [-1.0, 0, 1.0].map(() => arrow(scene, RED, 0.08));
    const dnA = arrow(scene, 0x60a5fa, 0.1), dnB = arrow(scene, 0x60a5fa, 0.08);
    const at = (text: string, color: string, x: number, y: number, z = 0) => { const l = label(text, { color }); l.position.set(x, y, z); scene.add(l); return l; };
    const shut = at('Doors and windows shut', '#f8fafc', -4, 0.4), opened = at('Doors and windows open', '#f8fafc', 4, 0.4);
    const lo = at('LOW pressure above', '#bfdbfe', -4, 6), hi = at('HIGHER pressure inside', '#fecaca', -4, 1.3);
    const off = at('Roof is blown off', '#fecaca', 0, 5);
    const thr = at('Wind passes through', '#fde68a', 4, 1.3), safe = at('Roof is safe', '#bbf7d0', 4, 6);
    return (t) => {
      const up = smooth(t, 9, 10.8), over = smooth(t, 10.6, 13.6);
      // the roof is pushed up, tumbles over and lands between the two houses
      A.roof.position.set(over * 4.0, 2.7 + up * 1.9 * (1 - over) - over * 2.2 + Math.sin(over * Math.PI) * 1.9, over * 0.6);
      A.roof.rotation.z = -up * 0.25 - over * 2.9;
      B.roof.position.y = 2.7 + Math.sin(t * 14) * 0.012;
      for (let i = 0; i < 110; i++) {
        const f = frac(t * 0.42 + i / 110 + hash(i) * 0.04);
        const x = -8.5 + f * 17;
        const nearRoof = Math.max(0, 1 - Math.abs(Math.abs(x) - 4) / 2.4);
        wind.set(i, x, 4.35 + hash(i + 1) * 1.0 + nearRoof * 0.35, (hash(i + 5) - 0.5) * 2.4);
      }
      wind.commit();
      for (let i = 0; i < 40; i++) {
        const x = -4 + (hash(i + 20) - 0.5) * 3.2, y = 0.3 + hash(i + 21) * 2.2 + (t > 11 ? smooth(t, 11, 14) * hash(i) * 1.5 : 0);
        still.set(i, x + Math.sin(t * 2 + i) * 0.07, y + Math.cos(t * 2.3 + i) * 0.07, (hash(i + 22) - 0.5) * 2.2);
      }
      still.commit();
      for (let i = 0; i < 60; i++) {
        const f = frac(t * 0.55 + i / 60);
        through.set(i, 0.9 + f * 6.4, 0.55 + hash(i + 30) * 1.55, (hash(i + 31) - 0.5) * 1.8);
      }
      through.commit();
      [-1.0, 0, 1.0].forEach((dx, k) => {
        upA[k].set(V(-4 + dx, 1.1, 1.2), V(-4 + dx, 2.6, 1.2), t > 4.5 && t < 10);
        upB[k].set(V(4 + dx, 1.9, 1.2), V(4 + dx, 2.6, 1.2), t > 15);
      });
      dnA.set(V(-5.7, 4.55, 1.6), V(-5.7, 3.85, 1.6), t > 4.5 && t < 10);
      dnB.set(V(5.7, 4.55, 1.6), V(5.7, 3.85, 1.6), t > 15);
      shut.visible = opened.visible = t < 4;
      lo.visible = hi.visible = t > 4.5 && t < 11; off.visible = t >= 11 && t < 15; thr.visible = t > 14; safe.visible = t > 15;
    };
  },
};

export const SCENES_B: Record<string, SceneDef> = {
  'sucker': sucker,
  'balloon-straw': balloonStraw,
  'air-all-directions': airAllDirections,
  'fast-air': fastAir,
  'roof-wind': roofWind,
};
void GREEN; void ORANGE; void RED;
