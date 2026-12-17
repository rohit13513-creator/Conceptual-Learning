import type { CTopic } from "./carbonNotesTypes";

// Class IX Physics, How Forces Affect Motion (NCERT Exploration, Chapter 6). Topics 1 to 9: force, balanced and unbalanced
// forces, friction, the three laws of motion and systems of objects. From the teacher's notes and the textbook.

export const FORCES_A: CTopic[] = [
  {
    id: "fm1", category: "Basics", title: "Force", heading: "A Push or a Pull",
    sub: "What a force can do and how it is measured.",
    blocks: [
      { t: "ul", items: ["**Force:** a push or a pull that can make an object move from rest, change its speed or direction of motion, or change its shape."] },
      { t: "table", head: ["Effect of a force", "Example"], rows: [["Sets an object moving", "Kicking a ball at rest"], ["Changes the direction of motion", "A cricket bat hitting a moving ball"], ["Changes the shape", "Squeezing a lemon"]] },
      { t: "h", s: "Force has direction" },
      { t: "p", s: "Force is a vector, so its direction is always stated." },
      { t: "table", head: ["Force", "Direction"], rows: [["Friction", "Opposite to the motion"], ["Magnetic", "Like poles repel, unlike poles attract"], ["Electrostatic", "Like charges repel, unlike charges attract"], ["Gravitational", "The Earth pulls objects towards itself"], ["Buoyant", "A liquid pushes an object in it upwards"]] },
      { t: "ul", items: ["The SI unit of force is the **newton** (symbol N). The magnitude of a force tells how strong it is.", "If the magnitude, the direction or both change, the effect of the force also changes."] },
      { t: "ul", items: ["**Spring balance:** a device that measures the magnitude of a force."] },
      { t: "note", title: "How small can a force be?", s: "A light touch is a few millinewtons (10^{−3} N). Scientists can measure forces down to yoctonewtons (10^{−24} N)." },
    ],
  },
  {
    id: "fm2", category: "Balanced forces", title: "Balanced and Unbalanced Forces", heading: "Net Force",
    sub: "When forces cancel and when they do not.",
    blocks: [
      { t: "ul", items: ["**Net force:** the single force equal to the combined effect of all the forces on an object.", "**Balanced forces:** forces on an object whose net force is zero.", "**Unbalanced forces:** forces whose net force is not zero."] },
      { t: "p", s: "**For example:** equal pulls in a tug of war are balanced, and so are the weight and the buoyant force on a floating ball." },
      { t: "dia", id: "forces_net" },
      { t: "ul", items: ["Forces in the same direction: add the magnitudes; the net force is in that direction.", "Forces in opposite directions: subtract the magnitudes; the net force is along the larger force.", "Many forces may act, but the motion depends only on the net force.", "Equal and opposite forces at two ends of an object, as on a handlebar or a tap, can make it turn."] },
    ],
  },
  {
    id: "fm3", category: "Friction", title: "Force of Friction", heading: "The Force That Opposes Motion",
    sub: "Friction, normal force and a thought experiment.",
    blocks: [
      { t: "ul", items: ["**Force of friction:** the force between two surfaces in contact that opposes motion.", "**Normal force:** the force by a surface on an object placed on it, acting perpendicular to the surface."] },
      { t: "dia", id: "forces_box" },
      { t: "ul", items: ["A box starts moving only when the applied force is larger than friction.", "A moving object slows down and stops when the push is removed, because friction acts against the motion.", "To keep an object moving on a rough surface, a force must be applied all the time to balance friction.", "Friction depends on the surfaces in contact: it is more on a wooden table than on a laminated top, and least on polished marble.", "The smaller the friction, the more slowly an object slows down and the farther it goes.", "On a horizontal floor the normal force balances the weight."] },
      { t: "h", s: "Thought experiment" },
      { t: "ul", items: ["**Thought experiment:** an experiment done in the mind, when the conditions are hard to create."] },
      { t: "p", s: "With zero friction, a moving object would never slow down. For ages it was thought that a force is needed to keep a body moving. In the 17th century **Galileo Galilei** argued that an object on a horizontal plane with all obstacles removed would move for ever." },
    ],
  },
  {
    id: "fm4", category: "First law", title: "Newton’s First Law", heading: "Rest Stays Rest, Motion Stays Motion",
    sub: "The first law and inertia.",
    blocks: [
      { t: "key", title: "Newton’s first law of motion", s: "An object at rest remains at rest, and an object in motion continues to move with a constant velocity, unless a net force acts upon it." },
      { t: "ul", items: ["**Inertia:** the tendency of an object to resist a change in its state of rest or uniform motion."] },
      { t: "p", s: "Isaac Newton used this word and presented his three laws of motion in 1687." },
      { t: "h", s: "What the law tells us" },
      { t: "ul", items: ["If the net force is zero, the acceleration is zero.", "Constant velocity means no change in magnitude or direction: straight line motion at a steady speed.", "No force is needed to keep an object moving at constant velocity. A force is needed to start, stop or change its velocity."] },
      { t: "dia", id: "forces_nonet" },
      { t: "table", head: ["With no net force, an object", "Possible?"], rows: [["Remains at rest, if it was at rest", "Yes"], ["Keeps moving with constant velocity, if it was moving", "Yes"], ["Moves with constant acceleration", "No"]] },
      { t: "ex", title: "Example", q: "A person pushes a moving box with a force equal to friction. Will the box stop?", steps: ["The two forces are equal and opposite, so the net force is zero"], ans: "No. It keeps moving with constant velocity." },
    ],
  },
  {
    id: "fm5", category: "Second law", title: "Newton’s Second Law", heading: "F = ma",
    sub: "Force, mass and acceleration.",
    blocks: [
      { t: "key", title: "Newton’s second law of motion", s: "When a net force acts on an object, the object accelerates in the direction of the net force. The acceleration is proportional to the net force and inversely proportional to the mass." },
      { t: "eq", lines: ["a = ⟦F¦m⟧", "F = ma"] },
      { t: "ul", items: ["**One newton:** the force that produces an acceleration of 1 m s^{−2} in an object of mass 1 kg."] },
      { t: "p", s: "1 N = 1 kg m s^{−2}. Holding a 100 g mass on your palm needs about 1 N." },
      { t: "h", s: "Testing the law with a cart pulled by a falling cup" },
      { t: "dia", id: "forces_cart" },
      { t: "table", head: ["Change made", "What happens to acceleration"], rows: [["Same cart, double the pulling force", "Increases, nearly doubles"], ["Same force, double the mass of the cart", "Decreases, nearly halves"]] },
      { t: "p", s: "The cart starts from rest and covers the same distance each time, so s = ½a_{1}T_{1}^{2} = ½a_{2}T_{2}^{2}. Friction and measuring errors make the results a little different from the ideal." },
      { t: "eq", lines: ["⟦a_{1}¦a_{2}⟧ = ⟦T_{2}^{2}¦T_{1}^{2}⟧"] },
    ],
  },
  {
    id: "fm6", category: "Second law", title: "Weight, Momentum and Daily Life", heading: "The Second Law Around Us",
    sub: "Why more stopping time means less force.",
    blocks: [
      { t: "ul", items: ["**Weight:** the gravitational force on an object, W = mg.", "**Momentum:** the product of mass and velocity, in the direction of the velocity."] },
      { t: "p", s: "Near the Earth g is about 9.8 m s^{−2} (about 10 m s^{−2} for quick estimates) and does not depend on the mass of the object. In its complete form the second law says that the rate of change of momentum is proportional to the net force." },
      { t: "table", head: ["Situation", "What happens to stopping time and force"], rows: [["A fielder pulls the hands back while catching", "Time increases, force decreases"], ["Airbags and seat belts in a collision", "Head and chest stop over a longer time, with a smaller force"], ["Glass packed in bubble wrap or hay", "A jerk acts over a longer time, with less force"], ["Landing mats and sand beds in high jump", "Stopping time increases, force on the athlete decreases"], ["A coconut brought down fast on a hard surface", "Time is very short, force is very large, the shell cracks"]] },
    ],
  },
  {
    id: "fm7", category: "Third law", title: "Newton’s Third Law", heading: "Forces Come in Pairs",
    sub: "Action and reaction.",
    blocks: [
      { t: "key", title: "Newton’s third law of motion", s: "Whenever one object exerts a force on a second object, the second object at the same time exerts an equal and opposite force on the first object." },
      { t: "dia", id: "forces_pairs" },
      { t: "ul", items: ["Forces always occur in pairs.", "The two forces act on two different objects, so they never balance each other.", "Two equal and opposite forces on the same object do balance each other.", "The law holds for all forces, contact and non-contact.", "Equal forces need not give equal accelerations, because the masses may differ.", "Two spring balances hooked together and pulled always show the same reading."] },
    ],
  },
  {
    id: "fm8", category: "Third law", title: "The Third Law in Action", heading: "From Walking to Rockets",
    sub: "Everyday and space examples.",
    blocks: [
      { t: "table", head: ["Situation", "Action", "Reaction"], rows: [["Chair with wheels", "You push a heavy table away", "The table pushes you and the chair backwards"], ["Walking", "Feet push the ground backwards", "Friction from the ground pushes you forward"], ["Climbing a coconut tree", "Legs push the trunk down", "Friction pushes the climber up"], ["Canoe", "Paddle pushes water back", "Water pushes paddle and canoe forward"], ["Balloon or rocket", "Gas is pushed out one way", "Gas pushes the balloon or rocket the other way"], ["Fire hose", "Water rushes forward", "The pipe is pushed backwards"]] },
      { t: "ul", items: ["Grooved soles and tyre treads increase friction, so walking and driving are safer. Wet polished floors, ice and snow are slippery.", "Smooth tree trunks are harder to climb."] },
      { t: "note", title: "In space", s: "The **Vikram** lander of Chandrayaan-3 fired its engines in the direction of its motion, so the exhaust pushed it backwards and slowed it for a soft landing near the south pole of the Moon. A spacecraft changes velocity by throwing gas out in the direction opposite to the change wanted." },
    ],
  },
  {
    id: "fm9", category: "Systems", title: "Forces on a System of Objects", heading: "Treating Many as One",
    sub: "Internal and external forces.",
    blocks: [
      { t: "ul", items: ["**System:** two or more connected objects treated together as a single object.", "**Tension:** the force applied through a string.", "**Internal forces:** forces between the parts of a system.", "**External forces:** forces acting on the system from outside."] },
      { t: "dia", id: "forces_system" },
      { t: "ul", items: ["Tension acts on the two boxes in opposite directions and need not be counted for the whole system.", "Only external forces decide the acceleration of the system.", "The weight of the system is balanced by the normal force from the ground."] },
      { t: "eq", lines: ["a = ⟦F¦m_{1} + m_{2}⟧"] },
      { t: "note", title: "Limits of Newton’s laws", s: "They work from everyday objects to planets and stars, and need change only very close to very massive objects, at speeds near that of light, and at the scale of atoms." },
      { t: "p", s: "Friction can be reduced with lubricants, coatings, surface texturing, streamlined shapes and magnetic levitation." },
    ],
  },
];
