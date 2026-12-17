import { PHYSICS9_MCQS } from "./physics9";
import { ar } from "./atom9Util";
import { spreadOptions } from "./optionSpread";
import type { QuizQuestion } from "../types-custom";

// The Motion MCQ bank: the 100 questions from physics9 with 25 of the plainer ones replaced by assertion-reason
// questions. Each new question keeps the id of the one it replaces.

const A: [number, QuizQuestion][] = [
  [3, ar("The position of an object is stated with respect to a reference point.", "Position tells the distance and direction of the object from a chosen fixed point.", 0, "A position has meaning only when the reference point is named.")],
  [6, ar("A passenger sitting in a moving bus is at rest with respect to the bus.", "The position of the passenger with respect to the bus does not change with time.", 0, "Rest and motion depend on the reference point.")],
  [11, ar("The displacement of an athlete after one full round of a track is zero.", "The distance travelled by the athlete in that round is also zero.", 2, "The athlete is back at the start, but has run the whole length of the track.")],
  [12, ar("The magnitude of displacement can be greater than the distance travelled.", "Displacement is the net change in position.", 3, "The magnitude of displacement is never more than the distance travelled.")],
  [15, ar("Displacement is a vector quantity.", "It needs both magnitude and direction for a complete description.", 0, "That is what makes a quantity a vector.")],
  [16, ar("Distance travelled can never decrease as time passes.", "Distance is the total length of the path covered so far.", 0, "A path already covered cannot be undone.")],
  [22, ar("Average speed and magnitude of average velocity are always equal.", "Both are measured in metre per second.", 3, "They are equal only for motion in one direction, though the unit is the same.")],
  [26, ar("The average velocity of a body can be zero even when its average speed is not zero.", "Average velocity depends on displacement, which is zero when a body returns to its start.", 0, "The distance, and so the average speed, is not zero.")],
  [27, ar("A car with a constant speedometer reading may still be accelerating.", "A change in the direction of velocity is also an acceleration.", 0, "On a curve the direction changes all the time.")],
  [32, ar("A body moving with a large velocity must have a large acceleration.", "Acceleration is the rate of change of velocity.", 3, "A fast body with constant velocity has zero acceleration.")],
  [41, ar("The acceleration of a body slowing down is opposite to its velocity.", "The magnitude of its velocity is decreasing with time.", 0, "Braking gives an acceleration against the motion.")],
  [45, ar("A straight line parallel to the time axis on a position-time graph shows a body at rest.", "Time is always shown along the X-axis.", 1, "Both are true, but the line shows rest because the position does not change.")],
  [48, ar("The slope of a position-time graph gives the velocity.", "The slope is the change in position divided by the change in time.", 0, "That ratio is exactly the velocity.")],
  [50, ar("The area under a velocity-time graph gives the displacement.", "The unit of velocity multiplied by the unit of time is the metre.", 1, "The unit agrees, but the area gives displacement because each strip is velocity multiplied by a small time.")],
  [54, ar("The equation v = u + at can be used for any kind of motion.", "Acceleration is the change in velocity divided by the time interval.", 3, "The equation needs constant acceleration.")],
  [57, ar("A body starting from rest with constant acceleration covers distances proportional to the square of time.", "The velocity of such a body stays constant.", 2, "With u = 0, s = ½at²; the velocity keeps increasing.")],
  [62, ar("Uniform circular motion is an accelerated motion.", "The speed of the body keeps changing.", 2, "The speed is constant; the direction of velocity changes.")],
  [67, ar("The velocity of a body in circular motion is along the tangent to the circle.", "A marble released from a ring moves off along a straight line.", 1, "The reason is a true observation that shows the fact, but it does not explain why velocity is tangential.")],
  [72, ar("A speedometer shows nearly the magnitude of the velocity at an instant.", "It also shows the direction in which the vehicle is moving.", 2, "A speedometer gives no direction.")],
  [76, ar("Speed and velocity have the same SI unit.", "Speed and velocity are both scalar quantities.", 2, "Velocity is a vector.")],
  [77, ar("The reading of the odometer of a vehicle can never decrease during a journey.", "An odometer records the distance travelled.", 0, "Distance only adds up.")],
  [81, ar("A speed of 72 km h⁻¹ is the same as 20 m s⁻¹.", "1 km is 1000 m and 1 h is 60 s.", 2, "1 h is 3600 s, and 72 × ⟦5¦18⟧ = 20.")],
  [83, ar("Doubling the speed of a car doubles its stopping distance, if braking is the same.", "The stopping distance is found from v² = u² + 2as.", 3, "The distance depends on u², so it becomes four times.")],
  [89, ar("A ball rolling down a straight track covers a distance greater than the magnitude of its displacement.", "It moves in a straight line without turning back.", 3, "In one direction the two are equal.")],
  [92, ar("The acceleration of a freely falling body near the Earth is about 9.8 m s⁻².", "Its velocity increases by about 9.8 m s⁻¹ every second.", 0, "That steady rise in velocity is the acceleration.")],
];
const swap = new Map(A);
export const MOTION9_MCQS: QuizQuestion[] = spreadOptions(PHYSICS9_MCQS.map((q) => (swap.has(q.id) ? { ...swap.get(q.id)!, id: q.id } : q)));
