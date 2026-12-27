import React from 'react';
import type { Frame, MathScene } from './mathScenes';

// The moving pictures for the Sainik School / RMS maths notes. Every number shown is the number that is drawn.

type P = [number, number];
const INK = '#0f172a', GREY = '#94a3b8', BLUE = '#2563eb', GREEN = '#16a34a', RED = '#dc2626', PURPLE = '#7c3aed', ORANGE = '#ea580c', PALE = '#e2e8f0';

const smooth = (x: number) => (x <= 0 ? 0 : x >= 1 ? 1 : x * x * (3 - 2 * x));
/** walk through the stops, resting a little at each one */
function through(t: number, stops: number[], rest = 0.4): number {
  const n = stops.length - 1;
  const at = Math.min(n - 1e-9, Math.max(0, t * n));
  const i = Math.floor(at), f = at - i;
  return stops[i]! + (stops[i + 1]! - stops[i]!) * smooth((f - rest) / (1 - rest));
}
const step = (t: number, n: number) => Math.min(n - 1, Math.floor(t * n));
const polar = (c: P, r: number, deg: number): P => [c[0] + r * Math.cos((deg * Math.PI) / 180), c[1] - r * Math.sin((deg * Math.PI) / 180)];
const line = (a: P, b: P, color = INK, w = 3, dash?: string) => <line x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke={color} strokeWidth={w} strokeDasharray={dash} strokeLinecap="round" />;
const word = (x: number, y: number, s: string | number, color = INK, size = 18) => <text x={x} y={y} fontSize={size} fontWeight={800} fill={color} textAnchor="middle" fontFamily="Inter, Arial, sans-serif">{s}</text>;
const box = (x: number, y: number, w: number, h: number, fill: string, stroke = INK, sw = 2, rx = 8) => <rect x={x} y={y} width={w} height={h} rx={rx} fill={fill} stroke={stroke} strokeWidth={sw} />;
const arcPath = (c: P, r: number, a: number, b: number) => Array.from({ length: 41 }, (_x, i) => polar(c, r, a + ((b - a) * i) / 40)).map((p) => `${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(' ');
const arc = (c: P, r: number, a: number, b: number, color: string, w = 4) => <polyline points={arcPath(c, r, a, b)} fill="none" stroke={color} strokeWidth={w} />;
const frame = (picture: React.ReactNode, readout: string, caption: string, good?: boolean): Frame => ({ picture, readout, caption, good });

// ── Roman: the same two letters, before and after ──
const beforeAfter: MathScene = {
  title: 'The letter I moving from the right of V and X to the left',
  seconds: 16,
  frame: (t) => {
    const second = t >= 0.5, u = second ? t * 2 - 1 : t * 2;
    const big = second ? 'X' : 'V', value = second ? 10 : 5;
    const k = through(u, [0, 1, 0], 0.45);
    const x = 390 - 180 * k;
    const left = k > 0.5;
    const lift = -Math.sin(Math.PI * k) * 80;
    return frame(
      <g>
        {box(250, 130, 100, 120, '#bfdbfe')}{word(300, 214, big, INK, 70)}{word(300, 285, value, BLUE, 24)}
        {box(x - 40, 130 + lift, 80, 120, left ? '#fecaca' : '#bbf7d0')}{word(x, 214 + lift, 'I', INK, 70)}{lift > -8 && word(x, 285, 1, left ? RED : GREEN, 24)}
      </g>,
      left ? `I ${big} = ${value} − 1 = ${value - 1}` : `${big} I = ${value} + 1 = ${value + 1}`,
      left ? 'The small letter is in front of the big one, so it is taken away.' : 'The small letter is after the big one, so it is added.',
      left,
    );
  },
};

// ── Roman: a year built part by part ──
const build: MathScene = {
  title: 'The number 1994 built from its parts',
  seconds: 14,
  frame: (t) => {
    const parts: [string, number, string][] = [['M', 1000, '#bfdbfe'], ['CM', 900, '#fecaca'], ['XC', 90, '#bbf7d0'], ['IV', 4, '#fde68a']];
    const n = step(t, 6), shown = Math.min(4, n + 1);
    const sum = parts.slice(0, shown).reduce((s, p) => s + p[1], 0);
    return frame(
      <g>
        {word(300, 58, 1994, INK, 40)}
        {parts.map(([r, v, c], i) => {
          const x = 45 + i * 135, on = i < shown;
          return <g key={r} opacity={on ? 1 : 0.25}>{box(x, 100, 105, 62, '#ffffff')}{word(x + 52, 142, v, INK, 28)}{line([x + 52, 170], [x + 52, 210], GREY, 3)}{box(x, 218, 105, 80, c)}{word(x + 52, 272, r, INK, 40)}</g>;
        })}
        {word(300, 350, parts.slice(0, shown).map((p) => p[0]).join(''), PURPLE, 34)}
      </g>,
      `${parts.slice(0, shown).map((p) => p[1]).join(' + ')} = ${sum}`,
      shown === 4 ? '1994 is MCMXCIV. Thousands, hundreds, tens and ones are written one after another.' : 'Take one place at a time, from the biggest to the smallest.',
      shown === 4,
    );
  },
};

// ── Temperature: heat flows from hot to cold ──
const heatFlow: MathScene = {
  title: 'Heat moving from a hot cup to a cold cup until both are equal',
  seconds: 14,
  frame: (t) => {
    const k = smooth(Math.min(1, t / 0.75));
    const a = Math.round(80 - 30 * k), b = Math.round(20 + 30 * k);
    const tint = (v: number) => `rgb(${Math.round(96 + (v - 20) * 2.6)},${Math.round(165 - (v - 20) * 1.2)},${Math.round(250 - (v - 20) * 3)})`;
    const same = a === b;
    return frame(
      <g>
        {box(90, 130, 140, 160, tint(a))}{box(370, 130, 140, 160, tint(b))}
        {word(160, 220, `${a} °C`, '#ffffff', 34)}{word(440, 220, `${b} °C`, '#ffffff', 34)}
        {!same && [0, 1, 2].map((i) => {
          const s = (t * 6 + i / 3) % 1;
          return <circle key={i} cx={240 + 120 * s} cy={210} r={9} fill={ORANGE} />;
        })}
        {!same && <path d="M246 180 L352 180 M338 170 L354 180 L338 190" fill="none" stroke={ORANGE} strokeWidth={5} />}
        {word(160, 330, 'hot water', INK)}{word(440, 330, 'cold water', INK)}
      </g>,
      same ? `both are at ${a} °C` : 'heat: hot → cold',
      same ? 'When both have the same temperature, heat stops flowing from one to the other.' : 'Heat flows from the hotter body to the colder body. The hot one cools and the cold one warms.',
      same,
    );
  },
};

// ── Temperature: one liquid level, three scales ──
const scales: MathScene = {
  title: 'Three thermometers, Celsius, Fahrenheit and Kelvin, rising together',
  seconds: 18,
  frame: (t) => {
    const c = Math.round(through(t, [0, 37, 100, -40, 0], 0.45));
    const y = (v: number) => 290 - ((v + 40) / 140) * 230;
    const f = Math.round((c * 9 / 5 + 32) * 10) / 10, k = c + 273;
    const tube = (x: number, name: string, value: string, color: string) => (
      <g>
        {box(x - 13, 40, 26, 270, '#ffffff', INK, 2, 13)}
        <rect x={x - 7} y={y(c)} width={14} height={310 - y(c)} fill={color} />
        <circle cx={x} cy={322} r={22} fill={color} stroke={INK} strokeWidth={2} />
        {word(x, 28, name, INK, 19)}{word(x, 372, value.replace('-', '−'), color, 22)}
      </g>
    );
    const at = c === 0 ? 'Water freezes here: 0 °C, 32 °F and 273 K are the same temperature.' : c === 37 ? 'This is the normal temperature of the human body.' : c === 100 ? 'Water boils here: 100 °C, 212 °F and 373 K.' : c === -40 ? 'At −40 the Celsius and Fahrenheit readings are the same number.' : 'The liquid rises by the same height in all three. Only the numbers written on the scales differ.';
    return frame(
      <g>{tube(130, '°C', `${c} °C`, RED)}{tube(300, '°F', `${f} °F`, BLUE)}{tube(470, 'K', `${k} K`, PURPLE)}</g>,
      `${c} °C = ${f} °F = ${k} K`.replace(/-/g, '−'), at, c === 0 || c === 100 || c === -40,
    );
  },
};

// ── Temperature: rise and fall on a number line ──
const numberLine: MathScene = {
  title: 'A marker moving right for a rise and left for a fall on a number line',
  seconds: 14,
  frame: (t) => {
    const up = t < 0.5, u = up ? t * 2 : t * 2 - 1;
    const from = up ? -4 : 3, to = up ? 6 : -5;
    const k = smooth(Math.min(1, Math.max(0, (u - 0.15) / 0.65)));
    const v = from + (to - from) * k, now = Math.round(v);
    const x = (n: number) => 300 + n * 25;
    return frame(
      <g>
        {line([30, 230], [570, 230])}
        {Array.from({ length: 21 }, (_u, i) => i - 10).map((n) => <g key={n}>{line([x(n), 222], [x(n), 238], INK, 2)}{n % 2 === 0 && word(x(n), 262, String(n).replace('-', '−'), n < 0 ? BLUE : RED, 15)}</g>)}
        <circle cx={x(from)} cy={230} r={8} fill={GREY} />
        {line([x(from), 180], [x(v), 180], up ? RED : BLUE, 7)}
        <circle cx={x(v)} cy={230} r={11} fill={up ? RED : BLUE} />
        {word(x(v), 160, `${now} °C`.replace('-', '−'), up ? RED : BLUE, 24)}
        {word(75, 320, 'colder', BLUE)}{word(525, 320, 'hotter', RED)}
      </g>,
      up ? `−4 + 10 = 6 °C` : `3 − 8 = −5 °C`,
      up ? 'A rise of 10 °C from −4 °C: move 10 steps to the right and add.' : 'A fall of 8 °C from 3 °C: move 8 steps to the left and subtract.',
    );
  },
};

// ── Units: walking down and up the ladder ──
const ladder: MathScene = {
  title: 'A value moving down the metric ladder, multiplied by ten at every step',
  seconds: 18,
  frame: (t) => {
    const names = ['km', 'hm', 'dam', 'm', 'dm', 'cm', 'mm'];
    const i = Math.round(through(t, [0, 1, 2, 3, 4, 5, 6, 3, 0], 0.45));
    const value = (3 * 10 ** i).toLocaleString('en-IN');
    const pos = (k: number): P => [50 + k * 82, 110 + k * 36];
    return frame(
      <g>
        {names.map((n, k) => <g key={n}>{box(pos(k)[0] - 38, pos(k)[1], 76, 370 - pos(k)[1], k === i ? '#fde68a' : '#e0f2fe')}{word(pos(k)[0], pos(k)[1] + 28, n, INK, 20)}</g>)}
        <circle cx={pos(i)[0]} cy={pos(i)[1] - 26} r={14} fill={ORANGE} />
        {word(420, 52, `${value} ${names[i]}`, PURPLE, 32)}
      </g>,
      `3 km = ${value} ${names[i]}`,
      'One step down: multiply by 10. One step up: divide by 10. The length itself does not change.',
    );
  },
};

// ── Units: 100 small squares make 1 square centimetre ──
const square: MathScene = {
  title: 'A square of side 1 centimetre filling with 100 squares of side 1 millimetre',
  seconds: 14,
  frame: (t) => {
    const n = Math.min(100, Math.floor(smooth(Math.min(1, t / 0.8)) * 100.001));
    const s = 28, x0 = 160, y0 = 30;
    return frame(
      <g>
        {Array.from({ length: 100 }, (_u, k) => <rect key={k} x={x0 + (k % 10) * s} y={y0 + Math.floor(k / 10) * s} width={s} height={s} fill={k < n ? (Math.floor(k / 10) % 2 ? '#93c5fd' : '#60a5fa') : '#ffffff'} stroke={GREY} strokeWidth={1} />)}
        {box(x0, y0, 10 * s, 10 * s, 'none', INK, 3, 0)}
        {word(x0 + 140, 345, '10 mm = 1 cm', INK, 20)}{word(x0 - 66, y0 + 146, '10 mm', INK, 20)}
        {word(525, 180, n, ORANGE, 44)}{word(525, 214, 'mm²', ORANGE, 20)}
      </g>,
      n === 100 ? '1 cm² = 10 × 10 = 100 mm²' : `${n} mm²`,
      'There are 10 small squares in a row and 10 rows. So the factor for area is 10 × 10, not 10.',
      n === 100,
    );
  },
};

// ── a clock face, used by three pictures ──
function face(c: P, r: number, hour: number, minute: number) {
  const hDeg = 90 - (hour % 12) * 30 - minute * 0.5, mDeg = 90 - minute * 6;
  return (
    <g>
      <circle cx={c[0]} cy={c[1]} r={r} fill="#ffffff" stroke={INK} strokeWidth={4} />
      {Array.from({ length: 12 }, (_u, i) => { const p = polar(c, r - 22, 90 - 30 * (i + 1)); return <g key={i}>{word(p[0], p[1] + 6, i + 1, INK, 17)}</g>; })}
      {line(c, polar(c, r * 0.48, hDeg), INK, 8)}
      {line(c, polar(c, r * 0.74, mDeg), RED, 4.5)}
      <circle cx={c[0]} cy={c[1]} r={7} fill={INK} />
    </g>
  );
}

// ── Units: the 24-hour clock ──
const clock24: MathScene = {
  title: 'A clock running through a day with the time in both styles',
  seconds: 24,
  frame: (t) => {
    const h = step(t, 24);
    const twelve = `${h % 12 === 0 ? 12 : h % 12}:00 ${h === 0 ? 'midnight' : h === 12 ? 'noon' : h < 12 ? 'a.m.' : 'p.m.'}`;
    const full = `${String(h).padStart(2, '0')}:00`;
    return frame(
      <g>
        {face([190, 190], 160, h % 12, 0)}
        {box(385, 80, 190, 90, '#e0f2fe')}{word(480, 108, '12-hour', INK, 16)}{word(480, 148, twelve, BLUE, 22)}
        {box(385, 210, 190, 90, '#fee2e2')}{word(480, 238, '24-hour', INK, 16)}{word(480, 278, full, RED, 30)}
      </g>,
      h < 13 ? `${twelve} is ${full}` : `${h % 12} + 12 = ${h}, so ${twelve} is ${full}`,
      h < 12 ? 'In the morning the hours are the same in both styles.' : h === 12 ? 'At noon both styles show 12.' : 'After noon add 12 to the hours to get the 24-hour time.',
    );
  },
};

// ── Angles: one arm turning ──
const turning: MathScene = {
  title: 'One arm of an angle turning from 0 to 360 degrees, showing the name of each kind',
  seconds: 26,
  frame: (t) => {
    const d = Math.round(through(t, [0, 45, 90, 135, 180, 270, 360], 0.45));
    const c: P = [280, 190];
    const name = d === 0 ? 'Zero angle' : d < 90 ? 'Acute angle' : d === 90 ? 'Right angle' : d < 180 ? 'Obtuse angle' : d === 180 ? 'Straight angle' : d < 360 ? 'Reflex angle' : 'Complete angle';
    const col = d < 90 ? GREEN : d === 90 ? BLUE : d < 180 ? ORANGE : d === 180 ? PURPLE : RED;
    return frame(
      <g>
        <circle cx={c[0]} cy={c[1]} r={150} fill="none" stroke={PALE} strokeWidth={2} />
        {line(c, polar(c, 150, 0), INK, 4)}
        {line(c, polar(c, 150, d), col, 5)}
        {d > 0 && (d === 90 ? <path d={`M ${c[0] + 34} ${c[1]} v -34 h -34`} fill="none" stroke={col} strokeWidth={4} /> : arc(c, 52, 0, Math.min(d, 359.9), col, 5))}
        <circle cx={c[0]} cy={c[1]} r={7} fill={INK} />
        {word(508, 180, `${d}°`, col, 44)}
      </g>,
      `${name}: ${d}°`,
      'The size of an angle is how much the arm has turned. The length of the arm makes no difference.',
      d === 90 || d === 180 || d === 360,
    );
  },
};

// ── Angles: turning on a compass ──
const compass: MathScene = {
  title: 'An arrow facing north turning clockwise by quarter turns',
  seconds: 16,
  frame: (t) => {
    const d = Math.round(through(t, [0, 90, 180, 270, 360], 0.5));
    const c: P = [300, 195];
    const names: [string, number][] = [['N', 90], ['E', 0], ['S', 270], ['W', 180]];
    const facing = d % 360 === 0 ? 'North' : d === 90 ? 'East' : d === 180 ? 'South' : d === 270 ? 'West' : '';
    const tip = polar(c, 115, 90 - d);
    return frame(
      <g>
        <circle cx={c[0]} cy={c[1]} r={130} fill="#ffffff" stroke={GREY} strokeWidth={2} strokeDasharray="6 6" />
        {names.map(([n, a]) => { const p = polar(c, 160, a); return <g key={n}>{word(p[0], p[1] + 8, n, n === 'N' ? RED : INK, 26)}</g>; })}
        {d > 0 && arc(c, 60, 90, 90 - Math.min(d, 359.9), ORANGE, 6)}
        {line(c, tip, BLUE, 9)}
        <circle cx={tip[0]} cy={tip[1]} r={11} fill={BLUE} />
        <circle cx={c[0]} cy={c[1]} r={9} fill={INK} />
        {word(520, 60, `${d}°`, ORANGE, 34)}
      </g>,
      facing ? `${d}° clockwise from North: facing ${facing}` : `${d}° clockwise`,
      'Clockwise is the way the hands of a clock move. Each quarter turn is one right angle, 90°.',
      !!facing,
    );
  },
};

// ── Angles: the three corners of a triangle make a straight line ──
const triSum: MathScene = {
  title: 'The three corners of a triangle cut off and placed side by side on a straight line',
  seconds: 14,
  frame: (t) => {
    const A: P = [120, 200], B: P = [480, 200], C: P = [220, 40];
    const dir = (p: P, q: P) => (Math.atan2(p[1] - q[1], q[0] - p[0]) * 180) / Math.PI;
    const span = (v: P, p: P, q: P): [number, number] => {
      const a = dir(v, p);
      let d = dir(v, q) - a;
      while (d > 180) d -= 360;
      while (d < -180) d += 360;
      return d >= 0 ? [a, d] : [a + d, -d];
    };
    const [a0, a] = span(A, B, C), [b0, b] = span(B, A, C), [c0, c] = span(C, A, B);
    const k = smooth(Math.min(1, Math.max(0, (through(t, [0, 1, 1, 0], 0.15) - 0.05) / 0.95)));
    const O: P = [300, 330], R = 62;
    // where each corner ends up: A on the right, then C, then B
    const goal: Record<string, number> = { a: 0, c: a, b: a + c };
    const wedge = (from: P, start: number, size: number, to: number, color: string, label: string) => {
      const turn = ((((to - start) % 360) + 540) % 360) - 180;
      const at: P = [from[0] + (O[0] - from[0]) * k, from[1] + (O[1] - from[1]) * k];
      const s = start + turn * k;
      const pts = [at, ...Array.from({ length: 21 }, (_u, i) => polar(at, R, s + (size * i) / 20))];
      const mid = polar(at, R * 0.62, s + size / 2);
      return <g><polygon points={pts.map((p) => `${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(' ')} fill={color} stroke={INK} strokeWidth={1.5} />{word(mid[0], mid[1] + 6, label, '#ffffff', 16)}</g>;
    };
    return frame(
      <g>
        <polygon points={`${A} ${B} ${C}`} fill="#f1f5f9" stroke={INK} strokeWidth={3} />
        {line([O[0] - 130, O[1]], [O[0] + 130, O[1]], INK, 3)}
        {wedge(A, a0, a, goal.a!, RED, 'a')}
        {wedge(B, b0, b, goal.b!, BLUE, 'b')}
        {wedge(C, c0, c, goal.c!, GREEN, 'c')}
      </g>,
      k > 0.99 ? 'a + c + b = a straight angle = 180°' : 'a, b and c are the three corners',
      'Cut off the three corners and place them side by side. They fill a straight line exactly, with no gap and no overlap.',
      k > 0.99,
    );
  },
};

