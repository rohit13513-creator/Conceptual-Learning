import type { CompetencyQuestion } from "../types-custom";
import { u } from "./cir10Util";

// Class X Maths, Circles: 20 case studies of the CBSE pattern, easiest first. A paragraph is followed by three questions of 1, 1 and 2
// marks, so each carries 4 marks.

let k = 0;
type Part = { question: string; marks: number; answer: string; explanation?: string };
const q = (question: string, answer: string, marks: number): Part => ({ question: u(question), marks, answer: u(answer) });
const C = (caseTitle: string, caseDescription: string, subQuestions: [Part, Part, Part], diagram?: string): CompetencyQuestion => ({
  id: ++k, caseTitle: u(caseTitle), caseDescription: u(caseDescription), subQuestions, diagram,
});

export const CIR10_COMPETENCY: CompetencyQuestion[] = [
  C("The cycle on the road", "A wheel of a cycle of radius 35 cm rolls on a straight level road. O is the centre of the wheel and P is the point touching the road.",
    [q("What is the road for the circle of the wheel?", "A tangent", 1), q("What is the angle between OP and the road?", "90°", 1), q("A point Q on the road is 120 cm from P. Find OQ.", "√(35^{2} + 120^{2}) = 125 cm", 2)]),
  C("The pulley over the well", "A rope passes over a pulley of radius 30 cm fixed above a well. The two straight parts of the rope leave the pulley at A and B and hang parallel to each other.",
    [q("What is each straight part of the rope for the pulley?", "A tangent", 1), q("What is the angle between the rope and the radius at A?", "90°", 1), q("Find the distance between the two parts of the rope and name the segment AB.", "60 cm. AB is a diameter.", 2)]),
  C("The round dining table", "A round table of radius 60 cm is pushed into the corner of a room so that it touches both walls, which are at right angles.",
    [q("How many points of the table touch the walls?", "Two, one on each wall", 1), q("How far is each point of contact from the corner?", "60 cm", 1), q("Find the distance of the centre of the table from the corner.", "60√2 cm", 2)]),
  C("The garden path", "A circular garden of radius 7 m is surrounded by a wider circle of radius 25 m. A straight path is a chord of the outer circle which just touches the garden.",
    [q("What is the path for the garden?", "A tangent", 1), q("Where does the path touch the garden with respect to its own length?", "At its mid-point", 1), q("Find the length of the path.", "2 × √(625 − 49) = 48 m", 2)], "ci_conc"),
  C("The two ropes of a tent", "A circular drum of radius 2.5 m is held by two straight ropes tied to a peg P. The ropes just touch the drum at A and B. The peg is 6.5 m from the centre.",
    [q("Which theorem tells that PA = PB?", "Tangents from an external point are equal", 1), q("Find PA.", "√(6.5^{2} − 2.5^{2}) = 6 m", 1), q("Find the total length of rope from P to the two points of contact and the area of quadrilateral OAPB.", "12 m and 15 m^{2}", 2)]),
  C("The ice-cream cone", "The side view of a cone holding a round scoop shows two straight sides touching a circle of radius 3 cm at A and B. The sides meet at the tip P at an angle of 60°.",
    [q("What is ∠AOB?", "120°", 1), q("What is ∠APO?", "30°", 1), q("Find the distance OP and the length PA.", "OP = 6 cm, PA = 3√3 cm", 2)], "ci_suppl"),
  C("The quadrilateral park", "A circular fountain is built inside a four-sided park ABCD so that it touches all four sides. AB = 40 m, BC = 35 m and CD = 25 m.",
    [q("Which relation connects the four sides?", "AB + CD = AD + BC", 1), q("Find AD.", "30 m", 1), q("A fence is put all round the park at ₹80 per metre. Find the cost.", "Perimeter 130 m, cost ₹10400", 2)], "ci_quad"),
  C("The triangular plot", "A circular pond touches the three sides of a triangular plot ABC at D, E and F. The tangent lengths from A, B and C are 14 m, 12 m and 16 m.",
    [q("Find BC.", "28 m", 1), q("Find the perimeter of the plot.", "84 m", 1), q("If the radius of the pond is 8 m, find the area of the plot.", "Area = 8 × 42 = 336 m^{2}", 2)], "ci_incircle"),
  C("The satellite", "A satellite S sees the Earth, taken as a circle with centre O, along two lines that just touch it at A and B. The angle ASB is 30°.",
    [q("What is ∠OAS?", "90°", 1), q("Find ∠AOB.", "150°", 1), q("Write the relation between SA and SB, and find ∠SAB.", "SA = SB, ∠SAB = 75°", 2)], "ci_suppl"),
  C("The clock belt", "A wheel of radius 9 cm is driven by a belt. The two straight parts of the belt leave the wheel at A and B and meet at a point P, 15 cm from the centre O.",
    [q("Find the length of one straight part, PA.", "12 cm", 1), q("Find the area of △OAP.", "54 cm^{2}", 1), q("Find the length of the chord AB.", "2 × [9 × 12|15] = 14.4 cm", 2)], "ci_th2"),
  C("The bangle and the sticks", "A child keeps a bangle of radius 4 cm between two parallel sticks which both touch it, and a third stick that touches the bangle at C and meets the other two at A and B.",
    [q("How far apart are the parallel sticks?", "8 cm", 1), q("What is ∠AOB, where O is the centre?", "90°", 1), q("If AC = 2 cm, find BC.", "OC^{2} = AC × BC, so BC = 8 cm", 2)], "ci_fig1013"),
  C("The sports ground", "A running track lies between two concentric circles. A straight white line of length 80 m is a chord of the outer circle touching the inner circle of radius 30 m.",
    [q("Find half the length of the line.", "40 m", 1), q("Find the radius of the outer circle.", "50 m", 1), q("Find the area of the track in terms of π.", "π(2500 − 900) = 1600π m^{2}", 2)], "ci_conc"),
  C("The coin on the ruler", "A coin of radius 1.2 cm rests against a straight ruler. A point Q on the ruler is 1.6 cm from the point of contact P.",
    [q("How many points of the coin touch the ruler?", "One", 1), q("Find OQ.", "2 cm", 1), q("Find the shortest distance from Q to the coin.", "OQ − radius = 0.8 cm", 2)], "ci_th1"),
  C("The kite frame", "A circular badge of radius 5 cm is fitted in a kite-shaped frame PAOB, where PA and PB touch the badge at A and B and O is its centre. PA = 12 cm.",
    [q("Find PB.", "12 cm", 1), q("Find OP.", "13 cm", 1), q("Find the area of the frame PAOB.", "2 × [1|2] × 5 × 12 = 60 cm^{2}", 2)], "ci_th2"),
  C("The round window", "A round window of radius 50 cm is fitted in a square frame touching all four sides.",
    [q("What is each side of the frame for the window?", "A tangent", 1), q("Find the side of the square.", "100 cm", 1), q("Find the distance from the centre to a corner of the frame and how far the corner is from the glass.", "50√2 cm and 50(√2 − 1) cm", 2)]),
  C("The signboard", "A signboard is a right triangle with legs 30 cm and 40 cm. The largest possible circular logo is painted inside it.",
    [q("Find the third side.", "50 cm", 1), q("Find the radius of the logo.", "[30 + 40 − 50|2] = 10 cm", 1), q("Find the area of the board not covered by the logo, taking π = 3.14.", "600 − 314 = 286 cm^{2}", 2)], "ci_inradius"),
  C("The lighthouse", "From a boat P, the two edges of a round island are seen along lines PA and PB touching it. The island has radius 3 km and the boat is 5 km from its centre.",
    [q("Find PA.", "4 km", 1), q("Which line bisects ∠APB?", "OP", 1), q("Find the straight distance AB between the two points of contact.", "2 × [3 × 4|5] = 4.8 km", 2)], "ci_th2"),
  C("The hanging clock", "A round clock of radius 12 cm hangs from a nail N by a string which leaves the clock at A and B and goes straight to the nail. The centre O is 37 cm below the nail.",
    [q("What angle does the string NA make with the radius OA?", "90°", 1), q("Find NA.", "35 cm", 1), q("Find the area of quadrilateral OANB.", "2 × [1|2] × 12 × 35 = 420 cm^{2}", 2)], "ci_th2"),
  C("The stage light", "Two straight strips of light from a lamp P just touch a round stage at A and B. A third straight rope touches the stage at E on the side facing P and meets PA at C and PB at D. PA = 9 m.",
    [q("Write a segment equal to CE.", "CA", 1), q("Write a segment equal to DE.", "DB", 1), q("Find the perimeter of △PCD.", "2 × 9 = 18 m", 2)], "cq_perimeter"),
  C("The mirror-work design", "An artist draws a circle of radius 6 cm and a parallelogram ABCD all of whose sides touch the circle. One side of the figure measures 15 cm.",
    [q("What special quadrilateral is ABCD?", "A rhombus", 1), q("Find its perimeter.", "60 cm", 1), q("Find its area.", "height = 12 cm, area = 15 × 12 = 180 cm^{2}", 2)], "ci_rhombus"),
];
