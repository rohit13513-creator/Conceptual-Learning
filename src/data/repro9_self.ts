import type { QuizQuestion } from "../types-custom";
import { mc, ar } from "./atom9Util";

// Class IX Biology, Reproduction: How Life Continues: self assessment of 80 questions in 50 minutes, 20 of them assertion-reason.
// All are different from the multiple-choice question bank. A diagram is attached only where it does not give the answer away.

const S: QuizQuestion[] = [
  // ── basics, DNA and variation ──
  mc("Which life process is NOT needed for an individual to stay alive?", "Reproduction", ["Respiration", "Excretion", "Nutrition"], "Reproduction is needed for the species."),
  mc("The sugar and phosphate in DNA form", "the backbone of each strand", ["the pairs of bases", "the nucleus", "the cell membrane"], "Bases join the two backbones."),
  mc("In DNA, guanine pairs with", "cytosine", ["adenine", "thymine", "guanine"], "The pairing is fixed."),
  mc("Half of a child’s chromosomes come from", "each parent", ["the mother only", "the father only", "the grandparents only"], "23 come from the mother and 23 from the father."),
  mc("The order of bases in DNA carries instructions for making", "proteins", ["water", "oxygen", "minerals"], "Proteins decide characters."),
  mc("A very large change in copied DNA may cause the new cell to", "die", ["become two species", "stop having a membrane at once", "turn into a gamete"], "The new DNA may not work."),
  mc("A population in which all individuals are alike is", "more likely to be wiped out by a big change", ["safer from all diseases", "sure to evolve faster", "unable to reproduce"], "No individual may have a useful difference."),
  // ── asexual reproduction ──
  mc("Which of these does NOT happen in asexual reproduction?", "Fusion of two gametes", ["Copying of DNA", "Cell division", "Formation of new individuals"], "No gametes take part."),
  mc("The first step of binary fission is", "copying of DNA", ["formation of a cyst", "formation of a bud", "release of spores"], "Then the cell lengthens and divides."),
  mc("Which organism lives in the human intestine and divides by binary fission?", "E. coli", ["Hydra", "Planaria", "Rhizopus"], "It is a bacterium."),
  mc("A yeast cell with several buds attached to one another forms", "a chain of cells", ["a sporangium", "a seed", "a callus"], "Buds may stay attached."),
  mc("In hydra, buds develop from", "regenerative cells", ["spores", "eggs", "nerve endings only"], "These cells divide repeatedly at one place."),
  mc("Cutting off a body part is called", "amputation", ["regeneration", "proliferation", "implantation"], "Regrowth may follow."),
  mc("Spores can float easily in air because they are", "very small and light", ["large and heavy", "full of water", "attached to hyphae permanently"], "Air currents carry them."),
  mc("Which antibiotic comes from a fungus?", "Penicillin", ["Insulin", "Vitamin C", "Haemoglobin"], "It is obtained from a mould."),
  mc("In Aspergillus, spores are formed", "on a swollen tip of a long hypha", ["inside a seed", "inside an ovary", "in the roots of bread"], "The tip is called a vesicle."),
  // ── vegetative propagation ──
  mc("Ginger multiplies naturally by its", "underground stem", ["leaf", "flower", "root hair"], "Buds on the stem sprout."),
  mc("Dahlia can be propagated by its", "roots", ["leaf margins", "pollen", "petals"], "Fleshy roots carry buds."),
  mc("A stem cutting should be planted", "slanting, at about 45° to 60°", ["upside down", "completely buried and flat", "without any node"], "Half its length goes into the soil."),
  mc("Roots in a layered branch usually appear after about", "10 to 15 days", ["10 to 15 minutes", "one day", "two years"], "The branch is then cut off."),
  mc("The twig or bud joined on top in grafting is the", "scion", ["stock", "callus", "explant"], "It gives the flowers and fruits wanted."),
  mc("The small piece of tissue used to start a culture is the", "explant", ["plantlet", "scion", "spore"], "It is placed on a nutrient medium."),
  mc("Which institutions train farmers in grafting under ICAR?", "Krishi Vigyan Kendras", ["Primary health centres", "Post offices", "Seed banks abroad"], "They also help with marketing."),
  // ── sexual reproduction ──
  mc("The single cell formed when gametes fuse is the", "zygote", ["embryo sac", "ovule", "spore"], "It grows into a new individual."),
  mc("An organism has 20 chromosomes in each body cell. Its gametes will have", "10", ["20", "40", "5"], "Gametes have half."),
  mc("The female gamete differs from the male gamete in usually being", "larger and storing food", ["smaller and motile", "without a nucleus", "diploid"], "The egg stores food."),
  mc("Meiosis produces variation because", "chromosomes of each pair go into gametes at random", ["it copies a parent exactly", "it doubles the chromosomes", "it stops fertilisation"], "Each gamete gets a different mix."),
  // ── flowering plants ──
  mc("Which plant has naked seeds borne on cones?", "Pine", ["Pea", "Mango", "Hibiscus"], "It is a gymnosperm."),
  mc("The stalk that holds up the anther is the", "filament", ["style", "sepal", "ovule"], "It is part of the stamen."),
  mc("The female gamete of a flower is found inside the", "ovule", ["anther", "petal", "filament"], "Ovules lie in the ovary."),
  mc("The tube-like part joining stigma and ovary is the", "style", ["filament", "radicle", "pedicel"], "The pollen tube grows through it."),
  mc("Pollen carried from one flower to another flower of the same plant is a case of", "self-pollination", ["cross-pollination", "fertilisation", "dispersal"], "It stays on the same plant."),
  mc("Wheat is mostly self-pollinated because its flowers", "open only after pollination", ["have no anthers", "are unisexual", "bloom under water"], "Pollen stays inside."),
  mc("Flowers that are pollinated at night are usually", "white and fragrant", ["dark and without smell", "green and tiny", "feathery and dull"], "They can be found by moths."),
  mc("Birds such as sunbirds help in pollination while", "feeding on nectar", ["building roots", "dispersing spores", "eating the ovules only"], "Pollen sticks to them."),
  mc("How many male gametes does a pollen tube carry to the ovule?", "2", ["1", "4", "23"], "One fuses with the egg cell."),
  mc("The fusion of the second male gamete with the polar nuclei forms the", "endosperm", ["seed coat", "fruit wall", "stigma"], "It nourishes the embryo."),
  mc("Which of these usually falls off after fertilisation?", "Petals", ["Ovary", "Ovules", "Zygote"], "They are no longer needed."),
  mc("Madar seeds are carried far mainly by", "wind", ["water", "animals that eat them", "bursting of the fruit"], "Their hairs help them float."),
  mc("The seed leaves that store food are the", "cotyledons", ["radicles", "plumules", "sepals"], "They feed the seedling."),
  mc("Artificial hybridisation involves", "putting chosen pollen on a flower by hand", ["growing a plant from a leaf", "cutting a stem in soil", "keeping seeds in a refrigerator"], "Stamens are removed first and the flower is bagged."),
  // ── animals ──
  mc("Which group has internal fertilisation?", "Reptiles, birds and mammals", ["Most fish and frogs", "Hydra and sponge by budding", "Amoeba and yeast"], "Gametes meet inside the female."),
  mc("The food stored in an egg for the embryo is the", "yolk", ["larva", "pupa", "placenta"], "Birds’ eggs have plenty."),
  mc("In the life cycle of a butterfly, the stage after the larva is the", "pupa", ["egg", "adult", "zygote"], "The adult comes out of the pupa."),
  // ── human reproduction ──
  mc("Which hormone starts sperm formation and is made by the pituitary gland?", "FSH", ["Oestrogen", "Progesterone", "Insulin"], "LH keeps it going."),
  mc("The coiled tube on the back of each testis that stores sperm is the", "epididymis", ["urethra", "oviduct", "vas deferens"], "Sperm mature there."),
  mc("The common passage for urine and semen in males is the", "urethra", ["ureter", "vas deferens", "epididymis"], "It runs through the penis."),
  mc("Energy for the movement of a sperm comes from mitochondria in its", "middle piece", ["head", "acrosome", "tail tip"], "The tail does the swimming."),
  mc("The narrow lower part of the uterus is the", "cervix", ["ovary", "oviduct", "endometrium"], "It opens into the vagina."),
  mc("The ovaries release the hormones", "oestrogen and progesterone", ["testosterone and insulin", "FSH and LH", "thyroxine and adrenaline"], "They control female characters and the cycle."),
  mc("Menstruation in a 28-day cycle usually occurs during", "days 1 to 5", ["days 10 to 15", "day 14 only", "days 20 to 25"], "The old lining is shed."),
  mc("The stage when menstrual cycles stop for good is", "menopause", ["puberty", "ovulation", "gestation"], "It comes at about 50 years."),
  mc("The developing baby is called a foetus from about", "9 weeks", ["the first day", "2 weeks", "30 weeks"], "Before that it is an embryo."),
  mc("Pregnancy is divided into stages called", "trimesters", ["metamorphoses", "cycles", "generations"], "There are three of about three months each."),
  mc("The hormone released during breastfeeding that helps the uterus recover is", "oxytocin", ["testosterone", "insulin", "FSH"], "It also helps the flow of milk."),
  // ── reproductive health ──
  mc("AIDS is the last stage of infection by", "HIV", ["a fungus", "Plasmodium", "E. coli"], "It weakens the immune system."),
  mc("Tubectomy prevents pregnancy by", "blocking the fallopian tubes", ["stopping sperm formation", "removing the uterus lining", "changing the sex chromosomes"], "The egg and sperm cannot meet."),
  mc("The weekly non-hormonal contraceptive pill was developed at", "CDRI, Lucknow", ["ISRO, Bengaluru", "a Krishi Vigyan Kendra", "a seed bank"], "It is given free in the family planning programme."),
  mc("Removal of an unwanted pregnancy is called", "abortion", ["implantation", "labour", "ovulation"], "It is allowed only under rules, usually early in pregnancy."),
  mc("Which habit helps keep the reproductive system healthy?", "Regular exercise and a balanced diet", ["Smoking to reduce stress", "Eating only fried food", "Skipping washing"], "Good habits protect health."),
];

