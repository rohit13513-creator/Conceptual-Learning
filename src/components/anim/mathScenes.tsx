import React from 'react';
import { TRI_SCENES } from './triScenes';
import { CIR_SCENES } from './cirScenes';
import { SK_SCENES } from './skScenes';

// The moving graphs for Class X Maths "Polynomials". Each scene draws one frame for a time t between 0 and 1 and says, in
// words below the picture, what that frame shows. Every point is worked out from the polynomial itself.

export const VIEW = { w: 600, h: 380 };
export interface Frame { picture: React.ReactNode; readout: string; caption: string; good?: boolean }
export interface MathScene { title: string; seconds: number; frame: (t: number) => Frame }

const INK = '#0f172a', GREY = '#64748b', BLUE = '#2563eb', GREEN = '#16a34a', RED = '#dc2626', PURPLE = '#7c3aed', ORANGE = '#ea580c';

const num = (v: number, places = 2) => { const r = Math.round(v * 10 ** places) / 10 ** places; return (r === 0 ? '0' : String(Math.abs(r))).replace(/^/, r < 0 ? '−' : ''); };
const smooth = (x: number) => (x <= 0 ? 0 : x >= 1 ? 1 : x * x * (3 - 2 * x));
/** a value that goes through the stops in turn, resting at each one; t runs 0 to 1 */
function through(t: number, stops: number[], rest = 0.45): number {
  const n = stops.length - 1;
  const at = Math.min(n - 1e-9, Math.max(0, t * n));
  const i = Math.floor(at), f = at - i;
  return stops[i] + (stops[i + 1] - stops[i]) * smooth((f - rest) / (1 - rest));
}

interface Plane { X: (x: number) => number; Y: (y: number) => number; base: React.ReactNode }
function plane(xr: [number, number], yr: [number, number], ystep = 1): Plane {
  const L = 34, T = 14, W = 540, H = 340;
  const X = (x: number) => L + ((x - xr[0]) / (xr[1] - xr[0])) * W;
  const Y = (y: number) => T + H - ((y - yr[0]) / (yr[1] - yr[0])) * H;
  const xs: number[] = [], ys: number[] = [];
  for (let x = Math.ceil(xr[0]); x <= xr[1]; x++) xs.push(x);
  for (let y = Math.ceil(yr[0] / ystep) * ystep; y <= yr[1]; y += ystep) ys.push(y);
  const base = (
    <g>
      {xs.map((x) => <line key={'x' + x} x1={X(x)} x2={X(x)} y1={T} y2={T + H} stroke="#e2e8f0" />)}
      {ys.map((y) => <line key={'y' + y} x1={L} x2={L + W} y1={Y(y)} y2={Y(y)} stroke="#e2e8f0" />)}
      <line x1={L} x2={L + W + 8} y1={Y(0)} y2={Y(0)} stroke={GREY} strokeWidth={1.8} />
      <line x1={X(0)} x2={X(0)} y1={T - 6} y2={T + H} stroke={GREY} strokeWidth={1.8} />
      {xs.map((x) => <text key={'tx' + x} x={X(x)} y={T + H + 17} fontSize={11} fill={GREY} textAnchor="middle">{num(x)}</text>)}
      {ys.map((y) => <text key={'ty' + y} x={L - 8} y={Y(y) + 4} fontSize={11} fill={GREY} textAnchor="end">{num(y)}</text>)}
      <text x={L + W + 16} y={Y(0) + 4} fontSize={13} fontWeight={700} fill={GREY}>x</text>
      <text x={X(0) + 8} y={T - 2} fontSize={13} fontWeight={700} fill={GREY}>y</text>
    </g>
  );
  return { X, Y, base };
}
/** the graph of f, drawn only inside the plane */
function graph(pl: Plane, f: (x: number) => number, xr: [number, number], color: string, width = 3): React.ReactNode {
  const pts: string[] = [];
  for (let i = 0; i <= 300; i++) { const x = xr[0] + ((xr[1] - xr[0]) * i) / 300; pts.push(`${pl.X(x).toFixed(1)},${pl.Y(f(x)).toFixed(1)}`); }
  return (
    <g>
      <clipPath id="ma-clip"><rect x={34} y={14} width={540} height={340} /></clipPath>
      <polyline clipPath="url(#ma-clip)" points={pts.join(' ')} fill="none" stroke={color} strokeWidth={width} strokeLinejoin="round" />
    </g>
  );
}
const dot = (pl: Plane, x: number, y: number, color: string, r = 7, key?: string) => <circle key={key} cx={pl.X(x)} cy={pl.Y(y)} r={r} fill={color} stroke="#fff" strokeWidth={2} />;

