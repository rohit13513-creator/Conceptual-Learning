import { THREE, V, std, label, arrow, box, smooth, lerp, clamp, hash, earthBall, moonBall, sunBall, stars } from './kit3d';
import type { SceneDef } from './engine';

// Keeping Time with the Skies (Class VIII Science): why the Moon shows phases, why it rises about 50 minutes later every day,
// why there is no eclipse every month, and how the sunrise point moves through the year. Space scenes use a violet and blue
// backdrop with bright colours; the daylight scene uses a dawn sky.

const SPACE: [number, number, number] = [0x1d2f9c, 0x5a1f9e, 0x10206b];
const D2R = Math.PI / 180;
const CREAM = 0xfff1b8, NIGHT = 0x222d62, ORANGE = 0xf97316, CYAN = 0x22d3ee, PINK = 0xec4899, GOLD = 0xffc83d, LIME = 0x84cc16;

/** the lights of a space scene: strong sunlight from the left and a soft violet fill so that the dark side is dim but still coloured */
function spaceLights(scene: THREE.Object3D, sunAt: [number, number, number] = [-10, 0.3, 0]) {
  scene.add(new THREE.HemisphereLight(0x9db4ff, 0x3b1a6b, 0.3));
  const sun = new THREE.DirectionalLight(0xfff0cf, 2.7);
  sun.position.set(...sunAt);
  scene.add(sun);
}
const thinRing = (parent: THREE.Object3D, radius: number, color: number, tube = 0.03) => {
  const m = new THREE.Mesh(new THREE.TorusGeometry(radius, tube, 8, 160), std(color, { emissive: color, glow: 0.9, rough: 0.4 }));
  m.rotation.x = Math.PI / 2;
  parent.add(m);
  return m;
};
/** a flat sector between two directions (angles in degrees, anticlockwise as seen from above), lying in the orbit plane */
const sectorGeo = (r: number, from: number, to: number) => new THREE.CircleGeometry(r, 40, from * D2R, Math.max(to - from, 0.01) * D2R);

