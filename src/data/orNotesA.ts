import type { CTopic, CBlock } from "./carbonNotesTypes";

// Class IX Maths (Ganita Manjari, Part I, Chapter 1), Orienting Yourself: The Use of Coordinates.
// Topics 1 to 7: history of coordinates, a room on a grid, the Cartesian system, the room exercises, planning the house, distance, reflection.
// Taken from the teacher's notes. In every text: **bold** makes bold, ^{..} is a power, [a|b] is a stacked fraction.

/** a solved example with the number it has in the teacher's notes */
export const exm = (n: number, q: string, steps: string[], ans: string): CBlock => ({ t: "ex", title: `Solved example ${n}`, q, steps, ans });

export const OR_A: CTopic[] = [
  {
    id: "or1", category: "History", title: "History of Coordinates", heading: "From City Streets to Descartes",
    sub: "How people have used numbers to fix a position, from the Sindhu-Sarasvat cities to Fermat and Descartes.",
    blocks: [
      { t: "p", s: "**Coordinate system:** a structured framework, like the grid lines on a map or graph paper, that uses numbers to describe the exact position of a point or an object." },
      { t: "table", head: ["Who and when", "What they did"], rows: [["Sindhu-Sarasvat Civilisation", "City streets were laid in North-South and East-West directions about 10 m apart; a merchant could find a shop by counting units from the city centre"], ["Baudhāyana (c. 800 BCE)", "Used East-West and North-South lines in geometric constructions and gave the Baudhāyana-Pythagoras Theorem"], ["Ujjayinī", "Marked the central (zero) longitude in the early Siddhāntas, from which all other longitudes were measured"], ["Āryabhaṭa (c. 499 CE)", "Replaced chords by sines and measured star positions with celestial coordinates"], ["Brahmagupta (c. 628 CE)", "Treated zero and negative numbers as numbers; the origin (zero) and negative axes come from this work"], ["Al-Bīrūnī (c. 1000 CE) and Omar Khayyām (c. 1100 CE)", "Used Indian methods for the coordinates of cities and solved algebra problems with geometry"], ["Fermat (1636) and Descartes (1637)", "Showed that any point in a plane is fixed by two numbers, its distances from two perpendicular axes"]] },
      { t: "key", title: "The big idea", s: "Two numbers are enough to name any point on a flat surface." },
    ],
  },
  {
    id: "or2", category: "Room", title: "Settling In: A Room on a Grid", heading: "A Scale Drawing of Reiaan's Room",
    sub: "Scale drawing, a two-dimensional map and what a floor map cannot show.",
    blocks: [
      { t: "ul", items: ["**Scale drawing:** a drawing in which every length is reduced by the same factor. Shalini used 1 cm : 1 foot to draw Reiaan's room.", "The sketch shows only the floor, so it is a **two-dimensional (2-D) map**.", "Corners of objects (bed, wardrobe, doors) are marked by points.", "Heights, such as the position of a window on a wall, cannot be shown on a floor map."] },
      { t: "dia", id: "or_room" },
    ],
  },
  {
    id: "or3", category: "Cartesian", title: "The 2-D Cartesian Coordinate System", heading: "Axes, Origin and Quadrants",
    sub: "x-axis, y-axis, origin, points on the axes, the four quadrants, abscissa and ordinate.",
    blocks: [
      { t: "ul", items: ["**2-D coordinate system:** two number lines at right angles to each other, used to locate points in a plane.", "**x-axis:** the horizontal number line. **y-axis:** the vertical number line.", "**Origin O:** the point where the axes meet; its coordinates are (0, 0).", "Distances to the right of O or above O are positive; to the left of O or below O are negative.", "**Point on the x-axis:** (x, 0). It lies right of O if x is positive and left of O if x is negative.", "**Point on the y-axis:** (0, y). It lies above O if y is positive and below O if y is negative.", "P = (x, y) is usually written simply as P (x, y)."] },
      { t: "dia", id: "or_axes" },
      { t: "p", s: "**Cartesian plane:** the plane containing the two axes; it is also called the coordinate plane or the xy-plane. **Quadrant:** one of the four parts into which the axes divide the plane." },
      { t: "table", head: ["Quadrant", "I", "II", "III", "IV"], rows: [["x-coordinate", "positive", "negative", "negative", "positive"], ["y-coordinate", "positive", "positive", "negative", "negative"], ["Example", "(3, 2)", "Q (−5, 3)", "(−4, −1)", "S (3, −3)"]] },
      { t: "ul", items: ["**x-coordinate (abscissa):** the perpendicular distance of a point from the y-axis, measured along the x-axis.", "**y-coordinate (ordinate):** the perpendicular distance of a point from the x-axis, measured along the y-axis."] },
      { t: "note", title: "Examples", s: "B (4.5, 0) is 4.5 units to the right of O. G (0, −4.5) is 4.5 units below O. H (0, 4) is 4 units above O." },
    ],
  },
  {
    id: "or4", category: "Exercise 1.1", title: "Reiaan's Room: Doors and Properties", heading: "Reading Coordinates from the Room Map",
    sub: "Questions 1 to 8 of Exercise Set 1.1: door widths and properties of coordinates.",
    blocks: [
      { t: "ul", items: ["**Q1 and Q2.** The door D1R1 has D1 at 8 on the x-axis, so the door is 8 ft from the left wall (the y-axis). It lies on the x-axis, so its distance from the x-axis is 0 ft and D1 = (8, 0).", "**Q3.** If R1 = (11.5, 0), the width is 11.5 − 8 = 3.5 ft (about 1.07 m), a comfortable width. A wheelchair needs about 3 ft, so a person in a wheelchair can enter easily.", "**Q4.** B1 (0, 1.5) and B2 (0, 4) give the bathroom door width 4 − 1.5 = 2.5 ft, which is less than 3.5 ft, so it is narrower.", "**Q5.** Room doors are usually about 3 ft (90 cm) wide and bathroom doors about 2.5 ft (75 cm). A door suits a wheelchair if its clear width is at least about 3 ft and there is no step at the entrance."] },
      { t: "key", title: "Q6. Properties of coordinates", s: "Every point on the y-axis has x-coordinate 0. Every point on the x-axis has y-coordinate 0." },
      { t: "key", title: "Q7. Is (x, y) the same point as (y, x)?", s: "Two points are the same only when their x-coordinates are equal and their y-coordinates are equal. So (x, y) = (y, x) needs x = y; for example (3, 3) is the same point either way. If x is not y, for example (2, 5) and (5, 2), the points are different. The claim is true." },
      { t: "note", title: "Q8. Quadrants of points", s: "S (3, −5) is in Quadrant IV and Q (−5, 3) is in Quadrant II. For example P (4, 2) is in Quadrant I and R (−3, −2) is in Quadrant III." },
    ],
  },
  {
    id: "or5", category: "Exercise 1.2", title: "Planning the House", heading: "Table, Bathroom Door and the Dining Room",
    sub: "Questions 9 to 12 of Exercise Set 1.2.",
    blocks: [
      { t: "ul", items: ["**Q9. Study table.** Three feet are at (8, 9), (11, 9) and (11, 7). The fourth foot is below (8, 9) and level with (11, 7): (8, 7). Width = 9 − 7 = 2 ft; length = 11 − 8 = 3 ft. The height cannot be found, as the map shows only the floor.", "**Q10. Bathroom door.** It is 2.5 ft wide, so it swings in a quarter circle of radius 2.5 ft about B1 (0, 1.5). Its farthest point is at x = 2.5, but the wardrobe starts at x = 3, so it does not hit the wardrobe. A door wider than 3 ft would hit it; then the hinge should be at B2, or a sliding door should be used.", "**Q11. Bathroom.** The corners are O (0, 0), F (0, 9), R (−6, 9) and P (−6, 0), a 6 ft × 9 ft room. The showering area SHWR is a 3 ft × 4 ft rectangle with S (−6, 5), H (−3, 5), W (−3, 9) and R (−6, 9). One possible plan: washbasin (−6, 0), (−3, 0), (−3, 2), (−6, 2) and toilet (−6, 2), (−4, 2), (−4, 5), (−6, 5). Other plans are also correct.", "**Q12. Dining room** 18 ft long and 15 ft wide, from P to A. PA = 12 − (−6) = 18 ft and the room lies below the x-axis: P (−6, 0), A (12, 0), (12, −15), (−6, −15). Its centre is ([−6 + 12|2], [0 − 15|2]) = (3, −7.5). Half the length is 2.5 and half the width is 1.5, so the feet of the 5 ft × 3 ft table are (0.5, −6), (5.5, −6), (5.5, −9) and (0.5, −9)."] },
    ],
  },
  {
    id: "or6", category: "Distance", title: "Distance Between Two Points", heading: "The Distance Formula",
    sub: "Points on a line parallel to an axis, the three steps, example 1 and question 13.",
    blocks: [
      { t: "ul", items: ["**Distance between two points:** the length of the segment joining them, found with the Baudhāyana-Pythagoras theorem.", "**Same y-coordinate:** the distance between (x₁, y) and (x₂, y) is |x₂ − x₁|.", "**Same x-coordinate:** the distance between (x, y₁) and (x, y₂) is |y₂ − y₁|."] },
      { t: "key", title: "Distance formula", s: "The distance between (x₁, y₁) and (x₂, y₂) is d = √((x₂ − x₁)^{2} + (y₂ − y₁)^{2})." },
      { t: "ol", items: ["Find the shift along the x-axis, x₂ − x₁.", "Find the shift along the y-axis, y₂ − y₁.", "Square both, add, and take the square root."] },
      { t: "note", title: "Signs do not matter", s: "The signs of the shifts do not matter, as squares are never negative." },
      { t: "dia", id: "or_dist" },
      exm(1, "Find the sides of triangle ADM with A (3, 4), D (7, 1) and M (9, 6).", ["AD = √(4^{2} + 3^{2}) = √25 = 5 units", "DM = √(2^{2} + 5^{2}) = √29 units", "MA = √(6^{2} + 2^{2}) = √40 units"], "AD = 5, DM = √29, MA = √40 units"),
      { t: "key", title: "Q13. Think and Reflect", s: "In moving from A (3, 4) to D (7, 1) the shift along the x-axis is 7 − 3 = 4 units and along the y-axis 4 − 1 = 3 units. These give AD = √(16 + 9) = 5 units." },
    ],
  },
  {
    id: "or7", category: "Reflection", title: "Reflection in an Axis", heading: "Flipping a Figure About an Axis",
    sub: "Reflection in the y-axis and the x-axis, example 2 and question 14.",
    blocks: [
      { t: "ul", items: ["**Reflection in the y-axis:** the image of (x, y) is (−x, y).", "**Reflection in the x-axis:** the image of (x, y) is (x, −y)."] },
      { t: "dia", id: "or_reflect" },
      exm(2, "Reflect triangle ADM in the y-axis and find the sides of the image.", ["A′ (−3, 4), D′ (−7, 1), M′ (−9, 6)", "A′D′ = √((−3 + 7)^{2} + 3^{2}) = 5", "D′M′ = √((−2)^{2} + 5^{2}) = √29 and M′A′ = √((−6)^{2} + 2^{2}) = √40"], "The sides are the same as in triangle ADM"),
      { t: "key", title: "Q14. What changes and what stays?", s: "Same: side lengths, angles, shape and size. Changed: the sign of each x-coordinate and the position (the triangle is flipped). In the x-axis the y-coordinates change sign; lengths and angles again stay the same." },
    ],
  },
];
