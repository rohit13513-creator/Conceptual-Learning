import type { ShortQuestion } from "../types-custom";
import { u } from "./atom9Util";

// Class IX Biology, Improvement in Food Resources: 40 two-mark questions and 20 three-mark questions.
// No slash and no em dash.

const make = (rows: string[][]): ShortQuestion[] => rows.map(([question, answer, ...points], i) => ({ id: i + 1, question: u(question), answer: u(answer), keyPoints: points.map((k) => u(k + ": 1 mark")) }));

export const FOOD9_VERY_SHORT: ShortQuestion[] = make([
 [
  "Why is it necessary to increase food production in India?",
  "The population is large and growing while the cultivated land cannot be increased much, so each field and animal must give more.",
  "Growing population raises demand",
  "Cultivated land is limited"
 ],
 [
  "What is sustainable food production?",
  "It is increasing food production without degrading the environment or disturbing the balances that maintain it.",
  "Production is increased",
  "The environment is not damaged"
 ],
 [
  "What is food security?",
  "Food security is the situation in which food is available to all and everyone has access to it.",
  "Food available to all",
  "Everyone has access to it"
 ],
 [
  "Give two reasons for hunger and malnutrition.",
  "Food may not be produced in enough quantity, and many people do not have money to buy it.",
  "Low production",
  "Lack of purchasing power"
 ],
 [
  "Name two cereals and the nutrient they mainly give.",
  "Wheat and rice mainly give carbohydrates.",
  "Two cereals such as wheat and rice",
  "Carbohydrates"
 ],
 [
  "What are fodder crops? Give one example.",
  "Crops grown as food for livestock are fodder crops, for example berseem.",
  "Food for livestock",
  "An example such as berseem"
 ],
 [
  "Differentiate between kharif and rabi crops.",
  "Kharif crops grow in the rainy season from June to October, while rabi crops grow in winter from November to April.",
  "Kharif: June to October",
  "Rabi: November to April"
 ],
 [
  "What is hybridisation?",
  "Hybridisation is crossing between genetically dissimilar plants to produce a new useful variety.",
  "Crossing of dissimilar plants",
  "A new useful variety is produced"
 ],
 [
  "What is a genetically modified crop?",
  "A crop in which a gene giving a desired character has been introduced is a genetically modified crop.",
  "A gene is introduced",
  "It gives a desired character"
 ],
 [
  "Why is a short maturity duration useful?",
  "It lets farmers grow more than one crop in a year and lowers the cost of production.",
  "More crops in a year",
  "Lower cost"
 ],
 [
  "What are biotic and abiotic stresses?",
  "Biotic stresses are caused by living things such as insects and diseases. Abiotic stresses are non living, such as drought and salinity.",
  "Biotic with an example",
  "Abiotic with an example"
 ],
 [
  "What are macronutrients? Give two examples.",
  "Nutrients needed by plants in large quantities are macronutrients, for example nitrogen and potassium.",
  "Needed in large quantities",
  "Two examples"
 ],
 [
  "What are micronutrients? Give two examples.",
  "Nutrients needed in small quantities are micronutrients, for example zinc and boron.",
  "Needed in small quantities",
  "Two examples"
 ],
 [
  "What is manure?",
  "Manure is a source of organic matter and nutrients made by the decomposition of animal excreta and plant waste.",
  "Organic matter and nutrients",
  "Made by decomposition of waste"
 ],
 [
  "What is vermicompost?",
  "Compost prepared by using earthworms to speed up the decomposition of plant and animal refuse is vermicompost.",
  "Earthworms are used",
  "Decomposition of refuse is hastened"
 ],
 [
  "What is green manure?",
  "Plants such as sun hemp grown and ploughed back into the soil form green manure, which adds nitrogen and phosphorus.",
  "Plants are ploughed into soil",
  "Soil is enriched"
 ],
 [
  "Name two biofertilisers.",
  "Rhizobium and Anabaena are living organisms used as biofertilisers.",
  "Rhizobium",
  "Anabaena or blue green algae"
 ],
 [
  "Why are fertilisers absorbed quickly by plants?",
  "They are soluble in water, so the roots can take them up easily, and they are rich in nutrients.",
  "Soluble in water",
  "Easily taken up by roots"
 ],
 [
  "What is drought?",
  "Drought is a condition of water shortage caused by scanty or irregular rainfall.",
  "Shortage of water",
  "Scanty or irregular rain"
 ],
 [
  "State two features of a good irrigation system.",
  "It should waste little or no water and should be inexpensive.",
  "Little wastage of water",
  "Economical"
 ],
 [
  "What is mixed cropping? Give one example.",
  "Growing two or more crops at the same time on the same land, such as wheat with gram.",
  "Two or more crops together",
  "An example"
 ],
 [
  "What is crop rotation?",
  "Growing different crops on a piece of land in a planned succession is crop rotation.",
  "Different crops in turn",
  "Planned succession"
 ],
 [
  "What are weeds? Give one example.",
  "Unwanted plants growing in a cultivated field are weeds, for example Parthenium.",
  "Unwanted plants in a field",
  "An example"
 ],
 [
  "What is biological control of weeds?",
  "Using insects or other organisms that destroy the weeds without harming the crop, such as cochineal insects on Opuntia.",
  "Organisms destroy the weeds",
  "Crop is not harmed"
 ],
 [
  "How do insect pests damage plants? State two ways.",
  "They cut roots, stems and leaves, and they suck the cell sap.",
  "Cutting plant parts",
  "Sucking sap or boring"
 ],
 [
  "Name two plant diseases and their crops.",
  "Black stem rust affects wheat and late blight affects potato.",
  "Rust of wheat",
  "Late blight of potato"
 ],
 [
  "Name two biotic factors that spoil stored grain.",
  "Insects and rodents, as well as fungi, mites and bacteria.",
  "Insects or rodents",
  "Fungi, mites or bacteria"
 ],
 [
  "What is organic farming?",
  "Farming without chemical fertilisers and pesticides, using organic manure and recycled farm waste.",
  "No chemical fertilisers or pesticides",
  "Organic manure and farm waste"
 ],
 [
  "What is animal husbandry?",
  "It is the scientific management of livestock, including feeding, breeding and disease control.",
  "Scientific management of livestock",
  "Feeding, breeding and disease control"
 ],
 [
  "Differentiate between milch and draught animals.",
  "Milch animals are kept for milk, while draught animals are used for farm work.",
  "Milch: milk",
  "Draught: farm work"
 ],
 [
  "What is the lactation period? How does it affect milk yield?",
  "It is the period of milk production after the birth of a calf; a longer period gives more milk.",
  "Period of milk production after calving",
  "Longer period, more milk"
 ],
 [
  "What are roughage and concentrates?",
  "Roughage is feed rich in fibre; concentrates are low in fibre and rich in proteins and other nutrients.",
  "Roughage is mainly fibre",
  "Concentrates are rich in protein"
 ],
 [
  "Differentiate between layers and broilers.",
  "Layers are birds reared for eggs and broilers are birds reared for meat.",
  "Layers: eggs",
  "Broilers: meat"
 ],
 [
  "State two desirable traits sought in cross bred poultry.",
  "Tolerance to high temperature and low maintenance needs.",
  "Summer adaptation",
  "Low maintenance"
 ],
 [
  "What is mariculture?",
  "Cultivation of marine organisms in sea water, usually for sale, is mariculture.",
  "Marine organisms are cultivated",
  "In their natural sea habitat"
 ],
 [
  "What is aquaculture?",
  "Breeding, rearing and harvesting of fish and other organisms in water is aquaculture.",
  "Breeding and rearing in water",
  "Harvesting of fish and other organisms"
 ],
 [
  "Why is fish a valuable food?",
  "It is a cheap source of animal protein and supplies omega 3 fatty acids.",
  "Cheap animal protein",
  "Omega 3 fatty acids"
 ],
 [
  "What is an apiary?",
  "A bee farm set up for the commercial production of honey is an apiary.",
  "A bee farm",
  "Commercial honey production"
 ],
 [
  "What is pasturage?",
  "The flowers available to bees for collecting nectar and pollen are the pasturage.",
  "Flowers available to bees",
  "Source of nectar and pollen"
 ],
 [
  "Why is the Italian bee preferred by honey producers?",
  "It collects much honey, stings less, stays long in the hive and breeds well.",
  "High honey collection",
  "Stings less or breeds well"
 ]
]);