// ── Angles: the hands of a clock ──
const hands: MathScene = {
  title: 'A clock showing different times with the angle between its hands',
  seconds: 20,
  frame: (t) => {
    const times: [number, number][] = [[3, 0], [4, 0], [6, 0], [2, 30], [9, 15]];
    const [h, m] = times[step(t, times.length)]!;
    const raw = Math.abs(30 * h - 5.5 * m), small = raw > 180 ? 360 - raw : raw;
    const c: P = [215, 190];
    const hDeg = 90 - (h % 12) * 30 - m * 0.5, mDeg = 90 - m * 6;
    let d = mDeg - hDeg;
    while (d > 180) d -= 360;
    while (d < -180) d += 360;
    return frame(
      <g>
        {face(c, 165, h, m)}
        {arc(c, 52, hDeg, hDeg + d, ORANGE, 6)}
        {word(490, 150, `${h}:${String(m).padStart(2, '0')}`, INK, 40)}{word(490, 230, `${small}°`, ORANGE, 46)}
      </g>,
      `| 30 × ${h} − 5.5 × ${m} | = ${raw}°${raw > 180 ? `, and 360° − ${raw}° = ${small}°` : ''}`,
      m === 0 ? 'At an exact hour count the gaps between the hands. Each gap is 30°.' : 'The hour hand is not on a number here: it has already moved part of the way to the next hour.',
      true,
    );
  },
};

