import { arSet, type ArRow } from "./arHelper";
import { u } from "./atom9Util";

// Class IX General Science, Earth as a System: 20 assertion-reason questions for the separate Assertion section
// (different from the 25 inside the multiple-choice list).
// A = both true and R explains A, B = both true but R does not explain A, C = A true and R false, D = A false and R true.

const rows: ArRow[] = [
  ["A rise in air temperature can raise the sea level.", "Glaciers and polar ice melt faster in warmer air.", "A", "The melt water finally reaches the sea."],
  ["The solar constant is measured at the top of the atmosphere.", "The solar constant is about 1.4 kW m^{−2}.", "B", "Its value does not explain where it is measured; it is defined there so that no absorption has happened."],
  ["Gamma rays reach the ground in large amounts.", "Gamma rays have very high energy.", "D", "They are mostly filtered by the upper atmosphere."],
  ["UV protective glasses should be used in strong sunlight for long hours.", "Long exposure to UV rays can damage the eyes.", "A", "The glasses cut down the UV reaching the eyes."],
  ["Black soil warms up more than snow under the same Sun.", "Black soil has a lower albedo than snow.", "A", "It reflects less and absorbs more."],
  ["Melting of ice can speed up warming.", "The darker surface uncovered by melting absorbs more heat.", "A", "More absorbed heat melts more ice."],
  ["The Sun’s rays strike all latitudes at the same angle.", "The Earth is spherical in shape.", "D", "Because the Earth is a sphere, the angle differs with latitude."],
  ["Air is made mostly of oxygen.", "Oxygen is needed for respiration.", "D", "Air is mostly nitrogen, about 78%."],
  ["The stratosphere is calm with little vertical mixing.", "Temperature rises with height in the stratosphere.", "A", "Warmer air above colder air does not rise."],
  ["Wind is caused mainly by uneven heating of the Earth.", "Uneven heating sets up differences of pressure.", "A", "Air moves from high to low pressure."],
  ["A mountain breeze increases the loss of water from crops.", "It lowers the temperature at night.", "D", "Cooler air means less water is lost."],
  ["Air sinks near 30° N and 30° S.", "These are regions of low pressure.", "C", "Sinking air makes high pressure belts there."],
  ["Planetary winds have no effect on ocean water.", "Moving air rubs against the surface of the sea.", "D", "The friction drags the surface water and sets currents moving."],
  ["Gyres in the Northern Hemisphere turn clockwise.", "Gyres in the Southern Hemisphere also turn clockwise.", "C", "In the Southern Hemisphere they turn anticlockwise."],
  ["The water cycle links the cryosphere with the hydrosphere.", "Water evaporates from the oceans.", "B", "The link with the cryosphere is through melting ice, not through evaporation from oceans."],
  ["Sudden heavy rain recharges groundwater better than gentle rain.", "Sudden heavy rain produces more run-off.", "D", "Most of the water runs off instead of soaking in."],
  ["Nitrogen is essential for living organisms.", "It is needed to make proteins and nucleic acids.", "A", "Both are built using nitrogen."],
  ["Overuse of fertilisers is good for rivers and lakes.", "Extra nitrates cause algae to grow heavily.", "D", "The algal bloom harms the water body."],
  ["Warmer ocean water absorbs less carbon dioxide.", "The ocean is a sink of carbon.", "B", "Both are true, but being a sink does not explain why warm water holds less gas."],
  ["Planting trees helps to restore the carbon balance.", "Respiration by trees takes in carbon dioxide.", "C", "Trees take in CO2 by photosynthesis, not by respiration."],
];

export const EARTH9_ASSERTIONS = arSet(rows.map(([a, r, k, e]) => [u(a), u(r), k, u(e)] as ArRow));
