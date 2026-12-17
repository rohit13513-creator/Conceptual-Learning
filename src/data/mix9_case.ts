import type { CompetencyQuestion } from "../types-custom";
import { u } from "./atom9Util";

// Class IX Chemistry, Exploring Mixtures and their Separation: 20 competency-based case studies of the CBSE pattern.
// A paragraph is followed by three questions of 1, 1 and 2 marks, so each case study carries 4 marks.

let k = 0;
type Part = { question: string; marks: number; answer: string; explanation?: string };
const q = (question: string, answer: string, marks: number, explanation?: string): Part => ({ question: u(question), marks, answer: u(answer), explanation: explanation ? u(explanation) : undefined });
const C = (caseTitle: string, caseDescription: string, subQuestions: [Part, Part, Part], diagram?: string): CompetencyQuestion => ({
  id: ++k, caseTitle: u(caseTitle), caseDescription: u(caseDescription), subQuestions, diagram,
});

export const MIX9_COMPETENCY: CompetencyQuestion[] = [
  C("The ORS packet", "During summer, a child with diarrhoea was given ORS. The mother was told to mix the whole packet in exactly one litre of clean water and not to use more or less water.",
    [q("Is ORS a homogeneous or heterogeneous mixture?", "Homogeneous.", 1), q("Who developed ORS?", "Dilip Mahalanabis.", 1), q("Why must the amount of water be exact?", "ORS needs fixed concentrations of salt and sugar. A different amount of water changes the concentration, and it no longer works as ORS.", 2)]),
  C("The saline drip", "A bottle in a hospital is labelled Sodium Chloride 0.9% m/v. A nurse hangs a 500 mL bottle for a patient.",
    [q("What does m/v stand for?", "Mass by volume.", 1), q("Name the solute.", "Sodium chloride.", 1), q("How much salt is in the 500 mL bottle?", "⟦0.9¦100⟧ × 500 = 4.5 g.", 2)]),
  C("Juice for guests", "Rimpi mixed 30 mL of orange concentrate with water to make 150 mL of juice. Later, for a friend who likes it weaker, she used 15 mL of concentrate to make the same 150 mL.",
    [q("Which percentage describes this mixture?", "Volume by volume.", 1), q("Which glass is more concentrated?", "The first one.", 1), q("Find both percentages.", "First: ⟦30¦150⟧ × 100 = 20% v/v. Second: ⟦15¦150⟧ × 100 = 10% v/v.", 2)]),
  C("The two salts", "A student heats 100 g of water with potassium nitrate and another 100 g with common salt, adding each until no more dissolves at 80 °C. Both are then cooled to 20 °C.",
    [q("What are such solutions at 80 °C called?", "Saturated solutions.", 1), q("Which beaker gives more crystals on cooling?", "The potassium nitrate beaker.", 1), q("Explain using the solubility values.", "Potassium nitrate falls from 167 g to 32 g, so 135 g separates. Common salt falls only from 37 g to 36 g, so hardly any separates.", 2)], "mx_curves"),
  C("The sugar factory", "A factory gets white sugar from sugarcane juice. The juice is filtered, concentrated by heating and then left to form crystals.",
    [q("Name the last process.", "Crystallization.", 1), q("Why is the juice filtered first?", "To remove insoluble impurities.", 1), q("Why are crystals formed slowly preferred?", "Slow cooling lets particles arrange properly, giving large, well shaped and purer crystals.", 2)]),
  C("Accident in the laboratory", "A student accidentally mixed acetone with water. The teacher asked the class to get both liquids back.",
    [q("Are the two liquids miscible?", "Yes.", 1), q("Which liquid will distil first?", "Acetone.", 1), q("Why can evaporation alone not be used?", "Evaporation lets both vapours escape into the air, so the liquids cannot be collected. Distillation cools the vapour and recovers it.", 2)], "mx_distil"),
  C("The perfume town", "In a town in Uttar Pradesh, flowers and even baked clay are heated with water in large pots. The vapour is led into another vessel and cooled, giving fragrant liquids.",
    [q("Name the town.", "Kannauj.", 1), q("Name the traditional method.", "Deg-Bhapka method.", 1), q("Which separation process is it, and how does it work?", "Distillation. The mixture is heated, the vapour carrying the fragrance is cooled and condensed into liquid in another vessel.", 2)]),
  C("The ink test", "A forensic expert has a note written in black ink and two black pens. A small part of the ink and a dot from each pen are run on chromatography paper.",
    [q("Name the technique.", "Paper chromatography.", 1), q("What will appear if the ink has several dyes?", "Spots of different colours at different heights.", 1), q("How will the expert find which pen was used?", "The pen whose pattern of spots and heights matches that of the note is the one used.", 2)], "mx_chrom"),
  C("Oil spill in the kitchen", "While cooking, mustard oil and water got mixed in a vessel. Meena wants to use the oil again.",
    [q("Which layer is on top?", "The oil.", 1), q("Name the apparatus to separate them.", "Separating funnel.", 1), q("Why does the method work?", "The two liquids are immiscible and have different densities, so they form layers and the denser water can be drained first.", 2)], "mx_funnel"),
  C("Camphor in the sand", "Camphor used in a ritual got mixed with sand. Sameer covers the mixture in a dish with an inverted funnel and heats it gently.",
    [q("Name the change camphor shows.", "Sublimation.", 1), q("Where does the camphor collect?", "On the inner wall of the funnel.", 1), q("Why is the funnel's mouth plugged with cotton?", "To stop camphor vapour from escaping, so that it cools inside and settles as solid.", 2)], "mx_sublime"),
  C("The village well", "After heavy rain the water from a village well looked muddy. An elderly man rubbed a piece of fitkari in the bucket and waited.",
    [q("What is fitkari?", "Alum.", 1), q("What happens to the mud particles?", "They clump together and settle.", 1), q("How should the clear water then be taken out, and why is filtering alone not enough at first?", "By gently decanting or filtering. At first the particles are so fine that they pass through cloth or filter paper.", 2)]),
  C("The blood bank", "A donor gives one unit of blood. The blood bank separates it so that different patients can get what they need.",
    [q("Name the method of separation.", "Centrifugation.", 1), q("Which part collects at the bottom?", "Red blood cells.", 1), q("Why is blood called a colloid and not a solution?", "Its particles are far larger than 1 nm and are dispersed in plasma, though it looks uniform.", 2)], "mx_blood"),
  C("Testing far from the city", "A health worker in a remote village has no electricity. She spins blood samples on a cardboard disc with a string.",
    [q("What is this device called?", "Paperfuge.", 1), q("Name one disease it helps to detect.", "Malaria, or anaemia.", 1), q("Explain how it separates the sample.", "Spinning very fast pushes the heavier parts outward so that they settle at the bottom, while the lighter liquid stays above.", 2)]),
  C("Light in the hall", "In a dark cinema hall, the beam from the projector can be seen clearly, especially when there is dust in the air.",
    [q("Name the effect.", "Tyndall effect.", 1), q("What makes the beam visible?", "Dust particles scattering light.", 1), q("Would the beam be seen in perfectly clean air? Why?", "Much less or not at all, because there would be no large particles to scatter the light.", 2)]),
  C("Three beakers", "Three unlabelled beakers hold salt water, chalk in water and milk in water. A teacher asks Arjun to identify them with a torch and a filter paper.",
    [q("In which beaker is the beam not seen?", "Salt water.", 1), q("Which leaves a residue on the filter paper?", "Chalk in water.", 1), q("How will Arjun recognise milk water?", "The beam is seen in it, but nothing stays on the filter paper and it does not settle.", 2)], "mx_tyndall"),
  C("Butter and milk", "Both milk and butter are made of fat and water, yet they look and behave differently.",
    [q("What kind of colloid are both?", "Emulsions.", 1), q("Which is oil in water?", "Milk.", 1), q("How is butter different, and what keeps emulsions stable?", "Butter is water in oil. Emulsifying agents such as milk proteins keep emulsions stable.", 2)]),
  C("Utensils of brass", "An antique lamp is made of brass. Ria says a magnet or a filter will separate the copper from it.",
    [q("Which metals are in brass?", "Copper and zinc.", 1), q("Is brass homogeneous or heterogeneous?", "Homogeneous.", 1), q("Is Ria right? Explain.", "No. Brass is an alloy whose parts are mixed evenly and cannot be separated by physical methods such as a magnet or filter.", 2)]),
  C("Sea salt workers", "In a coastal village, seawater is let into shallow pans. After many sunny days white crystals are collected.",
    [q("What leaves the seawater?", "Water, by evaporation.", 1), q("When do crystals begin to form?", "When the solution becomes saturated.", 1), q("What change in the crystals would faster evaporation cause?", "They would be smaller, since the particles get less time to arrange.", 2)]),
  C("Cleaning the city's water", "A treatment plant takes in sewage. It lets the heavy matter settle, adds a coagulant and then filters the water.",
    [q("What is the settling step called?", "Sedimentation.", 1), q("What does the coagulant do?", "Makes fine particles clump.", 1), q("Give two uses of the treated water.", "Flushing toilets and watering plants.", 2)]),
  C("The cake mix label", "A packet of dry cake mix of 500 g lists 75 g of sugar, 420 g of flour and 5 g of sodium hydrogencarbonate.",
    [q("Is the dry mix homogeneous or heterogeneous?", "Heterogeneous.", 1), q("Which percentage suits it best?", "Mass by mass.", 1), q("Find the percentage of sugar and of sodium hydrogencarbonate.", "Sugar: ⟦75¦500⟧ × 100 = 15%. Sodium hydrogencarbonate: ⟦5¦500⟧ × 100 = 1%.", 2)]),
];
