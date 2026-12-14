import type { CompetencyQuestion } from "../types-custom";

// Class IX Maths, Orienting Yourself: The Use of Coordinates: 20 case studies of the CBSE pattern, easiest first. A paragraph is followed by
// three questions of 1, 1 and 2 marks, so each carries 4 marks. A fraction is written ⟦top¦bottom⟧.

let k = 0;
type Part = { question: string; marks: number; answer: string; explanation?: string };
const q = (question: string, answer: string, marks: number, explanation?: string): Part => ({ question, marks, answer, explanation });
const C = (caseTitle: string, caseDescription: string, subQuestions: [Part, Part, Part], diagram?: string): CompetencyQuestion => ({
  id: ++k, caseTitle, caseDescription, subQuestions, diagram,
});

export const OR9_COMPETENCY: CompetencyQuestion[] = [
  C("A treasure map", "Kabir draws a treasure map on a grid. The origin O (0, 0) is the old banyan tree. The x-axis runs East and the y-axis runs North. The treasure is at (5, −4).", [
    q("In which quadrant is the treasure?", "Quadrant IV, since x is positive and y is negative.", 1),
    q("How far is the treasure from the x-axis and from the y-axis?", "4 units from the x-axis and 5 units from the y-axis.", 1),
    q("Name the directions to walk from the tree and find the straight-line distance.", "Walk 5 units East and 4 units South. The distance is √(25 + 16) = √41 ≈ 6.4 units.", 2),
  ], "or_axes"),
  C("Points of a school ground", "A school ground is drawn on a grid with the gate at the origin. The flagpole is at (0, 6), the library door at (8, 0), the garden at (−4, 3) and the canteen at (−2, −5).", [
    q("Which place lies on the y-axis?", "The flagpole (0, 6).", 1),
    q("Which place lies on the x-axis?", "The library door (8, 0).", 1),
    q("Name the quadrants of the garden and of the canteen.", "The garden (−4, 3) is in Quadrant II and the canteen (−2, −5) is in Quadrant III.", 2),
  ]),
  C("Scale drawing of a room", "Shalini draws Reiaan's room on grid paper with the scale 1 cm : 1 foot.", [
    q("What does 1 cm on the paper stand for?", "1 foot.", 1),
    q("A wall is 12 feet long. How long is it on the drawing?", "12 cm.", 1),
    q("Why can she not show the height of a window on this drawing?", "The drawing is a floor map, a two-dimensional map, so heights cannot be shown.", 2),
  ], "or_room"),
  C("The room door", "The door D1R1 of Reiaan's room lies on the x-axis. D1 is 8 ft from the left wall (the y-axis) and R1 is (11.5, 0).", [
    q("Write the coordinates of D1.", "D1 = (8, 0).", 1),
    q("Find the width of the door.", "11.5 − 8 = 3.5 ft.", 1),
    q("Is the door suitable for a wheelchair? Give a reason.", "Yes. A wheelchair needs about 3 ft and the door is 3.5 ft wide, so a person in a wheelchair can enter easily.", 2),
  ], "or_room"),
  C("The bathroom door", "The bathroom door has ends B1 (0, 1.5) and B2 (0, 4). The wardrobe starts at x = 3. The door's hinge is at B1 and it opens into the bedroom.", [
    q("Find the width of the bathroom door.", "4 − 1.5 = 2.5 ft.", 1),
    q("How does it compare with the room door of 3.5 ft?", "It is narrower.", 1),
    q("Will it hit the wardrobe when it opens? Why?", "No. It swings in a quarter circle of radius 2.5 ft about B1, so its farthest point is at x = 2.5, which is before x = 3.", 2),
  ]),
  C("A study table", "Reiaan's rectangular study table has three feet at (8, 9), (11, 9) and (11, 7).", [
    q("Where is the fourth foot?", "At (8, 7).", 1),
    q("Find the length and the width of the table top.", "Length = 11 − 8 = 3 ft; width = 9 − 7 = 2 ft.", 1),
    q("Can the height of the table be found from this map? Explain.", "No. The map shows only the floor, so the height cannot be found.", 2),
  ]),
  C("Planning the bathroom", "The bathroom has corners O (0, 0), F (0, 9), R (−6, 9) and P (−6, 0). The showering area SHWR has S (−6, 5), H (−3, 5), W (−3, 9) and R (−6, 9).", [
    q("What are the dimensions of the bathroom?", "6 ft × 9 ft.", 1),
    q("What are the dimensions of the showering area?", "3 ft × 4 ft.", 1),
    q("What fraction of the bathroom's area is the showering area?", "Bathroom 54 square feet; showering area 12 square feet; the fraction is ⟦12¦54⟧ = ⟦2¦9⟧.", 2),
  ]),
  C("The dining room", "The dining room has a length of 18 ft and a width of 15 ft. Its length runs from P (−6, 0) to A, and the room lies below the x-axis.", [
    q("Find the coordinates of A.", "A = (12, 0), since 18 ft from x = −6.", 1),
    q("Write the other two corners.", "(12, −15) and (−6, −15).", 1),
    q("A 5 ft × 3 ft table is placed exactly at the centre. Find the centre and one foot.", "The centre is (3, −7.5). One foot is (0.5, −6), since half the length is 2.5 and half the width is 1.5.", 2),
  ]),
  C("Distance between places", "On a grid map of a town the post office is at A (3, 4) and the bank is at D (7, 1). The unit is 1 km.", [
    q("What is the shift along the x-axis from A to D?", "7 − 3 = 4 km.", 1),
    q("What is the shift along the y-axis?", "4 − 1 = 3 km (downward).", 1),
    q("What is the straight-line distance AD and which theorem gives it?", "AD = √(16 + 9) = 5 km, by the Baudhāyana-Pythagoras theorem.", 2),
  ], "or_dist"),
  C("Triangle ADM", "A park is the triangle ADM with A (3, 4), D (7, 1) and M (9, 6), in kilometres.", [
    q("Find the length of side DM.", "√(4 + 25) = √29 km.", 1),
    q("Find the length of side MA.", "√(36 + 4) = √40 km.", 1),
    q("Find the perimeter in terms of square roots and say whether it is a right triangle.", "Perimeter = 5 + √29 + √40 km. Since 25 + 29 = 54 is not 40 and the other sums do not match, it is not a right triangle.", 2),
  ]),
  C("A mirror image", "A mirror stands along the y-axis. A flag is at P (4, −3).", [
    q("Where is the mirror image of the flag?", "(−4, −3).", 1),
    q("Where would the image be if the mirror were along the x-axis?", "(4, 3).", 1),
    q("A triangle ADM is reflected in the y-axis. What changes and what stays the same?", "The signs of the x-coordinates and the position change. The side lengths, angles, shape and size stay the same.", 2),
  ], "or_reflect"),
  C("Midpoints of roads", "Two towns are at S (−4, 6) and T (8, −2) on a grid. A rest house is built at the midpoint of the road ST.", [
    q("Write the midpoint formula.", "M = (⟦x₁ + x₂¦2⟧, ⟦y₁ + y₂¦2⟧).", 1),
    q("Find the position of the rest house.", "(⟦−4 + 8¦2⟧, ⟦6 − 2¦2⟧) = (2, 2).", 1),
    q("Another rest house M (1, 3) is the midpoint of (−2, 5) and a town (a, b). Find (a, b).", "⟦−2 + a¦2⟧ = 1 gives a = 4 and ⟦5 + b¦2⟧ = 3 gives b = 1, so the town is (4, 1).", 2),
  ]),
  C("Trisecting a road", "A road runs from A (4, 7) to B (16, −2). Two lamp posts P and Q are placed so that P, Q divide AB into three equal parts, with P nearer A.", [
    q("Find the total shifts along x and y from A to B.", "12 along x and −9 along y.", 1),
    q("Find P.", "(4 + 4, 7 − 3) = (8, 4).", 1),
    q("Find Q and show a check.", "Q = (4 + 8, 7 − 6) = (12, 1). Check: P is the midpoint of A and Q, and Q is the midpoint of P and B.", 2),
  ], "or_trisect"),
  C("Three points on a line", "A surveyor checks whether the pegs M (−3, −4), A (0, 0) and G (6, 8) lie on one line.", [
    q("Find MA.", "√(9 + 16) = 5.", 1),
    q("Find AG and MG.", "AG = √(36 + 64) = 10 and MG = √(81 + 144) = 15.", 1),
    q("Are the pegs collinear? State the rule used.", "Yes. 5 + 10 = 15, so the sum of the two shorter distances equals the longest, which is the rule for collinear points.", 2),
  ]),
  C("A circular fountain", "A fountain K has centre O (0, 0). Pillars stand at A (1, −8), B (−4, 7) and C (−7, −4). A bench is at D (−5, 6) and a lamp at E (0, 9).", [
    q("Find OA².", "1 + 64 = 65.", 1),
    q("What is the radius of the circle through A, B and C?", "√65 ≈ 8.06 units.", 1),
    q("Is the bench inside or outside the circle, and is the lamp?", "OD² = 61 is less than 65, so the bench is inside. OE² = 81 is more than 65, so the lamp is outside.", 2),
  ], "or_circle"),
  C("Corners of a square plot", "A plot has corners A (2, 1), B (−1, 2), C (−2, −1) and D (1, −2).", [
    q("Find the side AB.", "√(9 + 1) = √10.", 1),
    q("Find the diagonal AC.", "√(16 + 4) = √20.", 1),
    q("Is the plot a square? Find its area.", "All sides are √10 and the diagonals are equal, so it is a square. Area = (√10)² = 10 square units.", 2),
  ], "or_square"),
  C("A parallelogram of land", "Three corners of a parallelogram-shaped plot ABCD are A (1, 2), B (4, 3) and C (6, 6).", [
    q("What do the diagonals of a parallelogram do to each other?", "They bisect each other, so their midpoints coincide.", 1),
    q("Find the midpoint of AC.", "(3.5, 4).", 1),
    q("Find D and check.", "D = (7 − 4, 8 − 3) = (3, 5). Check: the midpoint of BD is (3.5, 4).", 2),
  ]),
  C("A screen with two icons", "On an 800 × 600 pixel screen, circle A has radius 80 and centre (100, 150) and circle B has radius 100 and centre (250, 230).", [
    q("How far apart are the centres?", "√(150² + 80²) = √28900 = 170.", 1),
    q("What is the sum of the radii?", "80 + 100 = 180.", 1),
    q("Do the circles intersect, and does any part lie outside the screen?", "Yes, they intersect since 180 is more than 170. Circle A spans x from 20 to 180 and y from 70 to 230; circle B spans x from 150 to 350 and y from 130 to 330; both are inside the screen.", 2),
  ]),
  C("The centroid and the area", "A triangular garden has vertices (1, 1), (4, 1) and (2, 5). A fountain is placed at its centroid.", [
    q("Find the centroid.", "(⟦1 + 4 + 2¦3⟧, ⟦1 + 1 + 5¦3⟧) = (⟦7¦3⟧, ⟦7¦3⟧).", 1),
    q("Find the base and the height of the garden.", "The base on y = 1 is 3 and the height is 5 − 1 = 4.", 1),
    q("Find the area and check it with the coordinate formula.", "Area = ⟦1¦2⟧ × 3 × 4 = 6. Check: ⟦1¦2⟧|1(1 − 5) + 4(5 − 1) + 2(1 − 1)| = ⟦1¦2⟧ × 12 = 6.", 2),
  ]),
  C("A right-angled field", "A field has corners at A (0, 0), B (6, 0) and C (0, 8) on a grid in which 1 unit is 1 m. A well is dug at the midpoint M of the side BC.", [
    q("Find the length of BC.", "BC = √(36 + 64) = 10 m.", 1),
    q("Find the coordinates of the well M.", "M = (⟦6 + 0¦2⟧, ⟦0 + 8¦2⟧) = (3, 4).", 1),
    q("Show that the well is at the same distance from A, B and C.", "MA = √(9 + 16) = 5, MB = √(9 + 16) = 5 and MC = √(9 + 16) = 5 m, so all three distances are equal.", 2),
  ]),
];
