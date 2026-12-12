import { SceneBuilder } from "../components/sceneKit";
import type { Scene, Pt } from "../components/sceneKit";
import { INK, GREY } from "./harmKit";

// Pictures for Class VIII Science "Keeping Time with the Skies" (NCERT Chapter 11): the phases, where to find the Moon, the three
// natural clocks, the lunar year against the solar year, the leap year rule, the Indian National Calendar, satellites and the mind map.
// The notes use four small animations for the ideas that are hard to picture; these are the flat pictures.

const NIGHT = "#1e3a8a", CREAM = "#fde68a", RIM = "#475569", GOLD = "#f59e0b", SKY = "#e0f2fe";

/** a Moon disc: dark disc with the lit part drawn on it. side L or R is the lit side; part is the fraction of the width of the lit part: 1 full, 0.5 half, 0 none */
function moonDisc(sb: SceneBuilder, cx: number, cy: number, r: number, side: "L" | "R", part: number) {
  sb.circle(cx, cy, r, { fill: NIGHT });
  if (part >= 0.999) sb.circle(cx, cy, r, { fill: CREAM });
  else if (part > 0.001) {
    const k = Math.abs(2 * part - 1);                    // width of the terminator ellipse as a share of the radius
    const gib = part > 0.5;
    const dir = side === "L" ? 1 : -1;                    // L: outer arc on the left
    const top: Pt = [cx, cy - r], bot: Pt = [cx, cy + r];
    const outerSweep = side === "L" ? 0 : 1;
    const innerSweep = side === "L" ? (gib ? 0 : 1) : (gib ? 1 : 0);
    const d = `M ${top[0]} ${top[1]} A ${r} ${r} 0 0 ${outerSweep} ${bot[0]} ${bot[1]} A ${(r * k).toFixed(2)} ${r} 0 0 ${innerSweep} ${top[0]} ${top[1]} Z`;
    const pts: Pt[] = [];
    for (let i = 0; i <= 16; i++) { const a = -Math.PI / 2 + (Math.PI * i) / 16; pts.push([cx - dir * r * Math.cos(a), cy + r * Math.sin(a)]); }
    for (let i = 16; i >= 0; i--) { const a = -Math.PI / 2 + (Math.PI * i) / 16; pts.push([cx - dir * r * k * (gib ? -1 : 1) * Math.cos(a), cy + r * Math.sin(a)]); }
    sb.blob(d, pts, { fill: CREAM });
  }
  sb.circle(cx, cy, r, { stroke: RIM, sw: 1.6 });
}
function sunDisc(sb: SceneBuilder, x: number, y: number, r: number) {
  sb.circle(x, y, r + 7, { fill: "#fef3c7" }); sb.circle(x, y, r, { fill: GOLD, stroke: "#b45309", sw: 2 });
}
function earthDisc(sb: SceneBuilder, x: number, y: number, r: number) {
  sb.circle(x, y, r, { fill: "#38bdf8", stroke: "#0369a1", sw: 2 });
  sb.poly([[x - r * 0.5, y - r * 0.2], [x - r * 0.1, y - r * 0.6], [x + r * 0.2, y - r * 0.3], [x - r * 0.1, y + r * 0.1], [x - r * 0.4, y + r * 0.35]], { fill: "#22c55e", decor: true });
  sb.poly([[x + r * 0.3, y + r * 0.2], [x + r * 0.6, y + r * 0.05], [x + r * 0.55, y + r * 0.5], [x + r * 0.3, y + r * 0.6]], { fill: "#22c55e", decor: true });
}

