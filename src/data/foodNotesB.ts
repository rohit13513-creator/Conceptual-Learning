import type { CTopic } from "./carbonNotesTypes";

// Class IX Biology, Improvement in Food Resources. Topics 10 onwards: animal husbandry, activities, competition corner and mind map.

export const FOOD_B: CTopic[] = [
  {
    id: "fd10", category: "Cattle", title: "Cattle Farming", heading: "Milk and Farm Work",
    sub: "Breeds, shelter, feed and health.",
    blocks: [
      { t: "ul", items: ["**Animal husbandry:** the scientific management of livestock, including feeding, breeding and disease control.", "**Milch animals:** females kept for milk.", "**Draught animals:** animals used for farm work.", "**Lactation period:** the period of milk production after the birth of a calf."] },
      { t: "p", s: "Indian cattle are cows (Bos indicus) and buffaloes (Bos bubalis). Exotic breeds such as Jersey and Brown Swiss have long lactation periods; local breeds such as Red Sindhi and Sahiwal resist diseases. Cross breeding joins both qualities." },
      { t: "ul", items: ["Sheds should be roofed and airy, with a sloping floor that stays dry.", "Regular brushing removes dirt and loose hair.", "Food is needed to stay healthy (maintenance requirement) and to produce milk (milk producing requirement).", "A ration has roughage (mainly fibre), concentrates (rich in protein) and feed additives (micronutrients).", "External parasites cause skin disease; worms attack the stomach and intestine and flukes damage the liver. Vaccination prevents many bacterial and viral diseases."] },
    ],
  },
  {
    id: "fd11", category: "Poultry", title: "Poultry Farming", heading: "Eggs and Meat",
    sub: "Layers, broilers and cross breeding.",
    blocks: [
      { t: "ul", items: ["**Poultry farming:** raising birds for eggs and meat.", "**Layers:** birds reared for eggs.", "**Broilers:** birds reared for meat."] },
      { t: "p", s: "Indigenous breeds such as Aseel are crossed with exotic breeds such as Leghorn to get more and better chicks, a small parent for broiler chick production, tolerance of heat, low maintenance and a smaller egg laying bird that can use cheaper fibrous feed." },
      { t: "table", head: ["Layers (egg production)", "Broilers (meat production)"], rows: [["Enough space and proper light", "Protein rich feed with adequate fat"], ["Feed is planned for egg laying", "Feed for fast growth and good feed efficiency"], ["Hygiene and disease control", "Care to avoid death and to keep feathering and carcass quality"]] },
      { t: "p", s: "Viruses, bacteria, fungi, parasites and poor diet cause poultry diseases. Vaccination reduces losses." },
    ],
  },
  {
    id: "fd12", category: "Fisheries", title: "Fish Production", heading: "Marine and Inland Fisheries",
    sub: "Composite fish culture.",
    blocks: [
      { t: "ul", items: ["**Capture fishing:** getting fish from natural waters.", "**Culture fishery:** rearing selected fish in a confined area.", "**Mariculture:** cultivation of marine organisms in sea water.", "**Aquaculture:** breeding and harvesting of fish and other organisms in water."] },
      { t: "p", s: "Fish is a cheap source of animal protein and gives omega 3 fatty acids. Fish production includes finned fish and shellfish such as prawns and molluscs." },
      { t: "p", s: "India has 7500 km of coastline. Satellites and echo sounders locate large shoals. Pomphret, mackerel, tuna, sardines and Bombay duck are common marine fish; mullets, bhetki and pearl spot are costly ones. Prawns, mussels, oysters and seaweed are also farmed, and oysters give pearls." },
      { t: "p", s: "Inland fisheries use canals, ponds, reservoirs, rivers and brackish water such as estuaries and lagoons. Fish are sometimes reared in paddy fields." },
      { t: "h", s: "Composite fish culture" },
      { t: "p", s: "Five or six kinds of fish that do not compete for food are reared together in one pond, so that all the food in it is used." },
      { t: "dia", id: "food_pond" },
      { t: "p", s: "The main difficulty is the lack of good quality seed, as many of these fish breed only in the monsoon. Hormonal stimulation helps to get pure seed." },
    ],
  },
  {
    id: "fd13", category: "Bee keeping", title: "Bee Keeping", heading: "Honey and Wax",
    sub: "A low cost extra income.",
    blocks: [
      { t: "ul", items: ["**Apiary:** a bee farm set up to produce honey.", "**Pasturage:** the flowers available to bees for nectar and pollen."] },
      { t: "p", s: "Bee keeping needs little money, so farmers use it for extra income. It gives honey and also wax, used in medicines. The taste and quality of honey depend on the pasturage." },
      { t: "table", head: ["Bee", "Common name"], rows: [["Apis cerana indica", "Indian bee"], ["Apis dorsata", "Rock bee"], ["Apis florea", "Little bee"], ["Apis mellifera", "Italian bee"]] },
      { t: "p", s: "The Italian bee is preferred because it collects much honey, stings less, stays in the hive for long and breeds well." },
    ],
  },
  {
    id: "fd14", category: "Activities", title: "Activities", heading: "Find Out for Yourself",
    sub: "Visits and observations.",
    blocks: [
      { t: "act", title: "Activity 1: weeds in a field", steps: ["Visit a crop field in the rainy season.", "List the weeds and note which crop they grow with."], see: ["Several kinds of weeds grow close to the crop plants."], why: ["They compete for light, water, space and nutrients."] },
      { t: "act", title: "Activity 2: crops of the seasons", steps: ["Note which crops are sown near you in June and in November."], see: ["Paddy and maize are common in June, wheat and mustard in November."], why: ["Each crop needs its own temperature, day length and water."] },
      { t: "act", title: "Activity 3: a dairy or poultry farm", steps: ["Visit a farm.", "Note the breeds, the shed and the feed."], see: ["Sheds are airy and clean, and feed differs with the purpose."], why: ["Health and production depend on shelter and diet."] },
    ],
  },
  {
    id: "fd15", category: "Competition", title: "Competition Corner", heading: "A Step Beyond",
    sub: "Points often asked in olympiad and scholarship papers.",
    blocks: [
      { t: "ul", items: ["Legume roots carry Rhizobium, which fixes nitrogen from the air.", "Azolla with its partner Anabaena is used as a biofertiliser in paddy fields.", "Drip irrigation gives water drop by drop at the roots and saves water; sprinklers spray it like rain.", "A weedicide kills weeds, a fungicide kills fungi and an insecticide kills insects.", "Blue green algae are bacteria that can make their own food.", "A balanced use of manure and fertiliser is called integrated nutrient management."] },
    ],
  },
  {
    id: "fd16", category: "Revision", title: "Mind Map and Quick Check", heading: "The Chapter at a Glance",
    sub: "One picture of the whole chapter, then a few quick questions.",
    blocks: [
      { t: "mindmap" },
      { t: "qa", title: "Check yourself", items: [["Which revolution increased milk production?", "The White Revolution."], ["Name the three macronutrients most important for plants.", "Nitrogen, phosphorus and potassium."], ["Which crops are sown for winter?", "Rabi crops such as wheat and gram."], ["Why are different fish reared together?", "They feed in different zones, so all the food in the pond is used."]] },
    ],
  },
];
