import type { CTopic } from "./carbonNotesTypes";

// Class IX General Science, Earth as a System. Topics 9 onwards: the biogeochemical cycles, human impact, solved problems,
// differences, facts, activities, competition corner and the mind map.

export const EARTH_B: CTopic[] = [
  {
    id: "es9", category: "Cycles", title: "Biogeochemical Cycles and the Water Cycle", heading: "Matter Goes Round",
    sub: "What a cycle is, and how climate change is altering the water cycle.",
    blocks: [
      { t: "ul", items: ["**Biogeochemical cycle:** the cyclic movement of matter and energy between the non-living (abiotic) and living (biotic) parts of the Earth.", "These cycles keep nutrients such as carbon, nitrogen and oxygen available for life."] },
      { t: "ul", items: ["**Water cycle:** the movement of water by evaporation, condensation, precipitation and flow back to water bodies.", "Water evaporates from water bodies and transpires from plants, condenses into clouds, returns as rain, hail or snow, runs off to the ocean or soaks into the ground.", "It dissolves minerals and carries nutrients to the oceans."] },
      { t: "dia", id: "earth_water" },
      { t: "h", s: "Effects of climate change" },
      { t: "ul", items: ["Warmer air holds more moisture: heavier rain and stronger monsoons in some areas, droughts elsewhere.", "Melting glaciers add water to rivers and in the long run raise sea level, threatening Mumbai and Chennai.", "Sudden intense rain gives more run-off, more soil erosion and less recharge of groundwater, which hurts farming in dry months."] },
    ],
  },
  {
    id: "es10", category: "Cycles", title: "Carbon Cycle", heading: "The Backbone of Life",
    sub: "Fast and slow cycles, and the rise of carbon dioxide.",
    blocks: [
      { t: "ul", items: ["**Carbon cycle:** the movement of carbon between the atmosphere (CO_{2}), biosphere, geosphere (carbonate rocks, coal, oil) and hydrosphere (dissolved CO_{2}, shells).", "Carbon is present in every protein, carbohydrate, fat and DNA molecule."] },
      { t: "dia", id: "earth_carbon" },
      { t: "ul", items: ["**Fast cycle (days to years):** photosynthesis turns CO_{2} into glucose; respiration and decomposition return CO_{2}.", "**Slow cycle (millions of years):** buried dead organisms become coal, oil and gas; burning them returns carbon as CO_{2} very quickly.", "The ocean absorbs CO_{2} as carbonate and bicarbonate ions, used by phytoplankton and shell forming organisms. Their remains store carbon on the ocean floor."] },
      { t: "h", s: "Rising carbon dioxide" },
      { t: "dia", id: "earth_keeling" },
      { t: "ul", items: ["CO_{2} has risen by about 35% since 1960 (315 ppm to 420 ppm) because of fossil fuels and deforestation. ppm means parts per million.", "The sawtooth pattern of the curve shows yearly dips, as plants of the Northern Hemisphere take in CO_{2} in their growing season.", "Carbon makes up about 49% of the dry weight of organisms. 71% of the world’s carbon is in the oceans and only about 1% in the atmosphere.", "Extra CO_{2} strengthens the greenhouse effect: global warming, melting ice, rising seas and extreme weather."] },
    ],
  },
  {
    id: "es11", category: "Cycles", title: "Nitrogen Cycle", heading: "Fixing the Air",
    sub: "The five steps and the bacteria that do them.",
    blocks: [
      { t: "ul", items: ["Nitrogen is needed to make proteins and nucleic acids.", "The atmosphere is its largest store, but N_{2} gas is not reactive and must first be turned into soluble compounds.", "**Nitrogen cycle:** the movement of nitrogen between air, soil, water and living organisms."] },
      { t: "dia", id: "earth_nitrogen" },
      { t: "table", head: ["Step", "What happens", "Who does it"], rows: [["Nitrogen fixation", "N_{2} is turned into ammonia", "**Rhizobium** (root nodules of legumes), **Azotobacter** (soil); lightning fixes a little as nitrogen oxides"], ["Nitrification", "Ammonia → nitrite → nitrate", "**Nitrosomonas**, then **Nitrobacter**"], ["Assimilation", "Plants absorb nitrogen compounds; animals get them by eating", "Plants and animals"], ["Ammonification", "Dead matter and wastes return ammonia to the soil", "Decomposers such as bacteria and fungi"], ["Denitrification", "Nitrates are turned back into N_{2}", "**Pseudomonas**"]] },
      { t: "note", title: "Bread from Air", s: "The **Haber-Bosch process** (early 1900s) fixes atmospheric nitrogen into ammonia for fertilisers. It helped the Green Revolution, but uses 1 to 2% of the world’s energy, and overuse of fertilisers harms soil and water." },
    ],
  },
  {
    id: "es12", category: "Cycles", title: "Oxygen Cycle", heading: "Used and Restored",
    sub: "What takes oxygen out of the air and what puts it back.",
    blocks: [
      { t: "ul", items: ["**Oxygen cycle:** the movement of oxygen between the atmosphere, land, oceans and living organisms.", "Free oxygen is about 21% of the air.", "Respiration and combustion use oxygen and release CO_{2}.", "Photosynthesis restores oxygen.", "Oxygen also occurs in metal oxides, minerals and CO_{2}."] },
      { t: "dia", id: "earth_oxygen" },
      { t: "key", title: "What if photosynthesis stopped?", s: "Oxygen would fall, CO_{2} would rise and food chains would collapse." },
    ],
  },
  {
    id: "es13", category: "Human impact", title: "Human Impact and Restoring Balance", heading: "What We Disturb, What We Can Do",
    sub: "Acidification, eutrophication, smog, deforestation and remedies.",
    blocks: [
      { t: "ul", items: ["**Ocean acidification:** the sea water becoming more acidic as extra CO_{2} dissolves in it. It threatens plankton and coral reefs. Warmer water also absorbs less CO_{2}.", "**Eutrophication:** the heavy growth of algae in water bodies caused by extra nutrients such as nitrates from fertilisers. The algae use up oxygen and fish die.", "**Smog:** the polluted haze formed when vehicle emissions react with sunlight, along with harmful ozone near the ground.", "Burning fossil fuels and cutting forests overload the natural carbon sinks (forests and oceans) and increase warming."] },
      { t: "h", s: "Effects of deforestation" },
      { t: "ul", items: ["Less photosynthesis: more CO_{2} and less O_{2}.", "Less transpiration: less local rainfall and changes in river flow.", "Changed albedo of the surface.", "Soil erosion without roots, and loss of habitats and biodiversity."] },
      { t: "h", s: "Restoring the balance" },
      { t: "ul", items: ["Global cooperation: the Montreal Protocol is succeeding; the Kyoto Protocol and the Paris Agreement have been less successful.", "Saving energy, using solar and wind power, planting trees, saving water and farming sustainably.", "Reducing waste, reusing and recycling."] },
      { t: "note", title: "Mission LiFE", s: "**Lifestyle for Environment** is a global initiative led by India, introduced in 2021. It encourages mindful, eco friendly ways of living." },
    ],
  },
  {
    id: "es14", category: "Numericals", title: "Solved Problems", heading: "Energy in Numbers",
    sub: "Five worked examples.",
    blocks: [
      { t: "ex", title: "Example 2", q: "A 2 m^{2} solar panel receives 1 kW m^{−2} for 5 hours and turns 20% of it into electricity. Find the electrical energy.", steps: ["Incident energy = 1000 × 2 × 5 × 3600 = 3.6 × 10^{7} J", "Electricity = 20% of 3.6 × 10^{7} J"], ans: "7.2 × 10^{6} J (2 kWh)" },
      { t: "ex", title: "Example 3", q: "The solar constant is 1.4 kW m^{−2}. How much energy reaches 1 m^{2} at the top of the atmosphere in one minute?", steps: ["E = 1400 × 1 × 60"], ans: "84000 J" },
      { t: "ex", title: "Example 4", q: "The temperature at the ground is 30 °C. Estimate it at a height of 4 km in the troposphere.", steps: ["Fall in temperature = 6.5 × 4 = 26 °C", "Temperature = 30 − 26"], ans: "About 4 °C" },
      { t: "ex", title: "Example 5", q: "Of 100 units of sunlight, how much does snow of albedo 0.85 reflect and how much does it absorb?", steps: ["Reflected = 0.85 × 100 = 85 units", "Absorbed = 100 − 85 = 15 units"], ans: "85 units reflected, 15 units absorbed." },
      { t: "ex", title: "Example 6", q: "CO_{2} rose from 315 ppm to 420 ppm. Find the percentage increase.", steps: ["Increase = 420 − 315 = 105 ppm", "Percentage = ⟦105¦315⟧ × 100"], ans: "About 33% (one third)" },
    ],
  },
  {
    id: "es15", category: "Differences", title: "Important Differences", heading: "Side by Side",
    sub: "The comparisons most often asked.",
    blocks: [
      { t: "table", head: ["Valley breeze", "Mountain breeze"], rows: [["Blows during the day", "Blows at night"], ["Slopes are warmer than the valley floor", "Slopes are cooler than the valley floor"], ["Air moves up the slopes", "Air flows down into the valley"]] },
      { t: "table", head: ["Troposphere", "Stratosphere"], rows: [["0 to 12 km", "12 to 50 km"], ["Temperature falls with height", "Temperature rises with height"], ["All weather occurs here", "Has the ozone layer; calm, with little mixing"]] },
      { t: "table", head: ["High albedo", "Low albedo"], rows: [["Reflects most sunlight", "Absorbs most sunlight"], ["Stays cool", "Heats up quickly"], ["Snow, ice", "Black soil, ocean water, asphalt"]] },
      { t: "table", head: ["Nitrification", "Denitrification"], rows: [["Ammonia → nitrite → nitrate", "Nitrate → nitrogen gas"], ["Nitrosomonas, Nitrobacter", "Pseudomonas"], ["Makes nitrogen available to plants", "Returns nitrogen to the air"]] },
      { t: "table", head: ["Solar constant", "Insolation"], rows: [["At the top of the atmosphere", "At the Earth’s surface"], ["About 1.4 kW m^{−2}", "At most about 1 kW m^{−2} under a clear sky"], ["Before absorption and scattering", "After losses in the atmosphere"]] },
    ],
  },
  {
    id: "es16", category: "Important facts", title: "Important Facts", heading: "Points That Get Asked",
    sub: "Facts drawn from the textbook questions.",
    blocks: [
      { t: "ul", items: ["Biogeochemical cycles recycle nutrients between living and non-living parts; they do not create new elements.", "The Earth is warmed mainly because its surface absorbs sunlight and re-radiates it as infrared, which greenhouse gases trap.", "A mountain of bare rock heats and cools faster than a grassy one, so its night breeze is colder. Grass holds moisture and keeps the temperature moderate.", "Winds, storms and rain occur in the troposphere, because it is heated from the ground, so warm air rises and mixes.", "Without the nitrogen cycle, plants could not make proteins and nucleic acids, and food chains would fail.", "Extra CO_{2} is harmful even though plants need it: it strengthens the greenhouse effect and makes oceans acidic.", "Heat leaves the Earth’s surface as infrared radiation. This balances the incoming energy, while partial trapping keeps the Earth fit for life.", "If the Earth were a flat disc facing the Sun, sunlight would fall almost evenly, so pressure belts and planetary winds would be very weak.", "A rise in air temperature melts ice (cryosphere), raises sea level and changes rainfall (hydrosphere) and destroys habitats and coral reefs (biosphere)."] },
    ],
  },
  {
    id: "es17", category: "Activities", title: "Activities", heading: "Look and Find Out",
    sub: "Two activities with what is seen and why.",
    blocks: [
      { t: "act", title: "Activity 1: linked spheres", steps: ["Look at a landscape picture with mountains, snow, a lake, grass and sheep.", "Mark one example of each sphere and trace how snow becomes lake water."], see: ["Snow melts into the lake, the lake supports the grass, and the grass feeds the sheep."], why: ["The spheres exchange matter and energy, so less snow means less water and less grass."] },
      { t: "act", title: "Activity 2: albedo of surfaces", steps: ["Place thermometers under white paper, black paper and soil in the Sun.", "Read the temperatures after 20 minutes."], see: ["The black paper shows the highest temperature and the white paper the lowest."], why: ["Dark surfaces have a low albedo, so they absorb more radiation and heat up more."] },
    ],
  },
  {
    id: "es18", category: "Competition", title: "Competition Corner", heading: "A Step Beyond",
    sub: "Extra results for exam questions on the Earth system.",
    blocks: [
      { t: "eq", lines: ["Energy received = intensity × area × time", "1 kWh = 3.6 × 10^{6} J", "Fall of temperature in the troposphere = 6.5 °C per km", "Absorbed fraction = 1 − albedo", "Speed of EM waves in vacuum = 3 × 10^{8} m s^{−1}"] },
      { t: "ex", title: "Example 7", q: "Find the time sunlight takes to travel 1.5 × 10^{11} m to the Earth.", steps: ["t = ⟦1.5 × 10^{11}¦3 × 10^{8}⟧"], ans: "500 s, that is about 8 minutes 20 seconds." },
      { t: "ex", title: "Example 8", q: "A roof of 10 m^{2} gets an average insolation of 0.5 kW m^{−2} for 6 hours a day. Find the daily solar energy in kWh.", steps: ["Energy = 0.5 × 10 × 6"], ans: "30 kWh" },
      { t: "ex", title: "Example 9", q: "A surface absorbs 70% of sunlight. Find its albedo.", steps: ["Albedo = 1 − 0.70"], ans: "0.30" },
      { t: "ex", title: "Example 10", q: "Which bacteria does a farmer rely on when growing pulses to cut the use of fertiliser?", steps: ["Pulses are legumes, with nodules on their roots."], ans: "Rhizobium, which fixes atmospheric nitrogen into ammonia." },
    ],
  },
  {
    id: "es19", category: "Revision", title: "Mind Map and Quick Check", heading: "The Chapter at a Glance",
    sub: "One picture of the whole chapter, then a few quick questions.",
    blocks: [
      { t: "mindmap" },
      { t: "qa", title: "Check yourself", items: [["Which sphere do glaciers belong to?", "The cryosphere."], ["In which layer does weather occur?", "The troposphere."], ["Which way are winds deflected in the Northern Hemisphere?", "To the right."], ["Which bacteria turn nitrates back into nitrogen gas?", "Pseudomonas."]] },
    ],
  },
];