const R: QuizQuestion[] = [
  ar("A mango tree may die, but mango plants continue to exist.", "Reproduction passes life from one generation to the next.", 0, "New plants grow from its seeds."),
  ar("The two strands of DNA run in opposite directions.", "DNA is found only in the cytoplasm of eukaryotic cells.", 2, "In eukaryotes it is mainly in the nucleus."),
  ar("Every species has a fixed number of chromosomes.", "Chromosomes are made of DNA.", 1, "Both are true, but one does not explain the other."),
  ar("Asexual reproduction can increase a population quickly.", "It needs only one parent and takes little time.", 0, "No search for a mate is needed."),
  ar("A cyst helps an organism in harsh conditions.", "A cyst is a protective cover.", 0, "The cover keeps it safe."),
  ar("Budding is seen only in unicellular organisms.", "Yeast shows budding.", 3, "Hydra is multicellular and also buds."),
  ar("Bread mould can spread to fresh slices of bread nearby.", "Its sporangia release many light spores into the air.", 0, "The spores settle and grow."),
  ar("Not every part of every plant can grow into a new plant.", "Only some parts have the buds or cells needed.", 0, "A new shoot needs them."),
  ar("Only closely related plants can be grafted.", "Their transport tissues must be able to join.", 0, "Otherwise the scion gets no water."),
  ar("Tissue culture needs a large piece of the parent plant.", "It is used to grow plants on a large scale.", 3, "A very small piece is enough."),
  ar("A zygote has twice as many chromosomes as a gamete.", "It is formed by the fusion of two gametes.", 0, "Each gamete brings one set."),
  ar("Gymnosperms reproduce sexually.", "Gymnosperms bear flowers and fruits.", 2, "They bear cones and naked seeds."),
  ar("Pollen grains of insect-pollinated flowers are often spiny.", "Spiny grains stick to the body of insects.", 0, "This helps transfer."),
  ar("Cross-pollination gives more genetic variety than self-pollination.", "It brings together characters of two different plants.", 0, "New mixtures arise."),
  ar("The ovule develops into a fruit.", "Fertilisation takes place inside the ovule.", 3, "The ovule becomes the seed."),
  ar("Birds and reptiles lay eggs with a lot of yolk.", "Their young ones develop in the egg outside the mother.", 0, "The yolk is their food."),
  ar("The penis and the vas deferens are primary sex organs.", "Primary sex organs produce gametes.", 3, "Only the testes are primary sex organs in males."),
  ar("A woman’s menstrual cycle stops during pregnancy.", "The uterine lining is needed to nourish the embryo.", 0, "So it is not shed."),
  ar("Newborns should be vaccinated on time.", "Vaccines protect them against certain diseases.", 0, "Timely doses matter."),
  ar("Surgical sterilisation is a method of contraception.", "It protects against all sexually transmitted infections.", 2, "It gives no protection against infections."),
];

export const REPRO9_SELF_ASSESSMENT: QuizQuestion[] = [...S, ...R].map((x, i) => ({ ...x, id: i + 1 }));
