import React from 'react';
import type { Frame, MathScene } from './mathScenes';

// The moving figures for Class X Maths "Circles". Every point of contact is worked out from the circle itself, so what is
// seen is true: a tangent touches at one point, the radius to it is at 90°, and the lengths written below the picture
// are the lengths drawn. Angles are in degrees, anticlockwise from the right-hand side.

type P = [number, number];
const INK = '#0f172a', GREY = '#64748b', BLUE = '#2563eb', GREEN = '#16a34a', RED = '#dc2626', PURPLE = '#7c3aed', ORANGE = '#ea580c';
const RAD = Math.PI / 180;

const num = (v: number, places = 1) => String(Math.round(v * 10 ** places) / 10 ** places);
const smooth = (x: number) => (x <= 0 ? 0 : x >= 1 ? 1 : x * x * (3 - 2 * x));
/** a value that goes through the stops in turn, resting at each one; t runs 0 to 1 */
function through(t: number, stops: number[], rest = 0.4): number {
  const n = stops.length - 1;
  const at = Math.min(n - 1e-9, Math.max(0, t * n));
  const i = Math.floor(at), f = at - i;
  return stops[i] + (stops[i + 1] - stops[i]) * smooth((f - rest) / (1 - rest));
}
const on = (o: P, r: number, deg: number): P => [o[0] + r * Math.cos(deg * RAD), o[1] - r * Math.sin(deg * RAD)];
const dirOf = (a: P, b: P) => Math.atan2(a[1] - b[1], b[0] - a[0]) / RAD;
const dist = (a: P, b: P) => Math.hypot(b[0] - a[0], b[1] - a[1]);
const lerp = (a: P, b: P, s: number): P => [a[0] + (b[0] - a[0]) * s, a[1] + (b[1] - a[1]) * s];
const along = (p: P, q: P, s: number): P => { const l = dist(p, q) || 1; return [p[0] + ((q[0] - p[0]) * s) / l, p[1] + ((q[1] - p[1]) * s) / l]; };
const touch = (o: P, r: number, p: P): [P, P] => { const t = dirOf(o, p), a = Math.acos(Math.min(1, r / dist(o, p))) / RAD; return [on(o, r, t + a), on(o, r, t - a)]; };

const line = (a: P, b: P, color = INK, w = 2.4, dash?: string) => <line x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke={color} strokeWidth={w} strokeDasharray={dash} strokeLinecap="round" />;
const ring = (o: P, r: number, color = INK, w = 2.4, fill = 'none') => <circle cx={o[0]} cy={o[1]} r={r} fill={fill} stroke={color} strokeWidth={w} />;
const dot = (p: P, color = INK, r = 4.5) => <circle cx={p[0]} cy={p[1]} r={r} fill={color} />;
const word = (x: number, y: number, s: string, color = INK, size = 18) => <text x={x} y={y} fontSize={size} fontWeight={800} fill={color} textAnchor="middle" fontFamily="Inter, Arial, sans-serif">{s}</text>;
/** a point with its name set `by` away in the direction `deg` */
const named = (p: P, s: string, deg: number, by = 20, color = INK) => <g>{dot(p, color)}{word(p[0] + by * Math.cos(deg * RAD), p[1] - by * Math.sin(deg * RAD) + 6, s, color)}</g>;
const rightAngle = (v: P, a: P, b: P, k = 12, color = INK) => {
  const u = (p: P): P => { const l = dist(v, p) || 1; return [(p[0] - v[0]) / l, (p[1] - v[1]) / l]; };
  const x = u(a), y = u(b);
  return <polyline points={`${v[0] + x[0] * k},${v[1] + x[1] * k} ${v[0] + (x[0] + y[0]) * k},${v[1] + (x[1] + y[1]) * k} ${v[0] + y[0] * k},${v[1] + y[1] * k}`} fill="none" stroke={color} strokeWidth={2} />;
};
const arc = (v: P, a: P, b: P, r = 24, color = ORANGE) => {
  const s = dirOf(v, a);
  let d = dirOf(v, b) - s;
  while (d > 180) d -= 360;
  while (d < -180) d += 360;
  return <polyline points={Array.from({ length: 19 }, (_x, i) => on(v, r, s + (d * i) / 18).join(',')).join(' ')} fill="none" stroke={color} strokeWidth={2.6} />;
};
const frame = (picture: React.ReactNode, readout: string, caption: string, good?: boolean): Frame => ({ picture, readout, caption, good });

