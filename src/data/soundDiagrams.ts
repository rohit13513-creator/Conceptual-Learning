import { SceneBuilder, type Scene, type Pt } from "../components/sceneKit";
import { box, INK, GREY, GREEN, LGREEN, BLUE, LBLUE, ORANGE, LORANGE, RED, LRED, PURPLE, LPURPLE, TEAL, LTEAL, LYELLOW } from "./harmKit";
import { SOUND_PDF_DIAGRAMS } from "./soundPdfDiagrams";

// Pictures for Class IX "Sound Waves". Wave graphs are computed from a sine so that wavelength and amplitude are true.

/** a smooth wave from x0 to x0 + len, wavelength wl, amplitude amp, about the line y */
function wave(sb: SceneBuilder, x0: number, y: number, len: number, wl: number, amp: number, col: string) {
  let prev: Pt = [x0, y];
  for (let x = 4; x <= len + 1e-9; x += 4) {
    const p: Pt = [x0 + x, y - amp * Math.sin((2 * Math.PI * x) / wl)];
    sb.line(prev[0], prev[1], p[0], p[1], { stroke: col, sw: 2.4, decor: true });
    prev = p;
  }
}
/** particle columns bunched where the density is high */
function particles(sb: SceneBuilder, x0: number, y: number, h: number, len: number, wl: number) {
  for (let i = 0; i * 9 <= len; i++) {
    const s = i * 9, x = x0 + s + (wl * 0.12) * Math.cos((2 * Math.PI * s) / wl);
    for (let j = 0; j < 4; j++) sb.circle(x, y + (j * h) / 3, 2.6, { fill: TEAL });
  }
}

function bellJar(): Scene {
  const sb = new SceneBuilder(620, 280);
  const jar = (x: number, air: boolean, note: string) => {
    sb.rect(x, 40, 160, 170, { rx: 60, fill: air ? "#e0f2fe" : "#ffffff", stroke: BLUE, sw: 2.4 });
    sb.line(x - 14, 212, x + 174, 212, { sw: 6 });
    sb.circle(x + 80, 130, 26, { fill: LORANGE, stroke: ORANGE, sw: 3 }); sb.circle(x + 80, 162, 7, { fill: INK });
    sb.line(x + 80, 40, x + 80, 104, { sw: 2 });
    if (air) for (const [dx, dy] of [[30, 90], [40, 180], [128, 84], [132, 168], [58, 60], [112, 190], [26, 134], [138, 130]]) sb.circle(x + dx, dy, 3.4, { fill: TEAL });
    sb.text(x + 80, 244, note, { size: 13.5 });
  };
  jar(70, true, "air inside: the bell is heard");
  jar(390, false, "air pumped out: almost silent");
  sb.text(310, 272, "the bell is seen ringing both times", { size: 13 });
  return sb.build();
}

function compWave(): Scene {
  const sb = new SceneBuilder(640, 210);
  sb.circle(36, 90, 20, { fill: LPURPLE, stroke: PURPLE, sw: 2 }); sb.text(36, 130, "source", { size: 12 });
  particles(sb, 90, 66, 48, 500, 160);
  for (let k = 0; k < 3; k++) { sb.text(90 + 160 * k + 40, 46, "C", { size: 16, fill: BLUE, bold: true }); sb.text(90 + 160 * k + 120, 46, "R", { size: 16, fill: RED, bold: true }); }
  sb.arrow(180, 150, 500, 150, { stroke: INK, sw: 2.4 }); sb.text(340, 172, "direction of propagation", { size: 13 });
  sb.text(340, 200, "C: compression (crowded)     R: rarefaction (spread out)", { size: 12.5 });
  return sb.build();
}

function kinds(): Scene {
  const sb = new SceneBuilder(640, 270);
  sb.text(20, 34, "Longitudinal", { size: 14, anchor: "start", bold: true });
  particles(sb, 40, 50, 42, 500, 125);
  sb.arrow(560, 71, 620, 71, { stroke: INK, sw: 2.4 });
  sb.arrow(105, 110, 132, 110, { stroke: RED, sw: 2.4 }); sb.arrow(105, 110, 78, 110, { stroke: RED, sw: 2.4 });
  sb.text(146, 115, "particles move along the wave", { size: 12.5, anchor: "start" });
  sb.text(20, 150, "Transverse", { size: 14, anchor: "start", bold: true });
  wave(sb, 40, 200, 500, 125, 30, BLUE);
  sb.arrow(560, 200, 620, 200, { stroke: INK, sw: 2.4 });
  sb.arrow(600, 152, 600, 126, { stroke: RED, sw: 2.4 }); sb.arrow(600, 152, 600, 178, { stroke: RED, sw: 2.4 });
  sb.text(300, 258, "particles move across the wave", { size: 12.5 });
  return sb.build();
}

