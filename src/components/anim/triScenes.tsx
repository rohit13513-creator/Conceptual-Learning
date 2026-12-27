import React from 'react';
import type { Frame, MathScene } from './mathScenes';

// The moving figures for Class X Maths "Triangles". Every point is worked out, so what is seen is true: a parallel line
// stays parallel, ratios shown below the picture are the ratios of the lengths drawn, and copies keep their shape.

type P = [number, number];
const INK = '#0f172a', GREY = '#64748b', BLUE = '#2563eb', GREEN = '#16a34a', RED = '#dc2626', PURPLE = '#7c3aed', ORANGE = '#ea580c';

const num = (v: number, places = 2) => String(Math.round(v * 10 ** places) / 10 ** places);
const smooth = (x: number) => (x <= 0 ? 0 : x >= 1 ? 1 : x * x * (3 - 2 * x));
function through(t: number, stops: number[], rest = 0.4): number {
  const n = stops.length - 1;
  const at = Math.min(n - 1e-9, Math.max(0, t * n));
  const i = Math.floor(at), f = at - i;
  return stops[i] + (stops[i + 1] - stops[i]) * smooth((f - rest) / (1 - rest));
}
const lerp = (a: P, b: P, s: number): P => [a[0] + (b[0] - a[0]) * s, a[1] + (b[1] - a[1]) * s];
const pts = (...p: P[]) => p.map((q) => `${q[0].toFixed(1)},${q[1].toFixed(1)}`).join(' ');

const line = (a: P, b: P, color = INK, w = 2.4, dash?: string) => <line x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke={color} strokeWidth={w} strokeDasharray={dash} strokeLinecap="round" />;
const shape = (p: P[], fill: string, stroke = INK, w = 2.4, opacity = 1) => <polygon points={pts(...p)} fill={fill} fillOpacity={opacity} stroke={stroke} strokeWidth={w} strokeLinejoin="round" />;
const dot = (p: P, color = INK, r = 4) => <circle cx={p[0]} cy={p[1]} r={r} fill={color} />;
const word = (x: number, y: number, s: string, color = INK, size = 17) => <text x={x} y={y} fontSize={size} fontWeight={800} fill={color} textAnchor="middle" fontFamily="Inter, Arial, sans-serif">{s}</text>;
/** a point with its name set off by (dx, dy) */
const named = (p: P, s: string, dx: number, dy: number, color = INK) => <g>{dot(p, color)}{word(p[0] + dx, p[1] + dy + 6, s, color)}</g>;
/** the angle at v between va and vb, as a small arc (n arcs) */
function arc(v: P, a: P, b: P, n: number, color = ORANGE) {
  const t1 = Math.atan2(a[1] - v[1], a[0] - v[0]);
  let d = Math.atan2(b[1] - v[1], b[0] - v[0]) - t1;
  while (d > Math.PI) d -= 2 * Math.PI;
  while (d < -Math.PI) d += 2 * Math.PI;
  return <g>{Array.from({ length: n }, (_, k) => {
    const r = 17 + k * 5;
    const q: P[] = Array.from({ length: 13 }, (_x, i) => [v[0] + r * Math.cos(t1 + (d * i) / 12), v[1] + r * Math.sin(t1 + (d * i) / 12)]);
    return <polyline key={k} points={pts(...q)} fill="none" stroke={color} strokeWidth={2.2} />;
  })}</g>;
}
const frame = (picture: React.ReactNode, readout: string, caption: string, good?: boolean): Frame => ({ picture, readout, caption, good });