// ── 1. a point walks along the parabola: p(x) is its height, and a zero is where the height is 0 ──
const walk: MathScene = {
  title: 'A point moving along the graph of y = x^2 − 3x − 4',
  seconds: 16,
  frame: (t) => {
    const x = through(t, [-2, -1, 1.5, 4, 5], 0.4);
    const p = x * x - 3 * x - 4, zero = Math.abs(p) < 0.05;
    const pl = plane([-3, 6], [-7, 7]);
    return {
      picture: <g>{pl.base}{graph(pl, (v) => v * v - 3 * v - 4, [-3, 6], BLUE)}
        <line x1={pl.X(x)} x2={pl.X(x)} y1={pl.Y(0)} y2={pl.Y(p)} stroke={ORANGE} strokeWidth={3} strokeDasharray="6 4" />
        {dot(pl, x, p, zero ? GREEN : RED, 9)}{dot(pl, x, 0, INK, 4)}</g>,
      readout: `x = ${num(x)}\u00a0\u00a0\u00a0\u00a0p(x) = ${zero ? '0' : num(p)}`,
      caption: zero ? `The height is 0, so x = ${num(x, 0)} is a zero of p(x) = x^{2} − 3x − 4. The point is on the x-axis.` : 'The orange line is the value p(x): how far the graph is above or below the x-axis.',
      good: zero,
    };
  },
};

// ── 2. moving a parabola up: two zeroes, then two equal zeroes, then none ──
const cases: MathScene = {
  title: 'A parabola moving up: two, one and no zeroes',
  seconds: 15,
  frame: (t) => {
    const k = through(t, [-4, -1, 0, 2.5, -4], 0.45);
    const pl = plane([-3, 5], [-5, 7]);
    const touch = Math.abs(k) < 0.03, r = k < 0 ? Math.sqrt(-k) : 0;
    const f = (x: number) => (x - 1) * (x - 1) + k;
    return {
      picture: <g>{pl.base}{graph(pl, f, [-3, 5], BLUE)}
        {touch ? dot(pl, 1, 0, GREEN, 9) : k < 0 ? <g>{dot(pl, 1 - r, 0, GREEN, 8)}{dot(pl, 1 + r, 0, GREEN, 8)}</g> : null}</g>,
      readout: touch ? 'Two equal zeroes: 1 and 1' : k < 0 ? `Two distinct zeroes: ${num(1 - r)} and ${num(1 + r)}` : 'No zero',
      caption: touch ? 'The graph only touches the x-axis: the two zeroes have come together.' : k < 0 ? 'The graph cuts the x-axis at two points. As it rises, the two zeroes come closer.' : 'The whole graph is above the x-axis, so p(x) is never 0.',
      good: !touch && k < 0,
    };
  },
};

// ── 3. multiplying p(x) by k changes the curve but not the zeroes ──
const sameZeroes: MathScene = {
  title: 'Graphs of k times p(x) keep the same zeroes',
  seconds: 14,
  frame: (t) => {
    const k = through(t, [1, 0.4, -0.4, -1, 1], 0.45);
    const pl = plane([-3, 6], [-9, 9], 3);
    return {
      picture: <g>{pl.base}
        {graph(pl, (x) => x * x - 3 * x - 4, [-3, 6], '#cbd5e1', 2)}
        {graph(pl, (x) => k * (x * x - 3 * x - 4), [-3, 6], k >= 0 ? BLUE : RED, 3.4)}
        {dot(pl, -1, 0, GREEN, 8)}{dot(pl, 4, 0, GREEN, 8)}</g>,
      readout: `y = ${num(k, 1)} × p(x)\u00a0\u00a0\u00a0\u00a0zeroes: −1 and 4`,
      caption: Math.abs(k) < 0.06 ? 'Close to k = 0 the curve flattens out. k = 0 itself is not allowed.' : 'The curve stretches and even turns over, but it always passes through the same two points on the x-axis.',
      good: true,
    };
  },
};