// ── the eight positions of the Moon and what is seen ──
function phases(): Scene {
  const sb = new SceneBuilder(720, 566, "The Moon in eight positions round the Earth and the phase seen from the Earth");
  sb.rect(0, 0, 720, 566, { fill: "#f8fafc" });
  const cx = 400, cy = 192, R = 108;
  sunDisc(sb, 70, cy, 34);
  sb.text(70, cy + 62, "Sun", { size: 14, fill: "#b45309" });
  [-84, -42, 0, 42, 84].forEach((dy) => sb.arrow(122, cy + dy, 208, cy + dy, { stroke: GOLD, sw: 2.4 }));
  sb.text(165, cy - 98, "Sunlight", { size: 12, fill: "#b45309" });
  sb.circle(cx, cy, R, { stroke: "#94a3b8", sw: 1.6, dash: "6 5" });
  earthDisc(sb, cx, cy, 30);
  sb.text(cx, cy + 52, "Earth", { size: 13, fill: "#0369a1" });
  const names = ["A", "B", "C", "D", "E", "F", "G", "H"];
  const parts = [1, 0.75, 0.5, 0.25, 0, 0.25, 0.5, 0.75];
  const label = ["Full Moon", "Gibbous (waning)", "Half Moon (waning)", "Crescent (waning)", "New Moon", "Crescent (waxing)", "Half Moon (waxing)", "Gibbous (waxing)"];
  const days = ["Day 1", "Day 4", "Day 8", "Day 12", "Day 15", "Day 18", "Day 22", "Day 26"];
  names.forEach((n, i) => {
    const a = (i * 45 * Math.PI) / 180;
    const mx = cx + R * Math.cos(a), my = cy - R * Math.sin(a);
    moonDisc(sb, mx, my, 17, "L", 0.5);    // half of every Moon is lit, the half facing the Sun
    const lx = cx + (R + 38) * Math.cos(a), ly = cy - (R + 38) * Math.sin(a);
    sb.circle(lx, ly, 11, { fill: "#0f172a" }); sb.text(lx, ly + 4.5, n, { size: 13, fill: "#ffffff" });
  });
  sb.text(cx, 22, "Half of the Moon is always lit: the half facing the Sun", { size: 13, fill: INK });
  // what is seen from the Earth
  sb.rect(20, 366, 680, 192, { rx: 14, fill: "#ffffff", stroke: "#cbd5e1", sw: 1.6 });
  sb.text(360, 392, "What a person on the Earth sees", { size: 14, fill: INK });
  names.forEach((n, i) => {
    const x = 62 + i * 85, y = 438;
    moonDisc(sb, x, y, 27, i < 4 ? "L" : "R", parts[i]);
    sb.circle(x, y + 52, 10, { fill: "#0f172a" }); sb.text(x, y + 56.5, n, { size: 12, fill: "#ffffff" });
    const w = label[i].split(" (");
    sb.text(x, y + 82, w[0], { size: 11.5, fill: INK });
    sb.text(x, y + 97, w[1] ? "(" + w[1] : days[i], { size: 11.5, fill: GREY, bold: false });
    if (w[1]) sb.text(x, y + 111, days[i], { size: 10.5, fill: GREY, bold: false });
  });
  return sb.build();
}

