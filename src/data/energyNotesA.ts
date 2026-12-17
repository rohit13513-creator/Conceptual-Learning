import type { CTopic } from "./carbonNotesTypes";

// Class IX Physics, Work, Energy and Simple Machines (NCERT Exploration, Chapter 7). Topics 1 to 10: work, energy, power
// and the three simple machines. From the teacher's notes and the textbook.

export const ENERGY_A: CTopic[] = [
  {
    id: "we1", category: "Work", title: "Work", heading: "Force Times Displacement",
    sub: "The scientific meaning of work.",
    blocks: [
      { t: "ul", items: ["**Energy:** the capacity to do work.", "**Work done by a constant force:** the product of the force and the displacement of the object in the direction of the force."] },
      { t: "p", s: "Food gives us energy to walk, electricity rotates a fan and fuel moves a car." },
      { t: "eq", lines: ["W = F × s"] },
      { t: "ul", items: ["Lifting 3 bags through the same height needs 3 times the work of lifting one.", "Lifting one bag to 3 times the height also needs 3 times the work.", "So work grows in proportion to both the force and the distance.", "While describing work, state both the force doing it and the object on which it is done."] },
      { t: "ul", items: ["**Joule (J):** the SI unit of work. 1 J of work is done when a force of 1 N moves an object by 1 m in the direction of the force."] },
      { t: "p", s: "1 J = 1 N × 1 m = 1 kg m^{2} s^{−2}. Force and displacement have directions, but work has none: it is a number with a positive or negative sign." },
      { t: "dia", id: "energy_area" },
      { t: "key", title: "Area under the graph", s: "The area under a force-displacement graph gives the work done, even when the force is not constant." },
    ],
  },
  {
    id: "we2", category: "Work", title: "Zero, Positive and Negative Work", heading: "The Sign of Work",
    sub: "When work is nil, and when it is positive or negative.",
    blocks: [
      { t: "h", s: "Work is zero when" },
      { t: "table", head: ["Condition", "Example"], rows: [["No force acts (F = 0)", "A ball moving freely on a smooth floor"], ["There is no displacement (s = 0)", "Pushing a rigid wall"], ["The force is perpendicular to the displacement", "Carrying a box while walking on level ground"]] },
      { t: "p", s: "A person pushing a wall still feels tired because the muscles use internal energy. A weightlifter holding a barbell steady does no work on it." },
      { t: "dia", id: "energy_signs" },
      { t: "ul", items: ["**Positive work:** work done when the displacement is in the direction of the force.", "**Negative work:** work done when the displacement is opposite to the force."] },
      { t: "p", s: "**For example:** pushing a wheelchair forward or lifting a dumbbell is positive work. A goalkeeper stopping a ball, lowering a dumbbell slowly and friction on a sliding object do negative work." },
      { t: "p", s: "The ball and the goalkeeper exert equal and opposite forces: the ball does positive work on the goalkeeper and the goalkeeper does negative work on the ball." },
      { t: "ex", title: "Example 1", q: "A goalkeeper’s hand moves back 15 cm while stopping a ball with a force of 200 N. Find the work done on the ball.", steps: ["The displacement is opposite to the force: s = −0.15 m", "W = 200 × (−0.15)"], ans: "−30 J" },
    ],
  },
  {
    id: "we3", category: "Energy", title: "Energy and the Work-Energy Theorem", heading: "Work Changes Energy",
    sub: "Forms of energy and how one changes into another.",
    blocks: [
      { t: "key", title: "Work-energy theorem", s: "The work done on an object is equal to the change in its energy." },
      { t: "ul", items: ["It holds for systems and for forces that are not constant.", "Positive work increases the energy of an object; negative work decreases it.", "The SI unit of energy is the joule, the same as that of work."] },
      { t: "p", s: "**For example:** a fielder does work on a ball and the moving ball can knock down the wickets. Raising a flower pot gives it energy, so a falling pot can cause damage." },
      { t: "table", head: ["Form of energy", "Meaning"], rows: [["Mechanical", "Due to the motion or position of objects"], ["Thermal", "Makes things warm or hot"], ["Light", "Allows things to be seen"], ["Sound", "Energy of vibrations of air or other matter"], ["Electrical", "Related to the position or motion of charges"], ["Chemical", "Stored in fuels and food in chemical bonds"], ["Nuclear", "Stored in the nuclei of atoms"]] },
      { t: "ul", items: ["Energy changes form: electrical to light in a bulb, electrical to thermal in a heater, chemical to mechanical in muscles, mechanical to sound in a ringing bell.", "While cycling, muscular energy appears as kinetic energy, thermal energy from friction and some sound.", "Energy can also pass as heat, radiation, electric current, sound waves and nuclear reactions."] },
      { t: "note", title: "James Prescott Joule", s: "He studied how mechanical and thermal energy are related and can be changed into each other. The unit of energy is named after him." },
      { t: "p", s: "In a carrom shot the striker does positive work on a white coin, which does negative work on the striker; the white coin then does the same to the black coin." },
    ],
  },
  {
    id: "we4", category: "Kinetic energy", title: "Kinetic Energy", heading: "Energy of Motion",
    sub: "Derived from the work-energy theorem.",
    blocks: [
      { t: "ul", items: ["**Mechanical energy:** the sum of the kinetic energy and the potential energy of an object.", "**Kinetic energy:** the energy of an object because of its motion."] },
      { t: "h", s: "Derivation" },
      { t: "ol", items: ["From v^{2} = u^{2} + 2as, s = ⟦v^{2} − u^{2}¦2a⟧.", "W = F × s = ma × ⟦v^{2} − u^{2}¦2a⟧ = ½m(v^{2} − u^{2}).", "With u = 0, the energy gained is the kinetic energy."] },
      { t: "eq", lines: ["K = ½mv^{2}"] },
      { t: "ul", items: ["It has no direction and its unit is the joule.", "Positive work increases it, negative work decreases it, zero work keeps it constant.", "An object with constant velocity has the same kinetic energy everywhere.", "Doubling the velocity makes the kinetic energy four times."] },
      { t: "ex", title: "Example 2", q: "A 0.2 kg cricket ball is bowled at 154.8 km h^{−1}. Find its kinetic energy.", steps: ["v = 154.8 × ⟦5¦18⟧ = 43 m s^{−1}", "K = ½ × 0.2 × 43^{2}"], ans: "184.9 J" },
      { t: "ex", title: "Example 3", q: "A 15000 kg jet is stopped within 100 m on a ship’s deck by a wire with a backward force of 367500 N. Find its landing speed.", steps: ["−367500 × 100 = 0 − ½ × 15000 × v^{2}", "v^{2} = 4900"], ans: "70 m s^{−1}, which is 252 km h^{−1}." },
      { t: "ex", title: "Example 4", q: "Objects of mass m and 4m have equal kinetic energy. Find the ratio of their speeds.", steps: ["½m v_{A}^{2} = ½(4m) v_{B}^{2}", "v_{A}^{2} = 4 v_{B}^{2}"], ans: "v_{A} : v_{B} = 2 : 1" },
    ],
  },
  {
    id: "we5", category: "Potential energy", title: "Potential Energy", heading: "Stored Energy",
    sub: "Energy due to shape or position.",
    blocks: [
      { t: "ul", items: ["**Potential energy:** the energy stored in an object because of its deformation, or in a system of objects because of their positions.", "**Gravitational potential energy:** the energy of an object raised to a height h above the ground, equal to the work done in lifting it against gravity."] },
      { t: "eq", lines: ["U = mgh"] },
      { t: "h", s: "Examples of stored energy" },
      { t: "ul", items: ["A stretched slingshot band or a bent bow sends a stone or an arrow flying.", "A compressed or stretched spring pushes when released.", "Separated unlike poles of magnets rush together.", "Separated electric charges, and a raised ball with the Earth, store energy."] },
      { t: "ul", items: ["A ball dropped into sand from a greater height makes a deeper pit, so higher means more potential energy.", "U = mgh holds only near the Earth, as g decreases far away.", "It does not change when an object moves horizontally.", "It depends only on the height, not on the path taken.", "Work done against friction is not stored as potential energy."] },
      { t: "ex", title: "Example 5", q: "A 200 g ball is thrown 10 m high. Find its potential energy at the top (g = 10 m s^{−2}).", steps: ["U = 0.2 × 10 × 10"], ans: "20 J" },
    ],
  },
  {
    id: "we6", category: "Potential energy", title: "Conservation of Mechanical Energy", heading: "K + U Stays the Same",
    sub: "Free fall, the pendulum, a slide and a ramp.",
    blocks: [
      { t: "key", title: "Conservation of mechanical energy", s: "When an object moves only under the gravitational force, its mechanical energy K + U remains constant." },
      { t: "dia", id: "energy_fall" },
      { t: "table", head: ["Point of the fall", "Potential energy", "Kinetic energy", "Total"], rows: [["At the top", "mgh", "0", "mgh"], ["After time t", "mgh − ½mg^{2}t^{2}", "½mg^{2}t^{2}", "mgh"], ["Just before the ground", "0", "½mv^{2} = mgh", "mgh"]] },
      { t: "dia", id: "energy_pendulum" },
      { t: "p", s: "A pendulum has only potential energy at the ends and only kinetic energy at the lowest point. It rises almost to the same height, but friction at the support and air resistance stop it in the end. The total energy of a system with no external force stays constant." },
      { t: "ex", title: "Example 6", q: "Find the speed of a child at the bottom of a slide of height h.", steps: ["mgh = ½mv^{2}, ignoring friction", "The speed depends only on the height, not on the mass or shape of the slide"], ans: "v = √(2gh)" },
      { t: "ex", title: "Example 7", q: "A 10000 kg truck at 72 km h^{−1} enters an escape ramp rising 1 m for every 2 m. Sand exerts 50000 N against it. Find the least length of ramp needed.", steps: ["Initial K = ½ × 10000 × 20^{2} = 2000000 J", "After distance d, U = 10000 × 10 × ⟦d¦2⟧ = 50000 d", "−50000 d = 50000 d − 2000000"], ans: "d = 20 m" },
    ],
  },
  {
    id: "we7", category: "Power", title: "Power", heading: "How Fast Work Is Done",
    sub: "Definition, units and examples.",
    blocks: [
      { t: "ul", items: ["**Power:** the rate at which work is done."] },
      { t: "eq", lines: ["P = ⟦W¦t⟧"] },
      { t: "ul", items: ["The SI unit is the watt (W), and 1 W = 1 J s^{−1}.", "1 horsepower (hp) = 746 W; it compared early engines with horses.", "Running up stairs needs more power than walking up, though the work is the same.", "The unit is named after James Watt, who built an efficient steam engine."] },
      { t: "ex", title: "Example 8", q: "A weightlifter lifts 75 kg by 2 m in 5 s. Find the power (g = 10 m s^{−2}).", steps: ["W = 75 × 10 × 2 = 1500 J", "P = ⟦1500¦5⟧"], ans: "300 W" },
      { t: "ex", title: "Example 9", q: "A 1000 kg car reaches 72 km h^{−1} from rest in 10 s. Find the power of the engine.", steps: ["Work = gain in K = ½ × 1000 × 20^{2} = 200000 J", "P = ⟦200000¦10⟧"], ans: "20000 W" },
    ],
  },
  {
    id: "we8", category: "Simple machines", title: "Simple Machines and the Pulley", heading: "Making Work Easier",
    sub: "Mechanical advantage and the pulley.",
    blocks: [
      { t: "ul", items: ["**Simple machine:** a device that makes work easier by changing the size or direction of the force needed.", "**Effort:** the force applied to a machine.", "**Load:** the force that the machine overcomes.", "**Pulley:** a wheel with a groove that guides a rope."] },
      { t: "eq", lines: ["Mechanical advantage = ⟦load¦effort⟧"] },
      { t: "p", s: "A simple machine does not reduce the total work." },
      { t: "dia", id: "energy_pulley" },
      { t: "ul", items: ["A fixed pulley only changes the direction of the force; pulling down is easier than lifting up.", "For a fixed pulley, effort = load, so the mechanical advantage is 1.", "Movable pulleys and pulley systems have a mechanical advantage greater than 1. They are used in lifts and cranes."] },
    ],
  },
  {
    id: "we9", category: "Simple machines", title: "Inclined Plane", heading: "A Gentle Slope",
    sub: "Less force over a longer distance.",
    blocks: [
      { t: "ul", items: ["**Inclined plane:** a sloping surface that helps to move a heavy load to a higher or lower level with a smaller force."] },
      { t: "dia", id: "energy_ramp" },
      { t: "ol", items: ["Work by effort F along length L = gain in potential energy: F × L = mgh.", "So F = mg × ⟦h¦L⟧."] },
      { t: "eq", lines: ["Mechanical advantage = ⟦mg¦F⟧ = ⟦L¦h⟧"] },
      { t: "p", s: "Since L is greater than h, the effort is less than the load. A longer, gentler plane reduces the effort further, but the work stays the same." },
      { t: "ex", title: "Example 10", q: "A ramp rises 30 cm over a horizontal width of 40 cm. Find its mechanical advantage.", steps: ["Length = √(30^{2} + 40^{2}) = 50 cm", "Mechanical advantage = ⟦50¦30⟧"], ans: "about 1.67" },
      { t: "ul", items: ["Hill roads wind in gentle slopes, so vehicles need less force.", "An inclined ladder is easier to climb than a vertical one.", "Escape ramps filled with sand stop trucks whose brakes have failed."] },
    ],
  },
  {
    id: "we10", category: "Simple machines", title: "Lever", heading: "Turning About a Point",
    sub: "Parts, principle and the three types.",
    blocks: [
      { t: "ul", items: ["**Lever:** a rigid bar that can rotate about a fixed point.", "**Fulcrum:** the fixed point about which the lever rotates.", "**Load arm:** the distance of the load from the fulcrum.", "**Effort arm:** the distance of the effort from the fulcrum."] },
      { t: "key", title: "Principle of the lever", s: "Effort × effort arm = load × load arm." },
      { t: "p", s: "The end with the smaller force moves a larger distance: F_{1} d_{1} = F_{2} d_{2}. A lever reduces the force needed, but the total work stays the same. A beam balance balances when n_{1} L_{1} = n_{2} L_{2}." },
      { t: "dia", id: "energy_levers" },
      { t: "table", head: ["Type", "In the middle", "Examples"], rows: [["First class", "Fulcrum", "Seesaw, scissors, crowbar, pliers, balance"], ["Second class", "Load", "Lemon squeezer, wheelbarrow, bottle opener"], ["Third class", "Effort", "Tongs, tweezers, broom, hammer, oar"]] },
      { t: "ex", title: "Example 11", q: "A seesaw has seats 2 m and 1 m from the fulcrum on both sides. Where should children of 15 kg and 30 kg sit?", steps: ["15 × 2 = 30 × L", "L = 1 m"], ans: "The 15 kg child at 2 m and the 30 kg child at 1 m on the other side." },
      { t: "ul", items: ["A spoon opens a tight lid easily: a long effort arm gives a large force on the lid.", "Hard things are cut near the fulcrum of scissors: a short load arm gives a larger force.", "Machines do not create energy; many combine two or more simple machines."] },
    ],
  },
];
