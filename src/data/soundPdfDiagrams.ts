import type { Scene } from "../components/sceneKit";

// Pictures for Class IX "Sound Waves: Characteristics and Applications". The figures are the ones in the teacher's notes; names are part of each figure, beside the drawing.

const FIGS: [number, number, number, string][] = [
  [3,1400,1027,"Transverse wave: the rope and its graph"],
  [4,1400,1042,"Longitudinal wave: the air and its graph"],
  [5,344,250,"Taal, a metal musical instrument"],
  [6,471,498,"Vocal cords inside the larynx"],
  [7,244,378,"A tuning fork and a rubber pad"],
  [9,777,811,"Density of air in a tube with a piston"],
  [10,478,265,"Sound from a point source spreads in all directions"],
  [11,396,245,"A supersonic aircraft"],
  [14,355,234,"A microphone and a speaker"],
  [16,1400,513,"Density against time at a fixed point"],
  [17,848,409,"Long wavelength and short wavelength"],
  [18,1006,396,"Low amplitude and high amplitude"],
  [19,423,257,"Sound energy spreads over a larger area with distance"],
  [21,1400,946,"The human ear"],
  [22,487,383,"A tone and a musical note"],
  [23,314,201,"A tabla set with the black syaahi"],
  [24,1285,752,"Reflection of sound from a hard surface"],
  [25,1400,462,"Least distance of a surface for an echo"],
  [26,1400,464,"Ranges of sound waves and their uses"],
  [27,557,478,"Echolocation by a bat"],
  [29,318,240,"A drone"],
  [30,741,447,"Graphs of waves A and B"],
  [31,403,452,"A vibrating rubber band on a box"],
  [32,717,312,"A sounding tuning fork touching water"],
  [33,579,320,"Listening to a scratch through a desk"],
  [34,695,336,"Spoons tapped in air and under water"],
  [35,1400,240,"A disturbance travelling along a slinky"],
  [36,464,461,"Grains jumping on a stretched sheet"],
];
const picture = ([n, w, h, title]: [number, number, number, string]) => (): Scene => {
  const no = String(n).padStart(2, "0");
  return { w, h, items: [{ k: "image", href: `/diagrams/snd9/fig${no}.webp`, w, h }], caption: title };
};
const FIG_SCENES = Object.fromEntries(FIGS.map((f) => [`sound_fig${String(f[0]).padStart(2, "0")}`, picture(f)]));

export const SOUND_PDF_DIAGRAMS: Record<string, () => Scene> = FIG_SCENES;
