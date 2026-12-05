import type { CompetencyQuestion } from "../types-custom";

// Class IX Biology, Reproduction: How Life Continues: 20 competency-based case studies of the CBSE pattern. A paragraph is
// followed by three questions of 1, 1 and 2 marks, so each case study carries 4 marks.

let k = 0;
type Part = { question: string; marks: number; answer: string; explanation?: string };
const q = (question: string, answer: string, marks: number, explanation?: string): Part => ({ question, marks, answer, explanation });
const C = (caseTitle: string, caseDescription: string, subQuestions: [Part, Part, Part], diagram?: string): CompetencyQuestion => ({
  id: ++k, caseTitle, caseDescription, subQuestions, diagram,
});

export const REPRO9_COMPETENCY: CompetencyQuestion[] = [
  C("The warm pond", "Bacteria in a cool pond are alike except for tiny differences. One summer the water becomes very warm. Most bacteria die, but a few survive and soon the pond is full of them again.",
    [q("What are the tiny differences called?", "Variations.", 1), q("Name one way in which they arise.", "Errors in DNA copying.", 1), q("Why are the new bacteria better able to bear warm water?", "They are offspring of the survivors, so they receive the character that lets them bear heat.", 2)]),
  C("Copies of one rose", "A gardener grows fifty rose plants from cuttings of a single parent plant. All the flowers look the same. One monsoon a fungal disease attacks, and almost every plant is damaged.",
    [q("What are such identical plants called?", "Clones.", 1), q("Which cell division produced them?", "Mitosis.", 1), q("Why did the disease damage almost all of them?", "They are genetically the same, so if one cannot resist the disease, none can.", 2)]),
  C("Under the microscope", "Rhea looks at a drop of pond water. One cell is pinching into two equal halves. In a blood slide shown by her teacher, one parasite cell has broken into many small cells at once.",
    [q("Name the process in the first cell.", "Binary fission.", 1), q("Name the process in the parasite.", "Multiple fission.", 1), q("State two differences between the two processes.", "Binary fission gives two cells, multiple fission many. In multiple fission the nucleus divides many times, often inside a cyst, before the cells separate.", 2)]),
  C("The puffy dough", "A baker adds yeast and a little sugar to dough and keeps it in a warm place. After some time the number of yeast cells has risen greatly. Under a microscope small outgrowths are seen on many cells.",
    [q("What is the process called?", "Budding.", 1), q("What is the small outgrowth called?", "A bud.", 1), q("Why are sugar and warmth needed?", "Sugar gives food and warmth helps the cells grow and divide quickly.", 2)]),
  C("The green threads", "A pond has long green threads of Spirogyra. A boy stirs the water hard and the threads break into pieces. After some days there are many more threads.",
    [q("Name this method of reproduction.", "Fragmentation.", 1), q("Are the new threads different from the old one genetically?", "No, they are almost identical to it.", 1), q("Why can a human not reproduce in this way?", "The human body has specialised tissues and organs; a broken piece cannot form all of them.", 2)]),
  C("The cut flatworm", "A student reads that a planaria cut into three pieces can give three complete animals. Her friend says this is how planaria always reproduces.",
    [q("What is this ability called?", "Regeneration.", 1), q("Is the friend right?", "No. Planaria usually reproduces by other means, including sexual reproduction.", 1), q("How does a piece form the missing parts?", "Cells at the cut multiply to form a mass, which then changes into the different tissues in a proper order.", 2)]),
  C("The forgotten roti", "A roti left in a closed box for four days in the rainy season is covered with cottony growth with tiny black dots.",
    [q("What is the cottony growth?", "A fungus, bread mould.", 1), q("What are the black dots?", "Sporangia containing spores.", 1), q("Give two reasons why it would grow more slowly in a refrigerator.", "The temperature is low, which slows the growth of the fungus and the germination of spores.", 2)]),
  C("New plants from a potato", "A farmer cuts a potato into pieces, each with an eye, and plants them. Each piece grows into a plant bearing potatoes.",
    [q("What is an eye of a potato?", "A bud.", 1), q("Name this kind of propagation.", "Natural vegetative propagation by stem.", 1), q("Give two benefits to the farmer.", "The crop grows quickly and keeps the good characters of the parent potato.", 2)]),
  C("Two roses on one bush", "A nursery worker fixes a twig of a rose with yellow flowers on to a hardy wild rose plant. After some weeks the twig flowers yellow.",
    [q("Name the method.", "Grafting.", 1), q("Which plant is the stock?", "The hardy wild rose.", 1), q("Why does the twig still give yellow flowers?", "The twig keeps its own genetic material; the stock only supplies water and food.", 2)]),
  C("Bananas for many farms", "A laboratory takes the shoot tip of a healthy banana plant and grows thousands of young plants on a nutrient medium. Farmers get disease-free plantlets.",
    [q("Name the technique.", "Tissue culture.", 1), q("What is the mass of cells formed first called?", "Callus.", 1), q("Why is the shoot tip chosen and what is gained?", "It is usually free from virus, so the plantlets are healthy and give good yields.", 2)]),
  C("Beads in three bags", "Aman keeps two beads of different shades in each of three bags, one bag for each character. He picks one bead from every bag and notes the set. He repeats this many times.",
    [q("What process does this model?", "Formation of gametes by meiosis, with random sorting of chromosomes.", 1), q("How many different sets are possible?", "2 × 2 × 2 = 8.", 1), q("What does the activity show about brothers and sisters?", "Each gets a different mix of chromosomes from the parents, so they are not exactly alike.", 2)]),
  C("The feathery stigma", "A grass has small dull flowers with no smell. Its anthers hang out and release clouds of pollen. Its stigma is long and feathery.",
    [q("Name the agent of pollination.", "Wind.", 1), q("What is the use of the feathery stigma?", "It traps pollen grains from the air.", 1), q("Why does the grass make so much pollen but no nectar?", "Most pollen is lost in the air, so a large number is needed; it does not need to attract animals.", 2)]),
  C("Bees in the orchard", "In two apple orchards, one had only natural pollinators and the other also had bee boxes. Fruit set was about 26% in the first and 40% in the second. Fruit drop was about 35% and 8%.",
    [q("Which orchard had the higher fruit set?", "The one with bee boxes.", 1), q("By how many points was its fruit drop lower?", "35 − 8 = 27 points.", 1), q("What should the farmer conclude and why?", "Keeping bees helps, because more flowers are pollinated and the yield of apples rises.", 2)]),
  C("The sweet drop", "Sana puts fresh pollen in drops of 0%, 5% and 10% sugar solution on three slides, keeping everything else the same. After an hour she counts the grains that have grown tubes.",
    [q("What does a pollen grain grow when it germinates?", "A pollen tube.", 1), q("Which slide acts as the control?", "The one with 0% sugar.", 1), q("Name two things she must keep the same.", "The kind and number of pollen grains, the temperature and the time (any two).", 2)]),
  C("Frogs in the rain", "After the first rain a female frog lays thousands of eggs in a pool and the male releases sperm over them. Many eggs are eaten by fish.",
    [q("What kind of fertilisation is this?", "External fertilisation.", 1), q("Why are so many eggs laid?", "Many are lost, so a large number gives some a chance to survive.", 1), q("State two ways internal fertilisation is different.", "Gametes meet inside the female body, and fewer eggs are needed because they are better protected.", 2)]),
  C("A sudden change", "Over one year a 13 year old boy grows taller, his voice cracks and pimples appear on his face. He often feels shy and moody.",
    [q("What is this period of life called?", "Adolescence (puberty).", 1), q("Name the hormone behind these changes in boys.", "Testosterone.", 1), q("Is he now ready for adult responsibilities? Explain.", "No. Sexual maturity comes before emotional maturity, which takes longer to develop.", 2)]),
  C("Marking the calendar", "Meera has a regular cycle of 28 days. Her period began on 3 June.",
    [q("When is her next period likely to begin?", "On 1 July (June has 30 days).", 1), q("About which day of the cycle is the egg released?", "About day 14.", 1), q("Why is this date only an estimate?", "Stress, illness and hormone changes can make ovulation and the period early or late.", 2)]),
  C("Boy or girl", "A family blames a woman because her three children are all girls. A science student explains why this is wrong.",
    [q("Which sex chromosomes does a woman have?", "XX.", 1), q("Which parent’s gamete decides the sex of the child?", "The father’s sperm.", 1), q("Explain why the mother cannot be responsible.", "Every egg has an X chromosome. The child is a girl or a boy according to whether the sperm brings X or Y.", 2)]),
  C("A visit by the health worker", "An ASHA worker visits a new mother who feels very sad and tired some weeks after delivery. She also advises her about feeding the baby.",
    [q("What is this condition of the mother called?", "Post-partum depression.", 1), q("What should the mother be encouraged to do?", "Talk to a doctor, nurse or health worker.", 1), q("Why should the baby be breastfed?", "Mother’s milk gives complete nutrition and antibodies that protect the baby.", 2)]),
  C("A talk on safety", "In a health talk, a doctor explains that a couple using only oral pills has no protection from some diseases, though pregnancy is prevented.",
    [q("What are these diseases called?", "Sexually transmitted infections (STIs).", 1), q("Which method gives protection against them?", "Condoms.", 1), q("Why do pills not protect against them?", "Pills only change hormone levels to stop release of eggs; they do not block germs.", 2)]),
];
