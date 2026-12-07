import { THREE, V, std, label, swarm, arrow, studioLights, box, smooth, lerp, frac, hash } from './kit3d';
import type { SceneDef } from './engine';

// Air: it presses on everything, it moves from high to low pressure, fast air has low pressure, roofs in a storm.

const STEEL = 0x94a3b8, RED = 0xf87171, GOLD = 0xfbbf24, SKY = 0x7dd3fc, WOOD = 0x9a6b3f, GREEN = 0x4ade80, ORANGE = 0xfb923c;

// ── 5. A rubber sucker ──────────────────────────────────────────────────────────────────────────
const sucker: SceneDef = {
  title: 'Why a rubber sucker sticks',
  duration: 18,
  background: 0x0b1424,
  camera: { pos: [0, 3.6, 10.0], look: [0, 2.2, 0] },
  captions: [
    { from: 0, to: 3.5, text: 'Two identical suckers: one above a smooth surface, one above a rough surface. Air presses on everything.' },
    { from: 3.5, to: 8, text: 'Press them down. On the smooth surface the air inside is pushed out, so the pressure inside falls.' },
    { from: 8, to: 13, text: 'The outside air pressure is now much higher than inside, and it holds the sucker firmly. On the rough surface air leaks in through the gaps.' },
    { from: 13, to: 18, text: 'Pulling needs a big force on the smooth surface. The sucker on the rough surface comes off easily.' },
  ],
  build({ scene }) {
    studioLights(scene);
    box(scene, 12, 0.3, 4, std(0x334155, { rough: 0.9 }), 0, -0.15, 0);
    const smoothP = box(scene, 4, 0.5, 2.6, std(0xe2e8f0, { rough: 0.08, metal: 0.2 }), -3, 0.25, 0);
    const roughP = box(scene, 4, 0.5, 2.6, std(0x78716c, { rough: 1 }), 3, 0.25, 0);
    void smoothP;
    for (let i = 0; i < 40; i++) {
      const b = box(scene, 0.22, 0.12 + hash(i) * 0.12, 0.22, std(0x57534e, { rough: 1 }), 3 + (hash(i + 7) - 0.5) * 3.6, 0.55, (hash(i + 3) - 0.5) * 2.2);
      void b;
    }
    void roughP;
    const mkCup = (x: number) => {
      const g = new THREE.Group(); g.position.x = x; scene.add(g);
      const cup = new THREE.Mesh(new THREE.SphereGeometry(1.0, 36, 18, 0, Math.PI * 2, 0, Math.PI / 2), std(RED, { rough: 0.3, double: true }));
      g.add(cup);
      const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.14, 1.0, 16), std(0x1f2937));
      stem.position.y = 1.25; g.add(stem);
      const knob = new THREE.Mesh(new THREE.SphereGeometry(0.28, 16, 12), std(0x1f2937)); knob.position.y = 1.85; g.add(knob);
      return g;
    };
    const L = mkCup(-3), R = mkCup(3);
    const air = swarm(scene, 90, SKY, 0.045, { glow: 0.8 });   // the air around, drifting
    const inL = swarm(scene, 14, SKY, 0.05, { glow: 0.9 });    // the air inside the left cup, pushed out
    const inR = swarm(scene, 14, SKY, 0.05, { glow: 0.9 });
    const aL = [arrow(scene, 0x60a5fa, 0.07), arrow(scene, 0x60a5fa, 0.07), arrow(scene, 0x60a5fa, 0.07)];
    const aPull = arrow(scene, GOLD, 0.08), aPullR = arrow(scene, GOLD, 0.08);
    const l1 = label('Smooth surface'); l1.position.set(-3, 5.4, 0);
    const l2 = label('Rough surface'); l2.position.set(3, 5.4, 0);
    const lo = label('LOW pressure inside', { color: '#fecaca' }); lo.position.set(-3, 0.95, 1.4);
    const hi = label('HIGH outside pressure holds it', { color: '#bfdbfe' }); hi.position.set(-3, 4.7, 0);
    const lk = label('Air leaks in', { color: '#fde68a' }); lk.position.set(3, 0.95, 1.4);
    scene.add(l1, l2, lo, hi, lk);
    return (t) => {
      const press = smooth(t, 3.2, 5.0);
      const pull = smooth(t, 13.0, 16.0);
      const yTop = 1.5;
      L.position.y = lerp(yTop, 0.5, press) + pull * 0.35;    // the smooth one stays down (it only stretches a little)
      R.position.y = lerp(yTop, 0.55, press) + pull * 3.2;    // the rough one comes right off
      // outside air drifting everywhere
      for (let i = 0; i < 90; i++) {
        const x = -6 + 12 * hash(i) + Math.sin(t * 0.8 + i) * 0.3;
        const y = 0.9 + 4.5 * hash(i + 11) + Math.cos(t * 0.9 + i * 1.3) * 0.3;
        const z = -1.2 + 2.4 * hash(i + 23);
        air.set(i, x, y, z);
      }
      air.commit();
      // air inside the left cup leaves between 3.2 and 6.5; the right keeps leaking in
      for (let i = 0; i < 14; i++) {
        const a = hash(i + 40) * Math.PI * 2, r = 0.7 * Math.sqrt(hash(i + 50));
        const gone = smooth(t, 3.5 + hash(i) * 2.0, 5.0 + hash(i) * 2.2);
        const cx = -3 + Math.cos(a) * r, cz = Math.sin(a) * r;
        if (gone >= 1) inL.hide(i); else inL.set(i, cx + Math.cos(a) * gone * 2.5, L.position.y * 0.5 + 0.3 + gone * 0.2, cz + Math.sin(a) * gone * 2.5);
        const flow = frac(t * 0.6 + i / 14);
        if (t > 4.5 && t < 16) inR.set(i, 3 + Math.cos(a) * (1.9 - flow * 1.5), 0.45 + flow * 0.2, Math.sin(a) * (1.9 - flow * 1.5)); else inR.set(i, 3 + Math.cos(a) * r, R.position.y * 0.5 + 0.3, Math.sin(a) * r);
      }
      inL.commit(); inR.commit();
      const showArrows = t > 8 && t < 17;
      [-0.6, 0, 0.6].forEach((dx, k) => aL[k].set(V(-3 + dx, 4.0, 0), V(-3 + dx, 2.9 + L.position.y * 0.1, 0), showArrows));
      aPull.set(V(-3, 2.9 + pull * 0.4, 0), V(-3, 4.3 + pull * 0.4, 0), t > 13.5);
      aPullR.set(V(3, 2.9 + pull * 3.2, 0), V(3, 4.3 + pull * 3.2, 0), t > 13.5);
      lo.visible = t > 5 && t < 13; hi.visible = t > 8 && t < 13; lk.visible = t > 5.5 && t < 13;
    };
  },
};

