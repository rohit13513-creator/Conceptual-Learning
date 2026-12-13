import type { CTopic } from "./carbonNotesTypes";

// Class VIII Science, Exploring the Investigative World of Science (NCERT Curiosity, Chapter 1). Topics 1 to 8: how science works,
// the root and the kite, the topics of the year, the puri investigation. This chapter has no animations: its ideas are easy to see in a flat picture.
// In every text: **bold** makes bold, m^{2} gives a superscript, [a|b] a stacked fraction. A slash is never used.

export const INV_A: CTopic[] = [
  {
    id: "inv1", category: "Science as Investigation", title: "Science as Investigation", heading: "Wonder, Evolution and Investigation",
    sub: "Science is a way of finding out about the world.",
    blocks: [
      { t: "key", title: "Science", s: "A **way of finding out about the world** by **asking questions, observing and testing**." },
      { t: "p", s: "Right from Grade 6 we have asked **Why?** and **How?** about the world. In Grade 7 we saw that science keeps **evolving**: every answer opens new questions. In Grade 8 these two come together as **investigation**." },
      { t: "ol", items: [
        "**Wonder:** science begins with simple **Why?** and **How?** questions about the world.",
        "**Evolution:** science is always evolving. Each answer opens new questions, and ideas slowly change as exploration goes deeper.",
        "**Investigation:** wonder and evolution come together. This is the **heart of how science works**.",
      ] },
      { t: "key", title: "Scientific investigation", s: "**Finding new facts** by asking **focused questions**, designing **simple experiments** to answer them, and using **observations** to improve understanding." },
      { t: "note", title: "The aim", s: "The aim is not only to **learn new facts** but to **learn how to find new facts**. An investigation is more than just looking at something and asking simple questions." },
      { t: "qa", items: [
        ["What are the three stages of the study of science?", "**Wonder**, **evolution** and **investigation**."],
        ["What is the heart of how science works?", "**Investigation**, where wonder and evolution come together."],
      ] },
    ],
  },
  {
    id: "inv2", category: "Science as Investigation", title: "Five Steps of an Investigation", heading: "How an Investigator Works",
    sub: "Ask, design, observe, explain, ask again.",
    blocks: [
      { t: "ol", items: [
        "**Ask** a focused question.",
        "**Design** a simple experiment to answer it.",
        "**Observe** carefully and **measure**.",
        "**Explain** clearly what is seen.",
        "**Ask new questions** from the results.",
      ] },
      { t: "dia", id: "inv_steps" },
      { t: "p", s: "An investigation can be about an **everyday puzzle** (why does dough rise?) or a **bigger mystery** of the Earth and beyond (is the world getting warmer?)." },
      { t: "note", title: "Every learner is an investigator", s: "Each of you is a **young scientist**, exploring real-world puzzles. The fifth step feeds the first, so investigation never really ends." },
      { t: "qa", items: [
        ["Which step turns the end of one investigation into the start of the next?", "The fifth step, **ask new questions from the results**."],
        ["Give one everyday puzzle and one bigger mystery for investigation.", "Everyday: **why does dough rise?** Bigger: **is the world getting warmer?**"],
      ] },
    ],
  },
  {
    id: "inv3", category: "Science as Investigation", title: "Root and Kite", heading: "Two Symbols of Science",
    sub: "A firm base and a high flight.",
    blocks: [
      { t: "key", title: "Root and kite", s: "The **root** stands for a **firm base of knowledge**. The **kite** stands for **curiosity flying high**." },
      { t: "ol", items: [
        "**Root:** the deep, solid foundation of knowledge that keeps people connected to the **environment, traditions, and cultural and natural heritage**. It sits at the bottom of the **left-hand pages** of the book.",
        "**Kite:** curiosity soaring in the sky; it must take flight to explore the unknown. It sits in the top corner of the **right-hand pages**.",
      ] },
      { t: "dia", id: "inv_rootkite" },
      { t: "note", title: "Balance", s: "Investigation works best when the **solid ground of careful observation** is balanced with the **freedom of creative thinking**." },
      { t: "qa", items: [
        ["What does the root stand for?", "A **deep, solid foundation of knowledge**, connected to the environment, traditions and heritage."],
        ["What does the kite stand for?", "**Curiosity** that flies high to explore the unknown."],
      ] },
    ],
  },
  {
    id: "inv4", category: "Topics on the Journey", title: "Topics of the Year", heading: "From Tiny Microbes to Planet-wide Challenges",
    sub: "Twelve stops on this year's journey.",
    blocks: [
      { t: "p", s: "This year's adventure goes from the **tiny microbes we cannot see** to the **planet-wide challenges we cannot ignore**." },
      { t: "dia", id: "inv_journey" },
      { t: "table", head: ["Topic", "Main idea"], rows: [
        ["Microorganisms", "A drop of water holds tiny, unseen organisms; some help digest food or make medicines, others cause infections"],
        ["Health", "Nutritious food, exercise, medicines and vaccines keep people healthy and fight infections"],
        ["Electric current", "Its **heating effect** keeps people warm; its **magnetic effect** runs motors and machines"],
        ["Force", "Forces make objects **speed up, slow down or change direction**: a ball falls back, a car stops on braking"],
        ["Pressure", "How force is spread over an object; **pressure differences** cause breezes, strong winds, storms and cyclones"],
        ["Particles of matter", "Everything is made of tiny particles; they hardly move in **solids** but move freely in **gases**"],
        ["Elements, compounds and mixtures", "Materials are classified by what they are made of"],
        ["Solutions", "How substances mix, for example **sugar dissolving in tea**"],
        ["Light", "Reflection from flat and curved mirrors, bending through lenses, images in a shiny spoon, corrective glasses"],
        ["Moon and calendars", "Phases of the Moon and the first calendars"],
        ["Ecosystems", "Living beings depend on air, water, sunlight and other organisms"],
        ["Earth and climate", "What makes the Earth just right for life, and the challenges it faces"],
      ] },
    ],
  },
  {
    id: "inv5", category: "Topics on the Journey", title: "Particles and Classification", heading: "Matter and Its Kinds",
    sub: "Particles explain air pressure and boiling; classification sorts materials.",
    blocks: [
      { t: "p", s: "**Air pressure** and the **boiling of water** at a certain temperature are understood by studying the **particles** that materials are made of and **how they move**. In a solid the particles cannot move much; in a gas they move freely." },
      { t: "p", s: "**Classifying** things is an important feature of science. Materials are of three kinds:" },
      { t: "ol", items: [
        "**Elements:** pure substances.",
        "**Compounds:** two or more elements bonded together.",
        "**Mixtures:** combinations that can be separated physically.",
      ] },
      { t: "dia", id: "inv_classify" },
      { t: "note", title: "Solutions", s: "Once we know how particles combine or mix, we can understand **solutions**, such as sugar dissolving in tea to make it sweet." },
      { t: "qa", items: [
        ["Into which three kinds are materials classified?", "**Elements, compounds and mixtures.**"],
        ["How do particles move in solids and in gases?", "In **solids** they cannot move much; in **gases** they move around **freely**."],
      ] },
    ],
  },
  {
    id: "inv6", category: "Topics on the Journey", title: "Light, the Moon and Calendars", heading: "Mirrors, Lenses and the Moon as a Clock",
    sub: "Light reflects from mirrors and from rough surfaces too.",
    blocks: [
      { t: "p", s: "We shall study how light rays **reflect** off flat and curved mirrors and **bend** when passing through lenses. The bending of light explains an **image in a shiny metal spoon** and how **corrective glasses** help us see clearly." },
      { t: "p", s: "Not only a polished mirror reflects light. **Rough surfaces** reflect light as well, and so does the **Moon**." },
      { t: "key", title: "Phases of the Moon", s: "Depending on the **relative positions of the Earth, Moon and Sun**, a slightly different part of the Moon is lit each night. This gives the **phases of the Moon**." },
      { t: "dia", id: "kt_phases" },
      { t: "p", s: "Watching the **periodic cycle** of the Moon's phases helped humans make the **first calendars**. Calendars came from careful observation of **sunrises, sunsets and lunar cycles**, so our daily routines on the Earth are linked to the motions of objects far beyond it." },
      { t: "note", title: "An example from the book", s: "The Shaka Era month **Chaitra** ran from **22 March to 20 April 2025**." },
      { t: "qa", items: [
        ["What helped humans make the first calendars?", "Watching the **periodic cycle of the Moon's phases**, along with sunrises and sunsets."],
        ["Does only a polished mirror reflect light?", "No. **Rough surfaces** and the **Moon** reflect light too."],
      ] },
    ],
  },
  {
    id: "inv7", category: "Topics on the Journey", title: "Ecosystems and the Earth", heading: "Living Beings, Their Surroundings and a Home Just Right for Life",
    sub: "Air, water, sunlight and other living beings work together.",
    blocks: [
      { t: "key", title: "Ecosystem", s: "**Living beings and their non-living surroundings working together.**" },
      { t: "p", s: "Every living being, from the tiniest insect to the largest whale and from blades of grass to tall trees, **depends on and responds to** air, water, sunlight and other organisms. These relationships form the **ecosystems** that support life on the Earth." },
      { t: "dia", id: "inv_eco" },
      { t: "h", s: "The Earth is just right for life" },
      { t: "ol", items: [
        "It lies at the **right distance from the Sun**, so **water remains liquid**.",
        "Its **atmosphere** provides **oxygen** to breathe and shields life from harmful **ultraviolet rays**.",
      ] },
      { t: "note", title: "Climate and people", s: "Human activities cause **small changes in the Earth's temperature**, disrupting climate patterns with dangerous results. Humans are at the heart of both the **problem and its solution**. **Observing, measuring and experimenting** will help protect the delicate balance on which life depends." },
      { t: "qa", items: [
        ["Name two features that make the Earth suitable for life.", "The **right distance from the Sun** (water stays liquid) and an **atmosphere** that gives oxygen and shields from ultraviolet rays."],
        ["What forms an ecosystem?", "Living beings together with the **air, water and sunlight** around them, depending on one another."],
      ] },
    ],
  },
  {
    id: "inv8", category: "The Puri Investigation", title: "Investigating Like a Scientist: The Puri", heading: "Why Is One Side of a Puri Thinner?",
    sub: "Science is everywhere; even a kitchen is a place to ask questions.",
    blocks: [
      { t: "p", s: "A **puri** or **batura** puffs up in hot oil, and a **phulka** swells on a direct flame. **One side of a puri is thinner than the other.** You do not need a fancy laboratory: even a **kitchen** is a place to observe and ask questions." },
      { t: "key", title: "Investigation", s: "A **planned test** to answer a question. Here the question is: **what different things may change the way a puri puffs up when fried?**" },
      { t: "dia", id: "inv_puri" },
      { t: "h", s: "Things that can be changed (controlled)" },
      { t: "p", s: "A thing that can be changed in an experiment is called a **variable**, such as the oil temperature." },
      { t: "ol", items: [
        "**Thickness** of the rolled dough.",
        "**Size** of the rolled dough.",
        "**Type of flour** (atta, maida and so on).",
        "**Temperature** of the hot oil.",
        "**Way of dropping** the dough into the oil (vertically, at an angle, or sliding it slowly).",
      ] },
      { t: "h", s: "Things that can be observed or measured" },
      { t: "ol", items: [
        "Whether the puri puffs up (**yes or no**).",
        "The **time** taken to puff up (in **seconds**).",
        "Whether a very thick layer of dough still gives a thin side.",
        "Everything seen and sensed: did the oil **splatter** (throw out drops), **smell** or **smoke**?",
      ] },
      { t: "table", head: ["Things changed (controlled)", "Things observed (measured)"], rows: [
        ["Thickness and size of dough", "Puffs up or not (yes or no)"],
        ["Type of flour", "Time taken to puff (seconds)"],
        ["Oil temperature, way of dropping", "Thickness of the two sides; splatter, smell, smoke"],
      ] },
    ],
  },
];