// ── 1. a triangle enlarged: sides grow together, angles stay ──
const enlarge: MathScene = {
  title: 'A triangle being enlarged: the angles stay and the sides grow together',
  seconds: 14,
  frame: (t) => {
    const k = through(t, [1, 1.5, 2, 1.5, 1]);
    const small: [P, P, P] = [[60, 250], [60, 340], [180, 340]];
    const big: [P, P, P] = [[270, 340 - 90 * k], [270, 340], [270 + 120 * k, 340]];
    const tri = (q: [P, P, P], n: string[], fill: string) => <g>{shape(q, fill, INK, 2.4, 0.5)}{arc(q[0], q[1], q[2], 1)}{arc(q[2], q[0], q[1], 2)}{arc(q[1], q[0], q[2], 3)}{named(q[0], n[0], 0, -16)}{named(q[1], n[1], -16, 6)}{named(q[2], n[2], 16, 6)}</g>;
    return frame(
      <g>{tri(small, ['A', 'B', 'C'], '#bfdbfe')}{tri(big, ['D', 'E', 'F'], '#bbf7d0')}
        {word(40, 301, '3', BLUE)}{word(120, 364, '4', BLUE)}{word(136, 286, '5', BLUE)}
        {word(246, 340 - 45 * k + 6, num(3 * k), GREEN)}{word(270 + 60 * k, 364, num(4 * k), GREEN)}{word(270 + 60 * k + 24, 340 - 45 * k - 6, num(5 * k), GREEN)}</g>,
      `⟦DE¦AB⟧ = ⟦EF¦BC⟧ = ⟦FD¦CA⟧ = ${num(k)}`,
      'Every side is multiplied by the same number and no angle changes. The two triangles keep the same shape, so they are similar.',
    );
  },
};

// ── 2. one condition alone is not enough for polygons ──
const conditions: MathScene = {
  title: 'A square changing into a rectangle and into a rhombus',
  seconds: 16,
  frame: (t) => {
    const first = t < 0.5, u = first ? t * 2 : (t - 0.5) * 2;
    const s = 120;
    const ref: P[] = [[50, 280], [170, 280], [170, 160], [50, 160]];
    const w = first ? through(u, [s, 260, s], 0.3) : s;
    const ang = (first ? 90 : through(u, [90, 58, 90], 0.3)) * (Math.PI / 180);
    const o: P = [240, 280];
    const other: P[] = [o, [o[0] + w, o[1]], [o[0] + w + s * Math.cos(ang), o[1] - s * Math.sin(ang)], [o[0] + s * Math.cos(ang), o[1] - s * Math.sin(ang)]];
    const changed = first ? w > s + 2 : ang < Math.PI / 2 - 0.02;
    return frame(
      <g>{shape(ref, '#bfdbfe', INK, 2.6, 0.6)}{shape(other, changed ? '#fecaca' : '#bbf7d0', INK, 2.6, 0.6)}
        {arc(ref[0], ref[1], ref[3], 1)}{arc(other[0], other[1], other[3], 1)}
        {word(110, 306, '4', BLUE)}{word(o[0] + w / 2, 306, num((4 * w) / s, 1), changed && first ? RED : BLUE)}
        {word(32, 226, '4', BLUE)}{word(o[0] + (s / 2) * Math.cos(ang) - 22, o[1] - (s / 2) * Math.sin(ang) + 6, '4', BLUE)}
        {word(110, 130, 'square')}{word(o[0] + w / 2 + 20, 130, !changed ? 'square' : first ? 'rectangle' : 'rhombus')}</g>,
      !changed ? 'Angles equal and sides in the same ratio: similar' : first ? 'Angles equal, sides not in the same ratio: not similar' : 'Sides in the same ratio, angles not equal: not similar',
      'A polygon needs both conditions: equal angles and sides in the same ratio.',
      !changed,
    );
  },
};

// ── 3. the shadow activity: the cardboard and its shadow have the same shape ──
const shadow: MathScene = {
  title: 'A bulb throwing the shadow of a cardboard quadrilateral on a table',
  seconds: 14,
  frame: (t) => {
    const f = through(t, [0.4, 0.52, 0.64, 0.52, 0.4], 0.3);
    const o: P = [300, 34];
    const sh: P[] = [[150, 332], [420, 346], [468, 276], [205, 262]];
    const card = sh.map((q) => lerp(o, q, f));
    return frame(
      <g>
        {shape([[70, 366], [500, 366], [566, 244], [136, 244]], '#fde68a', '#b45309', 2, 0.55)}
        {shape(sh, '#94a3b8', '#334155', 2.4, 0.75)}
        {sh.map((q, i) => <g key={i}>{line(o, q, ORANGE, 1.6, '7 6')}</g>)}
        {shape(card, '#93c5fd', BLUE, 3, 0.9)}
        <circle cx={o[0]} cy={o[1]} r={15} fill="#facc15" stroke="#ca8a04" strokeWidth={2} />
        {word(o[0] + 32, o[1] + 5, 'O')}
        {['A', 'B', 'C', 'D'].map((n, i) => <g key={n}>{named(card[i], n, i === 1 || i === 2 ? 16 : -16, 0, BLUE)}</g>)}
        {['A₁', 'B₁', 'C₁', 'D₁'].map((n, i) => <g key={n}>{named(sh[i], n, i === 1 || i === 2 ? 20 : -20, i < 2 ? 10 : -6)}</g>)}
      </g>,
      `⟦A₁B₁¦AB⟧ = ⟦B₁C₁¦BC⟧ = ⟦C₁D₁¦CD⟧ = ${num(1 / f)}`,
      'Light goes in straight lines, so each corner of the shadow lies on the ray through a corner of the cardboard. Move the cardboard and the shadow changes size, not shape.',
    );
  },
};