// ── 1. a line coming down on a circle: the distance decides the number of common points ──
const three: MathScene = {
  title: 'A line moving towards the centre of a circle and away again',
  seconds: 18,
  frame: (t) => {
    const o: P = [300, 220], r = 100;
    const d = through(t, [155, 100, 45, 100, 155]);
    const y = o[1] - d, touching = Math.abs(d - r) < 0.6, cuts = d < r - 0.6;
    const h = cuts ? Math.sqrt(r * r - d * d) : 0;
    const colour = touching ? GREEN : cuts ? BLUE : RED;
    return frame(
      <g>{ring(o, r, INK, 2.8, '#eff6ff')}{line([60, y], [540, y], colour, 3.4)}{line(o, [o[0], y], GREY, 2.4, '6 5')}{rightAngle([o[0], y], o, [540, y], 11, GREY)}
        {line(o, on(o, r, 215), PURPLE, 2.6)}{word(266, 268, 'r', PURPLE)}{word(o[0] + 18, (o[1] + y) / 2 + 6, 'd', GREY)}{named(o, 'O', 270)}
        {touching && named([o[0], y], 'A', 90, 18, GREEN)}
        {cuts && <g>{named([o[0] - h, y], 'A', 145, 24, BLUE)}{named([o[0] + h, y], 'B', 35, 24, BLUE)}</g>}
        {word(46, y + 6, 'P')}{word(556, y + 6, 'Q')}</g>,
      `d = ${num(d / 20)} cm, r = 5 cm`,
      touching ? 'The distance equals the radius: the line has exactly one common point. It is a tangent.' : cuts ? 'The distance is less than the radius: the line has two common points. It is a secant.' : 'The distance is more than the radius: the line has no common point.',
      touching,
    );
  },
};

// ── 2. Activity 1: a wire turning about a point of the circle ──
const rotate: MathScene = {
  title: 'A wire turning about the point P of a circular wire',
  seconds: 18,
  frame: (t) => {
    const o: P = [300, 180], r = 120, p = on(o, r, 270);
    const phi = through(t, [55, 0, -55, 0, 55]);
    const u: P = [Math.cos(phi * RAD), -Math.sin(phi * RAD)];
    const chord = 2 * r * Math.sin(phi * RAD);
    const q: P = [p[0] + u[0] * chord, p[1] + u[1] * chord];
    const tangent = Math.abs(chord) < 0.8;
    const lo = Math.min(0, chord) - 82, hi = Math.max(0, chord) + 82;
    return frame(
      <g>{ring(o, r, INK, 2.8)}{line([p[0] + u[0] * lo, p[1] + u[1] * lo], [p[0] + u[0] * hi, p[1] + u[1] * hi], tangent ? GREEN : BLUE, 3.4)}
        {named(o, 'O', 90)}{dot(p, RED, 6)}{word(p[0], p[1] + 34, 'P', RED)}
        {!tangent && named(q, 'Q', phi > 0 ? phi - 45 : 225 + phi, 24, BLUE)}</g>,
      tangent ? 'PQ = 0 cm: Q has reached P' : `chord PQ = ${num(Math.abs(chord) / 20)} cm`,
      tangent ? 'Now the line meets the circle at P only. This one position is the tangent at P.' : 'The line meets the circle again at Q. As the wire turns, Q moves towards P.',
      tangent,
    );
  },
};

// ── 3. Activity 2: lines parallel to a secant ──
const parallel: MathScene = {
  title: 'A secant moving parallel to itself to the top and to the bottom of a circle',
  seconds: 18,
  frame: (t) => {
    const o: P = [300, 190], r = 130;
    const d = through(t, [50, 130, 50, -130, 50]);
    const h = Math.sqrt(Math.max(0, r * r - d * d)), y = o[1] - d, tangent = h < 2;
    return frame(
      <g>{ring(o, r, INK, 2.8)}
        {line([90, o[1] - 50], [510, o[1] - 50], GREY, 1.6, '7 6')}
        {Math.abs(d) > 129.4 && line([90, o[1] - r], [510, o[1] - r], GREEN, 1.4)}
        {line([90, y], [510, y], tangent ? GREEN : BLUE, 3.4)}{!tangent && line([o[0] - h, y], [o[0] + h, y], RED, 6)}
        {tangent ? dot([o[0], y], GREEN, 7) : <g>{dot([o[0] - h, y], RED)}{dot([o[0] + h, y], RED)}</g>}
        {named(o, 'O', 270)}{word(530, o[1] - 44, 'PQ', GREY)}</g>,
      tangent ? 'chord = 0 cm: a tangent' : `length of the chord = ${num((2 * h) / 26)} cm`,
      tangent ? 'The two ends of the chord have come together. This line, parallel to PQ, touches the circle.' : 'Keep the line parallel to PQ and slide it away from the centre. The chord becomes shorter.',
      tangent,
    );
  },
};

