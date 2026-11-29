import type { V3, ViewName } from "./gtKit";
import type { Cell } from "./gtKit";

// The solids of unit cubes used in the notes and in the solved textbook questions of "Exploring Some Geometric Themes".
// Each cube is [x, y, z]: x = length (to the right), y = depth (away from the front), z = height.
// The views of these solids are re-computed and compared by scripts/check-geo-bank.mts.

const range = (n: number) => Array.from({ length: n }, (_, i) => i);
const grid = (xs: number[], ys: number[], zs: number[]): V3[] => xs.flatMap((x) => ys.flatMap((y) => zs.map((z): V3 => [x, y, z])));

/** the six combinations of cubes of the textbook (page 95, question 1), in reading order */
export const COMBOS: V3[][] = [
  [[0, 0, 0], [1, 0, 0], [1, 1, 0]],
  [[0, 0, 0], [0, 1, 0], [1, 1, 0], [1, 1, 1]],
  [[0, 0, 0], [0, 1, 0], [1, 1, 0], [2, 1, 0]],
  [...grid([0, 1, 2], [0, 1, 2], [0]), [0, 2, 1], [0, 2, 2], [1, 2, 1], [1, 2, 2], [2, 2, 1]],
  [[0, 0, 0], [0, 0, 1], [0, 0, 2], [1, 0, 1]],
  [...grid([0, 1], [0, 1, 2], [0]), [2, 1, 0], [2, 2, 0], [0, 2, 1], [0, 2, 2], [1, 2, 1], [2, 2, 1], [2, 2, 2]],
];

/** question 3 (page 96): the solid that has the three given views; it is option (ii) of the book */
export const Q3_SOLID: V3[] = [...grid([0, 1], [0, 1, 2], [0]), ...grid([2, 3], [1, 2], [0]), ...grid([0, 1], [2], [1, 2]), ...grid([2, 3], [2], [1])];
export interface Given { name: ViewName; cells: Cell[]; lines: string[]; dashed?: string[] }
export const Q3_VIEWS: Given[] = [
  { name: "front", cells: [[0, 0], [1, 0], [2, 0], [3, 0], [0, 1], [1, 1], [2, 1], [3, 1], [0, 2], [1, 2]], lines: ["h,0,1", "h,1,1", "h,2,1", "h,3,1", "v,2,0"] },
  { name: "top", cells: [[0, 0], [1, 0], [0, 1], [1, 1], [2, 1], [3, 1], [0, 2], [1, 2], [2, 2], [3, 2]], lines: ["h,0,2", "h,1,2", "h,2,2", "h,3,2", "v,2,2"] },
  { name: "side", cells: [[0, 0], [1, 0], [2, 0], [2, 1], [2, 2]], lines: ["v,1,0", "h,2,2"] },
];

/** question 4 (page 96): three sets of views and a solid for each */
export const Q4_SOLIDS: V3[][] = [
  [[0, 0, 0], [2, 0, 0], [0, 1, 0], [1, 1, 0], [2, 1, 0], [1, 2, 0], [2, 2, 0], [1, 2, 1], [2, 2, 1]],
  [[0, 0, 0], [0, 1, 0], [1, 1, 0], [0, 2, 0], [1, 2, 0], [0, 2, 1], [1, 2, 1]],
  [[0, 0, 0], [0, 1, 0], [1, 1, 0], [0, 2, 0], [1, 2, 0], [0, 2, 1], [1, 2, 1], [1, 2, 2]],
];
const L5: Cell[] = [[0, 0], [0, 1], [1, 1], [0, 2], [1, 2]];
export const Q4_VIEWS: Given[][] = [
  [
    { name: "top", cells: [[0, 0], [2, 0], [0, 1], [1, 1], [2, 1], [1, 2], [2, 2]], lines: ["h,1,2", "h,2,2"] },
    { name: "front", cells: [[0, 0], [1, 0], [2, 0], [1, 1], [2, 1]], lines: ["v,1,0", "v,2,0", "h,1,1", "h,2,1"] },
    { name: "side", cells: [[0, 0], [1, 0], [2, 0], [2, 1]], lines: [], dashed: ["v,1,0", "v,2,0"] },
  ],
  [
    { name: "top", cells: L5, lines: ["h,0,2", "h,1,2"] },
    { name: "front", cells: [[0, 0], [1, 0], [0, 1], [1, 1]], lines: ["v,1,0", "h,0,1", "h,1,1"] },
    { name: "side", cells: [[0, 0], [1, 0], [2, 0], [2, 1]], lines: ["v,1,0"] },
  ],
  [
    { name: "top", cells: L5, lines: ["h,0,2", "h,1,2", "v,1,2"] },
    { name: "front", cells: [[0, 0], [1, 0], [0, 1], [1, 1], [1, 2]], lines: ["v,1,0", "h,0,1", "h,1,1"] },
    { name: "side", cells: [[0, 0], [1, 0], [2, 0], [2, 1], [2, 2]], lines: ["v,1,0"], dashed: ["h,2,2"] },
  ],
];

