import type { CTopic } from "./carbonNotesTypes";

// Class IX Physics, Work, Energy and Simple Machines. Topics 11 onwards: numericals, differences, facts, activities,
// competition corner and the mind map.

export const ENERGY_B: CTopic[] = [
  {
    id: "we11", category: "Numericals", title: "Numerical Problems 1", heading: "Energy and Power",
    sub: "Lifts, cranes, fuel and air resistance.",
    blocks: [
      { t: "ex", title: "Example 12", q: "A 50 kg student is taken up 72.5 m by a lift and later climbs the stairs to the same top. Find the gain in potential energy (g = 10 m s^{−2}).", steps: ["By lift: mgh = 50 × 10 × 72.5 = 36250 J", "By stairs the height is the same"], ans: "36250 J both times." },
      { t: "ex", title: "Example 13", q: "A crane lifts a mass to the 10th floor, then lifts the same mass from the ground to the 20th floor in double the time. Compare energy and power.", steps: ["The height doubles, so the energy doubles", "P = ⟦2E¦2t⟧ = ⟦E¦t⟧"], ans: "Twice the energy, the same power." },
      { t: "ex", title: "Example 14", q: "A 60 kg man on a 100 kg scooter reaches speed v. Next day his 40 kg son joins him. Find the ratio of fuel used.", steps: ["Fuel used is taken as proportional to the kinetic energy", "Ratio = 160 : 200"], ans: "4 : 5" },
      { t: "ex", title: "Example 15", q: "A 2 kg ball thrown up at 20 m s^{−1} reaches 19.4 m. Find the work done by air resistance (g = 10 m s^{−2}).", steps: ["Initial K = ½ × 2 × 20^{2} = 400 J", "U at the top = 2 × 10 × 19.4 = 388 J", "Work by air = 388 − 400"], ans: "−12 J" },
    ],
  },
  {
    id: "we12", category: "Numericals", title: "Numerical Problems 2", heading: "Reading Graphs",
    sub: "Work from the area and speed from energy.",
    blocks: [
      { t: "dia", id: "energy_push" },
      { t: "ex", title: "Example 16", q: "A 10 kg block with 180 J of kinetic energy at 0 m is pushed along its motion by the force in the graph above. Find its speed at 0 m and at 4 m.", steps: ["At 0 m: 180 = ½ × 10 × v^{2}, so v = 6 m s^{−1}", "Work = area = 25 + 100 + 25 = 150 J", "K at 4 m = 180 + 150 = 330 J", "v^{2} = 66"], ans: "6 m s^{−1} and about 8.1 m s^{−1}. The force always acts along the motion, so there is no negative acceleration." },
      { t: "ex", title: "Example 17", q: "A ball thrown up rises 8 m on the Earth. How high will it go on the Moon, where g is one sixth?", steps: ["The same speed gives h proportional to ⟦1¦g⟧", "h = 6 × 8"], ans: "48 m" },
      { t: "ex", title: "Example 18", q: "A 1000 kg car moving at 35 m s^{−1} goes on for 1 s of the driver’s reaction time and is then braked to rest. Analyse its energy.", steps: ["K = ½ × 1000 × 35^{2} = 612500 J", "It stays the same during the reaction time", "Work by the brakes = −612500 J"], ans: "The kinetic energy turns mainly into heat, and some sound." },
    ],
  },
  {
    id: "we13", category: "Numericals", title: "Numerical Problems 3", heading: "Tracks and Falls",
    sub: "A ball on a track and a falling coconut.",
    blocks: [
      { t: "dia", id: "energy_track" },
      { t: "ex", title: "Example 19", q: "A 0.5 kg ball starts from rest at O with 30 J of potential energy on a frictionless track. Find its speed where the potential energy is 20 J (P), 30 J (Q) and 40 J (R).", steps: ["Total energy = 30 J", "At P: K = 10 J, so v^{2} = 40 and v is about 6.3 m s^{−1}", "At Q: K = 0, so v = 0 and it turns back", "R needs 40 J, more than it has"], ans: "About 6.3 m s^{−1}, zero, and it never reaches R." },
      { t: "ex", title: "Example 20", q: "A 1.5 kg coconut falls 10 m into wet sand that resists with 3000 N. Find the speed at impact and the depth of the pit (g = 10 m s^{−2}).", steps: ["v = √(2 × 10 × 10) = about 14.1 m s^{−1}", "Energy = mgh = 150 J = 3000 × depth"], ans: "14.1 m s^{−1} and 0.05 m (5 cm)." },
      { t: "p", s: "A ball on a roller coaster has the most potential energy at the highest point; each later hump must be lower because some energy is lost to friction." },
      { t: "note", title: "Gharat and perpetual motion", s: "A **gharat** (panchakki) is a Himalayan water mill: the potential energy of water becomes kinetic energy that turns a wheel and a grinding stone, and dams use the same idea to make electricity. A **perpetual motion machine**, one that runs for ever without fuel, is impossible because friction always turns some energy into heat." },
    ],
  },
  {
    id: "we14", category: "Differences", title: "Important Differences", heading: "Side by Side",
    sub: "The comparisons most often asked.",
    blocks: [
      { t: "table", head: ["Kinetic energy", "Potential energy"], rows: [["Due to motion", "Due to position or shape"], ["K = ½mv^{2}", "U = mgh near the Earth"], ["Moving bicycle, flying arrow", "Stretched band, raised ball"]] },
      { t: "table", head: ["Work", "Power"], rows: [["Force × displacement", "Work done in unit time"], ["SI unit: joule (J)", "SI unit: watt (W)"], ["Does not depend on the time taken", "Depends on the time taken"]] },
      { t: "table", head: ["Positive work", "Negative work"], rows: [["Displacement along the force", "Displacement against the force"], ["Energy of the object increases", "Energy of the object decreases"], ["Lifting a bucket", "Friction on a sliding box"]] },
      { t: "table", head: ["Fixed pulley", "Inclined plane", "Lever"], rows: [["Changes the direction of force", "Reduces force, increases distance", "Reduces force, increases distance"], ["Mechanical advantage 1", "Ratio of L to h", "Ratio of effort arm to load arm"], ["Flagpole, well", "Ramp, hill road", "Seesaw, crowbar"]] },
    ],
  },
  {
    id: "we15", category: "Important facts", title: "Important Facts", heading: "Points That Get Asked",
    sub: "Facts drawn from the textbook questions.",
    blocks: [
      { t: "ul", items: ["No work is done when a force is applied but the object does not move.", "Lifting a bucket straight up is positive work on the bucket.", "Work and energy have the same SI unit, the joule.", "A still, stretched rubber band has potential energy, not kinetic energy.", "Energy changes from one form to another but machines do not create it.", "At the highest point of a ball thrown up, kinetic energy is zero and potential energy is greatest, but the weight and g are not zero.", "The work in raising a flag depends on its weight and the height of the pole, not on the speed; doubling the speed halves the time and doubles the power.", "On a balanced seesaw, an adult twice as heavy as a child sits at half the child’s distance from the fulcrum."] },
      { t: "table", head: ["Situation", "Energy change"], rows: [["Truck moving uphill", "Chemical to kinetic and potential"], ["Watch spring unwinding", "Potential to kinetic"], ["Photosynthesis", "Light to chemical"], ["Water from a dam", "Potential to kinetic"], ["Burning matchstick", "Chemical to heat and light"], ["Firecracker", "Chemical to heat, light, sound and kinetic"], ["Microphone", "Sound to electrical"], ["Glowing bulb", "Electrical to light and heat"], ["Solar panel", "Light to electrical"]] },
    ],
  },
  {
    id: "we16", category: "Activities", title: "Activities", heading: "Try and See",
    sub: "Three activities with what is seen and why.",
    blocks: [
      { t: "act", title: "Activity 1: ball and sand", steps: ["Drop a heavy ball into loose sand from 1 m, then from 2 m, at different spots.", "Compare the depths of the pits."], see: ["The pit is deepest when the ball falls from the greatest height."], why: ["The greater the height, the greater the potential energy."] },
      { t: "act", title: "Activity 2: energy of a pendulum", steps: ["Draw a horizontal line on paper behind a pendulum.", "Release the bob from a point on the line and watch the other end of the swing."], see: ["The bob rises almost to the same line on the other side."], why: ["Mechanical energy stays nearly constant; small losses are due to friction and air resistance."] },
      { t: "act", title: "Activity 3: cart up a ramp", steps: ["Lift a cart straight up with a spring balance and note the reading.", "Pull it up a plank to the same height, then up a longer, gentler plank."], see: ["The reading falls as the plank becomes less steep, but the cart moves farther."], why: ["An inclined plane reduces the effort; the work stays the same."] },
    ],
  },
  {
    id: "we17", category: "Competition", title: "Competition Corner", heading: "A Step Beyond",
    sub: "Momentum, efficiency and the kilowatt hour.",
    blocks: [
      { t: "eq", lines: ["K = ⟦p^{2}¦2m⟧, where p = mv", "P = F × v", "Efficiency = ⟦useful work¦work put in⟧ × 100%", "1 kWh = 3.6 × 10^{6} J"] },
      { t: "p", s: "For the same momentum, the lighter body has more kinetic energy. The kilowatt hour is the commercial unit of energy." },
      { t: "ex", title: "Example 21", q: "A pump lifts 600 kg of water to 20 m in 2 minutes. Find its power (g = 10 m s^{−2}).", steps: ["W = 600 × 10 × 20 = 120000 J", "P = ⟦120000¦120⟧"], ans: "1000 W" },
      { t: "ex", title: "Example 22", q: "A car moves at a constant 20 m s^{−1} against a resistance of 500 N. Find the engine power.", steps: ["P = F × v = 500 × 20"], ans: "10000 W" },
      { t: "ex", title: "Example 23", q: "A 1 kW heater runs for 3 hours. Find the energy in kWh and in joules.", steps: ["E = 1 × 3 = 3 kWh", "3 × 3.6 × 10^{6} J"], ans: "3 kWh = 1.08 × 10^{7} J" },
      { t: "ex", title: "Example 24", q: "A motor takes in 2000 J and lifts 40 kg by 4 m. Find its efficiency (g = 10 m s^{−2}).", steps: ["Useful work = 40 × 10 × 4 = 1600 J", "Efficiency = ⟦1600¦2000⟧ × 100%"], ans: "80%" },
    ],
  },
  {
    id: "we18", category: "Revision", title: "Mind Map and Quick Check", heading: "The Chapter at a Glance",
    sub: "One picture of the whole chapter, then a few quick questions.",
    blocks: [
      { t: "mindmap" },
      { t: "qa", title: "Check yourself", items: [["When is the work done by a force zero?", "When there is no force, no displacement, or the two are perpendicular."], ["What happens to kinetic energy if the speed doubles?", "It becomes four times."], ["What is the mechanical advantage of a fixed pulley?", "One."], ["Which unit measures power?", "The watt."]] },
    ],
  },
];
