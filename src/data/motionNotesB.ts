import type { CTopic } from "./carbonNotesTypes";

// Class IX Physics, Describing Motion Around Us. Topics 9 onwards: velocity-time graphs, equations of motion, motion in a
// plane, numericals, differences, facts, activities, competition corner and the mind map.

export const MOTION_B: CTopic[] = [
  {
    id: "mn9", category: "Graphs", title: "Velocity-time Graphs", heading: "Slope and Area",
    sub: "What the shape, slope and area tell you.",
    blocks: [
      { t: "dia", id: "motion_vt" },
      { t: "ul", items: ["A line parallel to the time axis: constant velocity, zero acceleration.", "A straight line rising: velocity increases with constant acceleration.", "A straight line falling: velocity decreases with constant (negative) acceleration.", "The **slope** gives the acceleration.", "The **area** between the graph and the time axis gives the displacement."] },
      { t: "ex", title: "Example 7", q: "A car’s velocity rises from 5 m s^{−1} at 10 s to 10 m s^{−1} at 20 s. Find the acceleration and the displacement.", steps: ["a = ⟦10 − 5¦20 − 10⟧ = 0.5 m s^{−2}", "Area = rectangle + triangle = 5 × 10 + ½ × 10 × 5", "Displacement = 50 m + 25 m"], ans: "a = 0.5 m s^{−2}, displacement = 75 m." },
    ],
  },
  {
    id: "mn10", category: "Equations", title: "Equations of Motion", heading: "The Kinematic Equations",
    sub: "Derived from the velocity-time graph.",
    blocks: [
      { t: "ul", items: ["**Kinematic equations:** equations that relate displacement s, time t, initial velocity u, final velocity v and acceleration a for motion in a straight line with constant acceleration."] },
      { t: "dia", id: "motion_derive" },
      { t: "h", s: "Derivation" },
      { t: "ol", items: ["Slope of the line: a = ⟦v − u¦t⟧, so **v = u + at**.", "Area under the line = rectangle (u × t) + triangle (½ × t × (v − u)). Since v − u = at, **s = ut + ½at^{2}**.", "Put t = ⟦v − u¦a⟧ in the second equation to get **v^{2} = u^{2} + 2as**."] },
      { t: "eq", lines: ["v = u + at", "s = ut + ½at^{2}", "v^{2} = u^{2} + 2as"] },
      { t: "h", s: "Two more useful forms" },
      { t: "eq", lines: ["s = vt − ½at^{2}", "s = ½(u + v)t"] },
      { t: "key", title: "Remember", s: "These equations hold only for constant acceleration. The signs of u, v, a and s show their directions." },
      { t: "ex", title: "Example 8", q: "A car brakes with a = −4 m s^{−2}. Find the stopping distance if its speed was (i) 54 km h^{−1}, (ii) 108 km h^{−1}.", steps: ["v^{2} = u^{2} + 2as with v = 0 gives s = ⟦u^{2}¦8⟧", "(i) u = 15 m s^{−1}: s = 28.1 m", "(ii) u = 30 m s^{−1}: s = 112.5 m"], ans: "Doubling the speed makes the stopping distance four times." },
      { t: "note", title: "Safe distance", s: "The stopping distance depends on speed, the road surface (wet or dry), the braking capacity and the driver’s reaction time, so a safe gap from the vehicle ahead is needed. Vehicle-to-vehicle (V2V) communication can warn of collisions." },
    ],
  },
  {
    id: "mn11", category: "Circular motion", title: "Motion in a Plane and Circular Motion", heading: "Turning Is Accelerating",
    sub: "Uniform circular motion and why it is accelerated.",
    blocks: [
      { t: "ul", items: ["**Motion in two dimensions:** motion in a plane, such as overtaking, the path of a kicked ball or a satellite in orbit.", "**Motion in three dimensions:** motion in space, such as a flying bird or an aircraft.", "**Circular motion:** motion of an object along a circular path."] },
      { t: "h", s: "One revolution on a circle of radius R" },
      { t: "ul", items: ["Distance travelled = circumference = 2πR.", "Displacement = 0, because the object is back where it started.", "Average speed = ⟦2πR¦T⟧, where T is the time of one revolution. Average velocity = 0."] },
      { t: "ul", items: ["**Uniform circular motion:** motion along a circular path with constant speed."] },
      { t: "dia", id: "motion_circle" },
      { t: "ul", items: ["On a rectangular track the direction changes 4 times; on a hexagonal track 6 times.", "As the number of sides grows, the track becomes a circle and the direction changes all the time.", "The velocity at any point is along the **tangent** to the circle.", "Since the direction of velocity keeps changing, the motion is accelerated even at constant speed."] },
      { t: "p", s: "**For example:** a marble moving round inside a ring moves off in a straight line, along the tangent, when the ring is lifted." },
    ],
  },
  {
    id: "mn12", category: "Numericals", title: "Numerical Problems 1", heading: "Practice With Solutions",
    sub: "Distance, displacement and the equations of motion.",
    blocks: [
      { t: "ex", title: "Example 9", q: "A man walks 250 m to a shop, returns home for a bag, goes to the shop again and comes back home. Find the distance and the displacement.", steps: ["Distance = 4 × 250 = 1000 m", "He ends at home"], ans: "Distance 1000 m, displacement 0." },
      { t: "ex", title: "Example 10", q: "A student climbs from the ground floor to the 4th floor and comes down to the 2nd floor. Each floor is 3 m. Find the vertical distance and displacement.", steps: ["Up 12 m and down 6 m: distance = 18 m"], ans: "Distance 18 m, displacement 6 m upward." },
      { t: "ex", title: "Example 11", q: "A car starts from rest and reaches 24 m s^{−1} in 6 s. Find the acceleration and the distance.", steps: ["a = ⟦24 − 0¦6⟧ = 4 m s^{−2}", "s = ½ × 4 × 6^{2}"], ans: "4 m s^{−2} and 72 m." },
      { t: "ex", title: "Example 12", q: "A motorbike at 28 m s^{−1} stops after 98 m with constant acceleration. Find a and t.", steps: ["0 = 28^{2} + 2 × a × 98, so a = −4 m s^{−2}", "t = ⟦0 − 28¦−4⟧"], ans: "a = −4 m s^{−2} and t = 7 s." },
      { t: "ex", title: "Example 13", q: "A truck slows from 54 km h^{−1} to 36 km h^{−1} in 36 s. Find the distance travelled.", steps: ["u = 15 m s^{−1} and v = 10 m s^{−1}", "s = ½(15 + 10) × 36"], ans: "450 m" },
      { t: "ex", title: "Example 14", q: "A car accelerates from rest to 20 m s^{−1} in 5 s, runs at 20 m s^{−1} for 10 s and stops in 6 s. Find the total distance.", steps: ["Speeding up: ½ × 20 × 5 = 50 m", "Steady: 20 × 10 = 200 m", "Braking: ½ × 20 × 6 = 60 m"], ans: "310 m" },
    ],
  },
  {
    id: "mn13", category: "Numericals", title: "Numerical Problems 2", heading: "Graphs and Real Situations",
    sub: "Reaction time, a cyclist, two cars and a clock.",
    blocks: [
      { t: "ex", title: "Example 15", q: "A bus at 36 km h^{−1} sees an obstacle 30 m ahead. The reaction time is 0.5 s and braking gives 2.5 m s^{−2}. Will it stop in time?", steps: ["u = 10 m s^{−1}; during reaction: 10 × 0.5 = 5 m", "Braking: s = ⟦10^{2}¦2 × 2.5⟧ = 20 m", "Total = 25 m"], ans: "Yes, it stops 5 m short of the obstacle." },
      { t: "dia", id: "motion_cyclist" },
      { t: "ex", title: "Example 16", q: "A cyclist speeds up from 0 to 3 m s^{−1} in 20 s, rides at 3 m s^{−1} till 100 s and slows to 2 m s^{−1} at 120 s. Find the displacement and the average acceleration.", steps: ["0 to 20 s: ½ × 20 × 3 = 30 m", "20 to 100 s: 3 × 80 = 240 m", "100 to 120 s: ½ × (3 + 2) × 20 = 50 m", "Average acceleration = ⟦2 − 0¦120⟧"], ans: "Displacement 320 m, average acceleration about 0.017 m s^{−2}." },
      { t: "ex", title: "Example 17", q: "A car moves at 6 m s^{−1} for 2 minutes and then accelerates at 1 m s^{−2} for 6 s. Find the displacement.", steps: ["Steady: 6 × 120 = 720 m", "Accelerating: 6 × 6 + ½ × 1 × 6^{2} = 54 m"], ans: "774 m" },
      { t: "ex", title: "Example 18", q: "Car A reaches 5 m s^{−1} in 5 s and car B reaches 3 m s^{−1} in 10 s, both from rest. Find their displacements.", steps: ["A: a = 1 m s^{−2}, s = ½ × 1 × 5^{2} = 12.5 m", "B: a = 0.3 m s^{−2}, s = ½ × 0.3 × 10^{2} = 15 m"], ans: "A: 12.5 m, B: 15 m." },
      { t: "ex", title: "Example 19", q: "The minute hand (7 cm) of a clock moves from 6 PM to 7:30 PM. Find the distance, displacement, average speed and average velocity of its tip.", steps: ["It makes 1.5 revolutions: distance = 1.5 × 2 × ⟦22¦7⟧ × 7 = 66 cm", "The tip moves from 12 to 6: displacement = diameter = 14 cm downward", "Time = 5400 s: speed = ⟦66¦5400⟧ cm s^{−1}", "Velocity = ⟦14¦5400⟧ cm s^{−1}"], ans: "66 cm, 14 cm, about 0.012 cm s^{−1} and 0.0026 cm s^{−1} towards 6." },
      { t: "ex", title: "Example 20", q: "A girl’s running speed stays between about 6.5 and 7.5 km h^{−1} for about 6.5 h. Estimate the distance.", steps: ["Distance = area under the graph, about 7 × 6.5"], ans: "About 45 km." },
    ],
  },
  {
    id: "mn14", category: "Differences", title: "Important Differences", heading: "Side by Side",
    sub: "The comparisons most often asked.",
    blocks: [
      { t: "table", head: ["Distance travelled", "Displacement"], rows: [["Total length of the path", "Net change in position"], ["Scalar: only a numerical value", "Vector: magnitude and direction"], ["Never decreases, never negative", "Can be zero or negative"]] },
      { t: "table", head: ["Average speed", "Average velocity"], rows: [["Based on distance", "Based on displacement"], ["Has no direction", "Has direction"], ["Cannot be zero for a moving body", "Can be zero for a moving body"]] },
      { t: "table", head: ["Uniform motion", "Non-uniform motion"], rows: [["Equal distances in equal times", "Unequal distances in equal times"], ["Straight line position-time graph", "Curved position-time graph"], ["Zero acceleration on a straight line", "Non-zero acceleration"]] },
      { t: "table", head: ["Position-time graph", "Velocity-time graph"], rows: [["Slope gives velocity", "Slope gives acceleration"], ["Horizontal line: rest", "Horizontal line: constant velocity"], ["Area has no meaning", "Area gives displacement"]] },
    ],
  },
  {
    id: "mn15", category: "Important facts", title: "Important Facts", heading: "Points That Get Asked",
    sub: "Facts drawn from the textbook questions.",
    blocks: [
      { t: "ul", items: ["An athlete who returns to the starting point has zero displacement, though the distance equals the full path.", "The fuel used by a vehicle depends on the total distance travelled, not on displacement.", "A ball rolling down a straight inclined track has equal distance and magnitude of displacement at every point.", "The magnitude of average velocity equals average speed when the motion is in one direction. It is zero, with non-zero speed, when the object returns to its start.", "A scooter with a constant speedometer reading is accelerating if it moves along a curve, because its direction changes.", "Two objects with straight position-time lines of different slopes never have equal velocity, even if their lines cross.", "Two objects that start and end at the same positions in the same time have equal average velocity.", "An object on the Earth is at rest relative to the Earth but in motion relative to the Sun. Rest and motion depend on the reference point.", "On a spinning disc, outer numbers move faster than inner letters, so they blur more, though both turn through the same angle.", "Stopping distance increases on wet roads, with worn tyres, a heavier load, fog and slower reaction."] },
    ],
  },
  {
    id: "mn16", category: "Activities", title: "Activities", heading: "Try and See",
    sub: "Three activities with what is seen and why.",
    blocks: [
      { t: "act", title: "Activity 1: ball thrown up", steps: ["Throw a ball straight up from O. It rises 60 cm to B and falls back.", "Note the distance and displacement at O, A, B, C and O."], see: ["Distance keeps increasing, from 0 to 120 cm. Displacement rises to 60 cm and returns to 0."], why: ["Distance adds up the whole path, while displacement only compares the position with the start."] },
      { t: "act", title: "Activity 2: a position-time graph", steps: ["Take positions 0, 20, 40 and so on up to 120 m at 0, 1, 2 and so on up to 6 s.", "Choose scales, plot the points and join them.", "Find the slope between two points."], see: ["The points lie on a straight line with a slope of 20 m s^{−1}."], why: ["Equal distances in equal times give a straight line, and its slope is the constant velocity."] },
      { t: "act", title: "Activity 3: marble in a ring", steps: ["Roll a marble along the inside of a ring on a smooth surface.", "Lift the ring after one or two rounds."], see: ["The marble moves off in a straight line."], why: ["The velocity is along the tangent. Only the ring was changing its direction."] },
    ],
  },
  {
    id: "mn17", category: "Competition", title: "Competition Corner", heading: "A Step Beyond",
    sub: "Extra results for exam problems on motion.",
    blocks: [
      { t: "eq", lines: ["Distance in the nth second = u + ⟦a¦2⟧(2n − 1)", "Body dropped from rest: v = gt, h = ½gt^{2}, v^{2} = 2gh", "Body thrown up with speed u: maximum height = ⟦u^{2}¦2g⟧", "Time to reach the top = ⟦u¦g⟧", "Stopping distance is proportional to u^{2}", "Average speed for equal distances at v_{1} and v_{2} = ⟦2 v_{1} v_{2}¦v_{1} + v_{2}⟧"] },
      { t: "ex", title: "Example 21", q: "A car goes to a town at 40 km h^{−1} and returns at 60 km h^{−1}. Find the average speed.", steps: ["Average speed = ⟦2 × 40 × 60¦40 + 60⟧"], ans: "48 km h^{−1}" },
      { t: "ex", title: "Example 22", q: "A stone dropped from a cliff hits the ground after 3 s. Find the height and the final speed (g = 10 m s^{−2}).", steps: ["h = ½ × 10 × 3^{2} = 45 m", "v = 10 × 3"], ans: "45 m and 30 m s^{−1}." },
      { t: "ex", title: "Example 23", q: "A ball is thrown up at 20 m s^{−1}. Find the maximum height and the time to the top (g = 10 m s^{−2}).", steps: ["h = ⟦20^{2}¦2 × 10⟧ = 20 m", "t = ⟦20¦10⟧"], ans: "20 m and 2 s." },
      { t: "ex", title: "Example 24", q: "A body starts from rest with a = 2 m s^{−2}. Find the distance covered in the 5th second.", steps: ["Distance = 0 + ⟦2¦2⟧ × (2 × 5 − 1)"], ans: "9 m" },
    ],
  },
  {
    id: "mn18", category: "Revision", title: "Mind Map and Quick Check", heading: "The Chapter at a Glance",
    sub: "One picture of the whole chapter, then a few quick questions.",
    blocks: [
      { t: "mindmap" },
      { t: "qa", title: "Check yourself", items: [["Which quantity can be zero after a round trip, distance or displacement?", "Displacement."], ["What does the slope of a velocity-time graph give?", "Acceleration."], ["What does the area under a velocity-time graph give?", "Displacement."], ["Why is uniform circular motion accelerated?", "The direction of velocity keeps changing."]] },
    ],
  },
];