// ── the letter puzzle (page 95, question 2) ──
/** the letter C made of 8 cubes, one cube deep */
export const LETTER_C: V3[] = [...grid([0, 1, 2], [0], [0, 3]), [0, 0, 1], [0, 0, 2]];
/** squares (column, row) of the letters; row 0 is the bottom row */
export const C_WIDE: Cell[] = [[0, 0], [1, 0], [2, 0], [3, 0], [0, 1], [0, 2], [0, 3], [1, 3], [2, 3], [3, 3]];
export const LETTER_A: Cell[] = [[0, 0], [3, 0], [0, 1], [1, 1], [2, 1], [3, 1], [0, 2], [3, 2], [0, 3], [1, 3], [2, 3], [3, 3]];
/** the letter F as seen from the left side: its upright stem is at the back of the solid (depth 3) */
export const F_WIDE: Cell[] = [[3, 0], [0, 1], [1, 1], [2, 1], [3, 1], [3, 2], [0, 3], [1, 3], [2, 3], [3, 3]];
const has = (l: Cell[], a: number, b: number) => l.some((c) => c[0] === a && c[1] === b);
const FOUR = range(4);
/** C from the front (made 4 squares wide) and A from the top */
export const SOLID_CA: V3[] = grid(FOUR, FOUR, FOUR).filter(([x, y, z]) => has(C_WIDE, x, z) && has(LETTER_A, x, y));
/** C from the front, A from the top and F from the left side */
export const SOLID_CAF: V3[] = SOLID_CA.filter(([, y, z]) => has(F_WIDE, y, z));
/** an example of another pair: L from the front, T from the top */
export const FRONT_L: Cell[] = [[0, 0], [1, 0], [2, 0], [0, 1], [0, 2]];
export const TOP_T: Cell[] = [[1, 0], [1, 1], [0, 2], [1, 2], [2, 2]];
export const SOLID_LT: V3[] = grid([0, 1, 2], [0, 1, 2], [0, 1, 2]).filter(([x, y, z]) => has(FRONT_L, x, z) && has(TOP_T, x, y));

// ── gluing four cubes ──
export const TETRACUBES: { name: string; cubes: V3[] }[] = [
  { name: "straight", cubes: [[0, 0, 0], [1, 0, 0], [2, 0, 0], [3, 0, 0]] },
  { name: "square", cubes: [[0, 0, 0], [1, 0, 0], [0, 1, 0], [1, 1, 0]] },
  { name: "L shape", cubes: [[0, 0, 0], [1, 0, 0], [2, 0, 0], [0, 1, 0]] },
  { name: "step", cubes: [[0, 0, 0], [1, 0, 0], [1, 1, 0], [2, 1, 0]] },
  { name: "T shape", cubes: [[0, 0, 0], [1, 0, 0], [2, 0, 0], [1, 1, 0]] },
  { name: "twist 1", cubes: [[0, 0, 0], [1, 0, 0], [1, 1, 0], [1, 1, 1]] },
  { name: "twist 2", cubes: [[0, 0, 0], [1, 0, 0], [1, 1, 0], [0, 0, 1]] },
  { name: "tripod", cubes: [[0, 0, 0], [1, 0, 0], [0, 1, 0], [0, 0, 1]] },
];

// ── the three figures to be drawn on an isometric grid (page 101, question 2) ──
export const ISO_L: V3[] = [[0, 0, 0], [0, 1, 0], [0, 2, 0], [0, 2, 1], [0, 2, 2]];
export const ISO_T: V3[] = [[0, 0, 0], [1, 0, 0], [2, 0, 0], [1, 0, 1]];
export const ISO_STAIRS: V3[] = [...grid([0], [0, 1, 2], [0, 1, 2]), ...grid([1], [0, 1, 2], [0, 1]), ...grid([2], [0, 1, 2], [0])];
