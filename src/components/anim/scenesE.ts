import { THREE, V, std, label, arrow, box, swarm, smooth, lerp, clamp, frac, hash, earthBall, moonBall, sunBall, stars } from './kit3d';
import type { SceneDef } from './engine';

// Our Home: Earth, a Unique Life Sustaining Planet (Class VIII Science): the three ideas that are hard to picture are animated,
// in bright colours: the greenhouse effect, why the Earth keeps its atmosphere, and how the magnetic field shields the Earth.

const SPACE: [number, number, number] = [0x1d2f9c, 0x5a1f9e, 0x10206b];
const GOLD = 0xffc83d, ORANGE = 0xf97316, CYAN = 0x22d3ee, VIOLET = 0xa855f7, LIME = 0x84cc16, RED = 0xef4444;

// ── 1. The greenhouse effect ───────────────────────────────────────────────────────────────────
const greenhouse: SceneDef = {
  title: 'The greenhouse effect',
  duration: 30,
  background: 0x2f6fce,
  backdrop: [0x172a7a, 0x3d7fe0, 0xa9d8ff],
  camera: { pos: [0, 4.0, 12.2], look: [0, 3.5, 0] },
  captions: [
    { from: 0, to: 5, text: 'Sunlight (yellow) passes through the air and warms the ground in both pictures. On the left the air has greenhouse gases, on the right it has none.' },
    { from: 5, to: 12, text: 'The warm ground gives out heat (orange dots) which rises.' },
    { from: 12, to: 21, text: 'On the left, greenhouse gases such as carbon dioxide absorb part of this heat and send some of it back to the ground. On the right all the heat escapes into space.' },
    { from: 21, to: 30, text: 'So the ground stays warmer on the left. A mild greenhouse effect keeps the Earth just warm enough for liquid water. Without it the Earth would lose its heat to space and become too cold.' },
  ],
  build({ scene }) {
    scene.add(new THREE.HemisphereLight(0xdff1ff, 0x4b7a2a, 1.1));
    const sunL = new THREE.DirectionalLight(0xfff0cf, 1.5); sunL.position.set(0, 12, 8); scene.add(sunL);
    stars(scene, 120, 40);
    const sun = sunBall(scene, 0.85); sun.position.set(0, 7.6, -2);
    const panels = [-4.6, 4.6];
    const W = 7.6, G = 2.4;                    // panel width, height of the air above the ground
    const SOL_N = 12, HEAT_N = 12;
    const mats: { sol: ReturnType<typeof swarm>; heat: ReturnType<typeof swarm>; fill: THREE.Mesh; target: number; gas: boolean; cx: number }[] = [];
    panels.forEach((cx, p) => {
      const gas = p === 0;
      box(scene, W, 0.5, 2.4, std(0x7bbf45, { rough: 1 }), cx, 0.0, 0);
      box(scene, W, 0.16, 2.4, std(0x8b5a2b, { rough: 1 }), cx, -0.32, 0);
      const air = new THREE.Mesh(new THREE.BoxGeometry(W, G, 2.4), new THREE.MeshBasicMaterial({ color: 0xbfe6ff, transparent: true, opacity: 0.16, depthWrite: false }));
      air.position.set(cx, 0.25 + G / 2, 0); scene.add(air);
      if (gas) {
        for (let k = 0; k < 7; k++) {
          const m = new THREE.Group();
          const c = new THREE.Mesh(new THREE.SphereGeometry(0.3, 14, 10), std(0x475569, { rough: 0.5 })); m.add(c);
          [-1, 1].forEach((s) => { const o = new THREE.Mesh(new THREE.SphereGeometry(0.27, 14, 10), std(RED, { emissive: RED, glow: 0.4 })); o.position.x = s * 0.45; m.add(o); });
          m.position.set(cx - W / 2 + 0.7 + k * (W - 1.4) / 6, 2.3 + (k % 2) * 0.28, 0.4);
          m.userData.k = k; scene.add(m);
        }
      }
      // a thermometer for the warmth of the ground
      box(scene, 0.5, 3.6, 0.2, std(0xe2e8f0, { rough: 0.6 }), cx + W / 2 + 0.55 - 0.1, 1.9, 0.9);
      const fill = new THREE.Mesh(new THREE.BoxGeometry(0.34, 1, 0.22), std(RED, { emissive: RED, glow: 0.5 }));
      fill.geometry.translate(0, 0.5, 0); fill.position.set(cx + W / 2 + 0.45, 0.2, 0.9); scene.add(fill);
      mats.push({ sol: swarm(scene, SOL_N, GOLD, 0.15, { glow: 0.9 }), heat: swarm(scene, HEAT_N, ORANGE, 0.14, { glow: 0.9 }), fill, target: gas ? 3.0 : 1.5, gas, cx });
    });
    const lSun = label('Sun', { color: '#fde047' }); lSun.position.set(0, 7.6, 0);
    const lL = label('With greenhouse gases', { color: '#bbf7d0' }); lL.position.set(-4.6, 0.6, 1.4);
    const lR = label('Without greenhouse gases', { color: '#fecaca' }); lR.position.set(4.6, 0.6, 1.4);
    const lG = label('Greenhouse gas (carbon dioxide)', { color: '#fecdd3' }); lG.position.set(-4.6, 2.7, 0.4);
    const lT = label('Warmth of the ground', { color: '#fed7aa' }); lT.position.set(-0.6, 3.9, 0.9);
    scene.add(lSun, lL, lR, lG, lT);
    scene.children.forEach(() => {});

    const gases: THREE.Object3D[] = []; scene.traverse((o) => { if (o.userData && o.userData.k !== undefined) gases.push(o); });
    return (t) => {
      gases.forEach((g) => { g.position.y = 2.3 + (g.userData.k % 2) * 0.28 + Math.sin(t * 1.6 + g.userData.k) * 0.06; });
      mats.forEach((m, p) => {
        // sunlight: from the Sun down to a point on the ground
        for (let i = 0; i < SOL_N; i++) {
          const u = frac(t * 0.32 + i / SOL_N);
          const gx = m.cx - W / 2 + 0.6 + hash(i + p * 40) * (W - 1.2);
          m.sol.set(i, lerp(0, gx, u), lerp(7.4, 0.5, u), 0.2 + hash(i + 3) * 0.6);
        }
        m.sol.commit();
        // heat from the ground: from 5 s on
        for (let i = 0; i < HEAT_N; i++) {
          if (t < 5) { m.heat.hide(i); continue; }
          const u = frac((t - 5) / 4.6 + i / HEAT_N);
          const gx = m.cx - W / 2 + 0.7 + hash(i + 11 + p * 60) * (W - 1.4);
          const k = i % 3, yTop = 7.2, yGas = 2.45;
          let x = gx, y = 0.55;
          if (!m.gas || k === 0) { y = lerp(0.55, yTop, u); }
          else {
            const slot = Math.round(((gx - (m.cx - W / 2 + 0.7)) / (W - 1.4)) * 6);
            const mx = m.cx - W / 2 + 0.7 + slot * (W - 1.4) / 6; x = lerp(gx, mx, smooth(u, 0.2, 0.45));
            if (u < 0.45) y = lerp(0.55, yGas, u / 0.45);
            else if (u < 0.6) { y = yGas; }
            else if (k === 1) { y = lerp(yGas, 0.55, (u - 0.6) / 0.4); x = lerp(mx, gx + 0.3, (u - 0.6) / 0.4); }
            else { y = lerp(yGas, yTop, (u - 0.6) / 0.4); }
          }
          const pulse = m.gas && k !== 0 && u > 0.45 && u < 0.6 ? 1.9 : 1;
          m.heat.set(i, x, y, 0.5, pulse);
        }
        m.heat.commit();
        const level = m.target * smooth(t, 5, 22) + 0.15;
        m.fill.scale.y = level;
        (m.fill.material as THREE.MeshStandardMaterial).color.setHSL(lerp(0.08, 0.0, clamp(level / 3.2)), 0.9, 0.5);
      });
      lG.visible = t > 10;
    };
  },
};