// ── Primes: the sieve ──
const sieve: MathScene = {
  title: 'Numbers 1 to 100 with multiples of 2, 3, 5 and 7 crossed out',
  seconds: 24,
  frame: (t) => {
    const stage = step(t, 6); // 0: all, 1: 1 and 2s, 2: 3s, 3: 5s, 4 and 5: 7s
    const primes = [2, 3, 5, 7];
    const upto = Math.min(stage, 4);
    const gone = (n: number) => (n === 1 && stage >= 1) || primes.slice(0, upto).some((p) => n !== p && n % p === 0);
    const left = Array.from({ length: 100 }, (_u, i) => i + 1).filter((n) => !gone(n)).length;
    const now = upto > 0 ? primes[upto - 1]! : 0;
    return frame(
      <g>
        {Array.from({ length: 100 }, (_u, i) => {
          const n = i + 1, x = 115 + (i % 10) * 37, y = 6 + Math.floor(i / 10) * 37;
          const out = gone(n), circled = primes.slice(0, upto).includes(n);
          return <g key={n}>
            <rect x={x} y={y} width={36} height={36} fill={out ? '#f1f5f9' : stage >= 4 ? '#bbf7d0' : '#ffffff'} stroke={GREY} strokeWidth={1} />
            {circled && <circle cx={x + 18} cy={y + 18} r={15} fill="#fde68a" />}
            {word(x + 18, y + 24, n, out ? GREY : INK, 15)}
            {out && line([x + 6, y + 30], [x + 30, y + 6], RED, 2)}
          </g>;
        })}
      </g>,
      stage === 0 ? 'the numbers from 1 to 100' : stage >= 4 ? `${left} numbers are left: the primes` : `multiples of ${primes.slice(0, upto).join(', ')} are crossed out`,
      stage === 0 ? 'We will cross out every number that has a factor other than 1 and itself.' : stage >= 4 ? 'No multiple of 11 is left to cross out, because 11 × 11 = 121 is beyond 100.' : `${now} itself stays. Every other multiple of ${now} has ${now} as an extra factor, so it is composite.`,
      stage >= 4,
    );
  },
};