// ── 4. a line parallel to BC slides: the two ratios stay equal ──
const TA: P = [250, 40], TB: P = [80, 330], TC: P = [530, 330];
const slide: MathScene = {
  title: 'A line parallel to BC sliding up and down the triangle',
  seconds: 15,
  frame: (t) => {
    const s = through(t, [0.4, 0.75, 0.5, 0.25, 0.4], 0.35);
    const d = lerp(TA, TB, s), e = lerp(TA, TC, s);
    return frame(
      <g>{shape([TA, TB, TC], '#eff6ff')}{shape([TA, d, e], '#bbf7d0', INK, 2.4, 0.8)}{line(d, e, RED, 4)}
        {named(TA, 'A', 0, -18)}{named(TB, 'B', -18, 4)}{named(TC, 'C', 18, 4)}{named(d, 'D', -20, 0, RED)}{named(e, 'E', 20, -4, RED)}</g>,
      `⟦AD¦DB⟧ = ${num(s / (1 - s))}      ⟦AE¦EC⟧ = ${num(s / (1 - s))}`,
      'DE stays parallel to BC wherever it goes, and it always cuts AB and AC in the same ratio.',
      true,
    );
  },
};

// ── 5. the proof of the theorem with areas ──
const proof: MathScene = {
  title: 'The proof of the Basic Proportionality Theorem with areas',
  seconds: 26,
  frame: (t) => {
    const d = lerp(TA, TB, 0.45), e = lerp(TA, TC, 0.45);
    const step = Math.min(3, Math.floor(t * 4)), u = t * 4 - step;
    const foot = (p: P, a: P, b: P): P => { const dx = b[0] - a[0], dy = b[1] - a[1], k = ((p[0] - a[0]) * dx + (p[1] - a[1]) * dy) / (dx * dx + dy * dy); return [a[0] + dx * k, a[1] + dy * k]; };
    const n = foot(e, TA, TB), m = foot(d, TA, TC);
    const apex = lerp(TB, TC, smooth((u - 0.15) / 0.7));
    const tint = (p: P[], c: string) => shape(p, c, 'none', 0, 0.75);
    return frame(
      <g>{shape([TA, TB, TC], '#f8fafc')}
        {step === 0 && <g>{tint([TA, d, e], '#93c5fd')}{tint([TB, d, e], '#fcd34d')}{line(TB, e, GREY, 2, '7 6')}{line(e, n, PURPLE, 3)}{named(n, 'N', -18, -4, PURPLE)}</g>}
        {step === 1 && <g>{tint([TA, d, e], '#93c5fd')}{tint([TC, d, e], '#86efac')}{line(TC, d, GREY, 2, '7 6')}{line(d, m, PURPLE, 3)}{named(m, 'M', 18, -6, PURPLE)}</g>}
        {step === 2 && <g>{tint([d, e, apex], u < 0.5 ? '#fcd34d' : '#86efac')}{shape([d, e, apex], 'none', ORANGE, 3)}{line(apex, [apex[0], d[1]], PURPLE, 3, '6 5')}{line([80, d[1]], [530, d[1]], GREY, 1.4, '3 6')}{dot(apex, ORANGE, 8)}</g>}
        {step === 3 && <g>{tint([TA, d, e], '#93c5fd')}{tint([TB, d, e], '#fcd34d')}{tint([TC, d, e], '#86efac')}</g>}
        {line(TA, TB)}{line(TB, TC)}{line(TC, TA)}{line(d, e, RED, 4)}
        {named(TA, 'A', 0, -18)}{named(TB, 'B', -18, 4)}{named(TC, 'C', 18, 4)}{named(d, 'D', -20, step === 2 ? -10 : 0)}{named(e, 'E', 20, step === 2 ? -10 : -4)}</g>,
      ['⟦ar(ADE)¦ar(BDE)⟧ = ⟦AD¦DB⟧', '⟦ar(ADE)¦ar(DEC)⟧ = ⟦AE¦EC⟧', 'ar(BDE) = ar(DEC)', '⟦AD¦DB⟧ = ⟦AE¦EC⟧'][step],
      ['ADE and BDE have the same height EN, so their areas are in the ratio of their bases AD and DB.',
        'ADE and DEC have the same height DM, so their areas are in the ratio of their bases AE and EC.',
        'The corner slides from B to C along BC, which is parallel to DE. The height on DE never changes, so the area never changes.',
        'The two area ratios have the same top and equal bottoms. So the sides are divided in the same ratio.'][step],
      step === 3,
    );
  },
};