// ── 1. Why the Moon shows phases ───────────────────────────────────────────────────────────────
const PHASE_NAMES: { to: number; name: string }[] = [
  { to: 12, name: 'New Moon' }, { to: 78, name: 'Crescent (waxing)' }, { to: 102, name: 'Half Moon (waxing)' }, { to: 168, name: 'Gibbous (waxing)' },
  { to: 192, name: 'Full Moon' }, { to: 258, name: 'Gibbous (waning)' }, { to: 282, name: 'Half Moon (waning)' }, { to: 348, name: 'Crescent (waning)' }, { to: 361, name: 'New Moon' },
];
const moonPhases: SceneDef = {
  title: 'Why the Moon shows phases',
  duration: 26,
  background: 0x10206b,
  backdrop: SPACE,
  camera: { pos: [0.5, 10.2, 7.6], look: [0.2, 0, 0.2] },
  captions: [
    { from: 0, to: 4, text: 'The Sun always lights up the half of the Moon that faces it. The other half stays dark. Right now the dark half faces the Earth: New Moon. (Sizes and distances are not to scale.)' },
    { from: 4, to: 9, text: 'The Moon goes round the Earth. Only one half of it faces the Earth, and we see only its lit part. A thin curve grows into a half: the waxing period.' },
    { from: 9, to: 14, text: 'More than half is seen (gibbous), and on the far side of the orbit the whole lit half faces us: Full Moon.' },
    { from: 14, to: 19, text: 'Now the lit part we see becomes smaller each day: the waning period.' },
    { from: 19, to: 26, text: 'It shrinks to a thin curve and then to nothing, and the cycle starts again. One cycle takes about 29.5 days.' },
  ],
  build({ scene, camera }) {
    spaceLights(scene);
    stars(scene, 260, 45);
    const R = 4.2;
    const sun = sunBall(scene, 1.4); sun.position.set(-10.2, 0, 0);
    const rays = [-3.2, -1.6, 0, 1.6, 3.2].map(() => arrow(scene, GOLD, 0.05));
    rays.forEach((a, i) => a.set(V(-8.2, 0.05, -3.2 + i * 1.6), V(-5.9, 0.05, -3.2 + i * 1.6)));
    const earth = earthBall(scene, 1.0);
    thinRing(scene, R, CYAN);
    const moon = moonBall(scene, 0.72);
    const sight = arrow(scene, ORANGE, 0.035);

    // what a person on the Earth sees: a round screen, a bright part and a dark part
    const screen = new THREE.Group();
    screen.position.set(6.9, 0.4, -0.9);
    screen.rotation.x = -Math.atan2(10.2, 7.6);   // faces the camera
    scene.add(screen);
    const basic = (c: number) => new THREE.MeshBasicMaterial({ color: c, side: THREE.DoubleSide });
    const base = new THREE.Mesh(new THREE.CircleGeometry(1.15, 48), basic(NIGHT));
    const half = new THREE.Shape(); half.absarc(0, 0, 1.15, -Math.PI / 2, Math.PI / 2, false); half.closePath();
    const halfGeo = new THREE.ShapeGeometry(half, 48);
    const lit = new THREE.Mesh(halfGeo, basic(CREAM)); lit.position.z = 0.01;
    const ell = new THREE.Mesh(halfGeo, basic(NIGHT)); ell.position.z = 0.02;
    const rim = new THREE.Mesh(new THREE.TorusGeometry(1.15, 0.05, 8, 64), basic(0x67e8f9)); rim.position.z = 0.03;
    screen.add(base, lit, ell, rim);

    const names = PHASE_NAMES.map((p) => { const l = label('Moon as seen from the Earth: ' + p.name, { color: '#fde68a' }); l.position.copy(screen.position); scene.add(l); return l; });
    const lSun = label('Sun', { color: '#fde047' }); lSun.position.set(-10.2, 0, 0);
    const lRay = label('Sunlight', { color: '#fed7aa' }); lRay.position.set(-7, 0, 1.2);
    const lEarth = label('Earth', { color: '#7dd3fc' }); lEarth.position.set(0, 0, 0);
    const lOrbit = label("Moon's orbit", { color: '#67e8f9' }); lOrbit.position.set(0, 0, R);
    scene.add(lSun, lRay, lEarth, lOrbit);

    return (t) => {
      const deg = clamp((t - 4) / 20) * 360;
      const phi = deg * D2R;
      moon.position.set(-R * Math.cos(phi), 0, R * Math.sin(phi));
      moon.rotation.y = Math.atan2(-moon.position.x, -moon.position.z);
      earth.rotation.y = t * 1.3;
      const dir = moon.position.clone().normalize();
      sight.set(dir.clone().multiplyScalar(1.08), moon.position.clone().sub(dir.clone().multiplyScalar(0.8)));
      const k = Math.cos(phi), waxing = deg < 180, s = waxing ? 1 : -1, crescent = k > 0;
      lit.scale.x = s;
      ell.scale.x = (crescent ? s : -s) * Math.max(Math.abs(k), 0.001);
      (ell.material as THREE.MeshBasicMaterial).color.setHex(crescent ? NIGHT : CREAM);
      const idx = PHASE_NAMES.findIndex((p) => deg < p.to);
      names.forEach((l, i) => { l.visible = i === idx; });
    };
  },
};