function graph(): Scene {
  const sb = new SceneBuilder(670, 270);
  sb.line(70, 230, 600, 230); sb.line(70, 230, 70, 30);
  sb.line(70, 140, 590, 140, { dash: "6 5", stroke: GREY });
  wave(sb, 70, 140, 480, 240, 66, BLUE);
  const c1 = 130, c2 = 370;
  sb.line(c1, 74, c1, 50, { stroke: GREY }); sb.line(c2, 74, c2, 50, { stroke: GREY });
  sb.arrow(250, 56, c2 - 2, 56, { stroke: RED, sw: 2.2 }); sb.arrow(250, 56, c1 + 2, 56, { stroke: RED, sw: 2.2 });
  sb.text(250, 46, "wavelength", { size: 13, fill: RED });
  sb.text(c2 + 56, 78, "crest", { size: 13, anchor: "start" });
  sb.text(250, 224, "trough", { size: 13 });
  sb.text(598, 144, "average", { size: 12, anchor: "start" });
  sb.text(330, 256, "distance", { size: 13 }); sb.text(30, 22, "density", { size: 13, anchor: "start" });
  return sb.build();
}

function compare(): Scene {
  const sb = new SceneBuilder(720, 210);
  const one = (x: number, wl: number, amp: number, name: string) => {
    sb.line(x, 90, x + 200, 90, { dash: "6 5", stroke: GREY });
    wave(sb, x, 90, 200, wl, amp, BLUE);
    sb.text(x + 100, 186, name, { size: 12.5 });
  };
  one(20, 100, 30, "the wave");
  one(260, 50, 30, "shorter wavelength: higher pitch");
  one(500, 100, 58, "larger amplitude: louder");
  return sb.build();
}

function echo(): Scene {
  const sb = new SceneBuilder(640, 220);
  sb.line(40, 180, 600, 180, { stroke: GREY, sw: 3 });
  sb.circle(90, 92, 16, { fill: LORANGE, stroke: ORANGE, sw: 2 }); sb.line(90, 108, 90, 150, { sw: 4 }); sb.line(90, 150, 74, 178, { sw: 4 }); sb.line(90, 150, 106, 178, { sw: 4 });
  sb.rect(540, 40, 40, 140, { fill: LGREEN, stroke: GREEN, sw: 2 }); sb.text(560, 30, "wall", { size: 13 });
  sb.arrow(124, 90, 530, 90, { stroke: BLUE, sw: 3 }); sb.text(320, 78, "sound", { size: 13, fill: BLUE });
  sb.arrow(530, 128, 124, 128, { stroke: RED, sw: 3 }); sb.text(320, 150, "echo", { size: 13, fill: RED });
  sb.text(320, 206, "at least 17 m away for a separate echo", { size: 13 });
  return sb.build();
}

function sonar(): Scene {
  const sb = new SceneBuilder(560, 290);
  sb.rect(20, 76, 520, 190, { fill: "#e0f2fe" }); sb.line(20, 76, 540, 76, { stroke: BLUE, sw: 2 });
  sb.poly([[180, 52], [380, 52], [346, 88], [214, 88]], { fill: LORANGE, stroke: ORANGE, sw: 2, close: true });
  sb.rect(250, 26, 50, 26, { fill: LORANGE, stroke: ORANGE, sw: 2 });
  sb.arrow(250, 96, 250, 226, { stroke: BLUE, sw: 3 }); sb.arrow(310, 226, 310, 96, { stroke: RED, sw: 3 });
  sb.text(236, 160, "signal sent", { size: 13, anchor: "end", fill: BLUE });
  sb.text(326, 160, "echo back", { size: 13, anchor: "start", fill: RED });
  sb.rect(200, 232, 160, 22, { rx: 8, fill: LYELLOW, stroke: ORANGE, sw: 2 }); sb.text(280, 248, "sunken ship", { size: 12 });
  sb.text(280, 284, "depth = ⟦speed × time¦2⟧", { size: 13 });
  return sb.build();
}

function mindMap(): Scene {
  const sb = new SceneBuilder(1000, 470);
  box(sb, 405, 204, 190, 62, ["Sound", "waves"], { fill: LYELLOW, size: 15, bold: [true, true] });
  const nodes: [number, number, string, string[], string, string][] = [
    [20, 24, "Production", ["Vibrating objects", "Needs a medium"], LBLUE, BLUE],
    [380, 24, "Wave", ["Compression, rarefaction", "Longitudinal"], LTEAL, TEAL],
    [740, 24, "Characteristics", ["Wavelength, frequency", "Amplitude, v = λν"], LORANGE, ORANGE],
    [20, 370, "Hearing", ["Pitch and loudness", "20 Hz to 20 kHz"], LPURPLE, PURPLE],
    [380, 370, "Reflection", ["Echo, at least 17 m", "Reverberation"], LGREEN, GREEN],
    [740, 370, "Uses", ["Ultrasonography, sonar", "Echolocation"], LRED, RED],
  ];
  nodes.forEach(([x, y, title, lines, fill, stroke]) => {
    box(sb, x, y, 240, 76, [title, ...lines], { fill, stroke, size: 13, bold: [true, false, false] });
    const cx = x + 120, top = y < 200;
    sb.line(cx < 300 ? 415 : cx > 700 ? 585 : 500, top ? 204 : 266, cx, top ? y + 76 : y, { stroke, sw: 2 });
  });
  return sb.build();
}

export const SOUND_DIAGRAMS: Record<string, () => Scene> = {
  ...SOUND_PDF_DIAGRAMS,
  sound_belljar: bellJar, sound_wave: compWave, sound_kinds: kinds, sound_graph: graph, sound_compare: compare, sound_echo: echo, sound_sonar: sonar, sound_mindmap: mindMap,
};