// ── 4. a cubic can meet the x-axis three times, twice or once, never more ──
const EDGE = 16 / (3 * Math.sqrt(3)); // the height at which y = x^3 − 4x + h only touches the x-axis
function cubicRoots(h: number): number[] {
  const f = (x: number) => x * x * x - 4 * x + h;
  const out: number[] = [];
  const turn = 2 / Math.sqrt(3);
  for (const [a, b] of [[-6, -turn], [-turn, turn], [turn, 6]]) {
    let lo = a, hi = b;
    if (f(lo) * f(hi) > 0) continue;
    for (let i = 0; i < 50; i++) { const m = (lo + hi) / 2; if (f(lo) * f(m) <= 0) hi = m; else lo = m; }
    out.push((lo + hi) / 2);
  }
  return out;
}
const cubic: MathScene = {
  title: 'A cubic graph moving up and down',
  seconds: 17,
  frame: (t) => {
    const h = through(t, [0, EDGE, 5.5, 0, -EDGE, -5.5, 0], 0.45);
    const pl = plane([-4, 4], [-8, 8], 2);
    const touch = Math.abs(Math.abs(h) - EDGE) < 0.02;
    const turn = 2 / Math.sqrt(3);
    const roots = touch ? (h > 0 ? [cubicRoots(EDGE - 0.001)[0], turn] : [-turn, cubicRoots(-EDGE + 0.001).slice(-1)[0]]) : cubicRoots(h);
    const n = roots.length;
    return {
      picture: <g>{pl.base}{graph(pl, (x) => x * x * x - 4 * x + h, [-4, 4], BLUE)}{roots.map((r, i) => dot(pl, r, 0, GREEN, 8, 'r' + i))}</g>,
      readout: `${n} ${n === 1 ? 'zero' : 'zeroes'}`,
      caption: n === 3 ? 'The cubic cuts the x-axis three times: the most it can ever do.' : n === 2 ? 'One hump only touches the x-axis: two different zeroes are left.' : 'Moved far enough, the cubic crosses the x-axis only once. It never misses it.',
      good: n === 3,
    };
  },
};

// ── 5. the parabola is its own mirror image in the axis ──
const mirror: MathScene = {
  title: 'Two points at equal distances from the axis of a parabola',
  seconds: 14,
  frame: (t) => {
    const d = through(t, [0, 1, 2, 3, 0], 0.4);
    const pl = plane([-3, 5], [-5, 6]);
    const f = (x: number) => x * x - 2 * x - 3, y = f(1 + d);
    return {
      picture: <g>{pl.base}
        <line x1={pl.X(1)} x2={pl.X(1)} y1={14} y2={354} stroke={PURPLE} strokeWidth={2.4} strokeDasharray="8 6" />
        {graph(pl, f, [-3, 5], BLUE)}
        <line x1={pl.X(1 - d)} x2={pl.X(1 + d)} y1={pl.Y(y)} y2={pl.Y(y)} stroke={ORANGE} strokeWidth={3.4} />
        {dot(pl, 1 - d, y, RED, 8)}{dot(pl, 1 + d, y, RED, 8)}</g>,
      readout: `p(${num(1 - d)}) = ${num(y)}\u00a0\u00a0\u00a0\u00a0p(${num(1 + d)}) = ${num(y)}`,
      caption: Math.abs(d - 2) < 0.03 ? 'At 2 units on each side the height is 0: the zeroes −1 and 3 are mirror images.' : d < 0.03 ? 'The two points meet on the axis at the vertex, the lowest point (1, −4).' : 'Equal distances left and right of x = 1 give equal heights, so x = 1 is the axis of symmetry.',
      good: Math.abs(d - 2) < 0.03,
    };
  },
};