// ── 2. The Moon rises about 50 minutes later each day ──────────────────────────────────────────────
const moonriseDelay: SceneDef = {
  title: 'Why the Moon rises about 50 minutes later every day',
  duration: 20,
  background: 0x10206b,
  backdrop: SPACE,
  camera: { pos: [0, 11.6, 5.6], look: [0, 0, 0.2] },
  captions: [
    { from: 0, to: 3.5, text: 'Today the Moon is overhead for the person on the Earth: the orange arrow points straight at it.' },
    { from: 3.5, to: 9.5, text: 'The Earth turns once in 24 hours. In the same time the Moon moves ahead in its orbit, by about 12 degrees.' },
    { from: 9.5, to: 13.5, text: 'After one turn the arrow points to the same place in the sky as yesterday (the faint Moon), but the Moon has moved on. The Earth must turn a little more.' },
    { from: 13.5, to: 20, text: 'The Earth turns 15 degrees in an hour, which is 1 degree in 4 minutes. For 12 degrees: 12 × 4 = about 50 minutes. So the Moon comes 50 minutes later each day.' },
  ],
  build({ scene }) {
    spaceLights(scene);
    stars(scene, 240, 45);
    const Re = 1.4, Rm = 4.7, T0 = 62;
    const earth = earthBall(scene, Re);
    thinRing(scene, Rm, CYAN, 0.025);
    const moon = moonBall(scene, 0.62);
    const ghost = new THREE.Mesh(new THREE.SphereGeometry(0.62, 24, 16), std(0xffffff, { opacity: 0.28, rough: 0.9 }));
    scene.add(ghost);
    const at = (deg: number, r: number) => V(r * Math.cos(deg * D2R), 0, -r * Math.sin(deg * D2R));
    ghost.position.copy(at(T0, Rm));
    // the person: a red pin standing on the Earth's surface (it turns with the Earth)
    const pin = new THREE.Group(); earth.add(pin);
    const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.5, 10), std(0xef4444, { emissive: 0xef4444, glow: 0.5 }));
    stem.position.set(Re + 0.22, 0, 0); stem.rotation.z = Math.PI / 2;
    const head = new THREE.Mesh(new THREE.SphereGeometry(0.2, 16, 12), std(0xef4444, { emissive: 0xef4444, glow: 0.6 }));
    head.position.set(Re + 0.55, 0, 0);
    pin.add(stem, head);
    const look = arrow(scene, ORANGE, 0.05);
    const gap = new THREE.Mesh(sectorGeo(Rm - 0.3, 0, 1), new THREE.MeshBasicMaterial({ color: PINK, transparent: true, opacity: 0.45, side: THREE.DoubleSide, depthWrite: false }));
    gap.rotation.x = -Math.PI / 2; gap.position.y = 0.02; scene.add(gap);
    let lastGap = '';

    const lE = label('Earth', { color: '#7dd3fc' }); lE.position.set(0, 0, 0);
    const lP = label('Person on the Earth', { color: '#fecaca' }); lP.position.set(-2, 0, 0);
    const lM = label('Moon', { color: '#fef3c7' }); lM.position.set(-1, 0, 0);
    const lG = label('Where the Moon was at the start', { color: '#e2e8f0' }); lG.position.set(3, 0, 0);
    const lW = label('Extra turn needed: about 12 degrees', { color: '#fbcfe8' }); lW.position.set(5, 0, 0);
    scene.add(lE, lP, lM, lG, lW);

    return (t) => {
      // the Moon creeps ahead 12 degrees during one turn of the Earth (3.5 s to 9.5 s)
      const mDeg = T0 + 12 * smooth(t, 3.5, 9.5);
      // the Earth: one full turn, then the extra 12 degrees
      const eDeg = T0 + 360 * smooth(t, 3.5, 9.5) + (mDeg - T0 > 0 ? 12 * smooth(t, 10.2, 13.2) : 0);
      earth.rotation.y = eDeg * D2R;
      moon.position.copy(at(mDeg, Rm));
      moon.rotation.y = Math.atan2(-moon.position.x, -moon.position.z);
      const dirDeg = eDeg;
      look.set(at(dirDeg, Re + 0.8), at(dirDeg, Re + 3.2));
      ghost.visible = t > 3.4 && t < 18.5;
      lG.visible = ghost.visible && t > 9;
      // the unfinished turn between the arrow and the Moon
      const a = (((eDeg % 360) + 360) % 360), b = mDeg;
      const want = t > 9.2 && b - a > 0.05 && b - a < 60 ? `${a.toFixed(1)}|${b.toFixed(1)}` : '';
      if (want !== lastGap) {
        lastGap = want;
        gap.visible = want !== '';
        if (want) { gap.geometry.dispose(); gap.geometry = sectorGeo(Rm - 0.3, a, b); }
      }
      lW.visible = gap.visible;
    };
  },
};