// ── where to find the Moon ──
function where(): Scene {
  const W = 720, sb = new SceneBuilder(W, 590, "Where the Moon is seen at sunset and at sunrise");
  sb.rect(0, 0, W, 590, { fill: "#f8fafc" });
  const sky = (top: number, title: string, items: { a: number; side: "L" | "R"; part: number; name: string }[], sunA: number) => {
    const cx = 360, base = top + 200, Rx = 270, Ry = 150;
    const at = (a: number): Pt => [cx - Rx * Math.cos((a * Math.PI) / 180), base - Ry * Math.sin((a * Math.PI) / 180)];
    sb.rect(30, top, 660, 236, { rx: 14, fill: SKY, stroke: "#bae6fd", sw: 1.6 });
    sb.rect(30, base, 660, 6, { fill: "#65a30d" });
    sb.text(cx, top + 22, title, { size: 14, fill: INK });
    const arc: Pt[] = []; for (let a = 0; a <= 180; a += 6) arc.push(at(a));
    sb.poly(arc, { stroke: "#94a3b8", sw: 1.6, dash: "5 5", close: false, decor: true });
    sb.text(60, base + 26, "East", { size: 13, fill: "#15803d" }); sb.text(660, base + 26, "West", { size: 13, fill: "#15803d" });
    const [sx, sy] = at(sunA); sunDisc(sb, sx, sy - 2, 15);
    sb.text(sx, sy + 2, "Sun", { size: 11, fill: "#78350f" });
    items.forEach((it) => {
      const [x, y] = at(it.a); moonDisc(sb, x, y, 15, it.side, it.part);
      sb.text(x, it.a < 20 || it.a > 160 ? y - 26 : y + 32, it.name, { size: 11.5, fill: INK });
    });
  };
  sky(10, "At sunset: the Sun is setting in the West", [
    { a: 6, side: "R", part: 1, name: "Full Moon rising" },
    { a: 56, side: "R", part: 0.75, name: "Waxing gibbous" },
    { a: 90, side: "R", part: 0.5, name: "Waxing half, overhead" },
    { a: 150, side: "R", part: 0.25, name: "Waxing crescent" },
  ], 177);
  sky(256, "At sunrise: the Sun is rising in the East", [
    { a: 29, side: "L", part: 0.25, name: "Waning crescent" },
    { a: 90, side: "L", part: 0.5, name: "Waning half, overhead" },
    { a: 124, side: "L", part: 0.75, name: "Waning gibbous" },
    { a: 174, side: "L", part: 1, name: "Full Moon setting" },
  ], 3);
  sb.text(360, 528, "The bright side of the Moon always faces the Sun.", { size: 13.5, fill: INK });
  sb.text(360, 552, "Waxing Moon: look at sunset.   Waning Moon: look at sunrise.", { size: 13.5, fill: INK });
  sb.text(360, 576, "Moonrise comes about 50 minutes later every day.", { size: 13.5, fill: "#b45309" });
  return sb.build();
}

// ── the three natural clocks ──
function clocks(): Scene {
  const sb = new SceneBuilder(720, 330, "Three natural clocks: the day, the month and the year");
  sb.rect(0, 0, 720, 330, { fill: "#f8fafc" });
  const col = ["#2563eb", "#7c3aed", "#ea580c"], tint = ["#dbeafe", "#ede9fe", "#ffedd5"];
  const heads = ["DAY", "MONTH", "YEAR"], cyc = ["Earth spins once", "Moon goes round the Earth", "Earth goes round the Sun"], len = ["24 hours", "about 29.5 days", "about 365¼ days"], see = ["Sun returns to its highest point", "Phases repeat", "Seasons repeat"];
  [0, 1, 2].forEach((i) => {
    const x = 20 + i * 232;
    sb.rect(x, 14, 216, 302, { rx: 16, fill: tint[i], stroke: col[i], sw: 2.4 });
    sb.rect(x, 14, 216, 36, { rx: 16, fill: col[i] }); sb.text(x + 108, 39, heads[i], { size: 16, fill: "#ffffff" });
    const cx = x + 108, cy = 128;
    if (i === 0) {
      earthDisc(sb, cx, cy, 44);
      sb.curve([cx - 62, cy + 20], [cx - 70, cy - 56], [cx + 8, cy - 62], { stroke: col[i], sw: 3 });
      sb.arrow(cx + 6, cy - 62, cx + 26, cy - 60, { stroke: col[i], sw: 3 });
    } else if (i === 1) {
      sb.circle(cx, cy, 62, { stroke: "#a78bfa", sw: 2, dash: "5 5" });
      earthDisc(sb, cx, cy, 26);
      moonDisc(sb, cx + 62 * Math.cos(0.9), cy - 62 * Math.sin(0.9), 13, "L", 0.5);
    } else {
      sunDisc(sb, cx, cy, 24);
      sb.circle(cx, cy, 66, { stroke: "#fb923c", sw: 2, dash: "5 5" });
      earthDisc(sb, cx + 66 * Math.cos(2.4), cy - 66 * Math.sin(2.4), 13);
    }
    sb.text(cx, 222, cyc[i], { size: 13, fill: INK });
    sb.rect(x + 22, 238, 172, 34, { rx: 17, fill: col[i] }); sb.text(cx, 260, len[i], { size: 15, fill: "#ffffff" });
    sb.text(cx, 296, see[i], { size: 12, fill: GREY, bold: false });
  });
  return sb.build();
}

