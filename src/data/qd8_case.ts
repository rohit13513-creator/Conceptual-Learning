import type { CompetencyQuestion } from "../types-custom";

// Class VIII Maths, Quadrilaterals: 20 case studies of the CBSE pattern, easiest first. A paragraph is followed by
// three questions of 1, 1 and 2 marks, so each carries 4 marks.

let k = 0;
type Part = { question: string; marks: number; answer: string; explanation?: string };
const q = (question: string, answer: string, marks: number, explanation?: string): Part => ({ question, answer, marks, explanation });
const C = (caseTitle: string, caseDescription: string, subQuestions: [Part, Part, Part], diagram?: string): CompetencyQuestion => ({
  id: ++k, caseTitle, caseDescription, subQuestions, diagram,
});

export const QD8_COMPETENCY: CompetencyQuestion[] = [
  C("The Window Pane", "Meena's house has a window pane in the shape of quadrilateral ABCD. She measures three of its angles as 85°, 95° and 110°.",
    [q("What is the sum of the four angles of any quadrilateral?", "360°", 1, "A diagonal makes two triangles of 180° each."), q("Find the fourth angle of Meena's window.", "70°", 1, "360° − (85° + 95° + 110°) = 360° − 290°."), q("The pane is cut along diagonal AC. How many triangles are formed, and what is the sum of all their angles?", "Two triangles, with total 360°.", 2, "Each triangle has angle sum 180°.")], "qd_anglesum"),
  C("The Arrowhead Sign", "A road sign is shaped like an arrowhead (a concave quadrilateral). Three of its angles are 25°, 30° and 25°.",
    [q("What name is given to the angle greater than 180° in such a figure?", "A reflex angle", 1), q("Find the reflex angle.", "280°", 1, "360° − (25° + 30° + 25°) = 280°."), q("Find the angle outside the arrowhead at the same vertex.", "80°", 2, "360° − 280° = 80°, which is also 25° + 30° + 25°.")], "qd_concave"),
  C("Four Angles in a Ratio", "The four corners of a plot are in the ratio 3 : 5 : 9 : 13.",
    [q("What is the sum of the four angles?", "360°", 1), q("Find the value of one part of the ratio.", "12°", 1, "30k = 360°, so k = 12°."), q("Find the largest and the smallest angles.", "156° and 36°", 2, "13 × 12° = 156° and 3 × 12° = 36°.")]),
  C("The Carpenter's Frame", "A carpenter has two wooden strips of equal length, 8 cm each, and a thread. He joins the strips at their midpoints and passes the thread round the four ends.",
    [q("What name is given to the strips in the figure that the thread forms?", "Diagonals", 1), q("What shape does the thread form?", "A rectangle", 1, "Equal diagonals that bisect each other give a rectangle."), q("The strips cross at 60°. Find the angles at the corners of the figure.", "Each corner is 90°.", 2, "The base angles are 60° and 30°, so each corner is 90°.")], "qd_equaldiag"),
  C("The Carom Board", "A carom board is a square. A student draws both diagonals and calls the meeting point O.",
    [q("At what angle do the diagonals meet?", "90°", 1), q("Into what angles does a diagonal cut each corner?", "45° and 45°", 1), q("The diagonal of the board is 60√2 cm. Find the side.", "60 cm", 2, "Side = diagonal divided by √2.")], "qd_square"),
  C("The Mobile Screen", "A mobile screen is a rectangle ABCD. The diagonals meet at O and ∠BAC = 30°.",
    [q("Find ∠CAD.", "60°", 1, "90° − 30°."), q("Find ∠AOB.", "120°", 1, "OA = OB, so ∠ABO = 30° and ∠AOB = 180° − 60° = 120°."), q("Find ∠ADB and ∠BDC.", "60° and 30°", 2, "∠ADB = 180° − 90° − 30° = 60°, and ∠BDC = 90° − 60° = 30°.")], "qd_rects67"),
  C("The Ground Rectangle", "A rectangular ground PQRS has diagonals meeting at O with ∠QOR = 110°.",
    [q("Find ∠POS.", "110°", 1, "Vertically opposite angles."), q("Find ∠QOP.", "70°", 1, "A linear pair with 110°."), q("Find ∠OQR and ∠OQP.", "35° and 55°", 2, "OQ = OR, so ∠OQR = 35°, and ∠OQP = 90° − 35° = 55°.")], "qd_rects67"),
  C("The Circle and Two Diameters", "In a circle with centre O, two diameters PL and AM are perpendicular to each other. Their end points are joined to form APML.",
    [q("What is the relation between PL and AM?", "They are equal and bisect each other at O.", 1), q("Name the figure APML.", "A square", 1), q("Give the reason for the answer.", "The diagonals are equal, bisect each other and meet at 90°.", 2, "Equal bisecting diagonals give a rectangle, and 90° makes it a square.")]),
  C("The Tiled Floor", "A floor pattern has parallelograms. One tile PEAR has ∠P = 40°.",
    [q("Find ∠E.", "140°", 1, "Adjacent angles add to 180°."), q("Find ∠A.", "40°", 1, "Opposite angles are equal."), q("Find ∠R and verify that the four angles add to 360°.", "∠R = 140°; 40° + 140° + 40° + 140° = 360°.", 2)]),
  C("The Slanted Shelf", "The side view of a slanted shelf is a parallelogram with sides in the ratio 3 : 2 and perimeter 40 cm.",
    [q("What can you say about the opposite sides of a parallelogram?", "They are equal and parallel.", 1), q("Find the value of one part of the ratio.", "4 cm", 1, "2(3k + 2k) = 40, so k = 4."), q("Find the two sides.", "12 cm and 8 cm", 2)], "qd_para"),
  C("The Parallelogram Garden", "A garden is a parallelogram EASY. Its diagonals AY and ES meet at O. OA = 7 m and OE = 5 m.",
    [q("What is the relation between OA and OY?", "OA = OY", 1, "The diagonals of a parallelogram bisect each other."), q("Find the diagonal AY.", "14 m", 1), q("Find the diagonal ES. Are the diagonals equal?", "ES = 10 m, and they are not equal.", 2, "The diagonals of a parallelogram need not be equal.")], "qd_paradiag"),
  C("The Diamond on a Card", "The diamond on a playing card is a rhombus ABCD with ∠A = 50°.",
    [q("What is special about the sides of a rhombus?", "All four sides are equal.", 1), q("Find ∠B.", "130°", 1, "Adjacent angles add to 180°."), q("The diagonal BD makes four equal angles at B and D. Find each.", "65°", 2, "In △ABD, 2a + 50° = 180°, so a = 65°.")], "qd_rhombus"),
  C("The Wire Fence", "A wire fence has gaps in the shape of rhombuses. In one gap the diagonals are 24 cm and 10 cm.",
    [q("At what angle do the diagonals of a rhombus meet?", "90°", 1), q("Find the length of half of each diagonal.", "12 cm and 5 cm", 1), q("Find the side of the rhombus.", "13 cm", 2, "The square root of (144 + 25) is 13.")]),
  C("The Rhombus Area", "A rhombus-shaped tile has diagonals of 16 cm and 12 cm.",
    [q("Find the side of the tile.", "10 cm", 1, "The half-diagonals are 8 and 6."), q("Find the perimeter of the tile.", "40 cm", 1), q("Find the area of the tile.", "96 cm^{2}", 2, "Area = half of 16 × 12.")]),
  C("The Paper Kite", "A paper kite ABCD is flown during Makar Sankranti, with AB = BC and CD = DA. Its angles at B and D are 70° and 50°.",
    [q("Which diagonal is the perpendicular bisector of AC?", "BD", 1), q("What is true of ∠A and ∠C?", "They are equal.", 1, "△ABD ≅ △CBD."), q("Find ∠A and ∠C.", "120° each", 2, "2∠A = 360° − 70° − 50° = 240°.")], "qd_kite"),
  C("The Bucket", "The side view of a bucket is a trapezium. Its bottom angles are 135° and 105°.",
    [q("Which sides of the trapezium are parallel?", "The top and bottom sides.", 1), q("Find the top-left angle.", "45°", 1, "Co-interior angles add to 180°."), q("Find the top-right angle.", "75°", 2, "180° − 105° = 75°.")], "qd_trap"),
  C("The Lampshade", "A lampshade has the side view of an isosceles trapezium with one angle of 100° at the shorter parallel side.",
    [q("What can be said of the base angles of an isosceles trapezium?", "They are equal.", 1), q("Find the other angle on the shorter side.", "100°", 1), q("Find each angle at the longer parallel side.", "80°", 2, "180° − 100° = 80°, and 100° + 100° + 80° + 80° = 360°.")], "qd_trap"),
  C("Which Is Which?", "Ravi draws a Venn diagram of parallelograms, kites, rhombuses, rectangles and squares.",
    [q("Which quadrilateral is both a kite and a parallelogram?", "A rhombus", 1), q("Can a quadrilateral be both a kite and a rectangle?", "Yes, a square.", 1), q("Is every kite a rhombus? Explain.", "No. A kite with sides 3, 3, 5, 5 cm is not a rhombus, but every rhombus is a kite.", 2)], "qd_venn"),
  C("Joining Two Triangles", "Two triangles with sides 8 cm, 8 cm and 6 cm are joined along a common side.",
    [q("What is formed if they are joined along the 6 cm side?", "A rhombus", 1), q("What is formed by a mirror join along an 8 cm side?", "A kite", 1), q("What is formed by a turned join along an 8 cm side? Give the sides.", "A parallelogram with sides 8, 6, 8, 6.", 2)], "qd_join"),
  C("Polygons and Diagonals", "A student studies polygons. He finds the angle sum of a regular hexagon and the diagonals of an octagon.",
    [q("Find the angle sum of a hexagon.", "720°", 1, "(6 − 2) × 180°."), q("Find each interior angle of a regular hexagon.", "120°", 1, "720° divided by 6."), q("How many diagonals does an octagon have?", "20", 2, "⟦8 × 5¦2⟧ = 20.")]),
];