// ── 3. Why there is no eclipse every month ───────────────────────────────────────────────────────
const eclipseTilt: SceneDef = {
  title: 'Why there is no eclipse every month',
  duration: 30,
  background: 0x10206b,
  backdrop: SPACE,
  camera: { pos: [1.2, 5.6, 9.8], look: [0.2, 0.2, 0] },
  captions: [
    { from: 0, to: 6, text: "The Moon's orbit (pink ring) is slightly tilted to the Earth's orbit plane (blue disc). The tilt is drawn bigger than the real 5 degrees so that you can see it." },
    { from: 6, to: 13, text: "On the Full Moon and New Moon days here the Moon passes above or below the line from the Sun to the Earth. Its shadow misses the Earth, and the Earth's shadow misses the Moon: no eclipse." },
    { from: 13, to: 17, text: "Some months later the Earth has moved on round the Sun. Now the places where the Moon's orbit crosses the blue plane line up with the Sun." },
    { from: 17, to: 30, text: "Now the Full Moon goes through the Earth's shadow and turns red: a lunar eclipse. The New Moon passes exactly between the Sun and the Earth and its shadow falls on the Earth: a solar eclipse." },
  ],
  build({ scene }) {
    spaceLights(scene, [-10, 0.2, 0]);
    stars(scene, 240, 45);
    const R = 3.6, TILT = 17 * D2R;
    const sun = sunBall(scene, 1.2); sun.position.set(-8.6, 0, 0);
    box(scene, 7.6, 0.04, 0.04, std(GOLD, { emissive: GOLD, glow: 0.9 }), -4.35, 0, 0);        // the line from the Sun to the Earth
    const plane = new THREE.Mesh(new THREE.CircleGeometry(5.3, 64), new THREE.MeshBasicMaterial({ color: 0x2fb5e8, transparent: true, opacity: 0.22, side: THREE.DoubleSide, depthWrite: false }));
    plane.rotation.x = -Math.PI / 2; plane.position.y = -0.005; scene.add(plane);
    const planeEdge = new THREE.Mesh(new THREE.TorusGeometry(5.3, 0.022, 6, 120), std(0x38bdf8, { emissive: 0x38bdf8, glow: 0.9 }));
    planeEdge.rotation.x = Math.PI / 2; scene.add(planeEdge);
    const earth = earthBall(scene, 0.75);
    const shadow = new THREE.Mesh(new THREE.ConeGeometry(0.78, 9, 28, 1, true), new THREE.MeshBasicMaterial({ color: 0x0b0620, transparent: true, opacity: 0.34, side: THREE.DoubleSide, depthWrite: false }));
    shadow.rotation.z = -Math.PI / 2; shadow.position.set(4.7, 0, 0); scene.add(shadow);   // wide end at the Earth, narrowing away from the Sun
    const orbit = new THREE.Group(); scene.add(orbit);          // turned about the vertical axis as the months pass
    const ring = new THREE.Group(); orbit.add(ring);             // tilted about the line of nodes
    const rm = new THREE.Mesh(new THREE.TorusGeometry(R, 0.03, 8, 140), std(PINK, { emissive: PINK, glow: 0.9, rough: 0.4 }));
    rm.rotation.x = Math.PI / 2; ring.add(rm); ring.rotation.x = -TILT;
    const moon = moonBall(scene, 0.4);
    const moonMat = moon.material as THREE.MeshStandardMaterial;
    const spot = new THREE.Mesh(new THREE.CircleGeometry(0.2, 24), new THREE.MeshBasicMaterial({ color: 0x050308, side: THREE.DoubleSide }));
    spot.rotation.y = Math.PI / 2; spot.position.set(-0.77, 0, 0); spot.scale.setScalar(1.5); spot.visible = false; scene.add(spot);
    const umbra = new THREE.Mesh(new THREE.ConeGeometry(0.4, 2.7, 24, 1, true), new THREE.MeshBasicMaterial({ color: 0x03020a, transparent: true, opacity: 0.55, side: THREE.DoubleSide, depthWrite: false }));
    umbra.rotation.z = -Math.PI / 2; umbra.position.set(-2.1, 0, 0); umbra.visible = false; scene.add(umbra);

    const lSun = label('Sun', { color: '#fde047' }); lSun.position.set(-8.6, 0, 0);
    const lE = label('Earth', { color: '#7dd3fc' }); lE.position.set(0, 0, 0);
    const lOrb = label("Moon's orbit (tilted)", { color: '#f9a8d4' }); lOrb.position.set(0, 1.3, 2.4);
    const lPl = label("Earth's orbit plane", { color: '#7dd3fc' }); lPl.position.set(3.6, 0, 3.4);
    const lLun = label('Lunar eclipse: Moon in the Earth\u2019s shadow', { color: '#fecaca' }); lLun.position.set(3.4, 0.4, 0);
    const lSol = label('Solar eclipse: Moon\u2019s shadow falls on the Earth', { color: '#fde68a' }); lSol.position.set(-2.2, 0, 0);
    scene.add(lSun, lE, lOrb, lPl, lLun, lSol);

    return (t) => {
      // the line of nodes (where the Moon's orbit crosses the blue plane) turns from across the Sun line to along it, between 13 s and 17 s
      const psi = 90 * (1 - smooth(t, 13, 17)) * D2R;            // 90 degrees: across the Sun to Earth line; 0: along it
      orbit.rotation.y = psi;
      const lap = t < 13 ? t / 6.5 : t < 17 ? 2 : 2 + (t - 17) / 6.5;
      const phi = (lap * 360 + 90) * D2R;                        // starts at the top of the ring
      const p = new THREE.Vector3(R * Math.cos(phi), R * Math.sin(phi) * Math.sin(TILT), R * Math.sin(phi) * Math.cos(TILT));
      moon.position.copy(p.applyAxisAngle(V(0, 1, 0), psi));
      moon.rotation.y = Math.atan2(-moon.position.x, -moon.position.z);
      const sx = moon.position.x, off = Math.hypot(moon.position.y, moon.position.z);
      const inShadow = sx > 0.5 && off < 0.5;                    // a lunar eclipse: the Moon is behind the Earth, inside the shadow
      const sol = sx < -0.5 && off < 0.35;                         // a solar eclipse: the Moon is in front of the Earth, on the Sun line
      moonMat.color.setHex(inShadow ? 0xc2410c : 0xffffff);
      moonMat.emissive.setHex(inShadow ? 0x7f1d1d : 0x000000); moonMat.emissiveIntensity = inShadow ? 0.55 : 0;
      spot.visible = sol; umbra.visible = sol;
      lLun.visible = inShadow; lSol.visible = sol;
    };
  },
};

