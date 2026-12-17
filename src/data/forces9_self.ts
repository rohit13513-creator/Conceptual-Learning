import { FORCES9_SELF_ASSESSMENT as OLD } from "./forces9_practice";
import { mc } from "./atom9Util";
import { spreadOptions } from "./optionSpread";
import type { QuizQuestion } from "../types-custom";

// The Forces self assessment: the earlier 80 questions, with two of the assertion-reason ones changed to plain ones,
// and 20 more. 90 multiple-choice and 10 assertion-reason in all.

const SWAP: QuizQuestion[] = [
  mc("A 3 kg object has an acceleration of 4 m s⁻². The net force on it is:", "12 N", ["7 N", "0.75 N", "1.33 N"], "F = ma = 3 × 4 = 12."),
  mc("A net force of 20 N acts on a 5 kg object. Its acceleration is:", "4 m s⁻²", ["100 m s⁻²", "0.25 m s⁻²", "15 m s⁻²"], "a = ⟦20¦5⟧ = 4."),
];
const MORE: QuizQuestion[] = [
  mc("Forces of 8 N and 3 N act on a block in opposite directions. The net force is:", "5 N along the 8 N force", ["11 N along the 8 N force", "5 N along the 3 N force", "zero"], "Opposite forces are subtracted."),
  mc("Forces of 7 N and 5 N act on a block in the same direction. The net force is:", "12 N", ["2 N", "35 N", "zero"], "Forces in the same direction are added."),
  mc("The weight of a 6 kg object near the Earth (g = 10 m s⁻²) is:", "60 N", ["6 N", "16 N", "0.6 N"], "W = mg = 6 × 10."),
  mc("A 1000 kg car gains speed from 0 to 20 m s⁻¹ in 10 s. The net force on it is:", "2000 N", ["200 N", "20000 N", "500 N"], "a = 2 m s⁻², so F = 1000 × 2."),
  mc("The momentum of a 0.2 kg ball moving at 15 m s⁻¹ is:", "3 kg m s⁻¹", ["75 kg m s⁻¹", "15.2 kg m s⁻¹", "0.013 kg m s⁻¹"], "p = mv = 0.2 × 15."),
  mc("A force of 40 N pulls two tied boxes of 6 kg and 4 kg on a frictionless floor. Their acceleration is:", "4 m s⁻²", ["10 m s⁻²", "6.67 m s⁻²", "400 m s⁻²"], "a = ⟦40¦10⟧ = 4."),
  mc("In a pair of boxes joined by a string and pulled by an outside force, the tension is:", "an internal force of the system", ["an external force of the system", "the weight of the system", "the friction of the floor"], "It acts between the parts of the system."),
  mc("A 0.1 kg object needs an acceleration of 50 m s⁻². The force required is:", "5 N", ["500 N", "50.1 N", "0.002 N"], "F = 0.1 × 50."),
  mc("The same force acts on 2 kg and on 8 kg. The ratio of their accelerations is:", "4 : 1", ["1 : 4", "1 : 1", "2 : 8"], "Acceleration is inversely proportional to mass."),
  mc("A book rests on a table. The reaction to the force of the book on the table is:", "the force of the table on the book", ["the weight of the book", "the force of the Earth on the table", "the friction on the book"], "The pair acts on two objects in contact."),
  mc("A boat moves backwards when a person jumps from it to the shore because:", "the person pushes the boat backwards", ["the water pulls the boat", "the boat has no inertia", "the shore pushes the boat"], "The third law pair acts on the person and the boat."),
  mc("A balloon released with its neck open flies because:", "the escaping air pushes it the other way", ["the air outside pulls it", "it has no weight", "friction drives it"], "The air and the balloon push each other."),
  mc("A moving box is pushed with a force equal to the friction on it. The box will:", "move with constant velocity", ["stop at once", "speed up", "reverse"], "The net force is zero."),
  mc("A net force opposite to the motion of a ball will:", "decrease its speed", ["increase its speed", "leave its speed unchanged", "increase its mass"], "The acceleration is against the velocity."),
  mc("A stopping force acts for a longer time on a catch. For the same change in momentum the force is:", "smaller", ["larger", "the same", "zero"], "Force is change in momentum divided by time."),
  mc("A 10 g bullet leaves a 2 kg gun at 200 m s⁻¹. The recoil speed of the gun is:", "1 m s⁻¹", ["10 m s⁻¹", "2 m s⁻¹", "0.1 m s⁻¹"], "0.01 × 200 = 2 × v, so v = 1."),
  mc("A 5 kg box is pushed with 30 N against a friction of 10 N. Its acceleration is:", "4 m s⁻²", ["6 m s⁻²", "8 m s⁻²", "2 m s⁻²"], "a = ⟦30 − 10¦5⟧ = 4."),
  mc("Which of these reduces friction?", "a lubricant", ["a rough coating", "grooves on tyres", "treads on soles"], "A lubricant makes surfaces slide more easily."),
  mc("The force measured by a spring balance holding a bag is the bag’s:", "weight", ["mass", "density", "volume"], "Weight is the pull of the Earth on it."),
  mc("A velocity-time graph of an object is a horizontal line above the time axis. The net force on it is:", "zero", ["constant and forward", "constant and backward", "increasing"], "Constant velocity means no acceleration."),
];
const CHANGED = [78, 80];
// reworded so that no self assessment question repeats one from the bank
const REWORD: Record<string, string> = { "The weight of an object is:": "Which of these describes the weight of an object?", "A rocket lifts off from the ground because:": "Why is a rocket able to lift off the ground?" };
export const FORCES9_SELF_ASSESSMENT: QuizQuestion[] = spreadOptions([
  ...OLD.map((q) => (CHANGED.includes(q.id) ? { ...SWAP[CHANGED.indexOf(q.id)], id: q.id } : { ...q, question: REWORD[q.question] ?? q.question })),
  ...MORE.map((q, i) => ({ ...q, id: OLD.length + i + 1 })),
]);