// ── 4. a rolling wheel: the spoke to the ground is always upright ──
const wheel: MathScene = {
  title: 'A wheel rolling on level ground',
  seconds: 12,
  frame: (t) => {
    const r = 90, gy = 320;
    const x = through(t, [130, 470, 130], 0.15);
    const o: P = [x, gy - r], c: P = [x, gy];
    const turn = -((x - 130) / r) / RAD;
    return frame(
      <g>{line([20, gy], [580, gy], GREY, 3.4)}{ring(o, r, INK, 7, '#f1f5f9')}
        {Array.from({ length: 10 }, (_, i) => <g key={i}>{line(o, on(o, r - 5, turn + i * 36), '#94a3b8', 2)}</g>)}
        {line(o, c, RED, 4)}{rightAngle(c, o, [580, gy], 14, RED)}{dot(o, INK, 7)}{dot(c, RED, 6)}
        {word(o[0] - 22, o[1] - 12, 'O')}{word(c[0], gy + 32, 'P', RED)}
        {line(on(o, r, turn + 90), on(o, r, turn + 90), PURPLE, 12)}</g>,
      'angle between OP and the ground = 90°',
      'The ground is a tangent to the wheel. New points keep touching it, but the radius to the touching point is always upright.',
      true,
    );
  },
};

// ── 5. why the radius is perpendicular: it is the shortest way from O to the tangent ──
const shortest: MathScene = {
  title: 'A point Q sliding along the tangent XY while the length OQ is measured',
  seconds: 18,
  frame: (t) => {
    const o: P = [300, 140], r = 130, p = on(o, r, 270);
    const q: P = [through(t, [300, 500, 300, 120, 300]), p[1]];
    const oq = dist(o, q), atP = Math.abs(q[0] - p[0]) < 0.8, cut = along(o, q, r);
    return frame(
      <g>{ring(o, r, INK, 2.8, '#eff6ff')}{line([60, p[1]], [540, p[1]], INK, 3)}{line(o, p, GREEN, 4)}
        {!atP && <g>{line(o, cut, BLUE, 3.6)}{line(cut, q, ORANGE, 5)}{dot(cut, BLUE, 4)}{named(q, 'Q', 270, 26, ORANGE)}</g>}
        {named(o, 'O', 90)}{atP && rightAngle(p, o, [540, p[1]], 14, GREEN)}{named(p, 'P', 270, 26, GREEN)}{word(46, p[1] + 6, 'X')}{word(556, p[1] + 6, 'Y')}</g>,
      atP ? 'OQ = OP = 5 cm: the shortest length' : `OQ = ${num(oq / 26)} cm, OP = 5 cm`,
      atP ? 'So OP is the shortest segment from O to the line XY. The shortest segment to a line is perpendicular to it.' : 'Every other point Q of the tangent is outside the circle. The orange part makes OQ longer than the radius.',
      atP,
    );
  },
};