// ── the lunar year is shorter ──
function drift(): Scene {
  const sb = new SceneBuilder(720, 380, "A lunar year of 354 days is about 11 days shorter than a solar year of 365 days");
  sb.rect(0, 0, 720, 380, { fill: "#f8fafc" });
  const x0 = 70, k = 580 / 365;
  sb.text(360, 30, "One year on two calendars", { size: 15, fill: INK });
  sb.text(x0, 66, "Lunar year: 12 months of 29.5 days = 354 days", { size: 13, fill: "#6d28d9", anchor: "start" });
  for (let m = 0; m < 12; m++) { sb.rect(x0 + m * 29.5 * k, 76, 29.5 * k - 2, 44, { rx: 6, fill: m % 2 ? "#ddd6fe" : "#c4b5fd", stroke: "#7c3aed", sw: 1.4 }); sb.text(x0 + m * 29.5 * k + 14, 104, String(m + 1), { size: 12, fill: "#4c1d95" }); }
  sb.text(x0, 166, "Solar year: the seasons repeat in about 365 days", { size: 13, fill: "#c2410c", anchor: "start" });
  sb.rect(x0, 176, 365 * k, 44, { rx: 6, fill: "#fed7aa", stroke: "#ea580c", sw: 1.8 });
  sb.text(x0 + 182 * k, 204, "Spring, summer, monsoon, autumn, winter", { size: 13, fill: "#7c2d12" });
  sb.rect(x0 + 354 * k, 76, 11 * k, 44, { rx: 4, fill: "#fecaca", stroke: "#dc2626", sw: 1.8, dash: "4 3" });
  sb.line(x0 + 354 * k + 5, 124, x0 + 354 * k + 5, 176, { stroke: "#dc2626", sw: 1.6, dash: "4 3" });
  sb.text(x0 + 354 * k + 5, 246, "about 11 days short", { size: 13, fill: "#dc2626" });
  sb.rect(30, 270, 660, 90, { rx: 14, fill: "#ffffff", stroke: "#cbd5e1", sw: 1.6 });
  sb.text(360, 298, "A lunar calendar falls 11 days behind the seasons every year.", { size: 13.5, fill: INK });
  sb.text(360, 322, "Its festivals move about 11 days earlier each year (Eid-ul-Fitr).", { size: 13.5, fill: INK });
  sb.text(360, 346, "A luni-solar calendar adds an extra month every 2 to 3 years (Adhika Maasa).", { size: 13.5, fill: "#15803d" });
  return sb.build();
}