// ── Primes: rectangles of dots ──
const rects: MathScene = {
  title: 'Dots arranged in rectangles: 12 makes several, 7 makes only one row',
  seconds: 20,
  frame: (t) => {
    const shapes: [number, number, number][] = [[12, 1, 12], [12, 2, 6], [12, 3, 4], [7, 1, 7], [11, 1, 11], [9, 3, 3]];
    const [n, r, c] = shapes[step(t, shapes.length)]!;
    const gap = Math.min(46, 520 / c);
    const x0 = 300 - ((c - 1) * gap) / 2, y0 = 190 - ((r - 1) * gap) / 2;
    const prime = n === 7 || n === 11;
    return frame(
      <g>
        {word(300, 52, `${n} dots`, INK, 30)}
        {Array.from({ length: n }, (_u, i) => <circle key={i} cx={x0 + (i % c) * gap} cy={y0 + Math.floor(i / c) * gap} r={Math.min(16, gap * 0.34)} fill={prime ? PURPLE : BLUE} />)}
        {word(300, 345, `${r} × ${c}`, ORANGE, 30)}
      </g>,
      prime ? `${n} is prime` : `${n} is composite`,
      prime ? `${n} dots make only one row of ${n}. Its only factors are 1 and ${n}.` : n === 9 ? '9 dots make a square of 3 rows, so 3 is a factor too.' : '12 dots make different rectangles, so 12 has many factors: 1, 2, 3, 4, 6 and 12.',
      prime,
    );
  },
};