// ── 6. the converse: only the right point E makes DE parallel ──
const converse: MathScene = {
  title: 'Point E moving along AC until DE becomes parallel to BC',
  seconds: 15,
  frame: (t) => {
    const s = through(t, [0.7, 0.4, 0.18, 0.4, 0.7], 0.45);
    const d = lerp(TA, TB, 0.4), e = lerp(TA, TC, s), e1 = lerp(TA, TC, 0.4);
    const par = Math.abs(s - 0.4) < 0.004;
    return frame(
      <g>{shape([TA, TB, TC], '#eff6ff')}{line(d, e1, GREY, 2, '7 6')}{line(d, e, par ? GREEN : RED, 4)}
        {named(TA, 'A', 0, -18)}{named(TB, 'B', -18, 4)}{named(TC, 'C', 18, 4)}{named(d, 'D', -20, 0)}{named(e, 'E', 20, -2, par ? GREEN : RED)}</g>,
      `⟦AD¦DB⟧ = 0.67      ⟦AE¦EC⟧ = ${num(s / (1 - s))}`,
      par ? 'The two ratios are equal, and DE lies exactly along the parallel: DE ∥ BC.' : 'The two ratios are different, so DE is not parallel to BC. The dashed line shows the parallel through D.',
      par,
    );
  },
};

// ── 7. AAA: the small triangle slides into the corner of the big one ──
const aaa: MathScene = {
  title: 'Triangle ABC sliding into the corner D of triangle DEF',
  seconds: 13,
  frame: (t) => {
    const d: P = [390, 40], e: P = [265, 330], f: P = [545, 330];
    const a0: P = [120, 120], k = 0.6;
    const s = through(t, [0, 0, 1, 1, 0], 0.25);
    const a = lerp(a0, d, s), b: P = [a[0] + (e[0] - d[0]) * k, a[1] + (e[1] - d[1]) * k], c: P = [a[0] + (f[0] - d[0]) * k, a[1] + (f[1] - d[1]) * k];
    const there = s > 0.995;
    return frame(
      <g>{shape([d, e, f], '#eff6ff')}{arc(d, e, f, 1)}{arc(e, d, f, 2)}{arc(f, d, e, 3)}
        {shape([a, b, c], '#bbf7d0', GREEN, 3, 0.75)}{arc(a, b, c, 1, RED)}{arc(b, a, c, 2, RED)}{arc(c, a, b, 3, RED)}
        {named(e, 'E', -16, 8)}{named(f, 'F', 16, 8)}
        {there ? <g>{named(d, 'D = A', 0, -20)}{named(b, 'P', -18, 0, GREEN)}{named(c, 'Q', 18, 0, GREEN)}{line(b, c, RED, 4)}</g> : <g>{named(d, 'D', 0, -20)}{named(a, 'A', 0, -18, GREEN)}{named(b, 'B', -16, 10, GREEN)}{named(c, 'C', 16, 10, GREEN)}</g>}</g>,
      there ? 'PQ ∥ EF, so ⟦DP¦DE⟧ = ⟦DQ¦DF⟧' : '∠A = ∠D, ∠B = ∠E, ∠C = ∠F',
      there ? 'The angle at A fits exactly on the angle at D. The third side lands parallel to EF, so by the Basic Proportionality Theorem the sides are in the same ratio.' : 'Slide triangle ABC so that its corner A sits on the corner D.',
      there,
    );
  },
};