// ── 2. Why the Earth keeps its air ───────────────────────────────────────────────────────────────
const atmosphereGravity: SceneDef = {
  title: 'Why the Earth keeps its air',
  duration: 26,
  background: 0x10206b,
  backdrop: SPACE,
  camera: { pos: [0, 1.2, 13.5], look: [0, 0.2, 0] },
  captions: [
    { from: 0, to: 6, text: 'Gas particles of the air move freely and fast in all directions. Gravity (arrows) pulls them towards the planet. On the left is a much smaller planet of the same density, on the right the Earth.' },
    { from: 6, to: 15, text: 'The smaller planet has weaker gravity (short arrows). It cannot hold its gas particles and they escape into space one after another.' },
    { from: 15, to: 26, text: 'The Earth has just the right size. Its gravity (long arrows) holds on to its gases, so it keeps its atmosphere. On Mars the air is about 100 times thinner than on the Earth and Mercury has none.' },
  ],
  build({ scene }) {
    scene.add(new THREE.HemisphereLight(0x9db4ff, 0x3b1a6b, 0.4));
    const sunL = new THREE.DirectionalLight(0xfff0cf, 2.4); sunL.position.set(-8, 6, 8); scene.add(sunL);
    stars(scene, 220, 45);
    const rs = 1.15, re = 2.1, xs = -4.3, xe = 3.6;
    const small = moonBall(scene, rs); small.position.set(xs, 0, 0); (small.material as THREE.MeshStandardMaterial).color.setHex(0xff9a6b);
    const earth = earthBall(scene, re); earth.position.set(xe, 0, 0);
    const N = 30;
    const gS = swarm(scene, N, 0x67e8f9, 0.12, { glow: 0.8 }), gE = swarm(scene, N * 2, 0x67e8f9, 0.1, { glow: 0.8 });
    const tEsc = Array.from({ length: N }, (_, i) => 5.5 + hash(i + 70) * 11);
    const pullS = [0, 1, 2, 3].map(() => arrow(scene, LIME, 0.035)), pullE = [0, 1, 2, 3].map(() => arrow(scene, LIME, 0.06));
    const lS = label('A much smaller planet', { color: '#fed7aa' }); lS.position.set(xs, -1.6, 0);
    const lE = label('Earth', { color: '#7dd3fc' }); lE.position.set(xe, -2.5, 0);
    const lG = label('Gas particles of the air', { color: '#a5f3fc' }); lG.position.set(0, 1.5, 0);
    const lP = label('Pull of gravity', { color: '#d9f99d' }); lP.position.set(0, -0.5, 0);
    scene.add(lS, lE, lG, lP);

    return (t) => {
      earth.rotation.y = t * 0.25; small.rotation.y = t * 0.2;
      for (let i = 0; i < N; i++) {
        const a = hash(i) * 6.28 + t * (0.4 + hash(i + 5) * 0.5) * (hash(i + 9) > 0.5 ? 1 : -1), b = (hash(i + 20) - 0.5) * 2.4;
        const wob = 0.25 + 0.3 * (0.5 + 0.5 * Math.sin(t * (1.5 + hash(i + 30) * 2) + i));
        const esc = Math.max(0, t - tEsc[i]);
        const rr = rs + 0.2 + wob + esc * esc * 0.9;
        const k = esc > 0 ? clamp(1 - esc / 6) : 1;
        const x = xs + Math.cos(a) * Math.cos(b) * rr * (1 + esc * 0.2), y = Math.sin(b) * rr + esc * (hash(i + 50) - 0.3) * 1.2, z = Math.sin(a) * Math.cos(b) * rr;
        if (k <= 0.01) gS.hide(i); else gS.set(i, x, y, z, 0.8 + 0.4 * k);
        gS.mesh.setColorAt?.(i, new THREE.Color(0x67e8f9));
      }
      gS.commit();
      for (let i = 0; i < N * 2; i++) {
        const a = hash(i + 200) * 6.28 + t * (0.3 + hash(i + 205) * 0.4) * (hash(i + 209) > 0.5 ? 1 : -1), b = (hash(i + 220) - 0.5) * 2.6;
        const wob = 0.2 + 0.3 * (0.5 + 0.5 * Math.sin(t * (1.5 + hash(i + 230) * 2) + i));
        const rr = re + 0.12 + wob;
        gE.set(i, xe + Math.cos(a) * Math.cos(b) * rr, Math.sin(b) * rr, Math.sin(a) * Math.cos(b) * rr, 1);
      }
      gE.commit();
      [0, 1, 2, 3].forEach((k) => {
        const ang = k * Math.PI / 2 + Math.PI / 4, pulse = 0.85 + 0.15 * Math.sin(t * 3 + k);
        const dirv = V(Math.cos(ang), Math.sin(ang), 0);
        const a1 = V(xs, 0, 0).addScaledVector(dirv, rs + 1.5), b1 = V(xs, 0, 0).addScaledVector(dirv, rs + 1.5 - 0.5 * pulse);
        pullS[k].set(a1, b1, t > 0.5);
        const a2 = V(xe, 0, 0).addScaledVector(dirv, re + 1.9), b2 = V(xe, 0, 0).addScaledVector(dirv, re + 1.9 - 1.3 * pulse);
        pullE[k].set(a2, b2, t > 0.5);
      });
      lG.visible = t < 15;
    };
  },
};

