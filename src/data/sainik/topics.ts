// The topics of the Sainik School / RMS maths course, in the order of Rohit's notes. Kept light: the home menu
// reads this without loading any of the study content.

export const SAINIK_TOPICS = [
  { key: "roman", title: "Roman Numerals", pdf: "Sainik-RMS-Maths-1-Roman-Numerals.pdf" },
  { key: "temp", title: "Temperature", pdf: "Sainik-RMS-Maths-2-Temperature.pdf" },
  { key: "units", title: "Conversion of Units", pdf: "Sainik-RMS-Maths-3-Conversion-of-Units.pdf" },
  { key: "angles", title: "Types of Angles", pdf: "Sainik-RMS-Maths-4-Types-of-Angles.pdf" },
  { key: "primes", title: "Prime and Composite Numbers", pdf: "Sainik-RMS-Maths-5-Prime-and-Composite-Numbers.pdf" },
] as const;

export type SainikTopicKey = (typeof SAINIK_TOPICS)[number]["key"];
export type SainikPart = "notes" | "bank" | "self";
/** the classes a child may be in to join the course */
export const SAINIK_CLASSES = ["IV", "V", "VI"];
