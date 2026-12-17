import type { CompetencyQuestion } from "../types-custom";
import { u } from "./atom9Util";

// Class IX General Science, Earth as a System: 20 competency-based case studies of the CBSE pattern.
// A paragraph is followed by three questions of 1, 1 and 2 marks, so each case study carries 4 marks.

let k = 0;
type Part = { question: string; marks: number; answer: string; explanation?: string };
const q = (question: string, answer: string, marks: number, explanation?: string): Part => ({ question: u(question), marks, answer: u(answer), explanation: explanation ? u(explanation) : undefined });
const C = (caseTitle: string, caseDescription: string, subQuestions: [Part, Part, Part], diagram?: string): CompetencyQuestion => ({
  id: ++k, caseTitle: u(caseTitle), caseDescription: u(caseDescription), subQuestions, diagram,
});

export const EARTH9_COMPETENCY: CompetencyQuestion[] = [
  C("The lake and the sheep", "A mountain village has a lake fed by melting snow. Its sheep graze on the grass around the lake. For three winters there has been very little snow.",
    [q("Which sphere has been affected first?", "The cryosphere.", 1), q("What will happen to the level of the lake?", "It will fall.", 1), q("How will the sheep be affected and why?", "Less water gives less grass, so the sheep will have less food.", 2)]),
  C("A warm sea", "Records show that the water of the Arabian Sea has become warmer. Farmers nearby say the monsoon rains now come in a very uneven way.",
    [q("Which process increases when sea water is warmer?", "Evaporation.", 1), q("Which monsoon is affected?", "The southwest monsoon.", 1), q("Name two effects of an uneven monsoon.", "Floods in some regions and drought in others.", 2)]),
  C("Two roofs", "Meera kept one sheet of white metal and one sheet of black metal in the Sun for an hour. She then touched them carefully with a thermometer.",
    [q("Which sheet showed a higher temperature?", "The black sheet.", 1), q("Which sheet has a higher albedo?", "The white sheet.", 1), q("Explain the result.", "The black sheet reflects less and absorbs more radiation, so it heats up more.", 2)], "earth_albedo"),
  C("A solar pump", "A farmer installs solar panels of total area 4 m^{2}. The insolation is 1 kW m^{−2} and the panels work for 2 hours.",
    [q("What is meant by insolation?", "The amount of the Sun’s radiation reaching the Earth’s surface.", 1), q("How many seconds are there in 2 hours?", "7200 s.", 1), q("Find the solar energy falling on the panels.", "E = 1000 × 4 × 7200 = 28800000 J, that is 2.88 × 10^{7} J.", 2)]),
  C("City nights", "On a summer night a thermometer in the middle of a city reads 33 °C, while one in a village nearby reads 29 °C.",
    [q("What is this effect called?", "The urban heat island effect.", 1), q("Name one material that causes it.", "Concrete or asphalt.", 1), q("Give two reasons why the village is cooler.", "It has more shade and plants give out water by transpiration, which cools the air.", 2)]),
  C("Old houses, new houses", "In a hot town, families in thick mud houses sleep comfortably, while those in concrete houses feel hot late into the night.",
    [q("What is the giving out of absorbed heat called?", "Re-radiation.", 1), q("Which walls re-radiate more heat at night?", "The concrete walls.", 1), q("Suggest two ways to keep a concrete house cooler.", "Paint the roof white to reflect sunlight, and plant trees for shade.", 2)]),
  C("Rays and latitude", "A student shines a torch straight down on paper and then at a slant. The slanting beam makes a larger but dimmer patch.",
    [q("Which patch is like sunlight near the equator?", "The small bright patch.", 1), q("Which shape of the Earth causes this difference?", "Its spherical shape.", 1), q("Explain why the poles are cold.", "Near the poles the rays spread over a larger area, so each square metre gets less energy.", 2)], "earth_latitude"),
  C("Climbing a hill", "The temperature at the foot of a hill is 28 °C. A group climbs to a point 2 km higher.",
    [q("In which layer of the atmosphere are they?", "The troposphere.", 1), q("By about how much does temperature fall in 1 km?", "About 6.5 °C.", 1), q("Estimate the temperature at the higher point.", "Fall = 6.5 × 2 = 13 °C, so the temperature is about 15 °C.", 2)]),
  C("The thinning shield", "Scientists found that the ozone over Antarctica had become very thin. Countries then agreed to stop using certain chemicals.",
    [q("Which chemicals were responsible?", "Chlorofluorocarbons.", 1), q("Name the agreement.", "The Montreal Protocol.", 1), q("Why is the ozone layer important?", "It absorbs harmful ultraviolet rays that can damage eyes and skin and cause cancer.", 2)]),
  C("Evening in the valley", "In a Himalayan village, people notice a cool wind coming down from the slopes every evening.",
    [q("Name this wind.", "Mountain breeze.", 1), q("When does the valley breeze blow?", "During the day.", 1), q("How is the evening wind formed?", "The slopes cool faster than the valley floor, and the cool dense air flows down.", 2)], "earth_breeze"),
  C("A ship’s route", "A sailor notes that winds in the Northern Hemisphere do not blow straight from high to low pressure but curve.",
    [q("To which side are the winds deflected in the north?", "To the right.", 1), q("What causes the deflection?", "The rotation of the Earth.", 1), q("Name the pressure belts near 30° and 60° latitude.", "Sub-tropical high near 30° and sub-polar low near 60°.", 2)], "earth_belts"),
  C("A port in the far north", "A port in north western Europe lies very far north, yet its water does not freeze in winter.",
    [q("Which current reaches this region?", "The North Atlantic Drift.", 1), q("From which current does it extend?", "The Gulf Stream.", 1), q("How does this help people?", "The port stays free of ice, so ships can move and trade continues.", 2)]),
  C("After the cloudburst", "A short, very heavy rain fell on a bare hillside. Muddy water rushed down, and the wells nearby did not fill much.",
    [q("What is water flowing over the ground called?", "Run-off.", 1), q("What is water soaking into the ground called?", "Infiltration.", 1), q("Why did the wells not fill much?", "Most of the water ran off quickly and little of it soaked in to recharge groundwater.", 2)], "earth_water"),
  C("Reading a graph", "A graph of CO2 in the air shows 315 ppm in 1960 and 420 ppm in recent years, with a small yearly zigzag.",
    [q("What does ppm stand for?", "Parts per million.", 1), q("Name one human cause of the rise.", "Burning of fossil fuels.", 1), q("Find the percentage increase.", "Increase = 105 ppm. Percentage increase = ⟦105¦315⟧ × 100, which is about 33%.", 2)], "earth_keeling"),
  C("Pulses in rotation", "A farmer grows gram after wheat in the same field and finds that the next wheat crop needs less fertiliser.",
    [q("Which bacterium lives in the root nodules of gram?", "Rhizobium.", 1), q("What does it do?", "It fixes nitrogen of the air into ammonia.", 1), q("Why does the next crop need less fertiliser?", "Nitrogen compounds are left in the soil, which the wheat can use after nitrification.", 2)], "earth_nitrogen"),
  C("The green pond", "A pond next to heavily fertilised fields turned green, and after some days dead fish were seen floating.",
    [q("What is this process called?", "Eutrophication.", 1), q("Which extra substances reached the pond?", "Nitrates from fertilisers.", 1), q("Why did the fish die?", "The heavy growth of algae used up the oxygen dissolved in the water.", 2)]),
  C("Coral in trouble", "Divers report that a coral reef is losing its colour and shellfish have weak shells. The sea has become warmer and more acidic.",
    [q("Which gas dissolving in water makes it acidic?", "Carbon dioxide.", 1), q("What is this change called?", "Ocean acidification.", 1), q("Why does warming make the problem of CO2 in air worse?", "Warmer water absorbs less CO2, so more stays in the air and adds to warming.", 2)]),
  C("Clearing a forest", "A large forest was cleared to build a factory. In a few years the local rainfall reduced and soil washed away.",
    [q("Which process of plants that adds water vapour is reduced?", "Transpiration.", 1), q("Which gas increases in the air when trees are lost?", "Carbon dioxide.", 1), q("Why did the soil wash away?", "There were no roots to hold the soil together.", 2)]),
  C("Smog in winter", "On winter mornings a city is covered with a brown haze. Doctors report more breathing problems.",
    [q("What is this haze called?", "Smog.", 1), q("Which vehicle related cause forms it?", "Vehicle emissions reacting with sunlight.", 1), q("Suggest two ways to reduce it.", "Use public transport and switch to cleaner energy sources.", 2)]),
  C("A school campaign", "Students of a school decide to follow Mission LiFE. They switch off fans when leaving rooms, carry cloth bags and collect rain water.",
    [q("What does LiFE stand for?", "Lifestyle for Environment.", 1), q("Which country led this initiative?", "India.", 1), q("Explain how any two of their actions help the Earth system.", "Saving electricity means less fuel burnt and less CO2; collecting rain water helps recharge groundwater.", 2)]),
];
