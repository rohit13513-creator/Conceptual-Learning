import { ENERGY9_SELF_ASSESSMENT as OLD } from "./energy9_practice";
import { mc } from "./atom9Util";
import { spreadOptions } from "./optionSpread";
import type { QuizQuestion } from "../types-custom";

// The Work and Energy self assessment: the earlier 80 questions and 20 more. 90 multiple-choice and 10 assertion-reason.

const MORE: QuizQuestion[] = [
  mc("A force of 25 N moves a box 4 m along the force. The work done is:", "100 J", ["29 J", "6.25 J", "21 J"], "W = F × s = 25 × 4."),
  mc("A man holds a 10 kg bag still for one minute. The work done on the bag is:", "zero", ["600 J", "100 J", "6000 J"], "There is no displacement."),
  mc("The kinetic energy of a 4 kg object moving at 5 m s⁻¹ is:", "50 J", ["20 J", "100 J", "10 J"], "K = ½ × 4 × 5² = 50."),
  mc("A 3 kg object is raised by 4 m (g = 10 m s⁻²). The gain in potential energy is:", "120 J", ["12 J", "70 J", "17 J"], "U = mgh = 3 × 10 × 4."),
  mc("A motor does 3000 J of work in 15 s. Its power is:", "200 W", ["45000 W", "20 W", "3015 W"], "P = ⟦3000¦15⟧ = 200."),
  mc("The speed of a body is trebled. Its kinetic energy becomes:", "nine times", ["three times", "six times", "one third"], "K goes with the square of speed."),
  mc("A stone is dropped from 20 m (g = 10 m s⁻²). Its speed just before reaching the ground is:", "20 m s⁻¹", ["10 m s⁻¹", "200 m s⁻¹", "40 m s⁻¹"], "v = √(2 × 10 × 20) = 20."),
  mc("A body falling freely is half way down. Its energy is:", "half potential and half kinetic", ["all potential", "all kinetic", "zero"], "K + U is constant and U has halved."),
  mc("A load of 300 N is lifted with an effort of 100 N. The mechanical advantage is:", "3", ["⟦1¦3⟧", "200", "400"], "⟦300¦100⟧ = 3."),
  mc("A ramp of length 5 m raises a load by 1 m. Its ideal mechanical advantage is:", "5", ["⟦1¦5⟧", "4", "6"], "⟦L¦h⟧ = ⟦5¦1⟧ = 5."),
  mc("A lever has an effort arm of 1.2 m and a load arm of 0.3 m. Its mechanical advantage is:", "4", ["0.25", "1.5", "0.9"], "⟦1.2¦0.3⟧ = 4."),
  mc("A wheelbarrow is a lever in which:", "the load is between the fulcrum and the effort", ["the fulcrum is between the load and the effort", "the effort is between the fulcrum and the load", "there is no fulcrum"], "It is a second class lever."),
  mc("The work done by friction on a sliding block is:", "negative", ["positive", "zero", "double the kinetic energy"], "Friction acts against the displacement."),
  mc("1 kWh is equal to:", "3.6 × 10⁶ J", ["1000 J", "3600 J", "3.6 × 10³ J"], "1000 W for 3600 s."),
  mc("A 40 kg boy climbs stairs 3 m high in 6 s (g = 10 m s⁻²). His power is:", "200 W", ["1200 W", "72 W", "20 W"], "⟦40 × 10 × 3¦6⟧ = 200."),
  mc("The energy stored in a compressed spring is:", "potential energy", ["kinetic energy", "nuclear energy", "light energy"], "It is due to the change in shape."),
  mc("An electric bulb changes electrical energy mainly into:", "light and heat", ["chemical energy", "nuclear energy", "sound only"], "A bulb glows and warms."),
  mc("A crane lifts 500 N through 6 m. The work done on the load is:", "3000 J", ["506 J", "83 J", "494 J"], "W = 500 × 6."),
  mc("For the same work, a machine that takes less time has:", "more power", ["less power", "the same power", "more energy"], "Power is work divided by time."),
  mc("A fixed pulley is used because it:", "changes the direction of the effort", ["reduces the work", "doubles the load", "creates energy"], "Pulling downwards is easier."),
];
// reworded so that no self assessment question repeats one from the bank
const REWORD: Record<string, string> = {
  "Energy is best described as:": "Which statement best describes energy?",
  "Negative work is done on a moving object. Its kinetic energy will:": "When a moving object has negative work done on it, its kinetic energy will:",
  "The mechanical energy of an object is:": "Which of these gives the mechanical energy of an object?",
  "A lever is balanced when:": "What is the condition for a lever to balance?",
  "A force of 20 N moves a box by 5 m in the direction of the force. The work done is:": "A box is moved 5 m by a 20 N force acting along its path. How much work is done?",
  "The kinetic energy of a 2 kg ball moving at 10 m s⁻¹ is:": "What kinetic energy does a 2 kg ball have at a speed of 10 m s⁻¹?",
};
export const ENERGY9_SELF_ASSESSMENT: QuizQuestion[] = spreadOptions([...OLD.map((q) => ({ ...q, question: REWORD[q.question] ?? q.question })), ...MORE.map((q, i) => ({ ...q, id: OLD.length + i + 1 }))]);