// ── 6. Two balloons joined by a straw: air moves from high to low pressure ──────────────────────
const balloonStraw: SceneDef = {
  title: 'Air moves from high pressure to low pressure',
  duration: 14,
  background: 0x0b1424,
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
  duration: 12,
  background: 0x0b1424,
  camera: { pos: [3.5, 3.4, 8.0], look: [0, 1.6, 0] },
  captions: [
    { from: 0, to: 4, text: 'The atmosphere is a blanket of air around the Earth. Its tiny particles are always moving and hitting every surface.' },
    { from: 4, to: 8.5, text: 'The air presses on an object from above, below and from every side: this is atmospheric pressure.' },
    { from: 8.5, to: 12, text: 'We are not crushed because the pressure inside our body equals the pressure outside, so the pushes balance.' },
  ],
  build({ scene }) {
    studioLights(scene);
    box(scene, 9, 0.2, 5, std(0x334155, { rough: 0.9 }), 0, -0.1, 0);
    const cube = box(scene, 1.8, 1.8, 1.8, std(0xfbbf24, { rough: 0.4 }), 0, 1.0, 0);
    const air = swarm(scene, 150, SKY, 0.05, { glow: 0.8 });
    const dirs: [number, number, number][] = [[0, 1, 0], [0, -1, 0], [1, 0, 0], [-1, 0, 0], [0, 0, 1], [0, 0, -1]];
    const arrows = dirs.map(() => arrow(scene, 0x60a5fa, 0.06));
    const inside = arrow(scene, 0xf87171, 0.06), inside2 = arrow(scene, 0xf87171, 0.06);
    const l1 = label('Air pressure acts on every side', { color: '#bfdbfe' }); l1.position.set(0, 4.2, 0);
    const l2 = label('Outside pressure = inside pressure', { color: '#bbf7d0' }); l2.position.set(0, 4.2, 0);
    scene.add(l1, l2);
    return (t) => {
      for (let i = 0; i < 150; i++) {
        const sp = 0.6 + hash(i) * 0.9;
        const x = -4 + 8 * frac(hash(i + 1) + Math.sin(t * sp + i) * 0.05 + t * 0.03 * (hash(i + 5) - 0.5));
        const y = 0.1 + 3.8 * frac(hash(i + 2) + Math.sin(t * sp * 1.2 + i * 2) * 0.05);
        const z = -2.2 + 4.4 * frac(hash(i + 3) + Math.cos(t * sp + i) * 0.04);
        air.set(i, x, y, z);
      }
      air.commit();
      const show = t > 4 && t < 8.5;
      const d = 0.55 + Math.sin(t * 4) * 0.06;
      dirs.forEach((dv, k) => {
        const from = V(dv[0] * (1.0 + 1.4), 1.0 + dv[1] * (1.0 + 1.4), dv[2] * (1.0 + 1.4));
        const to = V(dv[0] * (1.0 + d * 0.2), 1.0 + dv[1] * (1.0 + d * 0.2), dv[2] * (1.0 + d * 0.2));
        arrows[k].set(from, to, show || t > 8.5);
      });
      inside.set(V(0.3, 1.0, 0.0), V(-0.8, 1.0, 0.0), t > 8.5);
      inside2.set(V(-0.3, 1.0, 0.0), V(0.8, 1.0, 0.0), t > 8.5);
      l1.visible = show; l2.visible = t > 8.5;
    };
  },
};

