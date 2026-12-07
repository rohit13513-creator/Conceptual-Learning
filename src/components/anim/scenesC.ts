import { THREE, V, std, label, swarm, arrow, studioLights, box, smooth, lerp, frac, hash, clamp, boltPoints, boltLine } from './kit3d';
import type { SceneDef } from './engine';

// Winds and weather: sea and land breeze, how a storm forms, thunder and lightning, the lightning conductor,
// how a cyclone forms, its structure, and what happens when it reaches the land.

const SEA = 0x1d4ed8, LAND = 0x4d7c0f, SUN = 0xfbbf24, WARM = 0xfb923c, COOL = 0x60a5fa, CLOUD = 0xf1f5f9, DARK = 0x64748b, WATER = 0x38bdf8;

/** a cloud made of overlapping soft balls; returns the group and its puffs so the scene can grow or darken it */
function cloud(parent: THREE.Object3D, n: number, spread: [number, number, number], color = CLOUD, seed = 1) {
  const g = new THREE.Group(); parent.add(g);
  const mat = std(color, { rough: 0.95, emissive: 0x334155, glow: 0.25 });
  const puffs: THREE.Mesh[] = [];
  for (let i = 0; i < n; i++) {
    const m = new THREE.Mesh(new THREE.SphereGeometry(1, 16, 12), mat);
    const a = hash(seed + i) * 6.28, r = Math.sqrt(hash(seed + i + 50));
    m.position.set(Math.cos(a) * r * spread[0], (hash(seed + i + 90) - 0.3) * spread[1], Math.sin(a) * r * spread[2]);
    const s = 0.55 + hash(seed + i + 130) * 0.7;
    m.scale.setScalar(s * Math.min(spread[0], 2.2) * 0.42);
    m.userData.s = m.scale.x;
    g.add(m); puffs.push(m);
  }
  return { g, puffs, mat };
}
const sky = (parent: THREE.Object3D, w = 90, h = 45, z = -7) => {
  const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: 0x7dd3fc }));
  m.position.set(0, 4, z); parent.add(m); return m;
};

// ── 10. Sea breeze and land breeze ──────────────────────────────────────────────────────────────
const breeze: SceneDef = {
  title: 'Sea breeze by day, land breeze by night',
  duration: 24,
  background: 0x0b1424,
  camera: { pos: [0, 4.0, 11.5], look: [0, 2.2, 0] },
  captions: [
    { from: 0, to: 6, text: 'Day: land heats up faster than water. The air above the land becomes warm and light and rises, so a low pressure area forms over the land.' },
    { from: 6, to: 12, text: 'Cooler air from the sea (high pressure) moves in towards the land to take its place: this is the SEA BREEZE.' },
    { from: 12, to: 18, text: 'Night: land cools faster, but water stays warmer. Now the air above the sea rises and a low pressure area forms over the sea.' },
    { from: 18, to: 24, text: 'Air from the land (high pressure) blows towards the sea: this is the LAND BREEZE.' },
  ],
  build({ scene }) {
    studioLights(scene, { sun: 1.1 });
    const bg = sky(scene);
    const sea = box(scene, 6.4, 1.4, 4, std(SEA, { rough: 0.2, opacity: 0.9 }), -3.6, -0.7, 0);
    const land = box(scene, 6.4, 1.4, 4, std(LAND, { rough: 0.95 }), 3.6, -0.7, 0);
    const seaM = sea.material as THREE.MeshStandardMaterial, landM = land.material as THREE.MeshStandardMaterial;
    const sun = new THREE.Mesh(new THREE.SphereGeometry(0.7, 24, 16), std(SUN, { emissive: SUN, glow: 1.0 })); scene.add(sun);
    const moon = new THREE.Mesh(new THREE.SphereGeometry(0.55, 24, 16), std(0xe2e8f0, { emissive: 0xcbd5e1, glow: 0.8 })); scene.add(moon);
    const cool = swarm(scene, 70, COOL, 0.06, { glow: 0.9 }), warm = swarm(scene, 70, WARM, 0.07, { glow: 1.0 });
    const lblSea = label('SEA'), lblLand = label('LAND');
    lblSea.position.set(-3.6, -0.6, 2.1); lblLand.position.set(3.6, -0.6, 2.1);
    const lowL = label('LOW pressure', { color: '#fecaca' }), highL = label('HIGH pressure', { color: '#bfdbfe' });
    const bb = label('SEA BREEZE', { color: '#fde68a' }), lb = label('LAND BREEZE', { color: '#fde68a' });
    bb.position.set(0, 5.6, 0); lb.position.set(0, 5.6, 0);
    scene.add(lblSea, lblLand, lowL, highL, bb, lb);
    const N = 70;
    return (t) => {
      const day = t < 12;
      const dir = day ? 1 : -1;
      const mix = smooth(t, 11, 13) * (1 - smooth(t, 23, 24.01)) + smooth(t, 23, 24.0);
      void mix;
      // colours of the sky, of the land and of the sea
      const night = smooth(t, 11, 13) * (1 - smooth(t, 23, 24)) + 0 * t;
      (bg.material as THREE.MeshBasicMaterial).color.setRGB(lerp(0.49, 0.03, night), lerp(0.83, 0.05, night), lerp(0.99, 0.16, night));
      landM.color.setHex(day ? 0xc2410c : 0x365314); landM.emissive.setHex(day ? 0x7c2d12 : 0x000000); landM.emissiveIntensity = day ? 0.5 : 0;
      seaM.color.setHex(day ? SEA : 0x0e7490); seaM.emissive.setHex(day ? 0x000000 : 0x155e75); seaM.emissiveIntensity = day ? 0 : 0.6;
      sun.position.set(5.0, 6.2 - night * 9, -3); moon.position.set(5.0, 6.2 - (1 - night) * 9, -3);
      // the loop of air: along the ground from the cooler side to the warmer side, up over the warm side, back on top, down over the cool side
      const fade = 1 - Math.max(0, 1 - Math.abs(t - 12) / 0.7) - Math.max(0, 1 - Math.abs(t - 24) / 0.7) * 0;
      for (let i = 0; i < N; i++) {
        const u = frac(i / N + (day ? t : -t) * 0.05 * 0 + t * 0.045 * dir * (day ? 1 : 1) + (day ? 0 : 0));
        const u2 = day ? frac(i / N + t * 0.05) : frac(i / N + (t - 12) * 0.05);
        const f = u2;
        let x = 0, y = 0, hot = false;
        const L = 8.0, H = 3.6;               // the loop is a rectangle: bottom, warm side up, top, cool side down
        const per = 2 * L + 2 * H;
        const s = f * per;
        if (s < L) { x = -L / 2 + s; y = 0.7; }
        else if (s < L + H) { x = L / 2; y = 0.7 + (s - L); hot = true; }
        else if (s < 2 * L + H) { x = L / 2 - (s - L - H); y = 0.7 + H; }
        else { x = -L / 2; y = 0.7 + H - (s - 2 * L - H); }
        // by night the whole loop turns round: the warm (rising) side is the sea side
        if (!day) { x = -x; hot = x < 0 && s >= L && s < L + H; }
        const z = (hash(i) - 0.5) * 2.4;
        const sc = Math.max(0.0001, fade);
        if (hot) { warm.set(i, x, y, z, sc); cool.hide(i); } else { cool.set(i, x, y, z, sc); warm.hide(i); }
      }
      cool.commit(); warm.commit();
      lowL.position.set(day ? 4.0 : -4.0, 4.9, 0); highL.position.set(day ? -4.0 : 4.0, 4.9, 0);
      bb.visible = t >= 6 && t < 12; lb.visible = t >= 18;
    };
  },
};