// ── the leap year rule ──
function leap(): Scene {
  const sb = new SceneBuilder(720, 480, "Is it a leap year? Three questions to ask in order");
  sb.rect(0, 0, 720, 480, { fill: "#f8fafc" });
  const diamond = (cx: number, cy: number, w: number, h: number, t: string) => {
    sb.poly([[cx, cy - h], [cx + w, cy], [cx, cy + h], [cx - w, cy]], { fill: "#e0f2fe", stroke: "#0369a1", sw: 2 });
    sb.text(cx, cy + 5, t, { size: 13, fill: INK });
  };
  const yes = (x: number, y: number) => sb.text(x, y, "Yes", { size: 12, fill: "#15803d" });
  const no = (x: number, y: number) => sb.text(x, y, "No", { size: 12, fill: "#dc2626" });
  const leapBox = (x: number, y: number) => { sb.rect(x, y, 150, 40, { rx: 20, fill: "#16a34a" }); sb.text(x + 75, y + 25, "Leap year (366)", { size: 13.5, fill: "#ffffff" }); };
  const notBox = (x: number, y: number) => { sb.rect(x, y, 150, 40, { rx: 20, fill: "#dc2626" }); sb.text(x + 75, y + 25, "Not a leap year", { size: 13.5, fill: "#ffffff" }); };
  sb.rect(130, 14, 120, 36, { rx: 18, fill: "#0f172a" }); sb.text(190, 37, "A year", { size: 14, fill: "#ffffff" });
  sb.arrow(190, 50, 190, 84, { stroke: INK });
  diamond(190, 126, 120, 42, "Divisible by 4?");
  sb.arrow(310, 126, 420, 126, { stroke: "#dc2626" }); no(366, 118); notBox(422, 106);
  sb.arrow(190, 168, 190, 208, { stroke: "#16a34a" }); yes(206, 192);
  diamond(190, 250, 130, 42, "Divisible by 100?");
  sb.arrow(320, 250, 420, 250, { stroke: "#dc2626" }); no(366, 242); leapBox(422, 230);
  sb.arrow(190, 292, 190, 332, { stroke: "#16a34a" }); yes(206, 316);
  diamond(190, 374, 130, 42, "Divisible by 400?");
  sb.arrow(320, 374, 420, 374, { stroke: "#16a34a" }); yes(366, 366); leapBox(422, 354);
  sb.arrow(190, 416, 190, 440, { stroke: "#dc2626" }); no(206, 434); notBox(115, 436);
  sb.rect(600, 100, 100, 190, { rx: 12, fill: "#ffffff", stroke: "#cbd5e1", sw: 1.6 });
  sb.text(650, 124, "Examples", { size: 13, fill: INK });
  [["2024", "leap", "#16a34a"], ["2000", "leap", "#16a34a"], ["1900", "not leap", "#dc2626"], ["2100", "not leap", "#dc2626"]].forEach(([y, v, c], i) => {
    sb.text(650, 156 + i * 32, y, { size: 14, fill: INK }); sb.text(650, 172 + i * 32, v, { size: 12, fill: c });
  });
  return sb.build();
}