// ── 6. how many tangents pass through a point ──
const count: MathScene = {
  title: 'A point moving from inside a circle to outside it',
  seconds: 20,
  frame: (t) => {
    const o: P = [230, 190], r = 115;
    const x = through(t, [290, 345, 500, 345, 290], 0.45);
    const p: P = [x, 190], inside = x < o[0] + r - 0.6, onIt = Math.abs(x - (o[0] + r)) <= 0.6;
    let picture: React.ReactNode;
    if (inside) {
      const a = 52 * Math.sin(t * Math.PI * 12), u: P = [Math.cos(a * RAD), -Math.sin(a * RAD)];
      const dx = p[0] - o[0], k = dx * u[0], root = Math.sqrt(k * k - (dx * dx - r * r));
      const e: P = [p[0] + u[0] * (-k - root), p[1] + u[1] * (-k - root)], f: P = [p[0] + u[0] * (-k + root), p[1] + u[1] * (-k + root)];
      picture = <g>{line(along(f, e, dist(e, f) + 30), along(e, f, dist(e, f) + 30), BLUE, 3)}{dot(e, BLUE, 6)}{dot(f, BLUE, 6)}</g>;
    } else if (onIt) {
      picture = <g>{line([p[0], 50], [p[0], 330], GREEN, 3.4)}{rightAngle(p, o, [p[0], 50], 13, GREEN)}{line(o, p, GREY, 2, '6 5')}</g>;
    } else {
      const [a, b] = touch(o, r, p);
      picture = <g>{line(p, along(p, a, dist(p, a) + 55), GREEN, 3.4)}{line(p, along(p, b, dist(p, b) + 55), GREEN, 3.4)}{dot(a, GREEN, 6)}{dot(b, GREEN, 6)}</g>;
    }
    return frame(
      <g>{ring(o, r, INK, 2.8)}{picture}{named(o, 'O', 180)}{dot(p, RED, 7)}{word(p[0] + (inside ? 4 : 22), p[1] + (inside ? 32 : 6), 'P', RED)}</g>,
      inside ? 'P inside: 0 tangents' : onIt ? 'P on the circle: 1 tangent' : 'P outside: 2 tangents',
      inside ? 'Turn a line about P. It always cuts the circle at two points, so it is never a tangent.' : onIt ? 'Only the line at 90° to the radius OP touches the circle here.' : 'From a point outside, one tangent goes over the circle and one goes under it.',
      true,
    );
  },
};

// ── 7. the two tangents from a point are always equal ──
const equal: MathScene = {
  title: 'A point P moving about outside a circle with its two tangents',
  seconds: 18,
  frame: (t) => {
    const o: P = [190, 190], r = 105;
    const p: P = [through(t, [430, 530, 350, 430, 430], 0.25), through(t, [190, 190, 190, 125, 190], 0.25)];
    const [a, b] = touch(o, r, p);
    const len = num(dist(p, a) / 35);
    return frame(
      <g>{ring(o, r, INK, 2.8, '#eff6ff')}{line(o, a, GREY, 2.4)}{line(o, b, GREY, 2.4)}{line(o, p, GREY, 2, '6 5')}
        {line(p, a, BLUE, 4.5)}{line(p, b, GREEN, 4.5)}{rightAngle(a, o, p)}{rightAngle(b, o, p)}
        {named(o, 'O', 180)}{named(p, 'P', 0)}{named(a, 'Q', 80, 24, BLUE)}{named(b, 'R', 280, 24, GREEN)}</g>,
      `PQ = ${len} cm, PR = ${len} cm`,
      'Move P anywhere outside the circle. The two tangents change, but they always stay equal to each other.',
      true,
    );
  },
};

// ── 8. the proof: fold along OP and one triangle lies on the other ──
const fold: MathScene = {
  title: 'Triangle ORP folding along OP on to triangle OQP',
  seconds: 14,
  frame: (t) => {
    const o: P = [170, 190], r = 115, p: P = [470, 190];
    const [q, rr] = touch(o, r, p);
    const s = through(t, [0, 1, 1, 0, 0], 0.15);
    const flip: P = [rr[0], o[1] + (rr[1] - o[1]) * (1 - 2 * s)];
    const tri = (a: P, b: P, c: P, fill: string, stroke: string) => <polygon points={`${a} ${b} ${c}`} fill={fill} fillOpacity={0.65} stroke={stroke} strokeWidth={3} strokeLinejoin="round" />;
    const done = s > 0.995;
    return frame(
      <g>{ring(o, r, '#94a3b8', 2)}{tri(o, q, p, '#bfdbfe', BLUE)}{s > 0.02 && line(o, rr, GREY, 1.6, '6 5')}{s > 0.02 && line(rr, p, GREY, 1.6, '6 5')}
        {tri(o, flip, p, '#bbf7d0', GREEN)}{rightAngle(q, o, p)}{line(o, p, INK, 3)}
        {named(o, 'O', 180)}{named(p, 'P', 0)}{named(q, 'Q', 90, 22, BLUE)}{(s < 0.02 || s > 0.98) && !done && named(rr, 'R', 270, 24, GREEN)}{done && word(q[0] + 36, q[1] - 14, '= R', GREEN)}
        {s < 0.02 && rightAngle(rr, o, p)}</g>,
      done ? '△OQP ≅ △ORP, so PQ = PR' : 'OQ = OR, OP common, ∠Q = ∠R = 90°',
      done ? 'The green triangle covers the blue one exactly. So the two tangent lengths are equal.' : 'Both triangles have a right angle, equal radii and the same hypotenuse OP. Watch the lower one fold over.',
      done,
    );
  },
};

