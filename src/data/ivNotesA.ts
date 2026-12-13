import type { CTopic } from "./carbonNotesTypes";

// Class VIII Science, The Invisible Living World: Beyond Our Naked Eye (NCERT Curiosity, Chapter 2). Topics 1 to 10: lenses and
// microscopes, discovery of cells, the cell and its parts, shapes of cells, levels of organisation, microorganisms, and their uses.
// In every text: **bold** makes bold, m^{2} gives a superscript, [a|b] a stacked fraction. A slash is never used.

export const IV_A: CTopic[] = [
  {
    id: "iv1", category: "Seeing the Invisible", title: "Lenses and Magnifying Glasses", heading: "Seeing Things Too Small for the Naked Eye",
    sub: "A curved glass shaped like a lentil seed.",
    blocks: [
      { t: "p", s: "The **human eye can see only objects above a certain size**. For a long time, many tiny things around us stayed unknown. **Organisms** are all living beings, plants or animals, big or small." },
      { t: "key", title: "Lens", s: "A **curved piece of glass** that makes small things look bigger. It is **thick in the middle and thin at the edges**, like a **lentil seed**, so it was named a lens." },
      { t: "dia", id: "iv_magnify" },
      { t: "ul", items: [
        "A **magnifying glass** is a single lens that makes things look a few times bigger. It shows the **body parts of an ant** clearly.",
        "**Reading glasses** also use lenses to help people see letters better.",
        "A **round-bottom flask filled with water** also works like a magnifying glass: printed letters look larger through it.",
        "Lenses slowly became **more powerful**, from simple magnifying glasses to **microscopes**.",
      ] },
      { t: "qa", items: [
        ["Why is a lens called a lens?", "It is **thick in the middle and thin at the edges**, like a **lentil seed**."],
        ["What does a magnifying glass do?", "It makes small things look **a few times bigger**."],
      ] },
    ],
  },
  {
    id: "iv2", category: "Seeing the Invisible", title: "Microscopes", heading: "A Hidden World of Tiny Living Beings",
    sub: "From Hooke's microscope to the electron microscope.",
    blocks: [
      { t: "key", title: "Microscope", s: "An **instrument that magnifies very small objects** so that they can be seen. Its invention **opened up a hidden world** of tiny living beings." },
      { t: "dia", id: "iv_scales" },
      { t: "table", head: ["Instrument", "Magnifies about"], rows: [
        ["Robert Hooke's microscope (1665)", "200 to 300 times"],
        ["School (light) microscope", "100 to 400 times"],
        ["Electron microscope", "10,00,000 times"],
      ] },
      { t: "ul", items: [
        "A **foldable paper microscope** is a low-cost microscope made of paper. It does not show as much detail as a laboratory microscope, but it makes the tiny world available to **many people**.",
        "An **electron microscope** is very powerful and shows the **tiny parts inside a cell**.",
      ] },
      { t: "qa", items: [
        ["Which microscope shows the tiny parts inside a cell?", "The **electron microscope**."],
        ["Why is a paper microscope useful?", "It is **low-cost**, so many people can see the tiny world."],
      ] },
    ],
  },
  {
    id: "iv3", category: "Seeing the Invisible", title: "The Discovery of Cells", heading: "Hooke, Cork and Leeuwenhoek",
    sub: "Where the word 'cell' came from.",
    blocks: [
      { t: "dia", id: "iv_hooke" },
      { t: "ul", items: [
        "**Robert Hooke** first saw cells in a **thin slice of cork in 1665**. He published a work called **Micrographia** with detailed drawings of tiny things seen through his microscope.",
        "He saw many small, empty compartments, like a **honeycomb**, and called each small space a **cell**. This was the **first use of the word 'cell' in science**.",
        "**Antonie van Leeuwenhoek**, a Dutch scientist, made **better lenses in the 1660s**. He was the first person to clearly see and describe **tiny living things like bacteria and blood cells**, so he is called the **Father of Microbiology**.",
      ] },
      { t: "qa", items: [
        ["Who first saw cells and in what?", "**Robert Hooke**, in a thin slice of **cork**, in **1665**."],
        ["Who is called the Father of Microbiology?", "**Antonie van Leeuwenhoek**."],
      ] },
    ],
  },
  {
    id: "iv4", category: "The Cell", title: "The Cell", heading: "The Basic Unit of Life",
    sub: "Onion peel cells and human cheek cells.",
    blocks: [
      { t: "key", title: "Cell", s: "The **basic structural and functional unit of life**. All living beings are made of cells, just as a **wall is made of bricks**." },
      { t: "dia", id: "iv_tissue" },
      { t: "ul", items: [
        "**Onion peel** is the thin, transparent layer on the inner surface of an onion piece. Under a microscope it shows **nearly rectangular cells**, **closely packed with no space between them**, like bricks in a wall. Peels of other plants also show cells, so **all plants are made of cells**.",
        "**Cheek cells** form the inner lining of the mouth. They look **thin, flat and polygon-shaped** and have **no cell wall**.",
      ] },
      { t: "h", s: "Stains" },
      { t: "p", s: "A **stain** is a coloured liquid that makes cells and their parts **easy to see** by increasing the **contrast**. **Safranin** (red stain) gives a pinkish colour to onion peel cells, and **methylene blue** (blue stain) is used for cheek cells. **Glycerin** is added to stop the cells from drying and to make them look clearer." },
      { t: "qa", items: [
        ["What is a cell?", "The **basic structural and functional unit of life**."],
        ["Which stain is used for onion peel and which for cheek cells?", "**Safranin** for onion peel and **methylene blue** for cheek cells."],
      ] },
    ],
  },
  {
    id: "iv5", category: "The Cell", title: "Parts of a Cell", heading: "Membrane, Cytoplasm, Nucleus and More",
    sub: "A cell is not just a bag of liquid.",
    blocks: [
      { t: "dia", id: "iv_cellparts" },
      { t: "table", head: ["Part", "What it is and does"], rows: [
        ["**Cell membrane**", "Thin outer covering that encloses the cytoplasm and nucleus and separates one cell from another. It is **porous**, so it lets in materials needed for life and lets out wastes."],
        ["**Cytoplasm**", "Jelly-like material between the cell membrane and the nucleus. It holds the other parts and carbohydrates, proteins, fats and mineral salts. **Most life processes take place here**."],
        ["**Nucleus**", "Round structure, usually in the middle, covered by a **nuclear membrane**. It **controls all the activities of the cell** and its growth."],
        ["**Cell wall**", "An **extra outer layer outside the membrane** in plant cells (also in fungi and bacteria). It gives **rigidity and strength**, so plant cells look firm and closely packed."],
        ["**Plastids**", "Present in plant cells. **Chloroplasts** have the green pigment **chlorophyll** and help in **photosynthesis**. In non-green parts, plastids store substances."],
        ["**Vacuole**", "A space that stores substances dissolved in water. Plant cells have a **large vacuole**; animal cells have none or only small ones."],
        ["**Mitochondria**", "Small parts in the cytoplasm of both plant and animal cells."],
      ] },
      { t: "qa", items: [
        ["Why is the cell membrane called porous?", "It has **tiny holes** that let materials pass in and wastes pass out."],
        ["Which part controls the cell?", "The **nucleus**."],
      ] },
    ],
  },
  {
    id: "iv6", category: "The Cell", title: "Variety in the Shape and Size of Cells", heading: "Shape Suits the Job",
    sub: "Nerve cells, muscle cells and cells in digestion.",
    blocks: [
      { t: "dia", id: "iv_shapes" },
      { t: "table", head: ["Cell", "Shape", "Job"], rows: [
        ["Cheek cell", "Thin and flat", "Forms a protective lining inside the cheek"],
        ["Nerve cell (neuron)", "Very long, with branches", "Carries messages quickly to different body parts"],
        ["Muscle cell", "Spindle-shaped, thin and flexible", "Contracts and relaxes to cause movement"],
        ["Some plant cells", "Long tubes", "Carry water throughout the plant"],
      ] },
      { t: "h", s: "Cells working together in digestion" },
      { t: "ol", items: [
        "In the **food pipe**, muscle cells contract and relax in waves and push food down to the stomach.",
        "In the **stomach wall**, muscle cells churn (mix and mash) the food.",
        "The **inner lining** of the stomach has other cells that make **digestive juices and acid** that break down food.",
      ] },
      { t: "qa", items: [
        ["Why is a nerve cell long and branched?", "To **carry messages quickly** to different body parts."],
        ["What is a spindle shape?", "**Thick in the middle and pointed at both ends**, like a muscle cell."],
      ] },
    ],
  },
  {
    id: "iv7", category: "The Cell", title: "Levels of Organisation", heading: "From One Cell to a Whole Organism",
    sub: "The largest cell in the world.",
    blocks: [
      { t: "dia", id: "iv_levels" },
      { t: "ol", items: [
        "**Cell**: the basic unit of life.",
        "**Tissue**: a group of **similar cells doing the same job**.",
        "**Organ**: **different tissues working together**, for example the stomach.",
        "**Organ system**: several organs working together for a major body function, for example the digestive system.",
        "**Organism**: all the organ systems together form a **complete living being**.",
      ] },
      { t: "table", head: ["Unicellular organisms", "Multicellular organisms"], rows: [
        ["Made of **only one cell**", "Made of **many cells**"],
        ["One cell does **all the jobs** needed to stay alive", "Cells **do different jobs and cooperate**, which improves survival"],
        ["Bacteria, Amoeba, Paramecium, yeast", "Plants, animals, humans, mould"],
      ] },
      { t: "p", s: "A multicellular organism begins life as **one cell, the egg**, which divides again and again to form a complete living being." },
      { t: "dia", id: "iv_ostrich" },
      { t: "qa", items: [
        ["Which is the largest single cell?", "The **egg of an ostrich** (the yolk), about **130 mm to 170 mm** across."],
        ["How does a multicellular organism begin?", "As **one cell, the egg**, which divides again and again."],
      ] },
    ],
  },
  {
    id: "iv8", category: "Microorganisms", title: "What Are Microorganisms?", heading: "Living Beings Too Small to See",
    sub: "Bacteria, protozoa, fungi and algae.",
    blocks: [
      { t: "key", title: "Microorganisms (microbes)", s: "Living beings so small that they **cannot be seen with the naked eye**. 'Micro' means very small and 'organism' means living being. They are seen **only through a microscope**." },
      { t: "ul", items: [
        "They are found **everywhere**: in **water, soil and air**, on the surfaces of leaves, stems and roots, **inside human bodies** (bacteria in the intestine help digestion), and in extreme places like **hot water springs and very cold snowy regions**.",
        "The **four main kinds** are **bacteria, protozoa, fungi and algae**.",
        "Some are **unicellular** (bacteria, Amoeba) and some are **multicellular** (some fungi and algae).",
      ] },
      { t: "h", s: "In a drop of pond water" },
      { t: "dia", id: "iv_pond" },
      { t: "qa", items: [
        ["Name the four main kinds of microorganisms.", "**Bacteria, protozoa, fungi and algae**."],
        ["How does an amoeba move?", "It **keeps changing its shape** and moves."],
      ] },
    ],
  },
  {
    id: "iv9", category: "Microorganisms", title: "Microorganisms in Soil, and Viruses", heading: "Fungi, Algae, Bacteria and Acellular Viruses",
    sub: "Krimi in the Vedas.",
    blocks: [
      { t: "p", s: "A **soil suspension** is water stirred with soil, which looks dirty because of very fine soil particles. A drop from its top layer shows many microorganisms." },
      { t: "dia", id: "iv_soil" },
      { t: "note", title: "Safety", s: "Soil must **not be touched with bare hands** while collecting it. Use a **spoon or gloves**." },
      { t: "h", s: "Viruses" },
      { t: "dia", id: "iv_virus" },
      { t: "ul", items: [
        "**Viruses** are extremely tiny particles that are **not made of cells (acellular)**.",
        "They **multiply only inside a living cell** (of a plant, animal or bacterium) and may cause diseases, so they are different from other microorganisms.",
      ] },
      { t: "note", title: "Our scientific heritage: Krimi", s: "Old Indian texts described tiny invisible living beings. The **Vedas** use the word **'Krimi'** for tiny beings, with **Drishya (visible)** and **Adrishya (invisible)** Krimi. Vedic texts, including the **Atharvaveda**, mention both **helpful and harmful** effects of Krimi." },
      { t: "qa", items: [
        ["Why are viruses different from other microorganisms?", "They are **acellular** and **multiply only inside a living cell**."],
        ["What does 'Adrishya Krimi' mean?", "**Invisible** tiny beings."],
      ] },
    ],
  },
  {
    id: "iv10", category: "Microorganisms in Daily Life", title: "Useful and Harmful Microbes", heading: "Spoilage, Preservatives and Many Uses",
    sub: "Why bread near the sink spoils faster.",
    blocks: [
      { t: "dia", id: "iv_uses" },
      { t: "ul", items: [
        "Microorganisms **clean the environment**, **make biogas**, **make food**, **increase soil fertility**, and (microalgae) **produce oxygen and food**.",
      ] },
      { t: "h", s: "Food spoilage" },
      { t: "ul", items: [
        "Lemons, tomatoes, oranges and bread left out grow a **powdery or cotton-like layer** because microbes from the air, water or surroundings **settle and grow** on them.",
        "Microbes grow best with a **suitable temperature, moisture and air**. Bread near a damp sink spoils in a few days. Bread in a **refrigerator** stays fresh longer because the **cold slows down microbes**.",
        "**Preservatives** are substances that stop microbes from growing on food. Pickles and murabbas do not spoil easily because of a **high amount of salt or sugar and spices**.",
      ] },
      { t: "qa", items: [
        ["Why do pickles not spoil easily?", "Their **high salt or sugar** does not let microbes grow."],
        ["Why does bread in a refrigerator stay fresh longer?", "The **cold slows down** the microbes."],
      ] },
    ],
  },
];
