import { arSet, type ArRow } from "./arHelper";
import { u } from "./atom9Util";

// Class IX Chemistry, Exploring Mixtures and their Separation: 20 assertion-reason questions for the separate Assertion section
// (different from the 25 inside the multiple-choice list).
// A = both true and R explains A, B = both true but R does not explain A, C = A true and R false, D = A false and R true.

const rows: ArRow[] = [
  ["A mixture can be separated into its parts by physical methods.", "The parts of a mixture are only physically combined.", "A", "No new substance is formed when a mixture is made."],
  ["A saline drip of 0.9% m/v contains 0.9 g of salt in every 100 mL.", "Saline is a mixture of salt and water.", "B", "The figure comes from the meaning of mass by volume percentage."],
  ["Mass by mass percentage of 20 g salt in 80 g water is 25%.", "Mass of solution is the sum of the masses of solute and solvent.", "D", "The solution weighs 100 g, so the percentage is 20%."],
  ["Volume by volume percentage is not suited to perfumes.", "Perfumes are made by mixing miscible liquids.", "D", "It suits them well, as the volumes of liquids are easy to measure."],
  ["More sugar can be dissolved in hot water than in cold water.", "The solubility of sugar increases with temperature.", "A", "Hot water can take in more solute before it is saturated."],
  ["A fizzy drink loses its gas faster when it is warm.", "The solubility of a gas in a liquid increases with temperature.", "C", "The solubility of a gas decreases with temperature."],
  ["Crystallization gives a purer solid than simple evaporation.", "Impurities stay behind in the solution while crystals form.", "A", "Only the pure substance builds the crystal pattern."],
  ["Fast evaporation of sea water gives larger salt crystals.", "Crystals need time for their particles to arrange.", "D", "Fast evaporation gives smaller crystals."],
  ["Distillation is used to get acetone back from a mixture with water.", "Acetone and water are miscible liquids.", "B", "Miscibility is why they cannot be separated by a funnel; distillation works because of the gap in boiling points."],
  ["Liquids with the same boiling point can be separated by distillation.", "Distillation depends on a difference in boiling points.", "D", "With no difference both vaporise together."],
  ["The dyes of black ink separate on chromatography paper.", "Different dyes move up the paper at different speeds.", "A", "They interact differently with the paper and the solvent."],
  ["Kerosene and water cannot be separated using a separating funnel.", "Kerosene and water are immiscible and have different densities.", "D", "They form two layers, so a separating funnel works."],
  ["Naphthalene can be separated from common salt by sublimation.", "Common salt changes to vapour on gentle heating.", "C", "Salt does not sublime, which is why the method works."],
  ["An alloy cannot be separated into its metals by filtration.", "An alloy is a homogeneous mixture.", "A", "Its parts are mixed evenly at the level of particles."],
  ["Stainless steel rusts more easily than iron.", "Stainless steel contains chromium and nickel.", "D", "Chromium and nickel make it resist rusting."],
  ["A suspension can be separated by filtration.", "Its particles are smaller than the holes of the filter paper.", "C", "Suspension particles are too large to pass through."],
  ["Milk does not settle on standing.", "Milk is white in colour.", "B", "It does not settle because its particles are very small and evenly dispersed."],
  ["A torch beam is seen in foggy weather.", "Tiny water droplets in the air scatter light.", "A", "This is the Tyndall effect."],
  ["Salt solution shows the Tyndall effect.", "Salt particles are too small to scatter light.", "D", "So the beam cannot be seen in it."],
  ["In butter, water is dispersed in oil.", "Butter is a water in oil emulsion.", "A", "In a water in oil emulsion, water is the dispersed phase."],
];

export const MIX9_ASSERTIONS = arSet(rows.map((r) => [u(r[0]), u(r[1]), r[2], u(r[3])] as ArRow));