// ── 11. How a storm forms ───────────────────────────────────────────────────────────────────────
const storm: SceneDef = {
  title: 'How a storm forms',
  duration: 26,
  background: 0x0b1424,
  camera: { pos: [0, 4.2, 12.5], look: [0, 3.2, 0] },
  captions: [
    { from: 0, to: 5, text: 'The sun heats the land. Warm, moist air becomes light and rises. A low pressure area forms below it.' },
    { from: 5, to: 10, text: 'Cooler air from nearby high pressure areas rushes in. It also gets heated and rises: this goes on as a cycle.' },
    { from: 10, to: 15.5, text: 'The rising air expands and cools. Its water vapour condenses into tiny droplets, and clouds form.' },
    { from: 15.5, to: 21, text: 'The droplets join to form bigger, heavier drops. They fall as rain, hail or snow.' },
    { from: 21, to: 26, text: 'Strong winds along with rain: this is a STORM. Storms are common in hot, humid, tropical regions like India.' },
  ],
  build({ scene }) {
    studioLights(scene);
    const bg = sky(scene, 90, 45, -9);
    void bg;
    box(scene, 18, 0.5, 7, std(0x4d7c0f, { rough: 0.95 }), 0, -0.25, 0);
    const sun = new THREE.Mesh(new THREE.SphereGeometry(0.8, 24, 16), std(SUN, { emissive: SUN, glow: 1.0 })); sun.position.set(-6.5, 8, -4); scene.add(sun);
    const warm = swarm(scene, 70, WARM, 0.08, { glow: 1.0 }), cool = swarm(scene, 70, COOL, 0.07, { glow: 0.9 });
    const cl = cloud(scene, 18, [3.0, 1.2, 1.6], CLOUD, 11); cl.g.position.set(0, 7.2, 0);
    const rain = swarm(scene, 220, 0x93c5fd, 0.06, { glow: 0.9 });
    const low = label('LOW pressure', { color: '#fecaca' }); low.position.set(0, 0.35, 2.2);
    const hiL = label('HIGH pressure', { color: '#bfdbfe' }), hiR = label('HIGH pressure', { color: '#bfdbfe' });
    hiL.position.set(-6.2, 0.9, 1.6); hiR.position.set(6.2, 0.9, 1.6);
    const lw = label('Warm, moist air rises', { color: '#fed7aa' }); lw.position.set(0, 4.4, 2.0);
    const lc = label('Vapour condenses: cloud', { color: '#e2e8f0' }); lc.position.set(4.2, 6.6, 1.6);
    const ls = label('STORM: strong winds and rain', { color: '#fde68a' }); ls.position.set(0, 9.2, 1.0);
    scene.add(low, hiL, hiR, lw, lc, ls);
    return (t) => {
      const rise = smooth(t, 0.8, 2);
      for (let i = 0; i < 70; i++) {
        const f = frac(i / 70 + t * 0.07);
        const x = (hash(i) - 0.5) * 1.8 * (0.6 + f * 1.4);
        warm.set(i, x, 0.3 + f * 6.2, (hash(i + 5) - 0.5) * 2.0, rise * (1 - f * 0.4));
      }
      warm.commit();
      for (let i = 0; i < 70; i++) {
        const side = i % 2 ? 1 : -1;
        const f = frac(i / 70 * 2 + t * 0.12);
        const show = smooth(t, 5, 6.5);
        const x = side * (7 - f * 6.2);
        cool.set(i, x, 0.3 + (hash(i + 8) * 0.8) * (1 - f * 0.4) + f * f * 1.2, (hash(i + 2) - 0.5) * 2.0, show);
      }
      cool.commit();
      const grow = smooth(t, 10, 15);
      cl.puffs.forEach((m, k) => m.scale.setScalar(m.userData.s * (0.05 + 0.95 * grow) * (1 + Math.sin(t * 0.7 + k) * 0.03)));
      const dark = smooth(t, 15, 18);
      cl.mat.color.setRGB(lerp(0.95, 0.42, dark), lerp(0.96, 0.46, dark), lerp(0.98, 0.54, dark));
      for (let i = 0; i < 220; i++) {
        const on = smooth(t, 15.5, 17);
        const f = frac(t * 0.55 + hash(i) * 3);
        rain.set(i, (hash(i + 1) - 0.5) * 6.0 + Math.sin(t * 0.8) * 0.4 * f, 6.6 - f * 6.4, (hash(i + 9) - 0.5) * 2.6, on * 1.2 * (f < 0.97 ? 1 : 0));
      }
      rain.commit();
      low.visible = t < 15; hiL.visible = hiR.visible = t > 5 && t < 15; lw.visible = t > 1 && t < 10; lc.visible = t > 11 && t < 15.5; ls.visible = t > 21;
    };
  },
};

