import { arSet, type ArRow } from "./arHelper";

// Class IX Biology, Reproduction: How Life Continues: 20 assertion-reason questions for the separate Assertion section
// (different from the 25 inside the multiple-choice list).
// A = both true and R explains A, B = both true but R does not explain A, C = A true and R false, D = A false and R true.

const rows: ArRow[] = [
  ["Variation is useful for a population.", "Some individuals may survive when the surroundings change.", "A", "A useful change helps part of the population live on."],
  ["A copy of DNA may differ slightly from the original.", "The chemical reactions that copy DNA are not perfectly accurate.", "A", "Small errors creep in."],
  ["Amoeba reproduces by binary fission.", "Amoeba is found in pond water.", "B", "Both are true; living in water is not why it divides in two."],
  ["Multiple fission produces many daughter cells at once.", "The nucleus divides many times before the daughter cells separate.", "A", "Each nucleus gets its share of cytoplasm."],
  ["Regeneration and reproduction are exactly the same process.", "Most organisms do not depend on being cut into pieces to reproduce.", "D", "Regeneration is regrowth of lost parts and is not the usual way of reproducing."],
  ["Bread mould spreads quickly in warm, moist places.", "Its spores are light and are carried by air.", "B", "Both are true; quick growth is due to the warmth and moisture."],
  ["Plants raised by vegetative propagation often flower sooner than those grown from seeds.", "Vegetative propagation needs two parent plants.", "C", "Only one parent is needed."],
  ["Tissue culture can give virus-free banana plantlets.", "The shoot tip used for culture is usually free from virus.", "A", "Healthy tissue gives healthy plantlets."],
  ["Meiosis is necessary in sexually reproducing organisms.", "It keeps the chromosome number the same from one generation to the next.", "A", "Halving before fertilisation prevents doubling."],
  ["Brothers and sisters are not exactly alike.", "Chromosomes are sorted at random into gametes during meiosis.", "A", "Each gamete gets a different mix."],
  ["A flower having only stamens can form a fruit.", "The ovary is a part of the pistil.", "D", "Without a pistil there is no ovary, so no fruit forms."],
  ["Pea plants can set seed even without insects.", "Pea flowers have both sepals and petals.", "B", "Both are true; seeds form without insects because pea flowers can pollinate themselves."],
  ["Many pollen grains can germinate on one stigma.", "All of them can enter the same ovule.", "C", "Only one pollen tube normally enters each ovule."],
  ["After fertilisation, the ovule becomes a seed.", "The ovule contains the zygote, which grows into an embryo.", "A", "The seed holds the embryo."],
  ["Reptiles and birds lay eggs with plenty of yolk.", "Their embryos develop inside the mother until birth.", "C", "The embryo develops in the egg, outside the mother."],
  ["Girls often stop growing earlier than boys.", "Boys grow fast a little later and for longer.", "A", "So boys usually end up taller."],
  ["Semen is made only of sperm.", "Seminal vesicles and the prostate add fluids.", "D", "Semen is sperm together with the fluids of the glands."],
  ["Ovulation does not always occur on day 14.", "The length of the menstrual cycle differs from person to person.", "A", "Ovulation usually comes about 14 days before the next period."],
  ["Breastfeeding is advised for newborns.", "Mother’s milk gives nutrition and antibodies.", "A", "It protects the baby from many diseases."],
  ["Tubectomy prevents pregnancy.", "It stops the ovaries from making female hormones.", "C", "It only blocks the fallopian tubes."],
];

export const REPRO9_ASSERTIONS = arSet(rows);
