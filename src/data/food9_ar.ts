import { arSet, type ArRow } from "./arHelper";

// Class IX Biology, Improvement in Food Resources: 20 assertion-reason questions for the separate section.
// A = both true and R explains A, B = both true but R does not explain A, C = A true and R false, D = A false and R true.

const rows: ArRow[] = [
  ["Food production must be increased.","The population is growing while farm land is limited.","A","More must come from the same land."],
  ["A variety with short duration is useful.","It allows more than one crop in a year.","A","The field becomes free early."],
  ["Green manure is ploughed into the soil.","It enriches the soil with nitrogen and phosphorus.","A","That is its purpose."],
  ["Crop rotation helps in pest control.","Pests of one crop do not find their host in the next season.","A","Their life cycle is broken."],
  ["Perishable foods are kept in cold storage.","Low temperature slows the growth of microbes.","A","They stay fresh longer."],
  ["Vaccination is given to farm animals.","It protects them from many infectious diseases.","A","It builds resistance."],
  ["Plants need sixteen essential nutrients.","Nitrogen, phosphorus and potassium are very important.","B","Both true; the second does not explain the number."],
  ["Canals are used for irrigation.","Tanks store run off water.","B","Both true, separate systems."],
  ["Fish is a good food.","Oysters are cultivated for pearls.","B","Pearls do not explain food value."],
  ["Honey is widely used.","The rock bee is a species of honey bee.","B","Both true, unrelated."],
  ["Macronutrients are needed by plants.","Macronutrients are needed only in traces.","C","They are needed in large amounts."],
  ["Weedicides are used to control weeds.","Weedicides are a kind of manure.","C","They are chemicals that kill plants."],
  ["Jersey is selected for breeding.","Jersey is an indigenous Indian breed.","C","It is exotic."],
  ["Grass carp is put in composite culture.","Grass carp is a surface insect.","C","It is a fish that eats weeds."],
  ["Cattle need concentrates in their feed.","Concentrates are very high in fibre.","C","They are low in fibre and rich in protein."],
  ["Rhizobium is a chemical fertiliser.","Rhizobium helps to fix nitrogen.","D","It is a living organism."],
  ["Organic farming uses heavy amounts of pesticides.","It depends on organic manure and farm waste.","D","It avoids chemical pesticides."],
  ["Aseel is a foreign poultry breed.","Aseel is used in cross breeding with Leghorn.","D","Aseel is Indian."],
  ["Wheat is a pulse.","Wheat is a source of carbohydrate.","D","Wheat is a cereal."],
  ["Moisture in stored grain is helpful.","Damp grain is attacked by fungi.","D","Moisture is harmful."],
];

export const FOOD9_ASSERTIONS = arSet(rows);