// ── 9. the angle between the tangents and the angle at the centre ──
const angle: MathScene = {
  title: 'A point P moving nearer and farther while two angles are measured',
  seconds: 16,
  frame: (t) => {
    const o: P = [190, 190], r = 105;
    const p: P = [through(t, [400, 540, 340, 400], 0.3), 190];
    const [a, b] = touch(o, r, p);
    const half = Math.asin(r / dist(o, p)) / RAD;
    const at = Math.round(2 * half), centre = 180 - at;
    return frame(
      <g>{ring(o, r, INK, 2.8)}{line(o, a, GREY, 2.6)}{line(o, b, GREY, 2.6)}{line(p, a, BLUE, 3.4)}{line(p, b, BLUE, 3.4)}{rightAngle(a, o, p)}{rightAngle(b, o, p)}
        {arc(p, a, b, 44, RED)}{arc(o, a, b, 28, GREEN)}
        {named(o, 'O', 180)}{named(p, 'P', 0)}{named(a, 'A', 80, 24)}{named(b, 'B', 280, 24)}</g>,
      `∠APB = ${at}°, ∠AOB = ${centre}°, total = 180°`,
      'The red angle at P and the green angle at O change together. They always add up to 180°.',
      true,
    );
  },
};

// ── 10. a chord of the larger circle that touches the smaller one ──
const concentric: MathScene = {
  title: 'A chord of the larger circle travelling round while touching the smaller circle',
  seconds: 16,
  frame: (t) => {
    const o: P = [300, 190], R = 165, r = 99;
    const th = 270 + t * 360, p = on(o, r, th);
    const half = Math.sqrt(R * R - r * r), u: P = [-Math.sin(th * RAD), -Math.cos(th * RAD)];
    const a: P = [p[0] - u[0] * half, p[1] - u[1] * half], b: P = [p[0] + u[0] * half, p[1] + u[1] * half];
    return frame(
      <g>{ring(o, R, INK, 2.8)}{ring(o, r, GREEN, 2.8, '#f0fdf4')}{line(a, p, BLUE, 5)}{line(p, b, RED, 5)}{line(o, p, INK, 2.6)}{rightAngle(p, o, b)}
        {named(o, 'O', th + 180, 20)}{dot(p, INK, 6)}{word(...(on(o, r - 30, th + 17) as [number, number]), 'P')}
        {named(a, 'A', dirOf(o, a), 18, BLUE)}{named(b, 'B', dirOf(o, b), 18, RED)}</g>,
      `AP = ${num(half / 33)} cm, PB = ${num(half / 33)} cm`,
      'OP is a radius of the small circle, so it is at 90° to the chord. A line from the centre at 90° to a chord bisects it.',
      true,
    );
  },
};

// ── 11. a quadrilateral round a circle: the two pairs of opposite sides are made of the same four lengths ──
const quad: MathScene = {
  title: 'The tangent pieces of a quadrilateral being arranged into two bars of equal length',
  seconds: 18,
  frame: (t) => {
    const o: P = [300, 128], r = 74, at = [188, 281, 366, 458]; // contact points on AB, BC, CD, DA
    const v = at.map((a, i) => { const prev = i ? at[i - 1] : at[3] - 360; return on(o, r / Math.cos(((a - prev) / 2) * RAD), (a + prev) / 2); });
    const c = at.map((a) => on(o, r, a));
    const len = v.map((p, i) => dist(p, c[i])); // tangent length from A, B, C, D
    const cols = [RED, BLUE, GREEN, ORANGE];
    const s = through(t, [0, 1, 1, 0, 0], 0.1);
    // each piece: [corner, the point of contact it runs to, which bar, place in the bar]
    const pieces: [number, number, number, number][] = [[0, 0, 0, 0], [1, 0, 0, 1], [2, 2, 0, 2], [3, 2, 0, 3], [0, 3, 1, 0], [3, 3, 1, 1], [1, 1, 1, 2], [2, 1, 1, 3]];
    const rows = [[0, 1, 2, 3], [0, 3, 1, 2]];
    const barY = [308, 354];
    const total = len[0] + len[1] + len[2] + len[3];
    const x0 = 340 - total / 2;
    const names = 'ABCD';
    return frame(
      <g>{ring(o, r, '#94a3b8', 2.4)}{v.map((p, i) => <g key={i}>{line(p, v[(i + 1) % 4], '#cbd5e1', 2)}</g>)}
        {pieces.map(([corner, contact, row, place], k) => {
          const before = rows[row].slice(0, place).reduce((sum, i) => sum + len[i], 0);
          const from: P = [x0 + before, barY[row]], to: P = [x0 + before + len[corner], barY[row]];
          return <g key={k}>{line(lerp(v[corner], from, s), lerp(c[contact], to, s), cols[corner], 6)}{s > 0.98 && line([from[0], from[1] - 9], [from[0], from[1] + 9], INK, 2)}</g>;
        })}
        {s < 0.02 && v.map((p, i) => <g key={i}>{named(p, names[i], dirOf(o, p), 20, cols[i])}</g>)}
        {s > 0.98 && <g>{word(x0 - 62, barY[0] + 6, 'AB + CD')}{word(x0 - 62, barY[1] + 6, 'AD + BC')}</g>}</g>,
      s > 0.98 ? 'AB + CD = AD + BC' : 'equal colours are equal lengths',
      s > 0.98 ? 'Each bar has one red, one blue, one green and one orange piece. So the two bars are equal.' : 'The two tangents from each corner are equal, so they have the same colour. Watch the four sides move down.',
      s > 0.98,
    );
  },
};