// ── 12. Charges in a cloud, lightning and thunder ───────────────────────────────────────────────
const thunder: SceneDef = {
  title: 'Charges in clouds, lightning and thunder',
  duration: 26,
  background: 0x070d1c,
  camera: { pos: [0, 5.2, 17.5], look: [0, 5.4, 0] },
  captions: [
    { from: 0, to: 5, text: 'Warm air rises very high. The cold there turns some droplets into ice. Strong winds blow up and down and rub the droplets and ice particles together.' },
    { from: 5, to: 10, text: 'Rubbing produces static charges. Light, positively charged ice moves to the top; heavier, negatively charged droplets stay at the bottom.' },
    { from: 10, to: 14.5, text: 'The negative bottom of the cloud makes the ground, trees and buildings below positively charged. Air is an insulator, so it keeps them apart.' },
    { from: 14.5, to: 19, text: 'When the charges become very large, the air cannot stop them. They suddenly jump across: this is LIGHTNING.' },
    { from: 19, to: 26, text: 'Lightning heats the air suddenly. The air expands very fast and makes a loud sound: THUNDER. A thunderstorm has lightning and thunder.' },
  ],
  build({ scene }) {
    const amb = new THREE.HemisphereLight(0x9fb4ff, 0x1a2036, 0.7); scene.add(amb);
    const sunL = new THREE.DirectionalLight(0xffffff, 0.9); sunL.position.set(4, 9, 6); scene.add(sunL);
    const flashL = new THREE.PointLight(0xfff3a8, 0, 60); flashL.position.set(0, 5, 3); scene.add(flashL);
    box(scene, 22, 0.5, 8, std(0x365314, { rough: 0.95 }), 0, -0.25, 0);
    // a tree and a house on the ground
    const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.25, 1.6, 10), std(0x78350f)); trunk.position.set(-5, 0.8, 1); scene.add(trunk);
    const crown = new THREE.Mesh(new THREE.SphereGeometry(1.1, 18, 14), std(0x15803d)); crown.position.set(-5, 2.3, 1); scene.add(crown);
    box(scene, 2.2, 1.8, 1.8, std(0xfde68a), 5, 0.9, 1);
    const roofShape = new THREE.Shape(); roofShape.moveTo(-1.35, 0); roofShape.lineTo(1.35, 0); roofShape.lineTo(0, 1.0); roofShape.closePath();
    const roof = new THREE.Mesh(new THREE.ExtrudeGeometry(roofShape, { depth: 2.2, bevelEnabled: false }), std(0xb91c1c)); roof.position.set(5, 1.8, -0.1); scene.add(roof);
    const cl = cloud(scene, 26, [4.4, 1.8, 2.0], 0x64748b, 21); cl.g.position.set(0, 8.2, 0);
    const NI = 36, NW = 36;
    const ice = swarm(scene, NI, 0xf8fafc, 0.1, { glow: 0.7 }), drop = swarm(scene, NW, WATER, 0.11, { glow: 0.7 });
    const plus = swarm(scene, 26, 0xf87171, 0.09, { glow: 1.0 }), minus = swarm(scene, 26, 0x60a5fa, 0.09, { glow: 1.0 });
    const gplus = swarm(scene, 22, 0xf87171, 0.09, { glow: 1.0 });
    const up = [arrow(scene, 0xfbbf24, 0.07), arrow(scene, 0xfbbf24, 0.07)], dn = [arrow(scene, 0xfbbf24, 0.07), arrow(scene, 0xfbbf24, 0.07)];
    const bolt = boltLine(0xfff7c2), bolt2 = boltLine(0xfff7c2); scene.add(bolt.line, bolt2.line);
    const shock = new THREE.Mesh(new THREE.TorusGeometry(1, 0.05, 8, 64), std(0xfde68a, { emissive: 0xfde68a, glow: 1.0, opacity: 0.8 })); shock.rotation.x = Math.PI / 2; scene.add(shock);
    const lt = label('Positive (+) charges: top', { color: '#fecaca' }); lt.position.set(0, 9.4, 1.5);
    const lb = label('Negative (-) charges: bottom', { color: '#bfdbfe' }); lb.position.set(0, 6.4, 1.5);
    const lg = label('Ground becomes positive (+)', { color: '#fecaca' }); lg.position.set(0, 0.6, 3.0);
    const ll = label('LIGHTNING', { color: '#fef08a' }), lth = label('THUNDER', { color: '#fde68a' });
    ll.position.set(-1.6, 5.2, 1.5); lth.position.set(0, 2.4, 2.5);
    scene.add(lt, lb, lg, ll, lth);
    return (t) => {
      const sep = smooth(t, 5, 10);                 // charges separate
      const rub = smooth(t, 0.8, 2.0) * (1 - smooth(t, 10, 11));
      for (let i = 0; i < NI; i++) {
        const ph = i / NI + t * 0.25;
        const mix = 8.2 + Math.sin(ph * 6.28) * 1.2;
        const top = 9.6 + hash(i + 3) * 0.8;
        ice.set(i, (hash(i) - 0.5) * 7 + Math.sin(t * 1.3 + i) * 0.2, lerp(mix, top, sep), (hash(i + 4) - 0.5) * 2.4, smooth(t, 0.5, 2));
      }
      ice.commit();
      for (let i = 0; i < NW; i++) {
        const ph = i / NW + t * 0.25;
        const mix = 8.2 + Math.cos(ph * 6.28) * 1.2;
        const low = 6.9 + hash(i + 3) * 0.7;
        drop.set(i, (hash(i + 7) - 0.5) * 7 + Math.cos(t * 1.1 + i) * 0.2, lerp(mix, low, sep), (hash(i + 8) - 0.5) * 2.4, smooth(t, 0.5, 2));
      }
      drop.commit();
      for (let i = 0; i < 26; i++) {
        plus.set(i, (hash(i + 11) - 0.5) * 7.4, 10.5 + hash(i + 12) * 0.5, (hash(i + 13) - 0.5) * 2.0, smooth(t, 6.5, 8) * (t < 15 || t > 17 ? 1 : 0.5));
        minus.set(i, (hash(i + 14) - 0.5) * 7.4, 6.2 + hash(i + 15) * 0.4, (hash(i + 16) - 0.5) * 2.0, smooth(t, 6.5, 8));
      }
      plus.commit(); minus.commit();
      for (let i = 0; i < 22; i++) {
        const x = i < 8 ? -5 + (hash(i) - 0.5) * 1.2 : i < 16 ? 5 + (hash(i) - 0.5) * 1.8 : -9 + hash(i + 3) * 18;
        const y = i < 8 ? 3.3 + hash(i + 2) * 0.5 : i < 16 ? 3.0 + hash(i + 2) * 0.4 : 0.15;
        gplus.set(i, x, y, 1 + (hash(i + 8) - 0.5) * 1.4, smooth(t, 10, 12) * (t < 19 ? 1 : 0.5));
      }
      gplus.commit();
      const shown = rub > 0.01;
      up[0].set(V(-3.2, 7.2, 1.7), V(-3.2, 9.6, 1.7), shown); up[1].set(V(3.2, 7.2, 1.7), V(3.2, 9.6, 1.7), shown);
      dn[0].set(V(0, 9.8, 1.7), V(0, 7.0, 1.7), shown); dn[1].set(V(-0.2 + 6.4, 9.8, 1.7), V(6.2, 7.2, 1.7), false);
      // lightning flashes: a main stroke to the house and tree, and a flash between the clouds
      const flick = (t0: number, t1: number) => t > t0 && t < t1 && Math.sin(t * 60) > -0.35;
      const strike = flick(15.0, 15.9) || flick(17.0, 17.4);
      const k = Math.floor(t * 20) % 3;
      bolt.line.visible = strike;
      if (strike) bolt.set(boltPoints(V(1.0, 6.3, 1.0), V(-4.7, 3.3, 1.0), 5 + k * 7, 0.7, 18));
      const arc = flick(15.0, 15.9) || flick(18.0, 18.5) || flick(16.6, 17.0);
      bolt2.line.visible = arc;
      if (arc) bolt2.set(boltPoints(V(-3.0, 8.0, 0.4), V(3.0, 8.0, 0.4), 11 + k * 5, 0.9, 18));
      flashL.intensity = strike || arc ? 14 : 0;
      (cl.mat as THREE.MeshStandardMaterial).emissiveIntensity = strike || arc ? 1.6 : 0.25;
      const th = smooth(t, 15.3, 21);
      shock.visible = t > 15.3;
      shock.scale.setScalar(0.4 + th * 9);
      shock.position.set(-4.7, 3.3, 1.0);
      (shock.material as THREE.MeshStandardMaterial).opacity = (1 - th) * 0.8;
      lt.visible = t > 6 && t < 14.5; lb.visible = t > 6 && t < 14.5; lg.visible = t > 10.5 && t < 15; ll.visible = strike; lth.visible = t > 17 && t < 24;
    };
  },
};

