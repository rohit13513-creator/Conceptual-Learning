import type { CTopic } from "./carbonNotesTypes";

// Class IX Physics, Describing Motion Around Us (NCERT Exploration, Chapter 4). Topics 1 to 8: rest and motion, position,
// distance and displacement, speed, velocity and acceleration. From the teacher's notes and the textbook.

export const MOTION_A: CTopic[] = [
  {
    id: "mn1", category: "Basics", title: "Motion in Nature", heading: "Describing Motion Around Us",
    sub: "What motion is and the simple types used to study it.",
    blocks: [
      { t: "ul", items: ["**Motion:** the change in position of an object with time.", "Everything in nature is in motion, from planets to sub-atomic particles.", "Motion can be described in words, with numbers, with equations and with graphs."] },
      { t: "h", s: "Simple types of motion" },
      { t: "table", head: ["Type", "What it means", "Example"], rows: [["Linear motion", "Motion in a straight line", "A falling ball, a train on a straight track"], ["Circular motion", "Motion along a circular path", "A merry-go-round"], ["Oscillatory motion", "To and fro motion", "A swing"]] },
      { t: "note", title: "Think it over", s: "How much distance should you keep from a truck ahead, so that you do not collide if it brakes suddenly? Does this distance depend on your speed?" },
    ],
  },
  {
    id: "mn2", category: "Basics", title: "Position, Rest and Motion", heading: "Where Is It?",
    sub: "Reference point, sign convention, instant and interval.",
    blocks: [
      { t: "ul", items: ["**Reference point (origin):** a fixed point from which the position of an object is measured.", "**Position:** the distance and direction of an object from the reference point at an instant of time.", "**At rest:** an object whose position with respect to the reference point does not change with time.", "**In motion:** an object whose position with respect to the reference point changes with time."] },
      { t: "h", s: "Sign convention on a straight line" },
      { t: "ul", items: ["Positions to the right of O are taken as positive (+).", "Positions to the left of O are taken as negative (−).", "The origin and the positive direction may be chosen freely, but must not be changed during a problem."] },
      { t: "ul", items: ["**Instant:** a single reading of a clock.", "**Time interval:** the duration between two instants."] },
    ],
  },
  {
    id: "mn3", category: "Distance and speed", title: "Distance and Displacement", heading: "The Path and the Change",
    sub: "Two different things measured in the same unit.",
    blocks: [
      { t: "ul", items: ["**Total distance travelled:** the total length of the path covered.", "**Displacement:** the net change in the position of an object between two instants.", "Displacement has a magnitude (the distance between the two positions) and a direction (from the first position towards the second).", "The SI unit of both is the **metre (m)**."] },
      { t: "dia", id: "motion_track" },
      { t: "p", s: "**For example:** an athlete starts at O, reaches A after 10 s and comes back to B at 16 s. The distance travelled is OA + AB = 100 m + 60 m = 160 m, while the displacement is OB = 40 m in the positive direction." },
      { t: "ul", items: ["**Scalar:** a quantity that needs only a numerical value, such as distance and speed.", "**Vector:** a quantity that needs both magnitude and direction, such as displacement, velocity and acceleration."] },
      { t: "key", title: "Remember", s: "The magnitude of displacement is never more than the total distance travelled. They are equal only when the object moves in one direction without turning back." },
      { t: "table", head: ["Position of a ball thrown up", "Distance from O", "Displacement from O"], rows: [["O (start)", "0 cm", "0 cm"], ["A (going up)", "40 cm", "40 cm upward"], ["B (top)", "60 cm", "60 cm upward"], ["C (coming down, 30 cm above O)", "90 cm", "30 cm upward"], ["O (back)", "120 cm", "0 cm"]] },
    ],
  },
  {
    id: "mn4", category: "Distance and speed", title: "Average Speed and Average Velocity", heading: "How Fast, and Which Way",
    sub: "Uniform motion, average speed and average velocity.",
    blocks: [
      { t: "ul", items: ["**Average speed:** the total distance travelled divided by the time interval.", "**Average velocity:** the displacement divided by the time interval.", "**Uniform motion:** motion in a straight line in which an object covers equal distances in equal intervals of time.", "**Non-uniform motion:** motion in which unequal distances are covered in equal intervals of time."] },
      { t: "eq", lines: ["Average speed = ⟦total distance travelled¦time interval⟧", "Average velocity = ⟦displacement¦time interval⟧", "v_{av} = ⟦s¦t⟧"] },
      { t: "h", s: "Features of velocity" },
      { t: "ul", items: ["Its direction is the direction of the displacement, shown by + or − on a straight line.", "The SI unit of speed and velocity is m s^{−1}; km h^{−1} is also common.", "Average velocity is the average rate of change of position with time.", "A speedometer shows nearly the magnitude of the velocity at an instant; the direction of the tyres shows its direction."] },
      { t: "note", title: "India’s contribution", s: "Speed as distance divided by time appears in the **Aryabhatiya** (5th century CE). A problem of two postmen appears in the **Ganitakaumudi** (14th century CE)." },
    ],
  },
  {
    id: "mn5", category: "Numericals", title: "Solved Examples on Speed and Velocity", heading: "Putting Numbers In",
    sub: "Postmen, a swimmer and a family drive.",
    blocks: [
      { t: "ex", title: "Example 1", q: "Two postmen 210 yojanas apart walk towards each other at 9 and 5 yojanas a day. When do they meet?", steps: ["Together they cover 9 + 5 = 14 yojanas a day", "Time = ⟦210¦14⟧ = 15 days", "The first covers 135 yojanas and the second 75 yojanas"], ans: "They meet after 15 days." },
      { t: "ex", title: "Example 2", q: "Sarang swims to the end of a 25 m pool and back in 50 s. Find the average speed and the average velocity.", steps: ["Distance = 50 m and displacement = 0 m", "Average speed = ⟦50 m¦50 s⟧", "Average velocity = ⟦0 m¦50 s⟧"], ans: "Average speed 1 m s^{−1}, average velocity 0 m s^{−1}." },
      { t: "ex", title: "Example 3", q: "A family drives 200 km north in 3 h and then 200 km south in 2 h. Find the average speed and average velocity.", steps: ["Distance = 400 km and displacement = 0", "Average speed = ⟦400 km¦5 h⟧"], ans: "Average speed 80 km h^{−1}, average velocity 0 km h^{−1}." },
    ],
  },
  {
    id: "mn6", category: "Acceleration", title: "Average Acceleration", heading: "How Velocity Changes",
    sub: "Definition, direction and facts.",
    blocks: [
      { t: "ul", items: ["**Average acceleration:** the change in velocity divided by the time interval in which it occurs."] },
      { t: "eq", lines: ["Average acceleration = ⟦change in velocity¦time interval⟧", "a = ⟦v − u¦t⟧"] },
      { t: "ul", items: ["The SI unit is m s^{−2}. Acceleration has magnitude and direction.", "If the speed increases, the acceleration is in the direction of velocity. If the speed decreases, it is opposite to the velocity (negative).", "Acceleration can come from a change in speed, a change in direction, or both.", "A body can move very fast with zero acceleration, as a bus at constant velocity on a straight road."] },
      { t: "dia", id: "motion_accel" },
    ],
  },
  {
    id: "mn7", category: "Numericals", title: "Solved Examples on Acceleration", heading: "Speeding Up and Braking",
    sub: "A bus on a highway and a falling object.",
    blocks: [
      { t: "ex", title: "Example 4", q: "A bus speeds up from 36 km h^{−1} to 54 km h^{−1} in 10 s, and later stops from 54 km h^{−1} in 5 s. Find the two accelerations.", steps: ["36 km h^{−1} = 36 × ⟦1000¦3600⟧ = 10 m s^{−1}, and 54 km h^{−1} = 15 m s^{−1}", "Speeding up: a = ⟦15 − 10¦10⟧ = 0.5 m s^{−2}", "Braking: a = ⟦0 − 15¦5⟧ = −3 m s^{−2}"], ans: "0.5 m s^{−2} along the motion, then 3 m s^{−2} opposite to the velocity." },
      { t: "ex", title: "Example 5", q: "A falling object has velocities 0, 9.8, 19.6, 29.4 and 39.2 m s^{−1} at 0, 1, 2, 3 and 4 s. Find the acceleration.", steps: ["In each second the velocity rises by 9.8 m s^{−1}", "So a = 9.8 m s^{−2}, constant and downward"], ans: "9.8 m s^{−2}, the acceleration due to gravity, g." },
      { t: "key", title: "Constant acceleration", s: "The velocity changes by equal amounts in equal intervals of time." },
    ],
  },
  {
    id: "mn8", category: "Graphs", title: "Position-time Graphs", heading: "A Picture of Position",
    sub: "How to plot and how to read a position-time graph.",
    blocks: [
      { t: "ul", items: ["**Line graph of motion:** a graph that shows how position or velocity changes with time, with time on the X-axis."] },
      { t: "h", s: "Steps to plot a graph" },
      { t: "ol", items: ["Draw the X-axis and Y-axis meeting at the origin O.", "Put time on the X-axis and position (or velocity) on the Y-axis.", "Choose a convenient scale, such as 5 divisions = 1 s and 5 divisions = 20 m.", "Plot each pair of values and join the points."] },
      { t: "p", s: "A graph is not a route map. It shows how position changes with time, not the path followed." },
      { t: "dia", id: "motion_pt" },
      { t: "h", s: "Reading a position-time graph" },
      { t: "ul", items: ["A straight sloping line: constant velocity.", "A curve: changing velocity (accelerated motion).", "A line parallel to the time axis: the object is at rest.", "A steeper line: greater velocity."] },
      { t: "ul", items: ["**Slope:** the steepness of a line, given by the rise divided by the run.", "The slope of a position-time graph gives the velocity."] },
      { t: "ex", title: "Example 6", q: "From a position-time graph, the position is 40 m at 2 s and 80 m at 4 s. Find the velocity.", steps: ["v = ⟦80 − 40¦4 − 2⟧"], ans: "20 m s^{−1}" },
    ],
  },
];
