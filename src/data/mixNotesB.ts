import type { CTopic } from "./carbonNotesTypes";

// Class IX Chemistry, Exploring Mixtures and their Separation. Topics 9 onwards: heterogeneous mixtures, colloids, the Tyndall
// effect, numericals, differences, facts, activities, competition corner and the mind map.

export const MIX_B: CTopic[] = [
  {
    id: "mx9", category: "Heterogeneous", title: "Separating Funnel and Sublimation", heading: "Two Liquids, Two Solids",
    sub: "Immiscible liquids, mixtures with gases and sublimation.",
    blocks: [
      { t: "ul", items: ["**Immiscible liquids:** liquids that do not mix and form separate layers.", "**For example:** oil and water.", "**Separating funnel:** a funnel with a stopcock that separates immiscible liquids by their different densities.", "The denser liquid forms the lower layer and is drained first."] },
      { t: "dia", id: "mx_funnel" },
      { t: "ol", items: ["Pour the mixture into the funnel and let it stand.", "Open the stopcock to drain the lower layer of water.", "Close it when the water is almost drained, and discard the small mixed portion.", "Collect the oil layer separately."] },
      { t: "h", s: "Mixtures with gases" },
      { t: "ul", items: ["Gases mix uniformly, so most gas mixtures are homogeneous.", "**For example:** hydrogen and oxygen, used as a rocket fuel.", "Smoke, fog and dust in air are heterogeneous mixtures with a gas as one component."] },
      { t: "h", s: "Sublimation" },
      { t: "ul", items: ["**Sublimation:** the change of a solid directly into vapour, below its melting point, without passing through the liquid state.", "**Deposition:** the change of vapour directly back into a solid on cooling.", "**Substances that sublime:** camphor, naphthalene and dry ice (solid carbon dioxide, used to store ice cream).", "Sand does not sublime, so camphor can be separated from sand."] },
      { t: "dia", id: "mx_sublime" },
    ],
  },
  {
    id: "mx10", category: "Heterogeneous", title: "Alloys and Suspensions", heading: "Solid Mixtures and Muddy Water",
    sub: "Alloys, suspensions, centrifugation and coagulation.",
    blocks: [
      { t: "ul", items: ["**Alloy:** a homogeneous mixture of two or more metals, or a metal and a non-metal, made by melting and mixing.", "An alloy cannot be separated by physical methods.", "Alloys are made to be stronger, more rigid or more corrosion resistant than pure metals."] },
      { t: "table", head: ["Alloy", "Approximate composition"], rows: [["Brass", "80% copper, 20% zinc"], ["Bronze", "80% copper, 20% tin"], ["Stainless steel", "Iron with carbon (0.03 to 0.8%), chromium (16 to 18%), nickel (10 to 14%) and molybdenum (2 to 3%)"]] },
      { t: "h", s: "Suspensions" },
      { t: "ul", items: ["**Suspension:** a heterogeneous mixture in which solid particles do not dissolve but stay suspended in the medium.", "**For example:** sand, sawdust or tea leaves in water.", "The particles are visible and settle with time.", "Filtration removes large particles, but muddy water may stay cloudy. Tiny particles need centrifugation or coagulation."] },
      { t: "ul", items: ["**Centrifugation:** separation by spinning a mixture at high speed, so that heavier particles move outward and settle at the bottom of the tube while the lighter liquid stays on top."] },
      { t: "dia", id: "mx_blood" },
      { t: "h", s: "Uses of centrifugation" },
      { t: "ul", items: ["Separating blood into plasma, platelets, white blood cells and red blood cells in laboratories and blood banks.", "Used in many chemical industries.", "**Paperfuge:** a low cost, hand powered centrifuge made of a cardboard disc and string. It helps to detect malaria and anaemia in remote areas.", "A spinning game, called **phugadi** in Marathi and **kikli** in Punjabi, shows the same outward pull."] },
      { t: "h", s: "Coagulation" },
      { t: "ul", items: ["**Coagulation:** adding a substance that makes fine suspended particles clump together so that they settle.", "**Coagulant:** the substance added for coagulation.", "**For example:** alum (fitkari) added to muddy water clumps the impurities. They settle (sedimentation) and are removed by decantation or filtration.", "**For example:** lemon juice or vinegar coagulates milk proteins to form paneer."] },
      { t: "note", title: "Donate blood", s: "Donated blood is tested and separated into plasma, platelets, white and red blood cells, and stored in blood banks. The body replaces the donated blood naturally within a few weeks." },
    ],
  },
  {
    id: "mx11", category: "Colloids", title: "Colloids and Emulsions", heading: "Looks Uniform, But Is Not",
    sub: "Dispersed phase, dispersion medium and emulsions.",
    blocks: [
      { t: "ul", items: ["**Colloid:** a mixture with particles of 1 nm to 1000 nm, which looks uniform, does not settle and cannot be separated by filtration.", "**For example:** blood, milk, tomato sauce and ice cream.", "**Dispersed phase:** the dispersed particles of a colloid (like the solute).", "**Dispersion medium:** the component in which the dispersed phase is spread.", "**Emulsion:** a colloid in which both the dispersed phase and the dispersion medium are liquids."] },
      { t: "table", head: ["Kind of emulsion", "Examples"], rows: [["Oil in water", "Milk, vanishing cream"], ["Water in oil", "Butter, body lotion, cold cream"]] },
      { t: "ul", items: ["**Emulsifying agent:** a substance that keeps an emulsion stable.", "**For example:** the proteins in milk and butter. Soap helps to make an emulsion of oil and water.", "Some medicines are made as emulsions, so that they are easier to take."] },
    ],
  },
  {
    id: "mx12", category: "Colloids", title: "Tyndall Effect", heading: "Seeing the Path of Light",
    sub: "Why a beam shows in milk and muddy water but not in salt water.",
    blocks: [
      { t: "ul", items: ["**Tyndall effect:** the scattering of light by particles, which makes the path of a light beam visible.", "It is named after the scientist John Tyndall."] },
      { t: "dia", id: "mx_tyndall" },
      { t: "table", head: ["Mixture", "What is seen", "Reason"], rows: [["Salt solution", "Path not visible", "Particles are too small to scatter light"], ["Chalk in water (suspension)", "Path visible", "Large particles scatter light"], ["Milk in water (colloid)", "Path visible", "Particles scatter light, though the mixture looks uniform"]] },
      { t: "h", s: "In daily life" },
      { t: "ul", items: ["A beam of sunlight entering a dark room through a small hole.", "Rays of sunlight passing through gaps in the leaves of a dense tree.", "Floodlight beams in a sports stadium.", "The hazy look of cities with a lot of smoke and dust."] },
    ],
  },
  {
    id: "mx13", category: "Choosing a method", title: "Choosing a Method", heading: "Which Property Differs?",
    sub: "Separation in daily life and how to pick the method.",
    blocks: [
      { t: "ul", items: ["Separation happens in nature, in our body and in industry.", "Our kidneys remove wastes from blood.", "Sewage is treated by sedimentation, coagulation and filtration. The water is reused for flushing and watering plants.", "Dry waste (plastic, paper, glass, metal) is recycled. Wet waste (food scraps, peels) is composted.", "Researchers are recovering lithium from old batteries of phones and laptops."] },
      { t: "table", head: ["Property that differs", "Method"], rows: [["Size of particles", "Filtration, centrifugation"], ["Density", "Separating funnel, sedimentation"], ["Solubility", "Crystallization, dissolving and filtering"], ["Boiling point", "Distillation, fractional distillation"], ["Movement on paper", "Chromatography"], ["Ability to sublime", "Sublimation"]] },
      { t: "table", head: ["Mixture", "Method", "Basis of choice"], rows: [["Mud from muddy water", "Coagulation with alum, then decantation or filtration", "Fine particles clump and settle"], ["Plasma from blood", "Centrifugation", "Blood cells are heavier than plasma"], ["Naphthalene and sand", "Sublimation", "Naphthalene sublimes, sand does not"], ["Chalk powder and common salt", "Dissolve in water, filter, evaporate", "Salt dissolves, chalk does not"], ["Common salt and water", "Evaporation (distillation to recover water)", "Water vaporises, salt does not"], ["Oil and water", "Separating funnel", "Immiscible, with different densities"], ["Pigments of a flower", "Paper chromatography", "Pigments move at different speeds"]] },
      { t: "ex", title: "Example 10", q: "Separate a mixture of sand, common salt and naphthalene.", steps: ["Heat the mixture: naphthalene sublimes and collects inside the funnel (sublimation).", "Add water to the rest and stir. Salt dissolves. Filter: sand stays on the filter paper (filtration).", "Evaporate the filtrate to get the salt (evaporation)."], ans: "Sublimation, then filtration, then evaporation." },
    ],
  },
  {
    id: "mx14", category: "Numericals", title: "Numerical Problems", heading: "Concentration and Solubility",
    sub: "Eight more worked examples.",
    blocks: [
      { t: "ex", title: "Example 11", q: "A dry cake mix has 75 g of sugar, 420 g of flour and 5 g of sodium hydrogencarbonate. Express the concentration of each.", steps: ["Total mass = 75 + 420 + 5 = 500 g. Use % m/m.", "Sugar = ⟦75¦500⟧ × 100 = 15%", "Flour = ⟦420¦500⟧ × 100 = 84%", "Sodium hydrogencarbonate = ⟦5¦500⟧ × 100 = 1%"], ans: "Sugar 15%, flour 84%, sodium hydrogencarbonate 1% (all m/m)." },
      { t: "ex", title: "Example 12", q: "Brass contains 70% copper by mass. Find the copper and zinc in 120 g of brass.", steps: ["Copper = ⟦70¦100⟧ × 120 = 84 g", "Zinc = 120 − 84 = 36 g"], ans: "84 g of copper and 36 g of zinc." },
      { t: "ex", title: "Example 13", q: "Find the % m/m of sugar for: A, 20 g in 80 g of water; B, 20 g in 100 g of water; C, 30 g in 80 g of water. Which is the most concentrated?", steps: ["A = ⟦20¦100⟧ × 100 = 20%", "B = ⟦20¦120⟧ × 100 ≈ 16.7%", "C = ⟦30¦110⟧ × 100 ≈ 27.3%"], ans: "C is the most concentrated, as it has the most solute in 100 g of solution." },
      { t: "ex", title: "Example 14", q: "The solubility of potassium nitrate at 40 °C is 62 g per 100 g of water. What mass of it saturates 50 g of water?", steps: ["Mass = ⟦62¦100⟧ × 50"], ans: "31 g" },
      { t: "ex", title: "Example 15", q: "A saturated solution of potassium chloride at 80 °C (54 g per 100 g of water) is cooled to 25 °C (about 36 g). What is seen?", steps: ["Solubility falls as the temperature falls.", "54 − 36 = 18 g"], ans: "About 18 g of crystals separate for every 100 g of water." },
      { t: "ex", title: "Example 16", q: "A cooking oil pack says 1 litre (910 g). Will the oil float on water?", steps: ["Density = ⟦910 g¦1000 mL⟧ = 0.91 g per mL", "The density of water is 1 g per mL, so the oil is lighter."], ans: "Yes. Oil forms the upper layer and can be separated with a separating funnel." },
      { t: "ex", title: "Example 17", q: "Liquids A (boiling point 60 °C) and B (boiling point 90 °C) are miscible. How can they be separated?", steps: ["Difference = 30 °C, which is more than 25 °C."], ans: "By distillation. A distils first." },
      { t: "ex", title: "Example 18", q: "Which of these can be separated by simple distillation? Boiling points: water 100 °C, acetone 56 °C, alcohol 78 °C, chloroform 61 °C, benzene 80 °C.", steps: ["Water and acetone: 44 °C apart, so yes.", "Water and salt: water distils and salt stays, so yes.", "Acetone and alcohol (22 °C), alcohol and chloroform (17 °C), alcohol and benzene (2 °C): these need fractional distillation.", "Sand and salt: they are solids, so distillation cannot separate them."], ans: "Water and acetone, and water and salt." },
    ],
  },
  {
    id: "mx15", category: "Differences", title: "Important Differences", heading: "Side by Side",
    sub: "The comparisons most often asked.",
    blocks: [
      { t: "h", s: "Homogeneous and heterogeneous mixtures" },
      { t: "table", head: ["Homogeneous mixture", "Heterogeneous mixture"], rows: [["Uniform composition", "Non-uniform composition"], ["Components are not seen separately", "Components are often visible"], ["Sugar solution, air, brass", "Sand in water, smoke, oil in water"]] },
      { t: "h", s: "Solution, suspension and colloid" },
      { t: "table", head: ["Property", "Solution", "Suspension", "Colloid"], rows: [["Nature", "Homogeneous", "Heterogeneous", "Heterogeneous (looks homogeneous)"], ["Particle size", "Less than 1 nm", "More than 1000 nm", "1 nm to 1000 nm"], ["Visibility", "Not visible", "Visible to the naked eye", "Not visible to the naked eye"], ["Filtration", "Cannot separate", "Can separate", "Cannot separate"], ["Settling", "Does not settle", "Settles", "Does not settle"], ["Tyndall effect", "No", "Yes", "Yes"], ["Examples", "Salt solution, vinegar", "Sand in water, muddy water", "Milk, smoke, butter"]] },
      { t: "h", s: "Evaporation, crystallization and distillation" },
      { t: "table", head: ["Evaporation", "Crystallization", "Distillation"], rows: [["Solvent escapes as vapour and the solid is left behind", "Pure crystals form when a saturated solution cools", "Liquid is vaporised and condensed back"], ["Solvent is lost and the solid may be impure", "Gives pure, well shaped crystals", "Recovers the liquid"], ["Salt from seawater", "Copper sulfate from an impure sample", "Acetone from water; pure water"]] },
      { t: "h", s: "Sublimation and evaporation" },
      { t: "table", head: ["Sublimation", "Evaporation"], rows: [["A solid changes directly into vapour", "A liquid changes into vapour"], ["Takes place below the melting point", "Takes place below the boiling point, at the surface"], ["Camphor, naphthalene, dry ice", "Water drying from clothes"]] },
      { t: "h", s: "Distillation and fractional distillation" },
      { t: "table", head: ["Distillation", "Fractional distillation"], rows: [["Boiling points differ by 25 °C or more", "Boiling points differ by less than 25 °C"], ["Simple condenser set-up", "Uses a fractionating column"], ["Acetone and water", "Crude oil into petrol, diesel and others"]] },
    ],
  },
  {
    id: "mx16", category: "Important facts", title: "Important Facts", heading: "Points That Get Asked",
    sub: "Facts drawn from the textbook questions.",
    blocks: [
      { t: "ul", items: ["Muddy water, milk and blood are heterogeneous. Brass, air and sugar solution are homogeneous. Smoke and fog are heterogeneous.", "Air with dust, and starch in water, show the Tyndall effect. Copper sulfate solution and a mixture of acetone and water do not.", "Solutions do not show the Tyndall effect because their particles are smaller than 1 nm, too small to scatter light.", "If blood behaved like a true suspension, its cells would settle and clump inside the vessels, block the flow and fail to carry oxygen and nutrients evenly.", "In blood, the cells and platelets form the dispersed phase and plasma (mostly water) is the dispersion medium.", "Clouds are colloids: tiny water droplets or ice crystals stay dispersed in air and scatter light.", "Two immiscible liquids of the same density would not form clear upper and lower layers. One may stay as drops spread through the other.", "Liquids with the same boiling point cannot be separated by distillation.", "Evaporation and crystallization are different processes.", "A cooled saturated solution deposits more solid when the solubility of the solute changes a lot with temperature."] },
    ],
  },
  {
    id: "mx17", category: "Activities", title: "Activities", heading: "Seen in the Laboratory",
    sub: "Three activities with what is seen and why.",
    blocks: [
      { t: "act", title: "Activity 1: comparing three mixtures", steps: ["Mix common salt, chalk powder and a few drops of milk separately in three beakers of 50 mL water.", "Pass a laser beam through each and view it from the side. Never look into the beam.", "Leave them undisturbed, and then filter each one."], see: ["Salt water: clear, no beam, no residue.", "Chalk water: particles visible, beam visible, settles and leaves a residue on the filter paper.", "Milk water: beam visible, no settling, no residue."], why: ["They are a solution, a suspension and a colloid.", "Only particles that are large enough scatter light, and only very large ones settle or stay on filter paper."] },
      { t: "act", title: "Activity 2: crystals of copper sulfate", steps: ["Dissolve copper sulfate in 25 mL of water with a drop of dilute sulfuric acid (added by the teacher) on a water bath, until the solution is saturated.", "Filter the hot solution and cover it with a watch glass.", "Let it cool slowly without disturbing it. Filter the crystals, rinse them with cold water and dry them."], see: ["Large, shiny, blue, well shaped crystals form."], why: ["Less copper sulfate can stay dissolved in cold water than in hot water, so the extra separates as pure crystals.", "Copper sulfate is toxic, so it is not touched with bare hands."] },
      { t: "act", title: "Activity 3: separating ink colours", steps: ["Draw a pencil line 2 cm from the bottom of a paper strip and put an ink spot on it.", "Dip the strip in water, keeping the spot above the water.", "Watch the water rise up the paper."], see: ["The ink separates into spots of different colours at different heights."], why: ["Black ink is a mixture of dyes, and the dyes move up the paper at different speeds."] },
    ],
  },
  {
    id: "mx18", category: "Competition", title: "Competition Corner", heading: "A Step Beyond",
    sub: "Extra results for exam problems on mixtures and solutions.",
    blocks: [
      { t: "eq", lines: ["Mass of solute = ⟦percentage (m/m) × mass of solution¦100⟧", "On dilution the solute stays the same: C_{1}V_{1} = C_{2}V_{2}", "On mixing two solutions: new percentage = ⟦total solute¦total solution⟧ × 100", "Crystals from 100 g water = solubility hot − solubility cold"] },
      { t: "ex", title: "Example 19", q: "How much water must be added to 200 mL of 10% v/v alcohol to make it 4% v/v?", steps: ["Amount of alcohol stays the same, so V_{2} = ⟦10 × 200¦4⟧ = 500 mL", "Water added = 500 − 200"], ans: "300 mL" },
      { t: "ex", title: "Example 20", q: "100 g of 10% and 300 g of 30% m/m sugar solutions are mixed. Find the new concentration.", steps: ["Sugar = 10 + 90 = 100 g", "Solution = 100 + 300 = 400 g", "Percentage = ⟦100¦400⟧ × 100"], ans: "25% m/m" },
      { t: "ex", title: "Example 21", q: "How many grams of potassium nitrate crystallise when a saturated solution in 50 g of water is cooled from 60 °C (106 g per 100 g) to 20 °C (32 g per 100 g)?", steps: ["For 100 g of water: 106 − 32 = 74 g", "For 50 g of water: ⟦74¦2⟧"], ans: "37 g" },
      { t: "ex", title: "Example 22", q: "Find the mass of solute in 250 g of an 8% m/m solution.", steps: ["Mass of solute = ⟦8 × 250¦100⟧"], ans: "20 g" },
    ],
  },
  {
    id: "mx19", category: "Revision", title: "Mind Map and Quick Check", heading: "The Chapter at a Glance",
    sub: "One picture of the whole chapter, then a few quick questions.",
    blocks: [
      { t: "mindmap" },
      { t: "qa", title: "Check yourself", items: [["Which mixture has particles between 1 nm and 1000 nm?", "A colloid."], ["Which method separates acetone from water?", "Distillation, because their boiling points differ by more than 25 °C."], ["Why is the starting line in chromatography drawn with a pencil?", "Pencil does not dissolve in the solvent."], ["Name the substance that makes muddy particles clump together.", "Alum, which is a coagulant."]] },
    ],
  },
];