// ── 8. Fast air has low pressure: two hanging balloons ──────────────────────────────────────────
const fastAir: SceneDef = {
  title: 'Fast-moving air has low pressure',
  duration: 15,
  background: 0x0b1424,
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
const roofWind: SceneDef = {
  title: 'Why roofs are blown away in a storm',
  duration: 20,
  background: 0x0e1a33,
  camera: { pos: [0, 4.6, 12.0], look: [0, 2.0, 0] },
  captions: [
    { from: 0, to: 4, text: 'A strong storm wind blows fast over the roofs of two houses. The house on the left has its doors and windows closed.' },
    { from: 4, to: 9, text: 'Fast wind means LOW pressure above the roof. The pressure inside the closed house stays higher.' },
    { from: 9, to: 14, text: 'If the difference is large and the roof is weak, the roof is lifted and blown away.' },
    { from: 14, to: 20, text: 'In the house on the right the doors and windows are open. The wind passes through, the pressure difference is small, and the roof stays safe.' },
  ],
  build({ scene }) {
    studioLights(scene);
    box(scene, 16, 0.2, 6, std(0x3f6212, { rough: 0.95 }), 0, -0.1, 0);
    const house = (x: number, open: boolean) => {
      const g = new THREE.Group(); g.position.x = x; scene.add(g);
      box(g, 3.6, 2.6, 3.0, std(0xfde68a, { rough: 0.8 }), 0, 1.3, 0);
      const door = box(g, 0.9, 1.5, 0.06, std(open ? 0x1e293b : WOOD, { rough: 0.7 }), 0, 0.75, 1.53);
      void door;
      const w = [-1.1, 1.1];
      w.forEach((wx) => box(g, 0.8, 0.8, 0.06, std(open ? 0x1e293b : 0x7dd3fc, { rough: 0.2 }), wx, 1.6, 1.53));
      const roof = new THREE.Group(); roof.position.y = 2.6; g.add(roof);
      const sh = new THREE.Shape(); sh.moveTo(-2.1, 0); sh.lineTo(2.1, 0); sh.lineTo(0, 1.4); sh.closePath();
      const rm = new THREE.Mesh(new THREE.ExtrudeGeometry(sh, { depth: 3.4, bevelEnabled: false }), std(0xb91c1c, { rough: 0.6 }));
      rm.position.z = -1.7; roof.add(rm);
      return { g, roof };
    };
    const A = house(-4, false), B = house(4, true);
    const wind = swarm(scene, 90, 0xe0f2fe, 0.06, { glow: 0.9 });
    const lo = label('LOW pressure', { color: '#bfdbfe' }); lo.position.set(-4, 6.0, 0);
    const hi = label('Higher pressure', { color: '#fecaca' }); hi.position.set(-4, 1.3, 1.9);
    const up = arrow(scene, 0xf87171, 0.08);
    const safe = label('Roof is safe', { color: '#bbf7d0' }); safe.position.set(4, 6.0, 0);
    const thr = label('Wind passes through', { color: '#fde68a' }); thr.position.set(4, 1.3, 1.9);
    scene.add(lo, hi, safe, thr);
    return (t) => {
      const lift = smooth(t, 9, 11.5), away = smooth(t, 11.5, 15);
      A.roof.position.set(-lift * 0.2 + away * -1.2, 2.6 + lift * 1.4 + away * 2.0, 0 + away * -0.2);
      A.roof.position.x = away * 7.5 * 0.0 + away * 3.0 - 0 * 0; A.roof.position.x = 0 + away * 6.0;
      A.roof.rotation.set(away * -0.9, 0, away * -0.5);
      B.roof.position.y = 2.6 + Math.sin(t * 12) * 0.01 * smooth(t, 9, 11);
      // wind: flows from left to right above the roofs, and through the right-hand house
      for (let i = 0; i < 90; i++) {
        const f = frac(t * 0.28 + i / 90 + hash(i) * 0.05);
        const x = -8 + f * 16;
        let y = 4.9 + hash(i + 1) * 1.1;
        if (x > 1.8 && x < 6.1 && i % 3 === 0) y = 1.0 + hash(i + 2) * 0.9;     // the right-hand house lets some wind through
        wind.set(i, x, y, (hash(i + 5) - 0.5) * 2.4, 1);
      }
      wind.commit();
      up.set(V(-4, 2.0, 0), V(-4, 2.0 + 1.0 + lift * 0.4, 0), t > 4 && t < 12);
      lo.visible = t > 4 && t < 14.5; hi.visible = t > 4 && t < 14.5; safe.visible = t > 15; thr.visible = t > 14.5;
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
