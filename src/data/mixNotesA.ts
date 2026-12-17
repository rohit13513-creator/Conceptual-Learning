import type { CTopic } from "./carbonNotesTypes";

// Class IX Chemistry, Exploring Mixtures and their Separation (NCERT Exploration, Chapter 5). Topics 1 to 8: kinds of mixtures,
// concentration, solubility and the separation of homogeneous mixtures. Taken from the teacher's notes and the textbook chapter.
// A definition line holds only the definition; examples follow on their own lines.

export const MIX_A: CTopic[] = [
  {
    id: "mx1", category: "Basics", title: "Kinds of Mixtures", heading: "Exploring Mixtures and their Separation",
    sub: "Homogeneous and heterogeneous mixtures, and grouping them by particle size.",
    blocks: [
      { t: "ul", items: ["**Mixture:** a material made of two or more substances that are physically combined and can be separated by physical methods.", "**Homogeneous mixture (solution):** a mixture with a uniform composition throughout.", "**For example:** sugar in water, vinegar (acetic acid in water) and soda (carbon dioxide in water).", "**Heterogeneous mixture:** a mixture whose composition is not uniform.", "**For example:** sand in water and oil in water. The components can often be seen separately."] },
      { t: "h", s: "Grouping by the size of the particles" },
      { t: "table", head: ["Kind", "Size of particles"], rows: [["Solution", "Smaller than 1 nm"], ["Colloid", "1 nm to 1000 nm"], ["Suspension", "Larger than 1000 nm"]] },
      { t: "dia", id: "mx_sizes" },
      { t: "h", s: "Why separation matters" },
      { t: "ul", items: ["Sugar is obtained from sugarcane.", "Blood is separated and tested to detect diseases like malaria.", "Petrol and diesel are obtained from crude oil.", "Clean water is obtained from sewage."] },
    ],
  },
  {
    id: "mx2", category: "Solutions", title: "Solutions and Concentration", heading: "How Much Solute Is There?",
    sub: "Solute, solvent, concentration and why the right proportion matters.",
    blocks: [
      { t: "ul", items: ["**Solute:** the substance that gets dissolved.", "**Solvent:** the substance that dissolves the solute.", "**For example:** in sugar solution, sugar is the solute and water is the solvent.", "**Concentration:** the amount of solute dissolved in a given amount of solvent or solution."] },
      { t: "h", s: "Why the right proportion matters" },
      { t: "ul", items: ["ORS needs fixed amounts of salt and sugar in a fixed volume of water. Any other proportion is not ORS.", "Not all sugary drinks made at home or sold in the market are ORS.", "Too little pesticide does not protect crops. Too much damages crops, soil and the environment.", "Medicines, food, cosmetics and even a cup of tea depend on the right concentration."] },
      { t: "note", title: "Meet a scientist", s: "**Dilip Mahalanabis**, an Indian paediatrician, developed ORS for dehydration caused by diarrhoea and cholera. It has saved millions of lives after the World Health Organization made it popular." },
    ],
  },
  {
    id: "mx3", category: "Solutions", title: "Percentage Concentration", heading: "Three Ways to Write It",
    sub: "Mass by mass, mass by volume and volume by volume percentage.",
    blocks: [
      { t: "ul", items: ["**Mass by mass percentage (% m/m or % w/w):** the grams of solute present in 100 g of solution.", "**Used for:** solutions, milk powder, spice mixtures and food labels."] },
      { t: "eq", lines: ["Mass by mass percentage = ⟦mass of solute¦mass of solution⟧ × 100"] },
      { t: "ul", items: ["**Mass by volume percentage (% m/v):** the grams of solute present in 100 mL of solution.", "**Used for:** medicines and laboratory solutions, such as 5% glucose solution."] },
      { t: "eq", lines: ["Mass by volume percentage = ⟦mass of solute¦volume of solution⟧ × 100"] },
      { t: "ul", items: ["**Volume by volume percentage (% v/v):** the millilitres of solute present in 100 mL of solution.", "**Used for:** mixtures of two miscible liquids, such as perfumes, cosmetics and vinegar."] },
      { t: "eq", lines: ["Volume by volume percentage = ⟦volume of solute¦volume of solution⟧ × 100"] },
      { t: "key", title: "Remember", s: "Mass of solution = mass of solute + mass of solvent. Numerically, % m/m and % w/w are equal." },
    ],
  },
  {
    id: "mx4", category: "Solutions", title: "Solved Examples on Concentration", heading: "Concentration in Numbers",
    sub: "Seven worked examples.",
    blocks: [
      { t: "ex", title: "Example 1", q: "10 g of salt is dissolved in 90 g of water. Find the mass by mass percentage.", steps: ["Mass of solution = 10 g + 90 g = 100 g", "Percentage = ⟦10¦100⟧ × 100"], ans: "10% m/m" },
      { t: "ex", title: "Example 2", q: "5 g of glucose is dissolved in water to make 100 mL of solution. Find the concentration.", steps: ["Mass by volume percentage = ⟦5 g¦100 mL⟧ × 100"], ans: "5% m/v" },
      { t: "ex", title: "Example 3", q: "1 mL of liquid pesticide is mixed with water to make 100 mL of spray. Find the % v/v.", steps: ["Volume by volume percentage = ⟦1 mL¦100 mL⟧ × 100"], ans: "1% v/v" },
      { t: "ex", title: "Example 4", q: "A saline drip is 0.9% m/v sodium chloride. What does this mean?", steps: ["The percentage is mass by volume.", "So it counts the grams of salt in 100 mL of solution."], ans: "0.9 g of common salt is present in 100 mL of the solution. Such a solution is safe for blood and replaces lost body fluids." },
      { t: "ex", title: "Example 5", q: "A talcum powder contains 4% m/m zinc oxide. How much zinc oxide is in 300 g of the powder?", steps: ["Zinc oxide = ⟦4¦100⟧ × 300 g"], ans: "12 g" },
      { t: "ex", title: "Example 6", q: "Two tablespoons (15 mL each) of orange concentrate are used to make 150 mL of juice. Find the % v/v.", steps: ["Volume of concentrate = 2 × 15 = 30 mL", "Percentage = ⟦30¦150⟧ × 100"], ans: "20% v/v" },
      { t: "ex", title: "Example 7", q: "How can vinegar (5% v/v acetic acid) be made from glacial acetic acid (100% acetic acid)?", steps: ["Measure 5 mL of glacial acetic acid.", "Add water to make the total volume 100 mL.", "For more vinegar, keep the same ratio: 50 mL of acid made up to 1 L."], ans: "Make 5 mL of glacial acetic acid up to 100 mL with water." },
    ],
  },
  {
    id: "mx5", category: "Solubility", title: "Solubility and Solubility Curves", heading: "How Much Can Dissolve?",
    sub: "Saturated solutions, the effect of temperature and the curves of four salts.",
    blocks: [
      { t: "ul", items: ["**Solubility:** the maximum amount of solute that dissolves in a fixed quantity of solvent (100 g or 100 mL) at a given temperature.", "**Saturated solution:** a solution that cannot dissolve any more solute at that temperature.", "The solubility of a solid in a liquid generally **increases** as the temperature rises.", "The solubility of a gas in a liquid generally **decreases** as the temperature rises.", "**Solubility curve:** a graph of solubility against temperature for a solute."] },
      { t: "h", s: "Solubility of four salts (g per 100 g of water)" },
      { t: "table", head: ["Salt", "10 °C", "20 °C", "30 °C", "40 °C", "60 °C", "80 °C"], rows: [["Potassium nitrate", "21", "32", "45", "62", "106", "167"], ["Sodium chloride", "36", "36", "36.3", "36.5", "37", "37"], ["Potassium chloride", "35", "35", "37.4", "40", "46", "54"], ["Ammonium chloride", "24", "37", "41", "41", "55", "66"]] },
      { t: "dia", id: "mx_curves" },
      { t: "h", s: "Reading the curves" },
      { t: "ul", items: ["**Potassium nitrate:** rises steeply, from 21 g to 167 g between 10 °C and 80 °C.", "**Ammonium chloride and potassium chloride:** rise moderately.", "**Sodium chloride:** hardly changes (36 g to 37 g)."] },
    ],
  },
  {
    id: "mx6", category: "Homogeneous", title: "Crystallization", heading: "Getting Pure Crystals",
    sub: "Its principle, the four steps and salt from seawater.",
    blocks: [
      { t: "ul", items: ["**Crystal:** a solid made up of particles arranged in a regular geometric pattern.", "**For example:** rock salt, candy sugar (mishri), snowflakes, frost and quartz.", "**Crystallization:** the process of forming crystals from a saturated solution.", "**Used to:** purify solids, and to separate two soluble solids when one is present in a small quantity.", "**Principle:** the difference in the solubility of a substance at different temperatures."] },
      { t: "ex", title: "Example 8", q: "A saturated solution of compound B at 60 °C has 287 g of B in 100 g of water. At 40 °C its solubility is 241 g per 100 g of water. What happens on cooling to 40 °C?", steps: ["At 40 °C only 241 g can remain dissolved.", "287 g − 241 g = 46 g"], ans: "46 g of B separates out as pure crystals." },
      { t: "dia", id: "mx_crystal" },
      { t: "h", s: "Points to remember" },
      { t: "ul", items: ["Slow cooling gives larger, well shaped crystals. Fast cooling gives small, poorly formed crystals.", "Slow evaporation gives larger crystals. Fast evaporation gives smaller crystals.", "A drop of dilute sulfuric acid helps to make pure copper sulfate crystals by preventing unwanted reactions.", "Salt is obtained from seawater in salt pans: seawater → saturated solution → salt crystals."] },
      { t: "note", title: "India’s contribution", s: "Coastal communities made **panga** salt by boiling concentrated sea brine, and **karkatch** salt by evaporating seawater. Large natural crystals can be seen in places like the Mawsmai Cave in Sohra (Cherrapunji)." },
    ],
  },
  {
    id: "mx7", category: "Homogeneous", title: "Distillation", heading: "Boil, Cool and Collect",
    sub: "Simple distillation, fractional distillation and India’s perfume town.",
    blocks: [
      { t: "ul", items: ["**Distillation:** separation of a homogeneous mixture of two miscible liquids by heating until the lower boiling liquid vaporises, and then cooling its vapour back into liquid.", "It works when the boiling points differ by at least about **25 °C**.", "It can also recover the solvent from a solution of a solid, such as pure water from salt water.", "The vapour is cooled in a **condenser** by circulating water. The pure liquid collected is the **distillate**."] },
      { t: "dia", id: "mx_distil" },
      { t: "ex", title: "Example 9", q: "Why can acetone and water be separated by distillation?", steps: ["Acetone boils at about 56 °C and water at 100 °C.", "Difference = 44 °C, which is more than 25 °C."], ans: "Acetone vaporises first and is collected after condensing, while water stays in the flask." },
      { t: "h", s: "Fractional distillation" },
      { t: "ul", items: ["**Fractional distillation:** separation of liquids whose boiling points differ by less than 25 °C.", "**For example:** a refinery separates crude oil into petroleum gas, petrol, kerosene (aviation fuel), diesel, lubricating oil and bitumen.", "**LPG:** the gaseous part of petroleum, filled in steel cylinders under high pressure, where it turns liquid."] },
      { t: "note", title: "India’s contribution", s: "In **Kannauj**, the perfume capital of India, **Mitti ka Ittar** (earthy fragrance) is made by the traditional **Deg-Bhapka** method of distillation." },
    ],
  },
  {
    id: "mx8", category: "Homogeneous", title: "Paper Chromatography", heading: "Writing with Colour",
    sub: "Separating the dyes in an ink spot.",
    blocks: [
      { t: "ul", items: ["**Paper chromatography:** separation of the components of a mixture by the difference in their interaction with the solvent and the paper.", "The solvent carries the components up the paper at different speeds.", "The word comes from the Greek **chroma** (colour) and **graphein** (to write)."] },
      { t: "dia", id: "mx_chrom" },
      { t: "h", s: "Uses and care" },
      { t: "ul", items: ["It separates dyes in ink, food colours and the pigments of spinach leaves or flower petals.", "The starting line is drawn with a **pencil**, because pencil does not dissolve in the solvent.", "The solvent level must be **below** the spot, or the spot dissolves into the solvent.", "Water does not work for every sample. Alcohol or a mixture of solvents may be needed."] },
    ],
  },
];