// ── Primes: factorising 180 ──
const factor: MathScene = {
  title: '180 divided again and again by the smallest prime',
  seconds: 16,
  frame: (t) => {
    const rows: [number, number][] = [[2, 180], [2, 90], [3, 45], [3, 15], [5, 5]];
    const n = step(t, 6), shown = Math.min(5, n + 1);
    const done = n === 5;
    const used = rows.slice(0, done ? 5 : shown - 1).map((r) => r[0]);
    return frame(
      <g>
        {rows.slice(0, shown).map(([p, v], i) => {
          const y = 40 + i * 54;
          return <g key={i}>{box(90, y, 60, 46, '#fde68a')}{word(120, y + 32, p, INK, 26)}{box(158, y, 140, 46, '#ffffff')}{word(228, y + 32, v, INK, 26)}</g>;
        })}
        {done && <g>{box(158, 310, 140, 46, '#bbf7d0')}{word(228, 342, 1, INK, 26)}</g>}
        {word(450, 190, used.join(' × ') || '…', PURPLE, 24)}
      </g>,
      done ? '180 = 2 × 2 × 3 × 3 × 5' : `${rows[shown - 1]![1]} is divided by ${rows[shown - 1]![0]}`,
      done ? 'The quotient is now 1, so we stop. All the divisors are prime numbers.' : 'Divide by the smallest prime that divides exactly, and write the quotient below.',
      done,
    );
  },
};

export const SK_SCENES: Record<string, MathScene> = {
  'sk-beforeafter': beforeAfter, 'sk-build': build, 'sk-heat': heatFlow, 'sk-scales': scales, 'sk-numberline': numberLine,
  'sk-ladder': ladder, 'sk-square': square, 'sk-clock24': clock24, 'sk-turning': turning, 'sk-compass': compass,
  'sk-trisum': triSum, 'sk-hands': hands, 'sk-sieve': sieve, 'sk-rects': rects, 'sk-factor': factor,
};
