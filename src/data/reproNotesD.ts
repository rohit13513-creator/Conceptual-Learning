import type { CTopic } from "./carbonNotesTypes";

// Class IX Biology, Reproduction: How Life Continues (NCERT Exploration, Chapter 11). Topics 29 to 33: reproductive health, activities and the mind map.
// Taken from the teacher's notes. Pictures rp_figNN are the figures of those notes (see reproDiagrams.ts).

export const REPRO_D: CTopic[] = [
  {
    id: "rp29", category: "Reproductive health", title: "Healthy Habits and Infections", heading: "Keeping Healthy",
    sub: "Good habits, pressures and sexually transmitted infections.",
    blocks: [
      { t: "h", s: "Keeping reproductive organs healthy" },
      { t: "ul", items: ["The reproductive system stays healthy with five good habits:"] },
      { t: "ol", items: ["**Balanced diet:** eat food rich in calcium, magnesium, vitamin D and folic acid, and avoid fried and processed food high in cholesterol and saturated or trans fats.","**Exercise:** do physical activity at least three days a week, mixing cardio with strength training.","**Genital hygiene:** clean the genital area every day with water and mild washing.","**No harmful habits:** avoid smoking, too much alcohol and harmful drugs.","**Less stress:** stress can disturb signals between the brain and ovaries and upset periods."] },
      { t: "h", s: "Pressures on sexual activity" },
      { t: "ul", items: ["Being ready for sexual activity needs physical, emotional and social maturity.","Responsible choices prevent unplanned pregnancies and infections and support healthy relationships.","Three kinds of pressure can affect such decisions:"] },
      { t: "ol", items: ["**Peer pressure:** friends may push a person into activities against his or her wish.","**Family pressure:** families may push for early marriage and children.","**Government pressure:** authorities may advise having fewer or more children to control population."] },
      { t: "h", s: "Sexually transmitted infections (STIs)" },
      { t: "ul", items: ["**Sexually transmitted infections (STIs):** infections that pass from an infected person to another through sexual contact.","Some of them cannot be cured yet.","STIs are of two kinds:"] },
      { t: "ol", items: ["**Bacterial:** gonorrhoea (discharge and burning urination) and syphilis (sores and skin rash).","**Viral:** genital warts (small skin-coloured bumps), herpes, and HIV, which can finally lead to AIDS."] },
      { t: "ul", items: ["**AIDS (Acquired Immunodeficiency Syndrome):** the last stage of HIV infection, which badly weakens the immune system.","Using a condom lowers the spread of STIs.","Oral contraceptive pills stop pregnancy but give no protection from STIs.","So a couple using only pills still runs the risk of STIs."] },
    ],
  },
  {
    id: "rp30", category: "Reproductive health", title: "Contraception", heading: "Preventing Pregnancy",
    sub: "The methods, an Indian pill and the sex ratio.",
    blocks: [
      { t: "ul", items: ["**Contraception:** deliberate prevention of pregnancy using devices, medicines or surgery.","An unplanned pregnancy can harm a woman’s physical and emotional health.","Contraceptive methods are of four kinds:"] },
      { t: "ol", items: ["Barrier methods","Hormonal methods","Intra-uterine devices (IUDs)","Surgical methods"] },
      { t: "ul", items: ["**Barrier methods:** condoms on the penis or similar covers in the vagina stop sperm from reaching the egg.","Condoms also protect against STIs.","**Hormonal methods:** oral pills change the hormone balance and stop the release of eggs.","They may have side effects.","**Intra-uterine devices (IUDs):** devices such as the loop or Copper-T placed in the uterus.","They prevent pregnancy but may irritate the uterus."] },
      { t: "dia", id: "rp_fig36" },
      { t: "ul", items: ["**Surgical methods (sterilisation):** operations that block the passage of sperm or eggs.","Wrong surgery can cause infection and other problems.","Surgical methods are of two types:"] },
      { t: "ol", items: ["**Vasectomy:** a small part of each vas deferens in males is cut and tied, so sperm cannot reach the urethra; it is nearly 100% effective.","**Tubectomy (tubal ligation):** the fallopian tubes in females are blocked, clipped or cut, so the egg cannot meet sperm."] },
      { t: "h", s: "Indian contribution to contraception" },
      { t: "ul", items: ["Scientists at the Central Drug Research Institute (CDRI), Lucknow made the world’s first non-steroidal, non-hormonal oral contraceptive pill.","It is taken once a week.","It avoids side effects like weight gain, nausea and headache.","It is given free under the National Family Planning Programme."] },
      { t: "h", s: "Abortion and sex ratio" },
      { t: "ul", items: ["**Abortion:** removal of an unwanted pregnancy by surgery, usually only in the first trimester.","Some people abort a baby only because of its sex, mostly girls.","This leads to an imbalance in the sex ratio of society.","So finding the sex of a baby before birth (prenatal sex determination) is banned by law in India.","A balanced sex ratio is needed for a healthy society."] },
    ],
  },
  {
    id: "rp31", category: "Activities", title: "Activities 1 to 5", heading: "Learn by Doing",
    sub: "Cutting, grafting, layering, yeast and bread mould.",
    blocks: [
      { t: "p", s: "**Aim:** to grow new plants from stem cuttings." },
      { t: "act", title: "Activity 1: Growing plants by cutting", steps: ["Watch a gardener cut overgrown branches at the end of the growing season.","Prepare cuttings in the morning and note their length and the number of nodes and internodes.","Remove the leaves from the lower half of each cutting.","Push each cutting half its length into soil mixed with compost, at 45–60° to the surface.","Water them regularly."], see: ["New roots and leaves appear on the cuttings."], why: ["A stem cutting can grow into a new plant without seeds."] },
      { t: "dia", id: "rp_fig37" },
      { t: "p", s: "**Aim:** to join a stem of one rose plant onto another." },
      { t: "act", title: "Activity 2: Grafting roses", steps: ["Take a healthy rooted wild rose plant (plant A) and a stem piece of a yellow or pink rose (plant B).","Make a slit on a twig of plant A.","Fit the shaped stem of plant B into the slit.","Wrap the joint with cotton cloth or film to keep out pests until it heals.","Cut the other branches of plant A and water the plant regularly."], see: ["Plant B grows along with plant A and gives its own coloured flowers."], why: ["Grafting combines the hardiness of one plant with the flowers of another."] },
      { t: "p", s: "**Aim:** to grow a new plant by layering." },
      { t: "act", title: "Activity 3: Layering", steps: ["Select a thin, flexible twig of a shrub such as lemon.","Bury its middle part under the soil without cutting it.","Water it regularly for 10–15 days.","After roots form, cut the twig from the parent plant."], see: ["Roots grow from the buried part, and new leaves appear."], why: ["A twig still joined to the parent can root and become a new plant."] },
      { t: "dia", id: "rp_fig38" },
      { t: "p", s: "**Aim:** to observe budding in yeast." },
      { t: "act", title: "Activity 4: Budding in yeast", steps: ["Take 20 mL of sugar solution (1 g in 10 mL) in a test tube.","Add a pinch of yeast and plug the tube with cotton.","Keep it in a warm place for 1–2 hours.","Put a drop on a slide, cover it with a coverslip and observe it under a compound microscope."], see: ["Small round outgrowths (buds) are seen on yeast cells, sometimes in chains."], why: ["Yeast reproduces asexually by budding."] },
      { t: "p", s: "**Aim:** to grow bread mould and study spore formation." },
      { t: "act", title: "Activity 5: Growing bread mould", steps: ["Moisten a slice of bread or roti with a few drops of water.","Make a moist chamber: line a box with cotton, cover it with tissue paper and wet it with pre-boiled water.","Place the bread on it and keep the box in a warm, dark place.","Observe daily without touching; after three days, look with a magnifying glass.","Put a little mould on a slide, add cotton blue stain and observe it under a microscope."], see: ["Fuzzy mould grows; under the microscope, threads (hyphae) with round sacs full of spores are seen."], why: ["Mould grows from spores in the air and reproduces by spore formation."] },
      { t: "dia", id: "rp_fig39" },
    ],
  },
  {
    id: "rp32", category: "Activities", title: "Activities 6 to 9", heading: "More to Try",
    sub: "Bead model, flowers, pea pollination and pollen germination.",
    blocks: [
      { t: "p", s: "**Aim:** to understand how meiosis gives different combinations of characters." },
      { t: "act", title: "Activity 6: Bead model of gamete formation", steps: ["Take three pairs of beads: light and dark green (hair colour), light and dark blue (hair type), light and dark red (eye colour).","Pick one bead from each pair at random and note the combination.","Repeat many times and list all different combinations."], see: ["Eight different combinations are possible."], why: ["Random sorting of chromosomes in meiosis gives many kinds of gametes, causing variation."] },
      { t: "p", s: "**Aim:** to observe the parts of different flowers." },
      { t: "act", title: "Activity 7: Studying the parts of a flower", steps: ["Collect different flowers from the surroundings.","Observe each part from the outer whorl to the inner one.","Record whether sepals, petals, stamens and pistil are present in each flower and guess their functions.","Cut the ovary along its length and across, and observe it under a dissecting microscope."], see: ["Most flowers have sepals, petals, stamens and pistil, while some lack one part; the ovary contains small round ovules."], why: ["A complete flower has four parts, and the ovary holds the ovules."] },
      { t: "p", s: "**Aim:** to show that pollination is needed for fruit formation in pea." },
      { t: "act", title: "Activity 8: Need of pollination for fruit formation", steps: ["Select two young flower buds and three fresh flowers on one pea plant.","Remove the stamens from one bud and one flower.","Cover both buds, the flower without stamens and one normal flower with loose muslin bags.","Leave one fresh flower uncovered.","When pods form on the uncovered flower, remove all bags and observe."], see: ["Fruits form in all cases except the bud whose stamens were removed and which was bagged. The flower that had already opened was pollinated before its stamens were removed."], why: ["Transfer of pollen from anther to stigma is necessary for fruit formation."] },
      { t: "table", head: ["Treatment","Fruit formed"], rows: [["Bud in a muslin bag","Yes"],["Bud without stamens in a muslin bag","No"],["Flower without stamens in a muslin bag","Yes"],["Flower in a muslin bag","Yes"],["Flower without a bag","Yes"]] },
      { t: "p", s: "**Aim:** to study the effect of sugar concentration on pollen germination." },
      { t: "act", title: "Activity 9: Germination of pollen in sugar solutions", steps: ["Prepare sugar solutions of 0%, 2.5%, 5%, 7.5% and 10%.","Put a drop of each on a separate slide and dust fresh pollen grains on it.","Keep the type of pollen, amount of pollen, temperature and time the same for all slides.","After some time, count the germinated pollen grains under a microscope."], see: ["The number of pollen grains forming pollen tubes differs with sugar concentration."], why: ["Pollen needs a suitable sugar level to germinate, as on a sticky, sugary stigma."] },
      { t: "p", s: "Hypotheses that can be tested include: sugar is needed for germination, and there is a best sugar concentration for it." },
    ],
  },
  {
    id: "rp33", category: "Mind map", title: "Mind Map", heading: "The Chapter at a Glance",
    sub: "The whole chapter in one picture.",
    blocks: [
      { t: "mindmap" },
    ],
  },
];