// ── 3. The magnetic field shields the Earth ──────────────────────────────────────────────────────────
const magneticShield: SceneDef = {
  title: 'How the magnetic field shields the Earth',
  duration: 30,
  background: 0x10206b,
  backdrop: SPACE,
  camera: { pos: [0.6, 0.4, 13.2], look: [0.6, 0, 0] },
  captions: [
    { from: 0, to: 5, text: 'The Earth behaves like a giant magnet. Its magnetic field (blue lines) is believed to come from the movement of molten iron in its core.' },
    { from: 5, to: 13, text: 'Fast particles from the Sun (solar wind, orange) rush towards the Earth. The magnetic field pushes them aside and they flow around the Earth. The ozone layer (green) stops the harmful UV rays (violet).' },
    { from: 13, to: 16, text: 'Now imagine that the magnetic field suddenly disappeared.' },
    { from: 16, to: 30, text: 'The particles now hit the atmosphere and damage it. The ozone layer becomes thin, and more harmful UV rays reach the ground, where they can damage living cells. Life would be in danger.' },
  ],
  build({ scene }) {
    scene.add(new THREE.HemisphereLight(0x9db4ff, 0x3b1a6b, 0.4));
    const sunL = new THREE.DirectionalLight(0xfff0cf, 2.6); sunL.position.set(-10, 2, 6); scene.add(sunL);
    stars(scene, 200, 45);
    const sun = sunBall(scene, 1.6); sun.position.set(-9.2, 0, -1);
    const ex = 3.4, Re = 1.9, Roz = 2.3, Rat = 2.7, Rb = 4.3;
    const earth = earthBall(scene, Re); earth.position.set(ex, 0, 0);
    const oz = new THREE.Mesh(new THREE.SphereGeometry(Roz, 32, 20), new THREE.MeshBasicMaterial({ color: 0x4ade80, transparent: true, opacity: 0.4, depthWrite: false }));
    oz.position.set(ex, 0, 0); scene.add(oz);
    const atm = new THREE.Mesh(new THREE.SphereGeometry(Rat, 32, 20), new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.16, depthWrite: false }));
    atm.position.set(ex, 0, 0); scene.add(atm);
    // field lines: r = L cos^2(latitude), on both sides of the Earth
    const field = new THREE.Group(); field.position.set(ex, 0, 0); scene.add(field);
    const fmat = new THREE.MeshBasicMaterial({ color: 0x60a5fa, transparent: true, opacity: 0.85 });
    [3.1, 3.7, 4.3].forEach((L) => {
      [1, -1].forEach((side) => {
        const pts: THREE.Vector3[] = [];
        for (let a = -78; a <= 78; a += 6) { const lat = a * Math.PI / 180, r = L * Math.cos(lat) ** 2; pts.push(V(side * r * Math.cos(lat), r * Math.sin(lat), 0)); }
        field.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 60, 0.028, 6, false), fmat));
      });
    });
    const N = 44;
    const wind = swarm(scene, N, ORANGE, 0.17, { glow: 0.9 });
    const uv = [0, 1, 2].map(() => arrow(scene, 0xd946ef, 0.085));
    const lSun = label('Sun', { color: '#fde047' }); lSun.position.set(-9.2, 0, 0);
    const lE = label('Earth', { color: '#7dd3fc' }); lE.position.set(ex, -3.2, 0);
    const lF = label('Magnetic field', { color: '#93c5fd' }); lF.position.set(ex, 3.9, 0);
    const lW = label('Solar wind particles', { color: '#fdba74' }); lW.position.set(-3, 2.2, 0);
    const lO = label('Ozone layer', { color: '#86efac' }); lO.position.set(ex, -2.3, 0);
    const lU = label('UV rays', { color: '#d8b4fe' }); lU.position.set(-2.2, -1.5, 0);
    const lD = label('Damaged atmosphere', { color: '#fecaca' }); lD.position.set(ex, 3.0, 0);
    scene.add(lSun, lE, lF, lW, lO, lU, lD);

    const X0 = -7.2, X1 = 9.6, SP = 2.3;
    return (t) => {
      earth.rotation.y = t * 0.2;
      const f = 1 - smooth(t, 13, 15.5);                         // 1: field on, 0: field gone
      const dmg = smooth(t, 16, 24);
      field.visible = f > 0.02; fmat.opacity = 0.85 * f;
      oz.material.opacity = lerp(0.4, 0.06, dmg);
      (atm.material as THREE.MeshBasicMaterial).color.setHex(dmg > 0.2 ? 0xfb923c : 0x38bdf8);
      (atm.material as THREE.MeshBasicMaterial).opacity = lerp(0.16, 0.3, dmg);
      for (let i = 0; i < N; i++) {
        const b = (hash(i + 3) - 0.5) * 7.6 * (0.45 + 0.55 * hash(i + 9));
        const s = frac(t * SP / (X1 - X0) + hash(i + 100));
        const x = X0 + s * (X1 - X0);
        let y = b;
        const dx = x - ex, Rd = Rb * f;
        if (Math.abs(dx) < Rd && Math.abs(b) < Rd) y = Math.sign(b || 1) * Math.max(Math.abs(b), Math.sqrt(Rd * Rd - dx * dx));
        const inside = Math.hypot(dx, y) < Rat;
        if (inside || t < 4) wind.hide(i); else wind.set(i, x, y, (hash(i + 40) - 0.5) * 0.6);
      }
      wind.commit();
      [0, 1, 2].forEach((k) => {
        const ang = (k - 1) * 38 * Math.PI / 180;
        const T = V(ex - Re * Math.cos(ang), Re * Math.sin(ang) * 0.9, 0), A = V(ex - 8, T.y * 1.3 + (k - 1) * 0.3, 0.2);
        const dirv = T.clone().sub(A), len = dirv.length(); dirv.normalize();
        // where the line first comes within the radius r of the Earth's centre
        const hit = (r: number) => { const c = V(ex, 0, 0).sub(A), pr = c.dot(dirv), d2 = c.lengthSq() - pr * pr; return pr - Math.sqrt(Math.max(r * r - d2, 0)); };
        const stop = lerp(hit(Roz), len, dmg);
        const s = frac(t * 0.28 + k * 0.33) * (len + 1.2);
        const head = Math.min(s, stop + 0.0001), tail = Math.max(0, Math.min(s, stop) - 1.8);
        const show = t > 4 && s <= stop + 0.15 || (t > 4 && s <= stop);
        uv[k].set(A.clone().addScaledVector(dirv, tail), A.clone().addScaledVector(dirv, head), show && head - tail > 0.1);
      });
      lF.visible = f > 0.5; lO.visible = dmg < 0.5; lD.visible = dmg > 0.6; lW.visible = t > 5; lU.visible = t > 5;
    };
  },
};

export const SCENES_E: Record<string, SceneDef> = {
  'greenhouse-effect': greenhouse,
  'atmosphere-gravity': atmosphereGravity,
  'magnetic-shield': magneticShield,
};
void box;