// ── the Indian National Calendar ──
function inc(): Scene {
  const sb = new SceneBuilder(720, 410, "The twelve months of the Indian National Calendar");
  sb.rect(0, 0, 720, 410, { fill: "#f8fafc" });
  sb.text(360, 28, "A solar calendar of 365 days (Saka era)", { size: 15, fill: INK });
  const months: [string, string, string][] = [
    ["Chaitra", "30 (31)", "22 March"], ["Vaisakha", "31", "21 April"], ["Jyaistha", "31", "22 May"], ["Asadha", "31", "22 June"], ["Shravana", "31", "23 July"], ["Bhadra", "31", "23 August"],
    ["Asvina", "30", "23 September"], ["Kartika", "30", "23 October"], ["Agrahayana", "30", "22 November"], ["Pausa", "30", "22 December"], ["Magha", "30", "21 January"], ["Phalguna", "30", "20 February"],
  ];
  months.forEach(([n, d, s], i) => {
    const x = 20 + (i % 6) * 113, y = 50 + Math.floor(i / 6) * 120;
    const col = i === 0 ? "#2563eb" : i < 6 ? "#ea580c" : "#0f766e", tint = i === 0 ? "#dbeafe" : i < 6 ? "#ffedd5" : "#ccfbf1";
    sb.rect(x, y, 107, 104, { rx: 12, fill: tint, stroke: col, sw: 2.2 });
    sb.rect(x, y, 107, 30, { rx: 12, fill: col }); sb.text(x + 53.5, y + 20, `${i + 1}. ${n}`.length > 15 ? n : `${i + 1}. ${n}`, { size: 12, fill: "#ffffff" });
    sb.text(x + 53.5, y + 56, d + " days", { size: 14, fill: INK });
    sb.text(x + 53.5, y + 78, "starts", { size: 11, fill: GREY, bold: false }); sb.text(x + 53.5, y + 94, s, { size: 12, fill: INK });
  });
  sb.text(360, 306, "The year begins on 22 March, the day after the spring equinox (21 March in a leap year).", { size: 13, fill: INK });
  sb.text(360, 332, "Normal year: 5 × 31 + 7 × 30 = 365 days.   Leap year: Chaitra gets one extra day.", { size: 13, fill: INK });
  sb.text(360, 358, "Adopted from 21 March 1956 (1 Chaitra 1878 Saka). Calendar Reform Committee: 1952, led by Meghnad Saha.", { size: 12.5, fill: "#1d4ed8" });
  sb.rect(40, 376, 14, 14, { rx: 3, fill: "#dbeafe", stroke: "#2563eb", sw: 1.6 }); sb.text(62, 388, "first month", { size: 11.5, fill: GREY, anchor: "start", bold: false });
  sb.rect(200, 376, 14, 14, { rx: 3, fill: "#ffedd5", stroke: "#ea580c", sw: 1.6 }); sb.text(222, 388, "31 days", { size: 11.5, fill: GREY, anchor: "start", bold: false });
  sb.rect(330, 376, 14, 14, { rx: 3, fill: "#ccfbf1", stroke: "#0f766e", sw: 1.6 }); sb.text(352, 388, "30 days", { size: 11.5, fill: GREY, anchor: "start", bold: false });
  return sb.build();
}

// ── natural and artificial satellite ──
function sat(): Scene {
  const sb = new SceneBuilder(720, 340, "The Moon, a natural satellite, and an artificial satellite going round the Earth (not to scale)");
  sb.rect(0, 0, 720, 340, { fill: "#f8fafc" });
  const cx = 292, cy = 170;
  sb.circle(cx, cy, 140, { stroke: "#a78bfa", sw: 2, dash: "6 5" });
  moonDisc(sb, cx + 140 * Math.cos(0.9), cy - 140 * Math.sin(0.9), 17, "L", 0.5);
  sb.circle(cx, cy, 62, { stroke: "#0ea5e9", sw: 2, dash: "4 4" });
  earthDisc(sb, cx, cy, 36);
  const sx = cx + 62 * Math.cos(2.5), sy = cy - 62 * Math.sin(2.5);
  sb.rect(sx - 11, sy - 5, 22, 10, { rx: 2, fill: "#facc15", stroke: "#a16207", sw: 1.6 }); sb.rect(sx - 4, sy - 4, 8, 8, { fill: "#94a3b8", stroke: INK, sw: 1.4 });
  sb.text(cx, cy + 86, "Earth", { size: 12.5, fill: "#0369a1" });
  sb.text(cx + 140 * Math.cos(0.9) + 26, cy - 140 * Math.sin(0.9) + 5, "Moon", { size: 12.5, fill: INK, anchor: "start" });
  sb.text(cx - 164, cy - 62, "Artificial satellite", { size: 12.5, fill: "#a16207", anchor: "end" }); sb.line(cx - 160, cy - 58, sx - 12, sy - 2, { stroke: "#a16207", sw: 1.2 });
  sb.rect(466, 20, 244, 140, { rx: 12, fill: "#ede9fe", stroke: "#7c3aed", sw: 2 });
  sb.text(588, 46, "Natural satellite: the Moon", { size: 13.5, fill: "#5b21b6" });
  sb.text(588, 76, "Formed in nature", { size: 13, fill: INK, bold: false }); sb.text(588, 100, "Goes round the Earth in about", { size: 13, fill: INK, bold: false });
  sb.text(588, 126, "1 month (29.5 days)", { size: 15, fill: "#5b21b6" });
  sb.rect(466, 176, 244, 150, { rx: 12, fill: "#e0f2fe", stroke: "#0284c7", sw: 2 });
  sb.text(588, 202, "Artificial satellite", { size: 13.5, fill: "#075985" });
  sb.text(588, 230, "Made and launched by people", { size: 13, fill: INK, bold: false }); sb.text(588, 254, "About 800 km above the Earth", { size: 13, fill: INK, bold: false });
  sb.text(588, 284, "One orbit in about 100 minutes", { size: 14.5, fill: "#075985" });
  sb.text(588, 310, "Communication, weather, maps", { size: 12, fill: GREY, bold: false });
  return sb.build();
}