// ── 13. The lightning conductor ─────────────────────────────────────────────────────────────────
const conductor: SceneDef = {
  title: 'How a lightning conductor protects a building',
  duration: 16,
  background: 0x070d1c,
  camera: { pos: [0, 4.4, 16.5], look: [0, 4.0, 0] },
  captions: [
    { from: 0, to: 5, text: 'Two buildings stand under a thundercloud. The building on the right has a lightning conductor: a metal rod fixed along its wall.' },
    { from: 5, to: 10, text: 'Lightning strikes. On the left the charges pass through the building and damage it.' },
    { from: 10, to: 16, text: 'On the right the pointed top of the rod, higher than the building, takes the charges. They flow down the rod into the ground, and the building is safe.' },
  ],
  build({ scene }) {
    scene.add(new THREE.HemisphereLight(0x9fb4ff, 0x1a2036, 0.8));
    const d = new THREE.DirectionalLight(0xffffff, 1.0); d.position.set(4, 9, 6); scene.add(d);
    const flashL = new THREE.PointLight(0xfff3a8, 0, 60); flashL.position.set(0, 6, 3); scene.add(flashL);
    box(scene, 20, 0.2, 7, std(0x365314, { rough: 0.95 }), 0, -0.1, 0);
    const soil = box(scene, 20, 2.0, 7, std(0x78350f, { rough: 1, opacity: 0.55 }), 0, -1.2, 0); void soil;
    const bld = (x: number) => { const g = new THREE.Group(); g.position.x = x; scene.add(g);
      const body = box(g, 3.0, 4.2, 2.4, std(0xe2e8f0, { rough: 0.8 }), 0, 2.1, 0);
      for (let r = 0; r < 3; r++) for (let c = 0; c < 2; c++) box(g, 0.6, 0.6, 0.05, std(0x38bdf8, { rough: 0.2 }), -0.6 + c * 1.2, 1.0 + r * 1.2, 1.22);
      return { g, body }; };
    const A = bld(-4.5), B = bld(4.5);
    // the conductor: a rod up the wall, above the roof, and a plate buried in the ground
    const rod = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.09, 6.6, 10), std(0xfacc15, { metal: 0.6, rough: 0.3, emissive: 0xca8a04, glow: 0.6 })); rod.position.set(6.2, 2.6, 0.4); scene.add(rod);
    const tip = new THREE.Mesh(new THREE.ConeGeometry(0.16, 0.6, 10), std(0xfacc15, { metal: 0.6, emissive: 0xca8a04, glow: 0.6 })); tip.position.set(6.2, 6.2, 0.4); scene.add(tip);
    const plate = box(scene, 1.2, 0.08, 1.2, std(0xe5b25d, { metal: 0.8 }), 6.2, -1.8, 0.4); void plate;
    const cl = cloud(scene, 26, [6.5, 1.4, 2.0], 0x64748b, 31); cl.g.position.set(0, 9.6, 0);
    const bolt1 = boltLine(0xfff7c2), bolt2 = boltLine(0xfff7c2); scene.add(bolt1.line, bolt2.line);
    const flow = swarm(scene, 30, 0xfde047, 0.1, { glow: 1.2 });
    const lA = label('No conductor: damage', { color: '#fecaca' }); lA.position.set(-4.5, 6.4, 1.5);
    const lB = label('Lightning conductor: safe', { color: '#bbf7d0' }); lB.position.set(4.6, 7.4, 1.5);
    const lg = label('Charges flow into the ground', { color: '#fde68a' }); lg.position.set(6.2, -1.0, 2.2);
    scene.add(lA, lB, lg);
    return (t) => {
      const strike = (t > 5 && t < 5.8 && Math.sin(t * 50) > -0.3) || (t > 6.4 && t < 6.8) || (t > 10 && t < 10.7 && Math.sin(t * 50) > -0.3);
      const k = Math.floor(t * 20) % 3;
      bolt1.line.visible = strike && t < 9.5; bolt2.line.visible = strike;
      if (bolt1.line.visible) bolt1.set(boltPoints(V(-4.2, 8.9, 0.8), V(-4.5, 4.3, 0.8), 3 + k * 4, 0.7, 14));
      if (bolt2.line.visible) bolt2.set(boltPoints(V(6.0, 8.9, 0.8), V(6.2, 6.4, 0.4), 9 + k * 4, 0.6, 10));
      flashL.intensity = strike ? 12 : 0;
      const hurt = smooth(t, 5, 5.4) * (1 - smooth(t, 9.5, 10));
      (A.body.material as THREE.MeshStandardMaterial).emissive.setRGB(0.9 * hurt, 0.1 * hurt, 0.05 * hurt);
      A.g.position.x = -4.5 + Math.sin(t * 60) * 0.05 * hurt;
      // charges running down the rod
      for (let i = 0; i < 30; i++) {
        const f = frac(t * 0.9 + i / 30);
        const on = smooth(t, 10, 10.6);
        flow.set(i, 6.2 + (hash(i) - 0.5) * 0.08, 6.3 - f * 8.1, 0.4 + (hash(i + 1) - 0.5) * 0.08, on);
      }
      flow.commit();
      lA.visible = t > 5.5 && t < 11; lB.visible = t > 10; lg.visible = t > 11;
    };
  },
};

