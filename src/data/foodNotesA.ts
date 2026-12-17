import type { CTopic } from "./carbonNotesTypes";

// Class IX Biology, Improvement in Food Resources. From the teacher's notes, which follow the NCERT chapter.
// Topics 1 to 8: crops, variety improvement, nutrients, manure and fertilisers, irrigation, cropping patterns, protection, storage.

export const FOOD_A: CTopic[] = [
  {
    id: "fd1", category: "Basics", title: "Food for a Growing Country", heading: "Why Production Must Rise",
    sub: "Revolutions, food security and sustainable production.",
    blocks: [
      { t: "p", s: "We get food from plants and animals. It gives us carbohydrates, proteins, fats, vitamins and minerals. India’s population keeps growing but the farmed land cannot be increased much, so the production of crops and livestock has to become more efficient." },
      { t: "table", head: ["Revolution", "What it increased"], rows: [["Green", "Food grain production (M. S. Swaminathan is known as its father)"], ["White", "Milk"], ["Blue", "Fish"], ["Yellow", "Oil seeds"], ["Golden", "Horticulture (fruits and vegetables) and honey"]] },
      { t: "ul", items: ["**Sustainable food production:** increasing food production without degrading the environment or disturbing the balances that maintain it.", "**Food security:** the situation in which food is available to all and everyone has access to it."] },
      { t: "p", s: "From 1952 to 2010 food grain production rose four times while the cultivable land rose by only 25%. Good seed, proper nutrition and crop protection made this possible. Hunger comes from low production and also from people not having the money to buy food." },
    ],
  },
  {
    id: "fd2", category: "Crops", title: "Kinds of Crops", heading: "By Nutrition and by Season",
    sub: "Kharif, rabi and zaid.",
    blocks: [
      { t: "table", head: ["Crop group", "Gives", "Examples"], rows: [["Cereals", "Carbohydrates", "Wheat, rice, maize, millets, sorghum"], ["Pulses", "Proteins", "Gram, pea, black gram, green gram, pigeon pea, lentil"], ["Oilseeds", "Fats", "Soyabean, groundnut, sesame, castor, mustard, linseed, sunflower"], ["Vegetables, spices, fruits", "Vitamins and minerals", "Spinach, turmeric, mango"], ["Fibre crops", "Fibre", "Cotton, jute"], ["Fodder crops", "Food for livestock", "Berseem, oats, Sudan grass"]] },
      { t: "table", head: ["Season", "Months", "Examples"], rows: [["Kharif (rainy)", "June to October", "Paddy, soyabean, pigeon pea, maize, cotton, green gram, black gram"], ["Rabi (winter)", "November to April", "Wheat, gram, peas, mustard, linseed"], ["Zaid (summer)", "March to June", "Watermelon, cucumber"]] },
    ],
  },
  {
    id: "fd3", category: "Variety improvement", title: "Crop Variety Improvement", heading: "Choosing Better Seed",
    sub: "Hybridisation and genetic modification.",
    blocks: [
      { t: "dia", id: "food_activities" },
      { t: "p", s: "Crop yield depends on the seed, the climate, the quality of the soil and the water available." },
      { t: "table", head: ["Aim of improvement", "What it means"], rows: [["Higher yield", "More produce from each acre"], ["Improved quality", "Baking quality in wheat, protein in pulses, oil in oilseeds, keeping quality in fruits"], ["Biotic and abiotic resistance", "Resistance to diseases, insects and nematodes, and to drought, salinity, water logging, heat, cold and frost"], ["Change in maturity duration", "A shorter duration allows more crops in a year and lowers cost"], ["Wider adaptability", "One variety grows well in different conditions"], ["Desirable agronomic characters", "Tallness and branching in fodder crops, dwarfness in cereals"]] },
      { t: "ul", items: ["**Hybridisation:** crossing between genetically dissimilar plants to produce a new useful variety.", "**Genetic modification:** introducing a gene that gives the desired character, which results in a genetically modified crop."] },
      { t: "table", head: ["Kind of hybridisation", "Crossing between"], rows: [["Intervarietal", "Different varieties"], ["Interspecific", "Two species of the same genus"], ["Intergeneric", "Different genera"]] },
    ],
  },
  {
    id: "fd4", category: "Nutrients", title: "Plant Nutrients", heading: "Sixteen Essential Nutrients",
    sub: "Macronutrients and micronutrients.",
    blocks: [
      { t: "ul", items: ["**Macronutrients:** nutrients needed in large quantities.", "**Micronutrients:** nutrients needed in small quantities."] },
      { t: "table", head: ["Source", "Macronutrients", "Micronutrients"], rows: [["Air", "Carbon, oxygen", "none"], ["Water", "Hydrogen, oxygen", "none"], ["Soil", "Nitrogen, phosphorus, potassium, calcium, magnesium, sulphur", "Iron, manganese, boron, zinc, copper, molybdenum, chlorine"]] },
      { t: "p", s: "Carbon, hydrogen and oxygen are called framework elements. A shortage of nutrients affects growth, reproduction and resistance to disease. Farmers supply them with manure and fertilisers." },
      { t: "p", s: "A farmer’s money decides the practice followed: no cost, low cost or high cost production." },
    ],
  },
  {
    id: "fd5", category: "Manure and fertilisers", title: "Manure and Fertilisers", heading: "Feeding the Soil",
    sub: "Compost, vermicompost, green manure and biofertilisers.",
    blocks: [
      { t: "ul", items: ["**Manure:** a source of organic matter and nutrients made by the decomposition of animal excreta and plant waste.", "**Fertilisers:** commercially produced plant nutrients.", "**Biofertilisers:** living organisms used to increase soil fertility."] },
      { t: "p", s: "Manure enriches the soil, holds water in sandy soil, and helps drainage in clayey soil. Using it recycles biological waste." },
      { t: "table", head: ["Kind of manure", "How it is made"], rows: [["Compost", "Farm and kitchen waste, dung and straw decompose in pits"], ["Vermicompost", "Earthworms speed up the decomposition"], ["Green manure", "Sun hemp or guar is grown and ploughed into the soil, adding nitrogen and phosphorus"]] },
      { t: "p", s: "Examples of biofertilisers are Anabaena, Nostoc, Rhizobium, blue green algae and Azolla." },
      { t: "table", head: ["Manure", "Fertiliser"], rows: [["Partly decayed plant and animal waste", "A salt or organic compound containing nutrients"], ["Not nutrient specific", "Nutrient specific, such as nitrogen, phosphorus or potassium"], ["Adds humus to the soil", "Adds no humus"], ["Nutrients are released slowly", "Dissolves in water and is absorbed quickly"], ["Bulky to store and carry", "Easy to store, carry and apply"]] },
      { t: "key", title: "Care with fertilisers", s: "Too much fertiliser, or too much irrigation after it, washes nutrients into water bodies and causes pollution. Long use lowers soil fertility because organic matter is not replaced and soil microbes are harmed. Fertilisers are also costly." },
    ],
  },
  {
    id: "fd6", category: "Irrigation", title: "Irrigation", heading: "Water at the Right Time",
    sub: "Wells, canals, rivers, tanks and rain water.",
    blocks: [
      { t: "ul", items: ["**Irrigation:** the technique of supplying water to crops in the fields.", "**Drought:** a shortage of water caused by scanty or irregular rain."] },
      { t: "p", s: "Irrigation helps seeds to germinate and helps plants to take up nutrients from the soil. A good system wastes little water and is inexpensive." },
      { t: "table", head: ["Source", "How water is supplied"], rows: [["Wells", "Dug wells collect water from water bearing strata; tube wells draw it from deeper strata by pumps"], ["Canals", "Main canals from rivers or reservoirs divide into branches and distributaries"], ["River lift systems", "Water is drawn directly from rivers"], ["Tanks", "Small reservoirs that store the run off of small catchments"], ["Rain water harvesting and watershed management", "Small check dams raise ground water and reduce soil erosion"]] },
    ],
  },
  {
    id: "fd7", category: "Cropping patterns", title: "Cropping Patterns", heading: "Getting More from a Field",
    sub: "Mixed cropping, inter-cropping and crop rotation.",
    blocks: [
      { t: "ul", items: ["**Mixed cropping:** growing two or more crops at the same time on the same piece of land.", "**Inter-cropping:** growing two or more crops at the same time on the same field in a definite pattern.", "**Crop rotation:** growing different crops on a piece of land in a planned succession."] },
      { t: "dia", id: "food_cropping" },
      { t: "table", head: ["Pattern", "Examples", "Advantages"], rows: [["Mixed cropping", "Wheat with gram, wheat with mustard, groundnut with sunflower", "Less risk of total failure, better use of soil, legumes add nitrogen"], ["Inter-cropping", "Soyabean with maize, bajra with cowpea", "Nutrients are fully used and pests do not spread to the whole crop"], ["Crop rotation", "A cereal followed by a legume", "Fertility improves, pests are controlled, two or three crops in a year"]] },
      { t: "p", s: "A difficulty of mixed cropping is that labour saving machines cannot be used easily." },
    ],
  },
  {
    id: "fd8", category: "Protection", title: "Crop Protection", heading: "Weeds, Pests and Diseases",
    sub: "What harms a crop and how it is stopped.",
    blocks: [
      { t: "ul", items: ["**Weeds:** unwanted plants in a cultivated field.", "**Weeding:** the removal of weeds from a crop field.", "**Pest:** an organism that damages plants.", "**Pesticides:** chemicals that kill pests."] },
      { t: "p", s: "Weeds such as Xanthium (gokhroo), Parthenium (gajar ghas) and Cyperus rotundus (motha) take nutrients, light, water and space. They are removed by hand, with a khurpa, with weedicides such as 2,4-D, or by biological control, for example cochineal insects against Opuntia." },
      { t: "p", s: "Insect pests cut roots, stems and leaves, suck the cell sap, or bore into stems and fruits. Pesticides also kill friendly insects, pollute the environment and can harm animals that eat the crop." },
      { t: "p", s: "Diseases are caused by bacteria, fungi and viruses carried by soil, water and air: black stem rust and loose smut of wheat, late blight of potato, yellow vein mosaic of lady’s finger. Resistant varieties, sowing at the right time, crop rotation and mixed cropping help to control them. Bordeaux mixture (copper sulphate and lime) is used against fungi." },
    ],
  },
  {
    id: "fd9", category: "Storage", title: "Storage of Grains", heading: "Saving the Harvest",
    sub: "Why grain is lost in store and how to prevent it.",
    blocks: [
      { t: "p", s: "Grain is stored so that it is available all year, can be sent to distant places and can be kept for emergencies." },
      { t: "dia", id: "food_storage" },
      { t: "ul", items: ["Storage loss means lower quality, lower weight, poor germination, loss of colour and a poor market price.", "Keep grain dry in a well ventilated place.", "Tin containers keep mice out.", "Chemicals against rats and insects must not contaminate the grain."] },
      { t: "table", head: ["Food", "Examples", "How stored"], rows: [["Perishable (spoils quickly)", "Fruits, vegetables, fish, meat, milk", "Cold storage"], ["Non perishable (very little water)", "Grain, flour, sugar, spices", "Dry storage in gunny bags or silos"]] },
      { t: "ul", items: ["**Organic farming:** farming without chemical fertilisers and pesticides, using organic manure and recycled farm waste."] },
      { t: "p", s: "It uses blue green algae as biofertiliser, neem leaves and turmeric to protect stored grain, and healthy cropping patterns." },
    ],
  },
];