// ── a copy of a shape that has been turned over, turned round and enlarged ──
const centre = (p: P[]): P => [p.reduce((s, q) => s + q[0], 0) / p.length, p.reduce((s, q) => s + q[1], 0) / p.length];
/**
 * `home` is a triangle as it should finally lie; `away` is the same triangle somewhere else (moved, turned and perhaps
 * turned over, at the same size). Returns the triangle part of the way: s = 0 is `away`, s = 1 is `home`.
 */
function between(away: P[], home: P[], s: number): P[] {
  const ca = centre(away), ch = centre(home);
  const h = home.map((q): P => [q[0] - ch[0], q[1] - ch[1]]), a = away.map((q): P => [q[0] - ca[0], q[1] - ca[1]]);
  const turn = (v: P[]) => (v[1][0] - v[0][0]) * (v[2][1] - v[0][1]) - (v[1][1] - v[0][1]) * (v[2][0] - v[0][0]);
  const over = turn(h) * turn(a) < 0;
  const base = h.map((q): P => [over ? -q[0] : q[0], q[1]]);
  const size = Math.hypot(a[0][0], a[0][1]) / Math.hypot(base[0][0], base[0][1]);
  let ang = Math.atan2(a[0][1], a[0][0]) - Math.atan2(base[0][1], base[0][0]);
  while (ang > Math.PI) ang -= 2 * Math.PI;
  while (ang < -Math.PI) ang += 2 * Math.PI;
  const th = ang * (1 - s), k = size + (1 - size) * s, fx = over ? -1 + 2 * s : 1;
  const c = lerp(ca, ch, s);
  return h.map((q): P => { const x = q[0] * fx * k, y = q[1] * k; return [c[0] + x * Math.cos(th) - y * Math.sin(th), c[1] + x * Math.sin(th) + y * Math.cos(th)]; });
}
const out = (p: P, c: P, by = 20): P => { const l = Math.hypot(p[0] - c[0], p[1] - c[1]) || 1; return [((p[0] - c[0]) / l) * by, ((p[1] - c[1]) / l) * by]; };

// ── 8. the order of the letters: which corner goes with which ──
const order: MathScene = {
  title: 'Triangle DEF turned over and fitted on triangle ABC, corner to corner',
  seconds: 14,
  frame: (t) => {
    const abc: P[] = [[130, 120], [70, 280], [260, 280]];
    const fitted: P[] = abc;
    const away: P[] = [[440, 330], [530, 120], [315, 75]];
    const s = through(t, [0, 0, 1, 1, 0], 0.2);
    // away is the enlarged, mirrored copy; it shrinks, turns and flips on to ABC
    const def = between(away, fitted, s);
    const cols = [RED, BLUE, GREEN];
    const c1 = centre(abc), c2 = centre(def);
    const there = s > 0.995;
    return frame(
      <g>{shape(abc, '#f1f5f9')}
        {shape(def, '#fde68a', ORANGE, 3, 0.6)}
        {abc.map((p, i) => { const o = out(p, c1); return <g key={i}>{arc(p, abc[(i + 1) % 3], abc[(i + 2) % 3], i + 1, cols[i])}{named(p, there ? ['A = D', 'B = E', 'C = F'][i] : 'ABC'[i], o[0] * (there ? 1.7 : 1), o[1], cols[i])}</g>; })}
        {!there && def.map((p, i) => { const o = out(p, c2); return <g key={i}>{arc(p, def[(i + 1) % 3], def[(i + 2) % 3], i + 1, cols[i])}{named(p, 'DEF'[i], o[0], o[1], cols[i])}</g>; })}</g>,
      'A ↔ D      B ↔ E      C ↔ F',
      there ? 'The matching corners sit on each other. So we write △ABC ~ △DEF, with the letters in this order.' : 'To see which corners match, turn triangle DEF over, turn it round and make it the same size.',
      there,
    );
  },
};