// ── 14. How a cyclone forms ─────────────────────────────────────────────────────────────────────
// Steps 1 to 4 are seen from the side (what rises and what rushes in); steps 5 and 6 from above (how it starts to spin).
const cycloneForm: SceneDef = {
  title: 'How a cyclone forms, step by step',
  duration: 38,
  background: 0x0b1424,
  camera: { pos: [0, 6.0, 19.0], look: [0, 3.6, 0] },
  captions: [
    { from: 0, to: 6, text: 'Step 1: The sun heats the ocean. The air just above the water becomes warm and full of water vapour. This light air rises, and a low pressure area forms below it.' },
    { from: 6, to: 12, text: 'Step 2: Higher up the moist air cools, and its vapour condenses into drops: a cloud forms. Condensing vapour gives back heat, so the air gets warmer and rises faster.' },
    { from: 12, to: 17, text: 'Step 3: More and more air rises from the centre, so the pressure there falls even lower, and the cloud grows taller.' },
    { from: 17, to: 23, text: 'Step 4: Air from the high pressure areas around rushes in. Over the warm sea it also becomes moist and rises. This repeats again and again, and the storm grows stronger.' },
    { from: 23, to: 29, text: 'Step 5, now seen from above: the rotation of the Earth turns the rushing air. It does not go straight to the centre; it curves and starts to spin.' },
    { from: 29, to: 38, text: 'Step 6: A huge whirl of clouds, winds and rain turns around a calm, very low pressure centre, the eye: a CYCLONE. North of the equator it spins anticlockwise.' },
  ],
  build({ scene }) {
    studioLights(scene);
    // ---- the side view ----
    const side = new THREE.Group(); scene.add(side);
    box(side, 24, 1.2, 8, std(0x0c4a6e, { rough: 0.25 }), 0, -0.6, 0);
    const hotM = std(0xf97316, { opacity: 0.55, emissive: 0xea580c, glow: 0.8 });
    const hot = new THREE.Mesh(new THREE.CylinderGeometry(3.2, 3.2, 0.08, 48), hotM); hot.position.y = 0.05; side.add(hot);
    const sun = new THREE.Mesh(new THREE.SphereGeometry(1.0, 24, 16), std(SUN, { emissive: SUN, glow: 1.0 })); sun.position.set(-9, 8.8, -2); side.add(sun);
    const rays = [0, 1, 2].map(() => arrow(side, SUN, 0.07));
    const rise = [0, 1, 2].map(() => arrow(side, 0xfb923c, 0.2));
    const warm = swarm(side, 90, WARM, 0.1, { glow: 1.0 }), vapour = swarm(side, 90, 0xbae6fd, 0.07, { glow: 0.9 });
    const cl = cloud(side, 34, [3.6, 2.4, 2.2], CLOUD, 41); cl.g.position.set(0, 8.0, 0);
    const rings = (color: number) => [0, 1, 2].map(() => {
      const m = new THREE.Mesh(new THREE.TorusGeometry(1, 0.07, 8, 64), std(color, { emissive: color, glow: 1.0, opacity: 0.9 }));
      m.rotation.x = Math.PI / 2; side.add(m); return m;
    });
    const heatRings = rings(0xfde047), lowRings = rings(0xf87171);
    const inArrows = [0, 1, 2, 3].map(() => arrow(side, 0x60a5fa, 0.2));
    const inflow = swarm(side, 100, COOL, 0.1, { glow: 0.9 });
    // ---- the view from above: a flat disc turned to face the viewer ----
    const top = new THREE.Group(); top.position.set(0, 3.8, 0); top.rotation.x = 1.45; scene.add(top);
    const disc = new THREE.Mesh(new THREE.CylinderGeometry(7.4, 7.4, 0.3, 80), std(0x0c4a6e, { rough: 0.35 })); disc.position.y = -0.4; top.add(disc);
    const whirl = new THREE.Group(); top.add(whirl);
    const armMat = std(0xe2e8f0, { rough: 0.95, emissive: 0x334155, glow: 0.3 });
    const arms: { m: THREE.Mesh; f: number; s: number }[] = [];
    for (let arm = 0; arm < 4; arm++) for (let k = 0; k < 24; k++) {
      const f = k / 24, r = 1.5 + f * 5.2, a = arm * 1.571 - f * 3.6;   // the outer end trails behind
      const m = new THREE.Mesh(new THREE.SphereGeometry(1, 12, 9), armMat);
      m.position.set(Math.cos(a) * r, 0.1, -Math.sin(a) * r);
      whirl.add(m); arms.push({ m, f, s: 0.78 - f * 0.5 });
    }
    const wall = new THREE.Mesh(new THREE.TorusGeometry(1.35, 0.55, 16, 48), armMat); wall.rotation.x = Math.PI / 2; whirl.add(wall);
    const eye = new THREE.Mesh(new THREE.CylinderGeometry(0.75, 0.75, 0.1, 40), std(0x082f49, { rough: 0.2 })); top.add(eye);
    const paths = swarm(top, 160, 0x7dd3fc, 0.11, { glow: 1.0 });
    // the Earth, turning
    const earth = new THREE.Group(); earth.position.set(11.2, 8.2, 0); scene.add(earth);
    earth.add(new THREE.Mesh(new THREE.SphereGeometry(1.5, 28, 20), std(0x2563eb, { rough: 0.6 })));
    for (let i = 0; i < 7; i++) {
      const lat = (hash(i + 70) - 0.5) * 1.8, lon = i * 0.9;
      const land = new THREE.Mesh(new THREE.SphereGeometry(0.45, 10, 8), std(0x22c55e, { rough: 0.9 }));
      land.position.set(1.32 * Math.cos(lat) * Math.sin(lon), 1.32 * Math.sin(lat), 1.32 * Math.cos(lat) * Math.cos(lon)); earth.add(land);
    }
    // ---- the names, shown below the picture ----
    const at = (text: string, color: string, x: number, y: number, z = 0) => { const l = label(text, { color }); l.position.set(x, y, z); scene.add(l); return l; };
    const lSun = at('Sun heats the ocean', '#fde68a', -8, 8);
    const lRise = at('Warm, moist air rises', '#fdba74', 0, 5);
    const lLow = at('LOW pressure at the sea', '#fecaca', 0, 1);
    const lCloud = at('Vapour condenses: cloud', '#e2e8f0', 0, 8);
    const lHeat = at('Heat is given back', '#fde047', 8, 7);
    const lLower = at('Pressure falls even LOWER', '#fecaca', 0, 1);
    const lInL = at('HIGH pressure: air rushes in', '#bfdbfe', -8, 1), lInR = at('HIGH pressure: air rushes in', '#bfdbfe', 8, 1);
    const lAbove = at('Seen from above', '#e2e8f0', -8, 8);
    const lEarth = at('The Earth rotates', '#86efac', 8, 8);
    const lCurve = at('Rushing air curves and spins', '#7dd3fc', 0, 3);
    const lEye = at('Calm eye in the middle', '#bbf7d0', 0, 4);
    const lName = at('CYCLONE', '#fde68a', 0, 6);
    return (t) => {
      const fromAbove = t >= 23;
      side.visible = !fromAbove; top.visible = fromAbove; earth.visible = fromAbove;
      if (!fromAbove) {
        // step 1: sun, warm water, rising air
        rays.forEach((r, i) => { const f = frac(t * 0.6 + i * 0.33); const a = V(-8.2 + i * 0.9, 8.0 - i * 0.2, -1.6), b = V(-2.2 + i * 1.8, 0.3, 0); r.set(a.clone().lerp(b, f * 0.7), a.clone().lerp(b, f * 0.7 + 0.22), t < 12); });
        hotM.opacity = 0.55 * smooth(t, 0.5, 3.5);
        const fast = 1 + smooth(t, 7, 9) * 0.9;
        const tall = 3.0 + smooth(t, 6, 9) * 1.4 + smooth(t, 12, 15) * 0.8;
        rise.forEach((r, i) => { const x = (i - 1) * 1.5, bob = frac(t * 0.5 * fast + i * 0.3) * 1.1; r.set(V(x, 0.3 + bob, 1.2), V(x, 0.3 + bob + tall * 0.62, 1.2), t > 1.5); });
        for (let i = 0; i < 90; i++) {
          const f = frac(i / 90 + t * 0.09 * fast);
          warm.set(i, (hash(i) - 0.5) * (3.6 - f * 1.6), 0.2 + f * 7.0, (hash(i + 3) - 0.5) * 2.4, smooth(t, 1, 2.5));
          const f2 = frac(i / 90 + t * 0.13);
          vapour.set(i, (hash(i + 21) - 0.5) * 6.0 * (1 - f2 * 0.5), 0.1 + f2 * 4.5, (hash(i + 22) - 0.5) * 3.0, smooth(t, 2, 3.5) * (1 - f2));
        }
        warm.commit(); vapour.commit();
        // step 2: the cloud grows and gives out heat
        const grow = smooth(t, 6, 10) * 0.75 + smooth(t, 12, 16) * 0.25 + smooth(t, 18, 22) * 0.2;
        cl.puffs.forEach((m, k) => m.scale.setScalar(m.userData.s * (0.02 + grow) * (1 + Math.sin(t * 1.4 + k) * 0.03)));
        cl.mat.color.setRGB(lerp(0.95, 0.6, smooth(t, 14, 22)), lerp(0.96, 0.65, smooth(t, 14, 22)), lerp(0.98, 0.72, smooth(t, 14, 22)));
        heatRings.forEach((m, i) => { const f = frac(t * 0.55 + i / 3); m.visible = t > 7 && t < 12; m.position.set(0, 7.2, 0); m.scale.setScalar(2.2 + f * 4.5); (m.material as THREE.MeshStandardMaterial).opacity = 0.85 * (1 - f); });
        // step 3: the low pressure deepens (rings closing in on the centre)
        lowRings.forEach((m, i) => { const f = frac(t * 0.7 + i / 3); m.visible = t > 12; m.position.set(0, 0.15, 0); m.scale.setScalar(4.2 - f * 3.4); (m.material as THREE.MeshStandardMaterial).opacity = 0.35 + 0.6 * f; });
        // step 4: air rushes in from all round
        const on = t > 17, push = frac(t * 0.7) * 1.2;
        const from = [V(-10.5, 0.55, 0), V(10.5, 0.55, 0), V(-7.5, 0.55, 3.6), V(7.5, 0.55, 3.6)];
        inArrows.forEach((r, i) => { const a = from[i].clone().multiply(V(1 - push * 0.09, 1, 1 - push * 0.09)); const b = a.clone().multiply(V(0.45, 1, 0.45)); r.set(a, b, on); });
        for (let i = 0; i < 100; i++) {
          const f = frac(i / 100 + t * 0.16), a = hash(i + 9) * 6.28, r = lerp(10.5, 0.8, f);
          inflow.set(i, Math.cos(a) * r, 0.3 + (f > 0.82 ? (f - 0.82) * 24 : 0), Math.sin(a) * Math.min(r, 3.8), smooth(t, 17, 18.5));
        }
        inflow.commit();
      } else {
        // step 5: straight paths that bend into a spiral; step 6: the clouds gather along them
        const bend = smooth(t, 24, 28.5);
        for (let i = 0; i < 160; i++) {
          const arm = i % 8, f = frac(Math.floor(i / 8) / 20 + t * 0.17);
          const r = lerp(7.0, 1.5, f);
          const a = arm * 0.785 + bend * 3.3 * f + bend * (t - 24) * 0.12;
          paths.set(i, Math.cos(a) * r, 0.35, -Math.sin(a) * r, 1 - smooth(t, 31, 35) * 0.55);
        }
        paths.commit();
        const made = smooth(t, 27.5, 32);
        arms.forEach(({ m, f, s }) => { const k = clamp((made - f * 0.6) / 0.4); m.visible = k > 0.01; m.scale.set(s * k, s * k * 0.55, s * k); });
        wall.visible = made > 0.05; wall.scale.set(made, made, made * 0.8);
        eye.visible = t > 28;
        whirl.rotation.y = (t - 23) * 0.45;   // anticlockwise, seen from above
        earth.rotation.y = t * 0.9;           // west to east
      }
      lSun.visible = t < 6; lRise.visible = t > 1.5 && t < 17; lLow.visible = t > 2.5 && t < 12; lCloud.visible = t > 7 && t < 17;
      lHeat.visible = t > 8 && t < 12; lLower.visible = t >= 12 && t < 23; lInL.visible = lInR.visible = t >= 17.5 && t < 23;
      lAbove.visible = fromAbove; lEarth.visible = fromAbove; lCurve.visible = t > 24.5 && t < 31; lEye.visible = t > 30.5; lName.visible = t > 32;
    };
  },
};

