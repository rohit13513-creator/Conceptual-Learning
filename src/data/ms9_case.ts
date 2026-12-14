import type { CompetencyQuestion } from "../types-custom";

// Class IX Maths, Measuring Space: Perimeter and Area: 20 case studies of the CBSE pattern, easiest first. A paragraph is followed by
// three questions of 1, 1 and 2 marks, so each carries 4 marks. A fraction is written ⟦top¦bottom⟧. π = ⟦22¦7⟧ unless stated.

let k = 0;
type Part = { question: string; marks: number; answer: string; explanation?: string };
const q = (question: string, answer: string, marks: number, explanation?: string): Part => ({ question, marks, answer, explanation });
const C = (caseTitle: string, caseDescription: string, subQuestions: [Part, Part, Part], diagram?: string): CompetencyQuestion => ({
  id: ++k, caseTitle, caseDescription, subQuestions, diagram,
});

export const MS9_COMPETENCY: CompetencyQuestion[] = [
  C("Fencing a field", "Anil has a rectangular field 30 m long and 18 m wide. He fences it with wire running once round the border. Next to it is a square plot of side 12 m.", [
    q("Find the perimeter of the rectangular field.", "2(30 + 18) = 96 m.", 1),
    q("Find the perimeter of the square plot.", "4 × 12 = 48 m.", 1),
    q("How many metres of wire in all are needed for both, and how much does it cost at ₹15 per metre?", "Wire = 96 + 48 = 144 m. Cost = 144 × 15 = ₹2160.", 2),
  ], "ms_perim"),
  C("Round the triangle park", "A triangular park has all sides equal to 40 m. A jogger runs round it twice every morning.", [
    q("Find the perimeter of the park.", "3 × 40 = 120 m.", 1),
    q("How far does the jogger run in one morning?", "2 × 120 = 240 m.", 1),
    q("How many mornings does it take to run 4.8 km?", "4.8 km = 4800 m and 4800 ÷ 240 = 20 mornings.", 2),
  ]),
  C("The reel and the thread", "Meena wraps a thin thread 20 times round a reel of diameter 5 cm. The thread is 314 cm long.", [
    q("What length of thread goes round the reel once?", "314 ÷ 20 = 15.7 cm.", 1),
    q("What value of π does she get?", "15.7 ÷ 5 = 3.14.", 1),
    q("Between which two numbers must her value lie, and why is π not a fraction?", "It should lie between 3.1 and 3.2. π is irrational, so it cannot be written as ⟦a¦b⟧ with integers a and b.", 2),
  ], "ms_pi"),
  C("Pi through history", "A teacher writes: Archimedes used polygons of up to 96 sides, Zu Chongzhi found ⟦355¦113⟧, and Mādhava gave an infinite series π = 4(1 − ⟦1¦3⟧ + ⟦1¦5⟧ − ...).", [
    q("Who gave the first exact formula for π?", "Mādhava of Saṅgamagrāma.", 1),
    q("How many sides did Archimedes' polygons have at most?", "96 sides.", 1),
    q("Find ⟦355¦113⟧ to 4 decimal places and say if it equals π.", "⟦355¦113⟧ ≈ 3.1416. It does not equal π; it is only a close value because π is irrational.", 2),
  ]),
  C("The hexagon argument", "A circle of radius 1 has a hexagon inside it and a hexagon outside it, as in the picture.", [
    q("What is the perimeter of the inscribed hexagon?", "Six sides of length 1, so 6.", 1),
    q("What is the perimeter of the outer hexagon?", "Each side is ⟦2¦√3⟧, so the perimeter is 4√3.", 1),
    q("What do these show about π, and what is the numerical range?", "The circumference 2π lies between 6 and 4√3, so 3 < π < 2√3 ≈ 3.46.", 2),
  ], "ms_hex"),
  C("A wheel on the road", "A bicycle wheel has diameter 70 cm. Use π = ⟦22¦7⟧.", [
    q("Find the circumference of the wheel.", "⟦22¦7⟧ × 70 = 220 cm.", 1),
    q("How far does the bicycle move in 100 turns?", "100 × 220 = 22 000 cm = 220 m.", 1),
    q("How many turns does the wheel make in 1.1 km?", "1.1 km = 110 000 cm and 110 000 ÷ 220 = 500 turns.", 2),
  ]),
  C("A pizza slice", "A circular pizza has radius 21 cm and is cut into 6 equal slices. Use π = ⟦22¦7⟧.", [
    q("What angle does one slice make at the centre?", "⟦360¦6⟧ = 60°.", 1),
    q("What is the length of the curved edge of one slice?", "2 × ⟦22¦7⟧ × 21 × ⟦1¦6⟧ = 22 cm.", 1),
    q("What is the perimeter of one slice?", "Arc 22 cm + two radii 42 cm = 64 cm.", 2),
  ], "ms_arc"),
  C("The 400 m track", "A 400 m athletics track has two straights of 84.39 m each and two semicircular bends. The inner radius is 36.5 m and each lane is 1.22 m wide.", [
    q("What is the total length of the two straights?", "2 × 84.39 = 168.78 m.", 1),
    q("What is the extra distance round a full lap between adjacent lanes?", "2π × 1.22 ≈ 7.67 m.", 1),
    q("Find the stagger for one bend and say if it is the same between lanes 2 and 3.", "π × 1.22 ≈ 3.83 m per bend. Yes, the radius again grows by 1.22 m, so the stagger is the same for every pair of adjacent lanes.", 2),
  ], "ms_track"),
  C("A school track", "A school builds a 200 m track, but wants to run a 400 m race on it. The lane width is the same as on a 400 m track.", [
    q("How many laps of the 200 m track make 400 m?", "2 laps.", 1),
    q("Does the stagger per bend depend on the size of the bend?", "No, it is π × (lane width) for every bend.", 1),
    q("Will a smaller stagger do for the same race? Give a reason.", "No. The 400 m race on a 200 m track passes through more bends, so the total stagger is larger.", 2),
  ]),
  C("Semicircle paths", "A path a is a semicircle on a line PQ of length 36 m. Another path goes from P to Q by three semicircles on diameters 12 m, 15 m and 9 m which together fill PQ.", [
    q("What is the length of path a?", "π × 18 = ⟦22¦7⟧ × 18 = ⟦396¦7⟧ ≈ 56.57 m.", 1),
    q("What is the length of the three small semicircles together?", "π × (6 + 7.5 + 4.5) = π × 18 ≈ 56.57 m.", 1),
    q("Which path is longer and why?", "Neither: the radii satisfy 18 = 6 + 7.5 + 4.5, so the two paths are equal.", 2),
  ], "ms_semi"),
  C("Two overlapping circles", "Two circles of radius 6 cm pass through each other's centres. Use π = ⟦22¦7⟧.", [
    q("What kind of triangle do the two centres and an intersection point form?", "An equilateral triangle with side 6 cm.", 1),
    q("What fraction of each circle forms the outer boundary?", "⟦2¦3⟧.", 1),
    q("Find the perimeter of the outer boundary.", "⟦8πr¦3⟧ = ⟦8 × 22 × 6¦7 × 3⟧ = ⟦352¦7⟧ ≈ 50.29 cm.", 2),
  ]),
  C("A parallelogram garden", "A garden is a parallelogram with a base of 25 m and a perpendicular height of 12 m. A triangular flower bed in it has the same base and the same height.", [
    q("Find the area of the garden.", "25 × 12 = 300 m².", 1),
    q("Find the area of the flower bed.", "⟦1¦2⟧ × 25 × 12 = 150 m².", 1),
    q("If the sides stay the same but the angle becomes smaller, does the garden's area change? Explain.", "Yes. The height becomes smaller, so the area becomes smaller; the sides alone do not fix the area.", 2),
  ], "ms_areas"),
  C("Medians and a plot", "A triangular plot ABC has a median AD from A to the midpoint D of BC. BC = 40 m and the height from A to BC is 18 m.", [
    q("Find the area of the plot.", "⟦1¦2⟧ × 40 × 18 = 360 m².", 1),
    q("Find the area of triangle ABD.", "BD = 20 m, so ⟦1¦2⟧ × 20 × 18 = 180 m².", 1),
    q("A point P lies on AD. What can you say about area (ABP) and area (ACP)? Why?", "They are equal. Area (ABD) = area (ACD) and area (PBD) = area (PCD), since AD and PD are medians; subtracting gives equal areas.", 2),
  ], "ms_median"),
  C("Rectangles of equal perimeter", "A farmer has 40 m of fence and wants a rectangular pen. The sides need not be whole numbers.", [
    q("What is the sum of the length and width?", "20 m.", 1),
    q("Find the area when the sides are 12 m and 8 m, and when the pen is a square.", "12 × 8 = 96 m²; the square is 10 × 10 = 100 m².", 1),
    q("Which pen has the largest area? Is there a smallest area?", "The square has the largest area, 100 m². There is no smallest area: a(20 − a) gets as close to 0 as we like but never reaches it.", 2),
  ]),
  C("A trapezium field", "A field is a trapezium with parallel sides of 40 m and 20 m. Its two non-parallel sides are equal and 26 m long.", [
    q("How long is the overhang on each side of the shorter parallel side?", "⟦40 − 20¦2⟧ = 10 m.", 1),
    q("Find the height of the field.", "√(26² − 10²) = 24 m.", 1),
    q("Find its area and the cost of levelling at ₹20 per square metre.", "Area = ⟦1¦2⟧ × 60 × 24 = 720 m². Cost = 720 × 20 = ₹14 400.", 2),
  ]),
  C("Heron's formula on plots", "A plot is triangular with sides 13 m, 14 m and 15 m.", [
    q("Find the semi-perimeter.", "⟦13 + 14 + 15¦2⟧ = 21 m.", 1),
    q("Find the area using Heron's formula.", "√(21 × 8 × 7 × 6) = 84 m².", 1),
    q("A second plot has sides 7 m, 24 m and 25 m. Find its area in two ways.", "Heron: s = 28 and √(28 × 21 × 4 × 3) = 84 m². Right angle (7² + 24² = 25²): ⟦1¦2⟧ × 7 × 24 = 84 m².", 2),
  ]),
  C("An isosceles roof", "The triangular front of a roof is isosceles with equal sides of 15 m and a perimeter of 40 m.", [
    q("Find the base.", "40 − 30 = 10 m.", 1),
    q("Find the height on the base.", "√(15² − 5²) = √200 = 10√2 m.", 1),
    q("Find the area and verify it by Heron's formula.", "Area = ⟦1¦2⟧ × 10 × 10√2 = 50√2 ≈ 70.71 m². Heron: s = 20 and √(20 × 5 × 5 × 10) = √5000 = 50√2.", 2),
  ]),
  C("Brahmagupta's plot", "A cyclic 4-gon plot has sides 5 m, 5 m, 12 m and 12 m.", [
    q("Find s.", "⟦5 + 5 + 12 + 12¦2⟧ = 17 m.", 1),
    q("Find the area by Brahmagupta's formula.", "√(12 × 12 × 5 × 5) = 60 m².", 1),
    q("Check the answer by cutting the plot into two right triangles.", "Two right triangles 5-12-13 each have area ⟦1¦2⟧ × 5 × 12 = 30, so the total is 60 m².", 2),
  ], "ms_cyclic"),
  C("The round pond", "A circular pond has radius 14 m. A path of width 7 m runs round it. Use π = ⟦22¦7⟧.", [
    q("Find the area of the pond.", "⟦22¦7⟧ × 196 = 616 m².", 1),
    q("Find the outer radius of the path.", "14 + 7 = 21 m.", 1),
    q("Find the area of the path.", "π(R² − r²) = ⟦22¦7⟧ × (441 − 196) = ⟦22¦7⟧ × 245 = 770 m².", 2),
  ], "ms_slices"),
  C("A wiper and a clock", "A car wiper of length 28 cm sweeps through 120°. A clock's minute hand is 14 cm long. Use π = ⟦22¦7⟧.", [
    q("Find the area swept by the wiper in one sweep.", "⟦1¦3⟧ × ⟦22¦7⟧ × 784 = ⟦17248¦21⟧ ≈ 821.33 cm².", 1),
    q("How far does the tip of the minute hand move in 15 minutes?", "15 minutes is 90°, so 2 × ⟦22¦7⟧ × 14 × ⟦1¦4⟧ = 22 cm.", 1),
    q("A 90° chord cuts the clock circle of radius 14 cm. Find the minor segment.", "Sector 154 cm² minus triangle 98 cm² = 56 cm².", 2),
  ], "ms_sector"),
];