// ── 9. the girl walking away from the lamp-post ──
const lamp: MathScene = {
  title: 'A girl walking away from a lamp-post and her shadow growing',
  seconds: 13,
  frame: (t) => {
    const time = through(t, [0, 0, 4, 4], 0.05);
    const dist = 1.2 * time, sh = dist / 3, u = 68, gy = 322;
    const bx = 70, top: P = [bx, gy - 3.6 * u], dx = bx + dist * u, head: P = [dx, gy - 0.9 * u], end: P = [dx + sh * u, gy];
    const at4 = time > 3.99;
    return frame(
      <g>{line([30, gy], [580, gy], GREY, 3)}
        {dist > 0.05 && shape([[bx, gy], top, end], '#fef9c3', 'none', 0, 0.8)}
        {line([bx, gy], top, INK, 8)}{line([dx, gy], head, GREEN, 9)}
        {dist > 0.05 && <g>{line(top, end, ORANGE, 2.4, '7 6')}{line([dx, gy], end, '#334155', 7)}</g>}
        <circle cx={top[0]} cy={top[1]} r={12} fill="#facc15" stroke="#ca8a04" strokeWidth={2} />
        {named(top, 'A', 26, -8)}{word(bx - 24, gy + 26, 'B')}{word(dx, gy + 26, 'D')}{dist > 0.4 && word(Math.max(end[0], dx + 24), gy + 26, 'E')}{word(dx + 12, head[1] - 8, 'C')}
        {word(bx - 36, gy - 1.8 * u, '3.6 m', BLUE)}{dist > 1.2 && word((bx + dx) / 2, gy + 50, `${num(dist, 1)} m`, BLUE)}{dist > 1.2 && word(dx + Math.max(sh * u / 2, 40), gy + 50, `${num(sh, 1)} m`, RED)}</g>,
      `time ${num(time, 1)} s      distance ${num(dist, 1)} m      shadow ${num(sh, 1)} m`,
      at4 ? 'After 4 seconds she is 4.8 m from the lamp-post and her shadow is 1.6 m long.' : 'The lamp-post is 4 times as tall as the girl, so BE is always 4 times DE. The farther she goes, the longer the shadow.',
      at4,
    );
  },
};

// ── 10. a pole and a tower at the same time of day ──
const tower: MathScene = {
  title: 'The sun moving: the shadows of a pole and a tower change together',
  seconds: 16,
  frame: (t) => {
    const at4 = (Math.atan(1.5) * 180) / Math.PI;
    const deg = through(t, [38, at4, 68, at4, 38], 0.45);
    const cot = 1 / Math.tan((deg * Math.PI) / 180), u = 6.2, gy = 320;
    const pole: P = [50, gy], tw: P = [210, gy];
    const s1 = 6 * cot, s2 = 42 * cot;
    const good = Math.abs(deg - at4) < 0.05;
    // up and to the left, clear of the tower at every angle
    const sunX = 60 + (deg - 38) * 3, sunY = 130 - (deg - 38) * 3;
    return frame(
      <g>{line([20, gy], [590, gy], GREY, 3)}
        <circle cx={sunX} cy={sunY} r={17} fill="#facc15" stroke="#ca8a04" strokeWidth={2} />
        {line(pole, [pole[0], gy - 6 * u], INK, 7)}{line([pole[0], gy - 6 * u], [pole[0] + s1 * u, gy], ORANGE, 2.2, '7 6')}{line(pole, [pole[0] + s1 * u, gy], '#334155', 7)}
        {line(tw, [tw[0], gy - 42 * u], INK, 11)}{line([tw[0], gy - 42 * u], [tw[0] + s2 * u, gy], ORANGE, 2.2, '7 6')}{line(tw, [tw[0] + s2 * u, gy], '#334155', 7)}
        {word(pole[0] + 14, gy + 28, 'pole 6 m')}{word(tw[0] + 110, gy + 28, 'tower 42 m')}
        {word(pole[0] + 14, gy + 52, `shadow ${num(s1, 1)} m`, RED)}{word(tw[0] + 110, gy + 52, `shadow ${num(s2, 1)} m`, RED)}</g>,
      `⟦6¦${num(s1, 1)}⟧ = ⟦42¦${num(s2, 1)}⟧`,
      good ? 'When the pole casts a 4 m shadow, the tower casts a 28 m shadow.' : 'At any one moment the rays make the same angle with the ground, so the two triangles are similar and height divided by shadow is the same.',
      good,
    );
  },
};