export const FOOD9_SHORT: ShortQuestion[] = make([
 [
  "Explain any three factors for which crop varieties are improved.",
  "Varieties are improved for higher yield, better quality of the produce, and resistance to biotic and abiotic stresses such as diseases and drought.",
  "Higher yield",
  "Improved quality",
  "Resistance to stresses"
 ],
 [
  "What are the three kinds of hybridisation?",
  "Intervarietal crossing is between varieties, interspecific between two species of one genus, and intergeneric between different genera.",
  "Intervarietal",
  "Interspecific",
  "Intergeneric"
 ],
 [
  "State three benefits of manure to the soil.",
  "Manure adds nutrients and organic matter, increases water holding capacity of sandy soil and improves drainage of clayey soil.",
  "Adds nutrients and organic matter",
  "Holds water in sandy soil",
  "Improves drainage in clayey soil"
 ],
 [
  "Give three differences between manure and fertilisers.",
  "Manure is decayed natural waste, adds humus and releases nutrients slowly. Fertilisers are made in factories, add no humus and are absorbed quickly.",
  "Source: natural waste or factory",
  "Humus added or not",
  "Slow or quick release"
 ],
 [
  "State three precautions needed in using fertilisers.",
  "Use the proper amount, apply at the right time, and avoid heavy irrigation that washes them away into water bodies.",
  "Proper quantity",
  "Proper time",
  "Prevent washing away"
 ],
 [
  "Name the three cropping patterns and define each briefly.",
  "Mixed cropping grows crops together; inter-cropping grows them together in a row pattern; crop rotation grows different crops one after another.",
  "Mixed cropping",
  "Inter-cropping",
  "Crop rotation"
 ],
 [
  "State three advantages of inter-cropping.",
  "Nutrients are used fully, pests and diseases do not spread to the whole crop, and both crops give better returns.",
  "Full use of nutrients",
  "Pests do not spread",
  "Better returns"
 ],
 [
  "Why are weeds harmful? Give three reasons.",
  "They use up nutrients, light and water, take space meant for the crop, and spread fast because they make many seeds.",
  "Compete for nutrients and water",
  "Occupy space and lower quality",
  "Spread quickly"
 ],
 [
  "How can weeds be removed? Give three methods.",
  "By hand or with a khurpa, by weedicides such as 2,4-D, and by biological control with insects that eat the weed.",
  "Mechanical removal",
  "Chemical weedicides",
  "Biological control"
 ],
 [
  "State three disadvantages of pesticides.",
  "They destroy friendly insects, pollute the environment and can affect animals and the quality of food.",
  "Kill useful insects",
  "Cause pollution",
  "Affect animals and food quality"
 ],
 [
  "What steps are taken before and during storage of grain?",
  "The grain is cleaned and dried, the store is kept free from moisture and ventilated, and rats and insects are controlled without contaminating the grain.",
  "Cleaning and drying",
  "Dry ventilated store",
  "Safe control of pests"
 ],
 [
  "Why do farmers store food grains? Give three reasons.",
  "So that grain is available all year, can reach distant places and can be kept for emergencies.",
  "Supply all year",
  "Distribution to far places",
  "Buffer stock"
 ],
 [
  "State three features of a good cattle shed.",
  "It should be roofed and well ventilated, protect from rain, heat and cold, and have a sloping floor that stays dry.",
  "Roofed and ventilated",
  "Protects from weather",
  "Sloping dry floor"
 ],
 [
  "Why is cross breeding done in cattle? Explain with an example.",
  "Exotic breeds such as Jersey give milk for longer, local breeds such as Sahiwal resist disease; crossing them joins both qualities.",
  "Exotic breeds: long lactation",
  "Indigenous breeds: disease resistance",
  "Cross bred animal has both"
 ],
 [
  "How do egg production and broiler production differ in management?",
  "Broilers need protein rich feed with fat and care to avoid death and poor carcass quality; layers need enough space, light and feed for egg laying.",
  "Feed of broilers",
  "Space and light for layers",
  "Care of carcass quality or egg laying"
 ],
 [
  "How are diseases of poultry caused and prevented?",
  "They are caused by viruses, bacteria, fungi, parasites and poor diet. Hygiene and vaccination prevent them.",
  "Causes",
  "Hygiene",
  "Vaccination"
 ],
 [
  "What is composite fish culture? State one advantage and one problem.",
  "Five or six fish species with different food habits are reared in one pond. All food is used, but good quality seed is hard to get.",
  "Different species in one pond",
  "No competition, higher yield",
  "Lack of good seed"
 ],
 [
  "Distinguish between capture fishing, mariculture and aquaculture.",
  "Capture fishing takes fish from natural waters, mariculture cultivates marine organisms in the sea, and aquaculture rears organisms in any water.",
  "Capture fishing",
  "Mariculture",
  "Aquaculture"
 ],
 [
  "How are fish located and caught in the sea?",
  "Large shoals are located with satellites and echo sounders and caught with different kinds of nets from fishing boats.",
  "Satellites",
  "Echo sounders",
  "Nets and boats"
 ],
 [
  "State three points that make bee keeping useful to farmers.",
  "It needs little money, gives extra income, and yields wax as well as honey.",
  "Low investment",
  "Additional income",
  "Honey and wax"
 ]
]);
