import type { CTopic } from "./carbonNotesTypes";

// Class IX Science, Cell: The Building Block of Life (NCERT Exploration, Chapter 2).
// Topics 1 to 8: origin of life, the microscope, cell theory, the membrane, the wall and the kinds of cells.

export const CELL_A: CTopic[] = [
  {
    id: "ce1", category: "Basics", title: "The Cell and Where Life Began", heading: "The Basic Level of Life",
    sub: "What a cell is, and how cells build a body.",
    blocks: [
      { t: "ul", items: ["**Cell:** the basic unit of structure and function of all living organisms.", "**Unicellular organism:** an organism made of only one cell.", "**Multicellular organism:** an organism made of many cells working together."] },
      { t: "p", s: "Examples of unicellular organisms are Amoeba, yeast and bacteria. Examples of multicellular organisms are plants, fish, birds and humans. The word cell comes from the Latin **cella**, which means a little room." },
      { t: "dia", id: "cell_fig01" },
      { t: "h", s: "Where life may have begun" },
      { t: "p", s: "It is widely accepted that life began in water, possibly in small pools with changing conditions such as hot springs." },
      { t: "ul", items: ["The hot springs of **Puga Valley, Ladakh** stay nearly at the boiling point of water even in a cold climate, like conditions on the early Earth about 3.5 billion years ago.", "They have heat loving unicellular bacteria called **thermophiles**.", "Scientists of the Birbal Sahni Institute of Palaeosciences, Lucknow, found that calcium carbonate forms quickly around these springs. It may have protected early organic molecules and helped to form the first membrane."] },
      { t: "h", s: "Levels of organisation" },
      { t: "eq", lines: ["Cells → Tissues → Organs → Organ systems → Organism"] },
      { t: "p", s: "For example, the nasal pores, nasal cavity, trachea and lungs together make the respiratory system. Even then, the cell remains the basic unit of structure and function." },
      { t: "ul", items: ["The shape and size of a cell depend on the work it does. Amoeba keeps changing its shape, while a nerve cell is long and branched to carry messages.", "Inside a cell the work is divided among small parts called **cell organelles**. This is division of labour."] },
    ],
  },
  {
    id: "ce2", category: "Microscope", title: "How Cells Are Studied", heading: "Seeing What the Eye Cannot",
    sub: "Resolution, microscopes and the size of a cell.",
    blocks: [
      { t: "ul", items: ["**Limit of resolution of the eye:** the smallest distance at which two points still look separate."] },
      { t: "p", s: "For the human eye it is about 0.1 mm, seen from 25 cm. Most cells are smaller than this, so a microscope is needed." },
      { t: "table", head: ["Object", "Approximate size", "Seen with"], rows: [["Chicken egg", "about 5 cm", "Unaided eye"], ["Fish egg, Amoeba", "about 1 mm", "Unaided eye, just"], ["Most plant and animal cells", "10 to 100 µm", "Light microscope"], ["Most bacteria, mitochondria", "about 1 µm", "Light microscope"], ["Viruses, ribosomes", "10 to 100 nm", "Electron microscope"], ["Proteins, small molecules", "0.1 to 10 nm", "Electron microscope"]] },
      { t: "eq", lines: ["1 mm = 1000 µm", "1 µm = 1000 nm", "Total magnification = magnification of eyepiece × magnification of objective"] },
      { t: "h", s: "Two kinds of microscope" },
      { t: "ul", items: ["**Light microscope:** an instrument that uses visible light and lenses to form a magnified image.", "**Electron microscope:** an instrument that uses a beam of electrons instead of light and shows details at the nanometre scale."] },
      { t: "table", head: ["Part of a light microscope", "Its use"], rows: [["Eyepiece", "The lens near the eye; it magnifies the image"], ["Objective lens", "The lens near the object; it forms the first magnified image"], ["Body tube", "Holds the eyepiece and objective in line"], ["Coarse and fine adjustment knobs", "Focus the image roughly and sharply"], ["Stage", "Holds the slide"], ["Mirror", "Reflects light on to the slide"], ["Handle and base", "Carry and support the microscope"]] },
      { t: "p", s: "Better microscopes improved three things: **resolution** (clarity), **contrast** (difference in brightness between parts) and **magnification** (how many times larger it looks). **Stains** such as iodine, safranin and methylene blue colour some parts darker, so they can be told apart." },
      { t: "act", title: "Activity 1: estimating the size of a cell", steps: ["Place a transparent millimetre ruler on the stage and measure the diameter of the field of view.", "Change it into micrometres.", "Replace the ruler with an onion peel slide and count the cells along the diameter.", "Divide the diameter by the number of cells."], see: ["The cells lie in a straight line across the field and can be counted."], why: ["The field of view is shared equally among the cells, so one share is the size of one cell."] },
      { t: "eq", lines: ["Size of one cell = ⟦diameter of the field of view in µm¦number of cells along the diameter⟧"] },
      { t: "ex", title: "Example 1", q: "The field of view is 5 mm wide and 25 onion cells lie along it. Find the size of one cell, and the total magnification with a 10X eyepiece and a 10X objective.", steps: ["Field of view = 5 × 1000 = 5000 µm", "Size of one cell = ⟦5000 µm¦25⟧ = 200 µm", "Total magnification = 10 × 10 = 100X"], ans: "One cell is about 200 µm, and it looks 100 times larger." },
    ],
  },
  {
    id: "ce3", category: "Cell theory", title: "Discovery and Cell Theory", heading: "All Cells Come from Cells",
    sub: "Who saw what, and the three points of the theory.",
    blocks: [
      { t: "table", head: ["Scientist and year", "Contribution"], rows: [["Robert Hooke, 1665", "First saw cells, as small boxes in a thin slice of cork"], ["Antonie van Leeuwenhoek, 1674", "First saw free living cells in pond water with a better microscope"], ["Robert Brown, 1831", "Discovered the nucleus"], ["J. E. Purkinje, 1839", "Named the fluid substance of the cell protoplasm"], ["Matthias Schleiden, 1838", "All plants are made of cells"], ["Theodor Schwann, 1839", "All animals are also made of cells"], ["Rudolf Virchow, 1855", "New cells arise only from cells that already exist"]] },
      { t: "p", s: "The electron microscope, first built in 1931 and in wider use from about 1940, made it possible to see the complex structure of the cell." },
      { t: "key", title: "Cell theory", s: "1. All living organisms are made of one or more cells. 2. The cell is the basic unit of structure and function in living beings. 3. All cells arise from pre-existing cells." },
      { t: "p", s: "This one idea joins all of biology, from bacteria to humans, and explains how life continues through cell division." },
      { t: "h", s: "Totipotency" },
      { t: "ul", items: ["**Totipotency:** the ability of a living plant cell to grow into a complete plant when given suitable nutrients and conditions."] },
      { t: "p", s: "**Gottlieb Haberlandt** proposed this in 1902. It became the basis of plant tissue culture." },
    ],
  },
  {
    id: "ce4", category: "Cell membrane", title: "Cell Membrane and Osmosis", heading: "The Gate of the Cell",
    sub: "What goes in, what comes out, and why.",
    blocks: [
      { t: "ul", items: ["**Cell membrane (plasma membrane):** the thin boundary that surrounds a cell and protects its contents.", "**Selectively permeable membrane:** a membrane that lets some substances pass through and blocks others.", "**Diffusion:** the net movement of particles from a region of higher concentration to a region of lower concentration.", "**Osmosis:** the diffusion of water through a selectively permeable membrane."] },
      { t: "p", s: "Diffusion can happen without any membrane. Carbon dioxide and oxygen enter and leave cells by diffusion. In osmosis, water moves from a dilute solution to a concentrated one. Plant roots take water from the soil in this way." },
      { t: "act", title: "Activity 2: potato pieces in water and in salt solution", steps: ["Cut a potato into two equal pieces and weigh them.", "Put one in plain water (Beaker A) and the other in 20 per cent salt or sugar solution (Beaker B).", "After about an hour, weigh both pieces again."], see: ["The piece in water swells and gains weight.", "The piece in salt solution shrinks and loses weight."], why: ["The membrane lets water pass but not salt or sugar. Water moves towards the more concentrated side."] },
      { t: "h", s: "Three kinds of solution" },
      { t: "table", head: ["Solution", "Solute outside compared with inside", "Effect on an animal cell"], rows: [["Isotonic", "Equal", "No net movement of water; size stays the same"], ["Hypotonic", "Less outside", "Water enters; the cell swells"], ["Hypertonic", "More outside", "Water leaves; the cell shrinks"]] },
      { t: "dia", id: "cell_fig02" },
    ],
  },
  {
    id: "ce5", category: "Cell membrane", title: "Structure of the Membrane", heading: "The Fluid Mosaic Model",
    sub: "Lipids, proteins and a flexible boundary.",
    blocks: [
      { t: "p", s: "The membrane is only about 7 to 10 nm thick. It is made of lipids (fats) and proteins, and can be seen only with an electron microscope." },
      { t: "dia", id: "cell_fig03" },
      { t: "ul", items: ["A **lipid bilayer** has two layers, with water attracting heads facing outwards and water repelling tails facing inwards.", "**Proteins** are set in it and act as gatekeepers for substances.", "The molecules move sideways, flip and rotate, so the membrane is **fluid**.", "They are arranged like tiles, so it is called a **mosaic**."] },
      { t: "h", s: "Uses of a flexible membrane" },
      { t: "ul", items: ["**Endocytosis:** taking in food or other material from outside by folding the membrane around it.", "**Pinocytosis:** taking in small droplets of outside fluid in tiny sacs."] },
      { t: "p", s: "Amoeba takes in its food by endocytosis." },
    ],
  },
  {
    id: "ce6", category: "Cell wall", title: "Cell Wall", heading: "The Outer Support",
    sub: "Why plant cells keep their shape.",
    blocks: [
      { t: "ul", items: ["**Cell wall:** a rigid but freely permeable layer outside the cell membrane in cells of plants, fungi and bacteria.", "**Cellulose:** the main material of the plant cell wall, a carbohydrate made of many glucose units.", "**Plasmolysis:** the shrinking of the contents of a plant cell away from its wall when the cell loses water."] },
      { t: "p", s: "Cellulose in our food acts as roughage and helps digestion." },
      { t: "ul", items: ["The wall gives strength against wind and rain, as plants cannot move away.", "It keeps leaves and flowers firm and helps plants stay upright.", "It lets water and dissolved minerals pass, which helps roots absorb them.", "In very dilute surroundings the swelling cell presses on the wall and the wall presses back, so the cell does not burst."] },
      { t: "act", title: "Activity 3: plant cells and cheek cells", steps: ["Mount an onion or Rhoeo (cradle lily) leaf peel in safranin, and cheek cells in methylene blue.", "Observe both under the microscope.", "Repeat with 20 per cent sugar solution and observe after half an hour."], see: ["Plant cells are box shaped and regular; cheek cells are irregular.", "In sugar solution the plant cell boundary stays but the contents shrink; cheek cells shrink as a whole."], why: ["Both lose water by osmosis. Only the plant cell has a rigid wall that holds its shape."] },
      { t: "dia", id: "cell_fig04" },
      { t: "p", s: "Animal cells have no wall, so they can change shape easily. This helps animal tissues to move." },
    ],
  },
  {
    id: "ce7", category: "Cell types", title: "The Cell Interior", heading: "Parts of a Cell",
    sub: "Three basic parts and the cytoplasm.",
    blocks: [
      { t: "p", s: "Most cells have three basic parts: the **plasma membrane**, the **cytoplasm** and the **nucleus**." },
      { t: "ul", items: ["**Cytoplasm:** the semi fluid, jelly like substance inside the cell membrane, in which the organelles lie.", "**Cell organelle:** a small structure in the cytoplasm that does a particular job.", "**Cytoskeleton:** a network of fine fibres that supports the cell, keeps its shape and helps movement inside it.", "**Cell inclusions:** non living materials stored in the cytoplasm."] },
      { t: "p", s: "Starch, and crystals of calcium oxalate or silica in some plant cells, are cell inclusions." },
      { t: "dia", id: "cell_fig05" },
      { t: "dia", id: "cell_fig06" },
      { t: "note", title: "Why do organelles have membranes?", s: "A large cell carries out many chemical activities at the same time. Membranes keep these activities apart, so that they do not disturb one another." },
    ],
  },
  {
    id: "ce8", category: "Cell types", title: "Prokaryotic and Eukaryotic Cells", heading: "With or Without a True Nucleus",
    sub: "Two plans on which cells are built.",
    blocks: [
      { t: "ul", items: ["**Prokaryotic cell:** a cell without a well defined nucleus and without membrane bound organelles.", "**Eukaryotic cell:** a cell with a well defined nucleus and membrane bound organelles.", "**Nucleoid:** the region of a prokaryotic cell that holds its DNA, with no membrane around it."] },
      { t: "p", s: "**Pro** means primitive, **eu** means true and **karyon** means nucleus. Bacteria are prokaryotes. Fungi, Amoeba, plants and animals are eukaryotes. The DNA of a prokaryote is a single circular molecule." },
      { t: "table", head: ["Structure", "Bacterial cell", "Plant cell", "Animal cell"], rows: [["Cell membrane", "Present", "Present", "Present"], ["Cell wall", "Present", "Present", "Absent"], ["Cytoplasm", "Present", "Present", "Present"], ["Well defined nucleus", "Absent", "Present", "Present"], ["Nucleoid", "Present", "Absent", "Absent"], ["Membrane bound organelles", "Absent", "Present", "Present"], ["Ribosomes", "Present", "Present", "Present"]] },
      { t: "h", s: "Infectious agents that are not cells" },
      { t: "table", head: ["Agent", "What it is made of"], rows: [["Virus", "Genetic material with a protein coat"], ["Viroid", "Genetic material without a protein coat"], ["Prion", "A wrongly folded protein with no genetic material"]] },
      { t: "p", s: "A virus shows no sign of life until it enters a living cell and uses the machinery of that cell to multiply." },
    ],
  },
];