// ── the mind map ──
function mindMap(): Scene {
  const W = 1440, H = 940;
  const sb = new SceneBuilder(W, H, "Keeping Time with the Skies: the whole chapter");
  const cx = W / 2, cy = 440;
  type Br = { n: string; t: string; col: string; tint: string; leaves: string[] };
  const brs: Br[] = [
    { n: "1", t: "The Moon and its phases", col: "#7c3aed", tint: "#ede9fe", leaves: ["Shines by reflecting sunlight", "New, crescent, half, gibbous, full", "Waxing and waning; 29.5 days"] },
    { n: "2", t: "Why phases happen", col: "#2563eb", tint: "#dbeafe", leaves: ["Sun lights half of the Moon", "Moon goes round the Earth", "We see different parts of the lit half"] },
    { n: "3", t: "Eclipses", col: "#b91c1c", tint: "#fee2e2", leaves: ["Lunar: full Moon day", "Solar: new Moon day", "Rare: orbit tilted about 5 degrees"] },
    { n: "4", t: "Finding the Moon", col: "#0f766e", tint: "#ccfbf1", leaves: ["Full Moon rises at sunset", "Waxing: look at sunset", "Rises about 50 minutes later daily"] },
    { n: "5", t: "Natural units of time", col: "#c2410c", tint: "#ffedd5", leaves: ["Day: Earth spins, 24 hours", "Month: Moon's phases, 29.5 days", "Year: Earth round the Sun, 365¼ days"] },
    { n: "6", t: "Kinds of calendars", col: "#15803d", tint: "#dcfce7", leaves: ["Lunar: 354 days, seasons drift", "Solar: 365 days, leap years", "Luni-solar: extra Adhika Maasa"] },
    { n: "7", t: "Calendars of India", col: "#a21caf", tint: "#fae8ff", leaves: ["Indian National Calendar, Saka era", "Eid moves 11 days earlier yearly", "Panchang fixes festival dates"] },
    { n: "8", t: "Artificial satellites", col: "#0369a1", tint: "#e0f2fe", leaves: ["Man-made; about 800 km high", "About 100 minutes per orbit", "Cartosat, AstroSat, Chandrayaan"] },
  ];
  [120, 175].forEach((r, i) => sb.circle(cx, cy, r, { stroke: "#e2e8f0", sw: 1.2, dash: i ? "6 6" : undefined }));
  sb.circle(cx, cy, 96, { fill: "#0f172a" }); sb.circle(cx, cy, 104, { stroke: "#334155", sw: 3 });
  sb.text(cx, cy - 8, "KEEPING TIME", { size: 17, fill: "#ffffff" }); sb.text(cx, cy + 16, "WITH THE SKIES", { size: 17, fill: "#e2e8f0" });
  const slots = [110, 300, 490, 680];
  const pw = 232, ph = 44, lw = 272, lh = 32, gap = 9, off = 300;
  const curve4 = (p0: Pt, p1: Pt, p2: Pt, p3: Pt, col: string, w: number) => {
    const pts: Pt[] = [];
    for (let i = 0; i <= 28; i++) { const t = i / 28, m = 1 - t; pts.push([m * m * m * p0[0] + 3 * m * m * t * p1[0] + 3 * m * t * t * p2[0] + t * t * t * p3[0], m * m * m * p0[1] + 3 * m * m * t * p1[1] + 3 * m * t * t * p2[1] + t * t * t * p3[1]]); }
    sb.blob("M " + pts.map((p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join(" L "), pts, { stroke: col, sw: w });
  };
  brs.forEach((b, i) => {
    const right = i < 4;
    const my = right ? slots[i] : slots[7 - i];
    const mx = right ? cx + off : cx - off;
    const a = Math.atan2(my - cy, mx - cx);
    const sx = cx + Math.cos(a) * 104, sy = cy + Math.sin(a) * 104;
    const ex = right ? mx - pw / 2 : mx + pw / 2, ey = my;
    curve4([sx, sy], [sx + (ex - sx) * 0.5, sy], [sx + (ex - sx) * 0.5, ey], [ex, ey], b.col, 9);
    curve4([sx, sy], [sx + (ex - sx) * 0.5, sy], [sx + (ex - sx) * 0.5, ey], [ex, ey], "#ffffff", 2);
    sb.rect(mx - pw / 2, my - ph / 2, pw, ph, { rx: 22, fill: b.col, stroke: "#ffffff", sw: 3 });
    sb.circle(mx - pw / 2 + 24, my, 15, { fill: "#ffffff" }); sb.text(mx - pw / 2 + 24, my + 5.5, b.n, { size: 16, fill: b.col });
    sb.text(mx - pw / 2 + 46, my + 5, b.t, { size: 13, fill: "#ffffff", anchor: "start" });
    const total = b.leaves.length * lh + (b.leaves.length - 1) * gap;
    const lx = right ? mx + pw / 2 + 26 : mx - pw / 2 - 26 - lw;
    const ly0 = my - total / 2;
    b.leaves.forEach((t, k) => {
      const y = ly0 + k * (lh + gap);
      const sxm = right ? mx + pw / 2 : mx - pw / 2;
      sb.line(sxm, my, right ? lx : lx + lw, y + lh / 2, { stroke: b.col, sw: 1.8 });
      sb.rect(lx, y, lw, lh, { rx: 16, fill: b.tint, stroke: b.col, sw: 1.8 });
      sb.text(lx + lw / 2, y + lh / 2 + 4.5, t, { size: 12, fill: INK });
    });
  });
  sb.text(cx, 800, "THREE KEY IDEAS", { size: 14, fill: GREY });
  const rules: [string, string, string, string][] = [
    ["Phases", "Moon goes round the Earth; half of it is always lit", "we see different parts of the lit half", "#7c3aed"],
    ["Calendars", "lunar 354 days, solar 365 days", "luni-solar adds an extra month to match", "#15803d"],
    ["Satellites", "natural: the Moon, about a month", "artificial: about 100 minutes per orbit", "#0369a1"],
  ];
  rules.forEach(([a, b2, c2, col], i) => {
    const x = 90 + i * 430;
    sb.rect(x, 820, 400, 100, { rx: 16, fill: "#ffffff", stroke: col, sw: 2.6 });
    sb.rect(x, 820, 400, 34, { rx: 16, fill: col });
    sb.text(x + 200, 843, a, { size: 14.5, fill: "#ffffff" });
    sb.text(x + 200, 878, b2, { size: 13, fill: INK }); sb.text(x + 200, 900, c2, { size: 12, fill: INK, bold: false });
  });
  return sb.build();
}

export const KT_DIAGRAMS: Record<string, () => Scene> = {
  kt_phases: phases, kt_where: where, kt_clocks: clocks, kt_drift: drift, kt_leap: leap, kt_inc: inc, kt_sat: sat, kt_mindmap: mindMap,
};
