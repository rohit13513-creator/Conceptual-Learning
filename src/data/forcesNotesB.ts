import type { CTopic } from "./carbonNotesTypes";

// Class IX Physics, How Forces Affect Motion. Topics 10 onwards: numericals, differences, facts, activities, competition
// corner and the mind map.

export const FORCES_B: CTopic[] = [
  {
    id: "fm10", category: "Numericals", title: "Numerical Problems 1", heading: "Forces and the Second Law",
    sub: "Net force, weight, friction and a velocity-time graph.",
    blocks: [
      { t: "ex", title: "Example 1", q: "A weightlifter holds a barbell steady. Name the forces on it. Are they balanced?", steps: ["Weight of the barbell acts downward", "The hands push upward", "The barbell is steady"], ans: "Yes, the two forces are balanced." },
      { t: "ex", title: "Example 2", q: "In arm wrestling the arms tilt to one side. Are the forces of the two players balanced?", steps: ["The arms are moving, towards the side pushed harder"], ans: "No. The player pushing in the direction of tilt applies the larger force." },
      { t: "ex", title: "Example 3", q: "A barbell has 10 kg on each side and the bar is 10 kg. What force keeps it steady? (g = 9.8 m s^{−2})", steps: ["Total mass = 30 kg", "Weight = mg = 30 × 9.8 = 294 N downward"], ans: "294 N upward." },
      { t: "ex", title: "Example 4", q: "A 25 kg block has a maximum friction of 50 N. Find its displacement in 2 s when pushed with (i) 50 N, (ii) 55 N.", steps: ["(i) The forces balance, so the block stays at rest", "(ii) Net force = 55 − 50 = 5 N, a = ⟦5¦25⟧ = 0.2 m s^{−2}", "s = ½ × 0.2 × 2^{2} = 0.4 m"], ans: "(i) 0 m, (ii) 0.4 m forward." },
      { t: "dia", id: "forces_car" },
      { t: "ex", title: "Example 5", q: "A 1500 kg car moves east as in the graph above. Find the force during 0 to 5 s, 5 to 10 s and 10 to 15 s.", steps: ["0 to 5 s: a = 2 m s^{−2}, F = 1500 × 2 = 3000 N", "5 to 10 s: constant velocity, so no net force", "10 to 15 s: a = −2 m s^{−2}"], ans: "3000 N east, zero, and 3000 N west." },
      { t: "ex", title: "Example 6", q: "A 100 g toy car moves with a constant velocity of 0.5 m s^{−1}. Find the net force.", steps: ["Constant velocity means a = 0"], ans: "Zero." },
      { t: "p", s: "On swings, for the same acceleration the heavier child needs a larger force, since F = ma." },
    ],
  },
  {
    id: "fm11", category: "Numericals", title: "Numerical Problems 2", heading: "The Third Law and Graphs",
    sub: "Recoil, a boat race and force-mass graphs.",
    blocks: [
      { t: "ex", title: "Example 7", q: "The Earth and a fruit pull each other with equal force. Why does only the fruit seem to move?", steps: ["a = ⟦F¦m⟧ and F is the same for both", "The mass of the Earth is enormous"], ans: "The acceleration of the Earth is far too small to notice." },
      { t: "ex", title: "Example 8", q: "A 0.1 kg bullet is fired from a 5 kg gun with a force of 2 N. Find the initial accelerations.", steps: ["The recoil force on the gun is also 2 N", "Gun: a = ⟦2¦5⟧ = 0.4 m s^{−2}", "Bullet: a = ⟦2¦0.1⟧ = 20 m s^{−2}"], ans: "Gun 0.4 m s^{−2}, bullet 20 m s^{−2}." },
      { t: "ex", title: "Example 9", q: "In a snake boat race 95 oarsmen row forward and 5 the opposite way, each with 200 N. Find the net force.", steps: ["Forward = 95 × 200 = 19000 N", "Backward = 5 × 200 = 1000 N"], ans: "18000 N forward." },
      { t: "ex", title: "Example 10", q: "A force gives 10 m s^{−2} to 1 kg, 5 m s^{−2} to 2 kg and 2 m s^{−2} to 5 kg. What does the force-mass graph look like?", steps: ["F = 1 × 10 = 2 × 5 = 5 × 2 = 10 N"], ans: "A horizontal line at 10 N." },
      { t: "dia", id: "forces_mass" },
      { t: "ex", title: "Example 11", q: "The velocity of a 10 kg object rises uniformly from 10 m s^{−1} to 30 m s^{−1} in 8 s. Find the force.", steps: ["a = ⟦30 − 10¦8⟧ = 2.5 m s^{−2}", "F = 10 × 2.5"], ans: "25 N" },
    ],
  },
  {
    id: "fm12", category: "Numericals", title: "Numerical Problems 3", heading: "Stopping and Combining",
    sub: "Bullet in wood, a kick and two masses together.",
    blocks: [
      { t: "ex", title: "Example 12", q: "A 50 g bullet at 100 m s^{−1} stops after going 50 cm into wood. Find the stopping force.", steps: ["0 = 100^{2} + 2a × 0.5, so a = −10000 m s^{−2}", "F = 0.05 × 10000 = 500 N"], ans: "500 N, opposite to the motion." },
      { t: "ex", title: "Example 13", q: "A footballer kicks a 0.4 kg ball to 108 km h^{−1} with a force of 800 N. Find the contact time.", steps: ["v = 30 m s^{−1}", "a = ⟦800¦0.4⟧ = 2000 m s^{−2}", "t = ⟦30¦2000⟧"], ans: "0.015 s" },
      { t: "ex", title: "Example 14", q: "A 2 kg object at 10 m s^{−1} meets friction of 7 N and another opposing force of 3 N. How far does it go before stopping?", steps: ["Net opposing force = 10 N, a = −5 m s^{−2}", "0 = 10^{2} − 2 × 5 × s"], ans: "10 m" },
      { t: "ex", title: "Example 15", q: "A force F gives acceleration a_{1} to mass m_{1} and a_{2} to mass m_{2}. What acceleration does it give to both together?", steps: ["m_{1} = ⟦F¦a_{1}⟧ and m_{2} = ⟦F¦a_{2}⟧", "a = ⟦F¦m_{1} + m_{2}⟧"], ans: "a = ⟦a_{1} a_{2}¦a_{1} + a_{2}⟧" },
    ],
  },
  {
    id: "fm13", category: "Differences", title: "Important Differences", heading: "Side by Side",
    sub: "The comparisons most often asked.",
    blocks: [
      { t: "table", head: ["Balanced forces", "Unbalanced forces"], rows: [["Net force is zero", "Net force is not zero"], ["No change in the state of rest or uniform motion", "Produce acceleration"], ["Rope does not move in an even tug of war", "Rope moves towards the stronger team"]] },
      { t: "table", head: ["Mass", "Weight"], rows: [["Quantity of matter in an object", "Gravitational force on the object"], ["SI unit: kilogram (kg)", "SI unit: newton (N)"], ["Measured with a weighing scale", "Measured with a spring balance"]] },
      { t: "table", head: ["Balanced pair of forces", "Action and reaction pair"], rows: [["Both act on the same object", "Act on two different objects"], ["Cancel each other", "Never cancel each other"], ["Weight and buoyant force on a floating ball", "Foot on ground and ground on foot"]] },
      { t: "table", head: ["Internal forces", "External forces"], rows: [["Act between parts of a system", "Act on the system from outside"], ["Do not change the motion of the whole system", "Decide the acceleration of the system"], ["Tension in the connecting string", "Pull F, weight, normal force"]] },
    ],
  },
  {
    id: "fm14", category: "Important facts", title: "Important Facts", heading: "Points That Get Asked",
    sub: "Facts drawn from the textbook questions.",
    blocks: [
      { t: "ul", items: ["A table moved at constant velocity by a horizontal force F has friction equal to F, acting opposite to the motion.", "On a frictionless surface a ball with no net force keeps the same velocity.", "A net force along the motion increases the speed; a net force against it decreases the speed.", "A block with 5 N and 4 N acting in opposite directions has a net force of 1 N.", "An object accelerates in the direction of the net force.", "A net force acts when the position-time graph is a curve. A straight line, sloping or flat, means zero net force.", "When a sailor jumps from a small boat to the shore, the boat moves backwards.", "In a collision of a loaded cart with an empty cart, both exert equal forces on each other.", "A compass needle moves near a bar magnet but the magnet does not: the needle is light and freely pivoted, while the heavy magnet rests with friction.", "An object moving with constant velocity has no net force on it."] },
    ],
  },
  {
    id: "fm15", category: "Activities", title: "Activities", heading: "Try and See",
    sub: "Three activities with what is seen and why.",
    blocks: [
      { t: "act", title: "Activity 1: coins on different surfaces", steps: ["Tape four ₹10 coins together.", "Launch them with a rubber band stretched to the same mark each time.", "Measure the distance on wood, a laminated top and polished marble."], see: ["The distance is shortest on wood and longest on marble."], why: ["With less friction the velocity falls more slowly, so the coins go farther."] },
      { t: "act", title: "Activity 2: measuring friction", steps: ["Pull a wooden block with a horizontal spring balance, increasing the force slowly.", "Note the reading when the block just starts to move.", "Repeat on each surface."], see: ["The reading is smallest where the coins went farthest."], why: ["The reading measures friction, which depends on the surfaces."] },
      { t: "act", title: "Activity 3: equal and opposite forces", steps: ["Hook two spring balances together and fix the free end of one.", "Pull the other with different forces and read both."], see: ["Both balances always show the same reading."], why: ["The forces the two balances exert on each other are equal and opposite."] },
    ],
  },
  {
    id: "fm16", category: "Competition", title: "Competition Corner", heading: "A Step Beyond",
    sub: "Momentum, impulse, recoil and connected bodies.",
    blocks: [
      { t: "eq", lines: ["p = mv", "F = ⟦change in momentum¦time⟧", "Impulse = F × t = change in momentum", "Recoil: m_{1}v_{1} = m_{2}v_{2}", "Connected bodies: a = ⟦F¦m_{1} + m_{2}⟧, tension on the rear body T = m_{2}a"] },
      { t: "ex", title: "Example 16", q: "A force of 30 N pulls a 4 kg box (front) tied to a 2 kg box (rear) on a frictionless surface. Find the tension.", steps: ["a = ⟦30¦4 + 2⟧ = 5 m s^{−2}", "T = 2 × 5"], ans: "10 N" },
      { t: "ex", title: "Example 17", q: "A 20 g bullet leaves a 4 kg gun at 400 m s^{−1}. Find the recoil velocity.", steps: ["0.02 × 400 = 4 × v"], ans: "2 m s^{−1} backward." },
      { t: "ex", title: "Example 18", q: "A 0.15 kg ball at 20 m s^{−1} is stopped in 0.1 s. Find the average force.", steps: ["Change in momentum = 0.15 × 20 = 3 kg m s^{−1}", "F = ⟦3¦0.1⟧"], ans: "30 N" },
      { t: "ex", title: "Example 19", q: "A 1000 kg car at 20 m s^{−1} is stopped by a force of 5000 N. Find the stopping distance.", steps: ["a = −5 m s^{−2}", "s = ⟦20^{2}¦2 × 5⟧"], ans: "40 m" },
    ],
  },
  {
    id: "fm17", category: "Revision", title: "Mind Map and Quick Check", heading: "The Chapter at a Glance",
    sub: "One picture of the whole chapter, then a few quick questions.",
    blocks: [
      { t: "mindmap" },
      { t: "qa", title: "Check yourself", items: [["What is the net force on a body moving with constant velocity?", "Zero."], ["Why does a fielder pull the hands back while catching?", "To increase the stopping time and reduce the force."], ["Why do action and reaction not cancel?", "They act on two different objects."], ["What is the SI unit of force?", "The newton."]] },
    ],
  },
];