// ── 4. The sunrise point moves through the year ────────────────────────────────────────────────────
// The Sun rises over a far sea horizon (so it can never look as if it comes out of the land) and the picture rests for a few
// seconds at the four important dates: 21 December, 21 March, 21 June and 23 September.
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
// [time, u] where u is the part of the year (0 = 21 December, 0.25 = 21 March, 0.5 = 21 June, 0.75 = 23 September)
const SUN_STOPS: [number, number][] = [[0, 0], [6, 0], [13, 0.25], [18, 0.25], [25, 0.5], [31, 0.5], [38, 0.75], [43, 0.75], [50, 1], [56, 1]];
const sunriseShift: SceneDef = {
  title: 'Where the Sun rises through the year',
  duration: 56,
  background: 0x3a63b8,
  backdrop: [0x2347a0, 0xffc58a, 0xffb36b],
  camera: { pos: [0, 1.8, 0], look: [10, 2.2, 0] },
  captions: [
    { from: 0, to: 6, text: 'You stand on the shore and face East just as the Sun rises over the far horizon of the sea. Around 21 December the Sun rises as far to the South (your right) as it ever does.' },
    { from: 6, to: 13, text: 'Now watch the place of sunrise day by day. From December to March it moves towards the North (your left). The orange dots mark where the Sun rose at the start of each month. This half of the year is Uttarayan.' },
    { from: 13, to: 18, text: 'Around 21 March the Sun rises exactly in the East. The picture waits here for a moment.' },
    { from: 18, to: 25, text: 'From March to June the place of sunrise keeps moving towards the North.' },
    { from: 25, to: 31, text: 'Around 21 June the Sun rises as far to the North (your left) as it ever does. This is a solstice: the sunrise point now turns back.' },
    { from: 31, to: 38, text: 'From June to September the place of sunrise moves back towards the South (your right). This half of the year is Dakshinayan.' },
    { from: 38, to: 43, text: 'Around 23 September the Sun again rises exactly in the East.' },
    { from: 43, to: 50, text: 'From September to December it keeps moving towards the South.' },
    { from: 50, to: 56, text: 'Back at 21 December, the other solstice. The cycle repeats every year and is closely linked to the seasons.' },
  ],
  build({ scene }) {
    scene.add(new THREE.HemisphereLight(0xfff1d6, 0x4d7c2a, 1.15));
    const sunLight = new THREE.DirectionalLight(0xffe2b0, 1.2); sunLight.position.set(30, 6, 0); scene.add(sunLight);
    const FAR = 120, NEAR = 14, MAX = 25;
    const at = (azDeg: number, y: number, d = FAR) => V(d * Math.cos(azDeg * D2R), y, -d * Math.sin(azDeg * D2R)); // north (left) is a positive angle
    // the sea reaches the horizon; the shore with the markers is close to the viewer
    const sea = new THREE.Mesh(new THREE.CircleGeometry(190, 48), std(0x1f86d6, { rough: 1 })); sea.rotation.x = -Math.PI / 2; sea.position.y = -0.35; scene.add(sea);
    const sand = new THREE.Mesh(new THREE.CircleGeometry(15.5, 40), std(0xf1d9a0, { rough: 1 })); sand.rotation.x = -Math.PI / 2; sand.position.y = -0.08; scene.add(sand);
    const grass = new THREE.Mesh(new THREE.CircleGeometry(13.5, 40), std(0x58b947, { rough: 1 })); grass.rotation.x = -Math.PI / 2; scene.add(grass);
    const tree = new THREE.Group(); tree.position.copy(at(18, 0, NEAR)); scene.add(tree);
    box(tree, 0.3, 1.8, 0.3, std(0x8a5a2b), 0, 0.9, 0);
    const crown = new THREE.Mesh(new THREE.SphereGeometry(1.1, 16, 12), std(0x22a24a)); crown.position.y = 2.6; tree.add(crown);
    const pole = new THREE.Group(); pole.position.copy(at(-4, 0, NEAR)); scene.add(pole);
    box(pole, 0.16, 5, 0.16, std(0xb91c1c), 0, 2.5, 0);
    box(pole, 1.0, 0.22, 0.22, std(0xfbbf24), 0, 4.7, 0);
    const home = new THREE.Group(); home.position.copy(at(-34, 0, NEAR + 1)); scene.add(home);
    box(home, 3, 2, 2.4, std(0xfde68a), 0, 1, 0);
    const roof = new THREE.Mesh(new THREE.ConeGeometry(2.4, 1.3, 4), std(0xdc2626)); roof.position.y = 2.6; roof.rotation.y = Math.PI / 4; home.add(roof);
    // the Sun sits on the far horizon of the sea, half hidden by it
    const sun = new THREE.Group(); scene.add(sun);
    sun.add(new THREE.Mesh(new THREE.SphereGeometry(5, 28, 20), new THREE.MeshBasicMaterial({ color: 0xffd23f })));
    sun.add(new THREE.Mesh(new THREE.SphereGeometry(8.5, 24, 16), new THREE.MeshBasicMaterial({ color: 0xff9f1c, transparent: true, opacity: 0.3, depthWrite: false })));
    // the golden path of light on the water
    const streak = new THREE.Group(); scene.add(streak);
    const sp = new THREE.Mesh(new THREE.PlaneGeometry(90, 7), new THREE.MeshBasicMaterial({ color: 0x9a5a14, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false }));
    sp.rotation.x = -Math.PI / 2; sp.position.set(75, -0.3, 0); streak.add(sp);
    const azAt = (u: number) => -MAX * Math.cos(2 * Math.PI * u);   // u = 0 is 21 December, 0.5 is 21 June
    // one orange dot on the horizon for the start of each month, left behind as the Sun passes
    const marks = Array.from({ length: 12 }, (_, j) => {
      const mf = 12 + j;                                           // 1 January, 1 February, ... 1 December of the next year
      const uj = (mf - 11.67) / 12;
      const k = new THREE.Mesh(new THREE.SphereGeometry(1.5, 14, 10), new THREE.MeshBasicMaterial({ color: 0xff5a00 }));
      k.position.copy(at(azAt(uj), 0.1, FAR - 3)); k.visible = false; scene.add(k);
      return { k, uj };
    });
    const dir = arrow(scene, LIME, 0.12);

    const lN = label('North', { color: '#bbf7d0' }); lN.position.copy(at(26, 3, 30));
    const lEst = label('East', { color: '#fde68a' }); lEst.position.copy(at(0, 3, 30));
    const lS = label('South', { color: '#fecaca' }); lS.position.copy(at(-26, 3, 30));
    scene.add(lN, lEst, lS);
    const lm = MONTHS.map((m) => { const l = label('Sunrise: ' + m, { color: '#fff7ed' }); scene.add(l); return l; });
    const lUt = label('Uttarayan: sunrise moves north', { color: '#bbf7d0' }); lUt.position.copy(at(0, 5, 30));
    const lDk = label('Dakshinayan: sunrise moves south', { color: '#fed7aa' }); lDk.position.copy(at(0, 5, 30));
    const lEq = label('Rises exactly in the East', { color: '#fef08a' });
    const lSol = label('Solstice: the sunrise point turns back', { color: '#fef08a' });
    scene.add(lUt, lDk, lEq, lSol);

    // the part of the year at time t: it stops at the four important dates
    const uAt = (t: number) => {
      for (let i = 1; i < SUN_STOPS.length; i++) {
        const [t1, u1] = SUN_STOPS[i], [t0, u0] = SUN_STOPS[i - 1];
        if (t <= t1) return u1 === u0 ? u0 : lerp(u0, u1, smooth(t, t0, t1));
      }
      return 1;
    };
    return (t) => {
      const u = uAt(t);
      const az = azAt(u);
      const rise = smooth(t, 0.3, 3.2);                            // at the very start the Sun climbs up from below the sea
      sun.position.copy(at(az, lerp(-7, 0.4, rise)));
      streak.rotation.y = az * D2R; streak.visible = rise > 0.3;
      const mf = 11.67 + 12 * u;
      const mi = Math.floor(((mf % 12) + 12) % 12);
      lm.forEach((l, i) => { l.visible = i === mi; l.position.copy(at(az, 8, FAR - 20)); });
      marks.forEach((m) => { m.k.visible = u >= m.uj - 1e-6 && t >= 6; });
      const moving = SUN_STOPS.some(([t1, u1], i) => i > 0 && t > SUN_STOPS[i - 1][0] && t < t1 && u1 !== SUN_STOPS[i - 1][1]);
      const north = moving && t < 28, south = moving && t >= 28;
      dir.set(at(north ? 0 : 26, 6.2, 30), at(north ? 26 : 0, 6.2, 30), moving);
      lUt.visible = north; lDk.visible = south;
      const hold = !moving && t >= 6;
      lEq.visible = hold && Math.abs(az) < 2.4;
      lSol.visible = hold && Math.abs(az) > 20;
      lEq.position.copy(at(az, 14, FAR - 20)); lSol.position.copy(at(az, 14, FAR - 20));
    };
  },
};

export const SCENES_D: Record<string, SceneDef> = {
  'moon-phases': moonPhases,
  'moonrise-delay': moonriseDelay,
  'eclipse-tilt': eclipseTilt,
  'sunrise-shift': sunriseShift,
};
void lerp;