// ── 6. x^2 + 7x + 10 as tiles that fit into a rectangle of sides x + 5 and x + 2 ──
const X_SIDE = 150, U = 30;
interface Tile { w: number; h: number; from: [number, number]; to: [number, number]; fill: string; order: number }
const TILES: Tile[] = (() => {
  const ox = 150, oy = 40, list: Tile[] = [];
  list.push({ w: X_SIDE, h: X_SIDE, from: [20, 40], to: [ox, oy], fill: '#60a5fa', order: 0 });
  for (let i = 0; i < 5; i++) list.push({ w: U, h: X_SIDE, from: [200 + i * 36, 40], to: [ox + X_SIDE + i * U, oy], fill: '#86efac', order: 1 + i * 0.12 });
  for (let i = 0; i < 2; i++) list.push({ w: X_SIDE, h: U, from: [410, 70 + i * 50], to: [ox, oy + X_SIDE + i * U], fill: '#86efac', order: 2 + i * 0.2 });
  for (let i = 0; i < 10; i++) list.push({ w: U, h: U, from: [200 + (i % 5) * 46, 250 + Math.floor(i / 5) * 46], to: [ox + X_SIDE + (i % 5) * U, oy + X_SIDE + Math.floor(i / 5) * U], fill: '#fdba74', order: 3 + i * 0.07 });
  return list;
})();
const tiles: MathScene = {
  title: 'Area tiles for x^2 + 7x + 10 forming a rectangle',
  seconds: 13,
  frame: (t) => {
    const u = Math.min(1, t / 0.75) * 4.4; // four groups arrive one after another (the last by 4.3), then the rectangle rests
    const done = u >= 4.3;
    const picture = (
      <g>
        {TILES.map((tile, i) => {
          const s = smooth((u - tile.order) * 1.6);
          const x = tile.from[0] + (tile.to[0] - tile.from[0]) * s, y = tile.from[1] + (tile.to[1] - tile.from[1]) * s;
          return <rect key={i} x={x} y={y} width={tile.w} height={tile.h} fill={tile.fill} stroke={INK} strokeWidth={1.6} />;
        })}
        {done ? (
          <g fontSize={19} fontWeight={800} fill={INK} textAnchor="middle">
            <path d="M150 28 H450" stroke={INK} strokeWidth={2} />
            <text x={300} y={20}>x + 5</text>
            <path d="M136 40 V250" stroke={INK} strokeWidth={2} />
            <text x={100} y={151}>x + 2</text>
          </g>
        ) : null}
      </g>
    );
    return {
      picture,
      readout: done ? 'x^{2} + 7x + 10 = (x + 5)(x + 2)' : 'x^{2} + 7x + 10',
      caption: done ? 'Nothing was added or removed: the same tiles are now a rectangle, so its sides are the factors.' : u < 3 ? 'One square of area x^{2} (blue) and seven strips of area x (green): 7x is split as 5x + 2x.' : 'The ten unit squares (orange) exactly fill the corner, because 5 × 2 = 10.',
      good: done,
    };
  },
};

// ── 7. moving the graph to the right adds the same number to both zeroes ──
const shift: MathScene = {
  title: 'A graph sliding to the right, carrying its zeroes with it',
  seconds: 12,
  frame: (t) => {
    const h = through(t, [0, 1, 2, 0], 0.5);
    const pl = plane([-5, 4], [-8, 8], 2);
    const p = (x: number) => 2 * x * x + 5 * x - 3;
    const whole = Math.abs(h - Math.round(h)) < 0.02;
    const poly = ['2x^{2} + 5x − 3', '2x^{2} + x − 6', '2x^{2} − 3x − 5'][Math.round(h)];
    return {
      picture: <g>{pl.base}
        {graph(pl, p, [-5, 4], '#cbd5e1', 2)}
        {graph(pl, (x) => p(x - h), [-5, 4], BLUE, 3.4)}
        {dot(pl, -3 + h, 0, GREEN, 8)}{dot(pl, 0.5 + h, 0, GREEN, 8)}</g>,
      readout: `zeroes: ${num(-3 + h)} and ${num(0.5 + h)}${whole ? '\u00a0\u00a0\u00a0\u00a0y = ' + poly : ''}`,
      caption: h < 0.02 ? 'Start: y = 2x^{2} + 5x − 3 has zeroes −3 and 0.5 (the grey curve stays here).' : `The graph has moved ${num(h)} to the right, so each zero has grown by ${num(h)}. The new polynomial is p(x − h).`,
      good: whole,
    };
  },
};

export const MATH_SCENES: Record<string, MathScene> = {
  ...TRI_SCENES, ...CIR_SCENES,
  ...SK_SCENES,
  'py-walk': walk, 'py-cases': cases, 'py-kp': sameZeroes, 'py-cubic': cubic, 'py-mirror': mirror, 'py-tiles': tiles, 'py-shift': shift,
};