// ── 11. the altitude of a right triangle makes three similar triangles ──
const alt: MathScene = {
  title: 'The two parts of a right triangle turned to match the whole',
  seconds: 17,
  frame: (t) => {
    const u = 40, o: P = [110, 262];
    const at = (x: number, y: number): P => [o[0] + x * u, o[1] - y * u];
    const A = at(0, 0), C = at(10, 0), B = at(3.6, 4.8), D = at(3.6, 0);
    // each list: the corner of angle A's size, the right-angle corner, the third corner
    const list: { from: P[]; x: number; a: number; b: number; names: string[]; fill: string }[] = [
      { from: [A, B, C], x: 50, a: 6, b: 8, names: ['A', 'B', 'C'], fill: '#bfdbfe' },
      { from: [A, D, B], x: 270, a: 3.6, b: 4.8, names: ['A', 'D', 'B'], fill: '#fde68a' },
      { from: [B, D, C], x: 440, a: 4.8, b: 6.4, names: ['B', 'D', 'C'], fill: '#bbf7d0' },
    ];
    const s = through(t, [0, 0, 1, 1, 1, 0], 0.2), apart = s > 0.995;
    return frame(
      <g>
        {s < 0.005 ? <g>{shape([A, B, C], '#eff6ff')}{shape([A, D, B], '#fde68a', INK, 2.4, 0.8)}{shape([B, D, C], '#bbf7d0', INK, 2.4, 0.8)}{line(B, D, RED, 4)}{arc(A, C, B, 1, RED)}{arc(B, D, C, 1, RED)}{named(A, 'A', -18, 4)}{named(B, 'B', 0, -18)}{named(C, 'C', 18, 4)}{named(D, 'D', 0, 18)}</g>
          : list.map((g, i) => {
            const home: P[] = [[g.x + g.a * 22, 340], [g.x, 340], [g.x, 340 - g.b * 22]];
            // lifted on the way, so a turning triangle never leaves the picture
            const q = between(g.from, home, s).map((p): P => [p[0], p[1] - Math.sin(Math.PI * s) * 90]), c = centre(q);
            return <g key={i}>{shape(q, g.fill, INK, 2.4, 0.8)}{arc(q[0], q[1], q[2], 1, RED)}{q.map((p, k) => { const off = out(p, c, 17); return <g key={k}>{named(p, g.names[k], off[0], off[1])}</g>; })}</g>;
          })}
      </g>,
      apart ? '△ABC ~ △ADB ~ △BDC' : 'BD ⊥ AC',
      apart ? 'All three have a right angle at the left and the same angle marked in red. Matching their sides gives AB² = AD × AC, BC² = CD × CA and BD² = AD × DC.' : 'Lift the two parts out of the big triangle and turn them until they sit the same way as the whole.',
      apart,
    );
  },
};

// ── 12. two poles: the crossing height does not depend on the distance ──
const poles: MathScene = {
  title: 'Two poles moving apart while the crossing point stays at the same height',
  seconds: 15,
  frame: (t) => {
    const w = through(t, [300, 470, 200, 300], 0.25), u = 23, gy = 320;
    const x0 = 60, a: P = [x0, gy], b: P = [x0 + w, gy], p: P = [x0, gy - 6 * u], q: P = [x0 + w, gy - 12 * u];
    const cross: P = [x0 + w / 3, gy - 4 * u];
    return frame(
      <g>{line([30, gy], [580, gy], GREY, 3)}{line(a, p, INK, 7)}{line(b, q, INK, 7)}{line(a, q, BLUE, 2.4)}{line(b, p, BLUE, 2.4)}
        {line([30, cross[1]], [580, cross[1]], GREEN, 1.4, '3 7')}{line(cross, [cross[0], gy], RED, 3, '7 6')}{dot(cross, RED, 7)}
        {word(x0 - 28, gy - 3 * u + 6, '6 m', BLUE)}{word(x0 + w + 34, gy - 8 * u, '12 m', BLUE)}{word(cross[0] + 26, gy - 2 * u + 18, '4 m', RED)}</g>,
      '⟦6 × 12¦6 + 12⟧ = 4 m',
      'Move the poles nearer or farther apart. The crossing point slides sideways, but its height stays 4 m.',
      true,
    );
  },
};

export const TRI_SCENES: Record<string, MathScene> = {
  'tr-enlarge': enlarge, 'tr-conditions': conditions, 'tr-shadow': shadow, 'tr-slide': slide, 'tr-proof': proof, 'tr-converse': converse,
  'tr-aaa': aaa, 'tr-order': order, 'tr-lamp': lamp, 'tr-tower': tower, 'tr-altitude': alt, 'tr-poles': poles,
};