// ── 15. The structure of a cyclone ──────────────────────────────────────────────────────────────
const cycloneStructure: SceneDef = {
  title: 'Parts of a cyclone: eye, eye wall and rain bands',
  duration: 18,
  background: 0x0b1424,
  camera: { pos: [0, 14.0, 15.5], look: [0, 0.2, 0.8] },
  captions: [
    { from: 0, to: 6, text: 'A cyclone is a spinning system of clouds, winds and rain over warm ocean water, with an area of very low pressure at its centre.' },
    { from: 6, to: 12, text: 'EYE: the centre, with the lowest pressure. The wind is calm here and the sky may be clear. EYE WALL: the ring of tall clouds around the eye, with the strongest winds and heaviest rain.' },
    { from: 12, to: 18, text: 'RAIN BANDS: spiral bands of clouds and rain spread outward from the eye wall. The cyclone feeds on warm, moist air from the ocean.' },
  ],
  build({ scene }) {
    studioLights(scene);
    const sea = new THREE.Mesh(new THREE.CylinderGeometry(10, 10, 0.5, 64), std(0x0c4a6e, { rough: 0.25 })); sea.position.y = -0.25; scene.add(sea);
    const spin = new THREE.Group(); scene.add(spin);
    // eye wall: a ring of tall clouds
    const wall = new THREE.Group(); spin.add(wall);
    const wallMat = std(0xe2e8f0, { rough: 0.95, emissive: 0x334155, glow: 0.2 });
    const wallPuffs: THREE.Mesh[] = [];
    for (let i = 0; i < 48; i++) {
      const a = (i / 48) * 6.28, lvl = i % 4;
      const m = new THREE.Mesh(new THREE.SphereGeometry(1, 14, 10), wallMat);
      const r = 1.55 + lvl * 0.14;
      m.position.set(Math.cos(a) * r, 0.7 + lvl * 0.9 + hash(i) * 0.3, Math.sin(a) * r); m.scale.setScalar(0.85 + hash(i + 2) * 0.25);
      wall.add(m); wallPuffs.push(m);
    }
    // rain bands: spiral arms of lower clouds
    const bands = new THREE.Group(); spin.add(bands);
    const bandMat = std(0xcbd5e1, { rough: 0.95, emissive: 0x1e293b, glow: 0.2 });
    for (let arm = 0; arm < 3; arm++) for (let k = 0; k < 26; k++) {
      const f = k / 26, ang = arm * 2.09 + f * 4.2, r = 2.4 + f * 6.2;
      const m = new THREE.Mesh(new THREE.SphereGeometry(1, 12, 9), bandMat);
      m.position.set(Math.cos(ang) * r, 0.5 + (1 - f) * 0.6 + hash(arm * 40 + k) * 0.2, Math.sin(ang) * r);
      m.scale.set(0.9 - f * 0.35, 0.5, 0.9 - f * 0.35); bands.add(m);
    }
    // a calm eye: a clear dark disc and a faint column
    const eye = new THREE.Mesh(new THREE.CylinderGeometry(1.25, 1.25, 0.05, 40), std(0x082f49, { rough: 0.2 })); eye.position.y = 0.02; scene.add(eye);
    const eyeCol = new THREE.Mesh(new THREE.CylinderGeometry(1.2, 1.2, 3.8, 40, 1, true), std(0x4ade80, { opacity: 0.6, double: true, emissive: 0x22c55e, glow: 0.9 })); eyeCol.position.y = 1.9; scene.add(eyeCol);
    const wind = swarm(scene, 90, 0xe0f2fe, 0.05, { glow: 0.9 });
    const le = label('EYE: calm, lowest pressure', { color: '#bbf7d0' }); le.position.set(-3.6, 3.4, 1.0);
    const lw = label('EYE WALL: strongest winds,\nheaviest rain', { color: '#fecaca' }); lw.position.set(3.6, 4.7, 0.5);
    const lr = label('RAIN BANDS', { color: '#bfdbfe' }); lr.position.set(-5.2, 1.4, 4.2);
    const le2 = label('Spinning', { color: '#fde68a' }); le2.position.set(0, 5.8, 0);
    scene.add(le, lw, lr, le2);
    return (t) => {
      spin.rotation.y = t * 0.35;   // anticlockwise seen from above, as north of the equator
      for (let i = 0; i < 90; i++) {
        const f = frac(i / 90 + t * 0.05);
        const r = lerp(8.5, 1.7, f), a = hash(i) * 6.28 - f * 4.5 - t * 0.0;
        const y = f > 0.88 ? 0.6 + (f - 0.88) * 30 : 0.5;
        wind.set(i, Math.cos(a) * r, y, Math.sin(a) * r, 1);
      }
      wind.commit();
      wallPuffs.forEach((m, i) => m.scale.setScalar((0.85 + hash(i + 2) * 0.25) * (1 + Math.sin(t * 2 + i) * 0.04)));
      le.visible = t > 6 && t < 12; lw.visible = t > 9 && t < 14; lr.visible = t > 12; le2.visible = t < 6;
      wallMat.color.setHex(t > 9 && t < 12 ? 0xfca5a5 : 0xe2e8f0);
      // first the wall turns clear so that the calm eye inside it can be seen
      const seeThrough = t > 6 && t < 9;
      wallMat.transparent = true; wallMat.opacity = seeThrough ? 0.14 : 1; wallMat.depthWrite = !seeThrough;
      bandMat.color.setHex(t > 12 ? 0x93c5fd : 0xcbd5e1);
      eyeCol.visible = t > 5;
    };
  },
};

