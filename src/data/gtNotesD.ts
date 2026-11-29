import type { CTopic } from "./carbonNotesTypes";
import { ex, more } from "./gtNotesA";

// Topics 23 to 27: isometric projection, isometric grids, four-cube shapes, impossible figures and the summary.

export const GT_D: CTopic[] = [
  {
    id: "g23", category: "Isometric", title: "Isometric Projection", heading: "All Edges Look Equal",
    sub: "A cube balanced on one corner.",
    blocks: [
      { t: "key", title: "Isometric projection", s: "A projection of a cube in which **all the edges appear of equal length**. 'Isometric' means 'equal measure' in Greek." },
      { t: "ul", items: [
        "It is obtained by balancing a cube on one corner and projecting it onto the floor.",
        "All 12 edges then look equal, because each edge makes the **same angle** with the vertical.",
        "The picture is a **regular hexagon**.",
      ] },
      { t: "dia", id: "gt_iso_cube" },
      { t: "ul", items: [
        "Tiling a plane with these hexagons gives an **isometric grid**.",
        "Isometric grids are used in engineering to draw solids and to measure along three directions.",
      ] },
      more("In an isometric drawing of a cube, how many faces are seen and what shape does each one look like?", ["Three faces are seen: top, front and one side", "Each square face looks like a rhombus", "Together they fill the regular hexagon"], "3 faces, each drawn as a rhombus"),
    ],
  },
  {
    id: "g24", category: "Isometric", title: "Drawing on an Isometric Grid", heading: "Three Directions, Three Axes",
    sub: "Height, depth and length.",
    blocks: [
      { t: "dia", id: "gt_iso_grid" },
      { t: "ol", items: [
        "**Height:** the vertical lines ( | ).",
        "**Depth:** the lines going down to the left ( / ).",
        "**Length:** the lines going down to the right ( \\ ).",
      ] },
      { t: "p", s: "This works because of two facts: **parallel** edges of the solid stay parallel in the projection, and **unit lengths** along all three axes appear equal." },
      { t: "ul", items: ["Draw edge by edge, counting units along each axis.", "Draw faint lines first and darken only the visible edges at the end.", "Shading one set of faces helps to see the solid."] },
      { t: "dia", id: "gt_iso_cubes" },
      more("On the grid, how many units long is each visible edge of a 3 × 3 × 3 cube, and how many small squares are seen on it?", ["Every edge of the cube is 3 units, along all three directions", "3 faces are seen", "Each face has 3 × 3 = 9 squares", "Total = 3 × 9 = 27 small squares"], "Edges of 3 units; 27 small squares seen"),
    ],
  },
  {
    id: "g25", category: "Isometric", title: "Shapes Made of Four Cubes", heading: "Tetris Shapes and Beyond",
    sub: "Five flat shapes and three more.",
    blocks: [
      { t: "p", s: "There are **5 basic Tetris shapes**, made by joining 4 squares along their sides." },
      { t: "dia", id: "gt_tetris" },
      { t: "p", s: "Think of them as cubes. A row of four cubes can be drawn along the length, the depth or the height." },
      { t: "dia", id: "gt_rows" },
      ex(14, "Apart from the 5 flat shapes, are there other ways of gluing 4 cubes together along faces?",
        ["Yes: 3 more shapes are possible only in 3D, because they cannot lie flat", "Two of them are twisted 'screw' shapes, mirror images of each other", "The third is a 'tripod' with three cubes round one corner cube", "So there are 5 + 3 = 8 ways in all"], "8 ways in all"),
      { t: "dia", id: "gt_tetracubes" },
      { t: "h", s: "Figures to practise" },
      { t: "dia", id: "gt_three_figs" },
    ],
  },
  {
    id: "g26", category: "Isometric", title: "Impossible Figures", heading: "Drawings that Cannot be Built",
    sub: "Why the eye is fooled.",
    blocks: [
      { t: "ul", items: [
        "Some drawings look like solids but **cannot be built**.",
        "Each small part of the drawing is a correct solid, but the parts do not fit together in 3D.",
        "The illusion works because an isometric drawing **loses depth information**, so the eye joins parts that are really at different depths.",
      ] },
      { t: "dia", id: "gt_impossible" },
      { t: "ul", items: [
        "In the textbook's ball path, the ball keeps **climbing up** and yet comes back to where it started, which is impossible.",
        "The impossible triangle cannot be built as a closed triangle from real cubes.",
        "A real model of three bars at right angles **looks** like the triangle from only one viewpoint.",
      ] },
      more("Three straight bars of 5 cubes each are joined end to end, each at right angles to the one before. How many cubes are used?", ["3 bars × 5 cubes = 15", "The 2 corner cubes are counted twice", "Cubes used = 15 − 2 = 13"], "13 cubes"),
    ],
  },
  {
    id: "g27", category: "Isometric", title: "Summary of Results", heading: "The Whole Chapter in One Table",
    sub: "Revise before the competition corner.",
    blocks: [
      { t: "table", head: ["Idea", "Result"], rows: [
        ["Sierpinski Carpet, step n", "8^{n} squares, (8^{n} − 1) ÷ 7 holes, area ([8|9])^{n}"],
        ["Sierpinski Gasket, step n", "3^{n} triangles, (3^{n} − 1) ÷ 2 holes, area ([3|4])^{n}"],
        ["Koch Snowflake, step n", "3 × 4^{n} sides, perimeter 3 × ([4|3])^{n}"],
        ["Prism (n-sided)", "n + 2 faces, 3n edges, 2n vertices"],
        ["Pyramid (n-sided base)", "n + 1 faces, 2n edges, n + 1 vertices"],
        ["Number of nets", "Cube 11, octahedron 11, regular tetrahedron 2, dodecahedron 43,380"],
        ["Shortest path on a cuboid", "A straight line on a suitable net"],
        ["Projection of a line", "Never longer than the line"],
        ["Parallel lines", "Project to parallel lines"],
        ["Isometric cube", "A regular hexagon"],
      ] },
    ],
  },
];