// ── 12. the direct common tangent of two circles ──
const common: MathScene = {
  title: 'The length of a common tangent being carried down to a right triangle',
  seconds: 14,
  frame: (t) => {
    const o1: P = [170, 220], o2: P = [440, 220], R = 130, r = 55, d = o2[0] - o1[0];
    const a = Math.acos((R - r) / d) / RAD, t1 = on(o1, R, a), t2 = on(o2, r, a), m = along(o1, t1, R - r);
    const s = through(t, [0, 1, 1, 0, 0], 0.15);
    const done = s > 0.995;
    return frame(
      <g>{ring(o1, R, INK, 2.6)}{ring(o2, r, INK, 2.6)}{line(o1, t1, GREY, 2.4)}{line(o2, t2, GREY, 2.4)}{line(o1, o2, INK, 2.4)}{line(t1, t2, RED, 3.4)}
        {line(lerp(t1, m, s), lerp(t2, o2, s), GREEN, 5)}{done && rightAngle(m, o1, o2)}
        {named(o1, 'O', 210)}{named(o2, "O'", 330, 24)}{named(t1, 'T', a + 20, 22, RED)}{named(t2, "T'", a + 15, 24, RED)}{done && named(m, 'M', 180, 22, GREEN)}</g>,
      done ? 'TT′² = d² − (R − r)²' : 'd = distance between the centres',
      done ? 'The green segment O′M equals the tangent TT′. It is a side of the right triangle OMO′, with OM = R − r.' : 'Slide a copy of the tangent TT′ down, parallel to itself, until it starts at the centre O′.',
      done,
    );
  },
};

// ── 13. the angle between a tangent and a chord ──
const alternate: MathScene = {
  title: 'A point C moving on the major arc while angle ACB is measured',
  seconds: 16,
  frame: (t) => {
    const o: P = [300, 180], r = 140, a = on(o, r, 270), b = on(o, r, 340);
    const c = on(o, r, through(t, [110, 210, 40, 110], 0.2));
    return frame(
      <g>{ring(o, r, INK, 2.8)}{line([80, a[1]], [520, a[1]], RED, 3)}{line(a, b, GREEN, 3.4)}{line(a, c, BLUE, 2.8)}{line(c, b, BLUE, 2.8)}
        {arc(a, b, [520, a[1]], 46, ORANGE)}{arc(c, a, b, 34, ORANGE)}
        {dot(a)}{word(a[0], a[1] + 30, 'A')}{named(b, 'B', 340, 22)}{named(c, 'C', dirOf(o, c), 22, BLUE)}{word(536, a[1] + 6, 'T')}</g>,
      '∠BAT = 35°, ∠ACB = 35°',
      'Wherever C goes on the major arc, the angle at C stays equal to the angle between the chord AB and the tangent AT.',
      true,
    );
  },
};

export const CIR_SCENES: Record<string, MathScene> = {
  'ci-three': three, 'ci-rotate': rotate, 'ci-parallel': parallel, 'ci-wheel': wheel, 'ci-shortest': shortest, 'ci-count': count,
  'ci-equal': equal, 'ci-fold': fold, 'ci-angle': angle, 'ci-concentric': concentric, 'ci-quad': quad, 'ci-common': common, 'ci-alternate': alternate,
};