// ── 16. A cyclone reaching the land ─────────────────────────────────────────────────────────────
const cycloneLand: SceneDef = {
  title: 'A cyclone reaches the land: storm surge and weakening',
  duration: 22,
  background: 0x0b1424,
  camera: { pos: [0, 6.4, 15.5], look: [0, 1.8, 0] },
  captions: [
    { from: 0, to: 6, text: 'Over the warm ocean the cyclone keeps getting its fuel: warm, moist air. As long as it stays over warm sea water it grows stronger.' },
    { from: 6, to: 12, text: 'Near the coast the strong winds push the sea water towards the shore as a wall of water 3 to 12 metres high: the STORM SURGE.' },
    { from: 12, to: 22, text: 'Once the cyclone reaches land, its supply of warm, moist air is cut off. It slowly loses strength and dies out, but the damage it leaves can take months or years to repair.' },
  ],
  build({ scene }) {
    studioLights(scene);
    const seaMat = std(0x0c4a6e, { rough: 0.25, opacity: 0.92 });
    box(scene, 9, 0.6, 7, seaMat, -4.5, -0.3, 0);
    box(scene, 9, 0.9, 7, std(0x4d7c0f, { rough: 0.95 }), 4.5, -0.45, 0);
    // houses and trees on the coast
    for (let i = 0; i < 4; i++) { box(scene, 0.9, 0.8, 0.9, std(0xfde68a), 1.6 + i * 1.4, 0.4, -1 + (i % 2) * 1.6); box(scene, 0.15, 0.6, 0.15, std(0x78350f), 2.1 + i * 1.3, 0.3, 2.0); }
    const surge = box(scene, 2.2, 1, 7, std(WATER, { opacity: 0.75, rough: 0.15 }), 0, 0.5, 0);
    const cy = new THREE.Group(); scene.add(cy);
    const mat = std(0xe2e8f0, { rough: 0.95, emissive: 0x334155, glow: 0.25 });
    const pf: THREE.Mesh[] = [];
    for (let arm = 0; arm < 3; arm++) for (let k = 0; k < 18; k++) {
      const f = k / 18, ang = arm * 2.09 + f * 3.6, r = 0.7 + f * 2.2;
      const m = new THREE.Mesh(new THREE.SphereGeometry(0.75, 12, 9), mat);
      m.position.set(Math.cos(ang) * r, hash(arm * 30 + k) * 0.4, Math.sin(ang) * r); m.scale.y = 0.6; cy.add(m); pf.push(m);
    }
    const fuel = swarm(scene, 60, WARM, 0.08, { glow: 1.0 });
    const arrowF = arrow(scene, 0xfb923c, 0.09);
    const lf = label('Fuel: warm, moist air\nfrom the ocean', { color: '#fed7aa' }); lf.position.set(-4.6, 5.8, 0);
    const ls = label('STORM SURGE:\nwall of water', { color: '#bae6fd' }); ls.position.set(-0.6, 3.0, 2.5);
    const lo = label('Fuel cut off:\nit weakens', { color: '#fecaca' }); lo.position.set(4.2, 5.6, 0);
    scene.add(lf, ls, lo);
    return (t) => {
      const move = smooth(t, 0, 13);
      const x = lerp(-6.2, 4.8, move);
      const onLand = smooth(t, 11, 14);
      cy.position.set(x, 3.6 - onLand * 0.8, 0);
      cy.rotation.y = t * (1.0 - onLand * 0.7);
      const s = 1 + smooth(t, 0, 6) * 0.25 - onLand * 0.65;
      cy.scale.setScalar(Math.max(s, 0.25));
      mat.opacity = 1; mat.color.setRGB(lerp(0.89, 0.55, onLand), lerp(0.91, 0.6, onLand), lerp(0.94, 0.66, onLand));
      // fuel streams up from the sea under the cyclone while it is over the water
      const over = 1 - smooth(t, 9, 12);
      for (let i = 0; i < 60; i++) {
        const f = frac(i / 60 + t * 0.12);
        fuel.set(i, x + (hash(i) - 0.5) * 3.2, 0.2 + f * 2.8, (hash(i + 4) - 0.5) * 3.2, over * (1 - f * 0.3));
      }
      fuel.commit();
      arrowF.set(V(x, 0.3, 2.6), V(x, 2.4, 2.6), over > 0.2);
      // the storm surge: a wall of water that rushes up the coast between 6 and 12 s
      const sg = smooth(t, 6, 11) * (1 - smooth(t, 16, 20));
      surge.visible = sg > 0.01;
      surge.scale.set(1, 0.3 + sg * 2.0, 1);
      surge.position.set(lerp(-1.2, 2.4, smooth(t, 6, 12)), 0.15 + sg * 1.0, 0);
      lf.visible = t < 12; ls.visible = t >= 6 && t < 14; lo.visible = t >= 13;
    };
  },
};

export const SCENES_C: Record<string, SceneDef> = {
  'breeze': breeze,
  'storm': storm,
  'thunder': thunder,
  'conductor': conductor,
  'cyclone-form': cycloneForm,
  'cyclone-structure': cycloneStructure,
  'cyclone-land': cycloneLand,
};
void clamp;
