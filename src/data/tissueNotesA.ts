import type { CTopic } from "./carbonNotesTypes";

// Class IX Science, Tissues in Action (NCERT Exploration, Chapter 3).
// Topics 1 to 8: tissues, meristems, simple, protective and conducting tissues of plants.

export const TISSUE_A: CTopic[] = [
  {
    id: "ti1", category: "Basics", title: "Tissues and Division of Labour", heading: "Teams of Cells",
    sub: "Why cells work in groups.",
    blocks: [
      { t: "ul", items: ["**Tissue:** a group of similar cells that work together to perform a specific function.", "**Division of labour:** the sharing of different functions among different tissues."] },
      { t: "p", s: "Blood, phloem and muscle are tissues. In a single celled Amoeba one cell does all the work. In larger organisms the work is shared, so it is done better. In animals, nervous tissue carries messages and muscle tissue causes movement. In plants, xylem carries water and phloem carries food." },
      { t: "eq", lines: ["Cells → Tissues → Organs → Organ systems → Organism"] },
      { t: "h", s: "Why plant and animal tissues differ" },
      { t: "table", head: ["Plants", "Animals"], rows: [["Fixed in one place, so much supporting tissue is needed", "Move about, so their cells are flexible"], ["Many cells are dead", "Most cells are living"], ["Growth only in certain regions, all through life", "Growth more uniform, with no separate growth region"], ["Make their own food by photosynthesis", "Depend on food made by others"], ["Food stored mainly as starch", "Food stored mainly as glycogen and fat"], ["Need less energy", "Need more energy"]] },
      { t: "note", title: "B. G. L. Swamy", s: "An Indian botanist known for his work on plant structure. His Kannada book **Hasuru Honnu**, on the forests of the Western Ghats, won the Kendra Sahitya Akademi Award in 1978." },
    ],
  },
  {
    id: "ti2", category: "Meristems", title: "Meristematic Tissue", heading: "Where Plants Grow",
    sub: "Cells that keep dividing.",
    blocks: [
      { t: "ul", items: ["**Meristematic tissue (meristem):** a tissue of actively dividing cells that brings about growth in plants.", "**Permanent tissue:** a tissue whose cells have stopped dividing and have taken up a special job.", "**Differentiation:** the process by which new cells take a specific shape and function and lose the ability to divide."] },
      { t: "p", s: "Plants grow in length, grow thicker and grow again after being cut or grazed. All this needs dividing cells." },
      { t: "table", head: ["Feature of meristematic cells", "How it helps"], rows: [["Thin cellulose walls", "The cell can divide easily"], ["Large nucleus, dense cytoplasm", "Controls and supports rapid division"], ["Vacuoles usually absent", "Large vacuoles would make the cell rigid and slow down division"], ["No or very little space between cells", "The tissue is compact"], ["High rate of activity", "New cells are made continuously"]] },
    ],
  },
  {
    id: "ti3", category: "Meristems", title: "Apical, Lateral and Intercalary Meristems", heading: "Three Growth Zones",
    sub: "Named by where they lie.",
    blocks: [
      { t: "dia", id: "tissue_fig01" },
      { t: "ul", items: ["**Apical meristem:** the meristem at the tips of roots and shoots that increases their length.", "**Lateral meristem:** a ring of dividing cells along the sides of stems and roots that increases their girth.", "**Intercalary meristem:** the meristem near a node, at the base of an internode, that increases the length of the internode.", "**Node:** the point on a stem where leaves or branches arise.", "**Internode:** the part of a stem between two nodes."] },
      { t: "act", title: "Activity 1: growth of onion roots", steps: ["Keep one onion bulb over water in each of two jars, A and B.", "Measure the length of the roots on days 1, 2 and 3.", "On day 3, cut about 1 cm off the root tips in jar B.", "Measure both for four more days."], see: ["Roots in jar A keep growing.", "Roots in jar B stop growing."], why: ["Roots grow only from their tips, where the apical meristem is."] },
      { t: "dia", id: "tissue_fig02" },
      { t: "p", s: "A shoot tip has the **shoot apical meristem** and a root tip has the **root apical meristem**. The vascular cambium and cork cambium are lateral meristems. They are not important in a palm, so its trunk hardly thickens with age. Intercalary meristem helps grasses to grow again after grazing or mowing." },
      { t: "note", title: "Annual rings", s: "Each year of growth leaves one ring in a tree trunk. Counting the rings gives the age of the tree, and wide or narrow rings show good or poor years." },
    ],
  },
  {
    id: "ti4", category: "Simple tissues", title: "Parenchyma, Collenchyma and Sclerenchyma", heading: "Simple Permanent Tissues",
    sub: "Three tissues made of one kind of cell each.",
    blocks: [
      { t: "ul", items: ["**Simple permanent tissue:** a permanent tissue made of one type of cell.", "**Complex permanent tissue:** a permanent tissue made of more than one type of cell that work together.", "**Parenchyma:** a tissue of living cells with thin walls and large spaces between them.", "**Collenchyma:** a tissue of living, long cells with walls thickened at the corners by cellulose and pectin.", "**Sclerenchyma:** a tissue of dead cells with thick walls hardened by lignin."] },
      { t: "dia", id: "tissue_fig03" },
      { t: "table", head: ["Tissue", "Where it is found", "Work"], rows: [["Parenchyma", "Soft parts such as the cortex, pith and leaf tissue", "Stores food, photosynthesis, healing of wounds"], ["Collenchyma", "Leaf stalks, tendrils, stems of climbers", "Support with flexibility"], ["Sclerenchyma", "Stems, leaf veins, coconut husk, shells of nuts and seeds", "Hardness and strength"]] },
      { t: "p", s: "Parenchyma with chloroplasts is called **chlorenchyma**. Parenchyma with large air spaces is called **aerenchyma**; it helps water plants such as lotus to float." },
      { t: "dia", id: "tissue_fig04" },
    ],
  },
  {
    id: "ti5", category: "Protection", title: "Epidermis and Cork", heading: "Protective Tissues",
    sub: "The outer covering of a plant.",
    blocks: [
      { t: "ul", items: ["**Epidermis:** the outermost layer of the plant, usually one layer of tightly packed flat cells.", "**Cuticle:** a waxy, water resistant layer of cutin on the outer surface of the epidermis.", "**Stomata:** small pores in the epidermis, mainly of leaves.", "**Guard cells:** the two kidney shaped cells around a stoma that open and close it.", "**Transpiration:** the loss of water as vapour through stomata.", "**Cork:** the outer protective tissue of older stems and woody plants."] },
      { t: "p", s: "The epidermis protects against injury, water loss and parasites. Desert plants have a thick cuticle. **Root hairs** are long outgrowths of root epidermis that increase the area for absorbing water and minerals. Stomata let gases in and out, and transpiration creates a pull that draws water up the xylem." },
      { t: "h", s: "Cork" },
      { t: "p", s: "As a plant grows older, a strip of dividing cells called the **cork cambium** forms layers of cork. Cork cells are dead and tightly packed, with no spaces. Their walls have **suberin**, which does not let water or gases pass. Cork forms the bark." },
      { t: "dia", id: "tissue_fig05" },
    ],
  },
  {
    id: "ti6", category: "Conduction", title: "Xylem", heading: "The Water Pipeline",
    sub: "Carrying water and minerals upwards.",
    blocks: [
      { t: "ul", items: ["**Xylem:** the complex tissue that carries water and minerals from the roots to the rest of the plant and gives strength.", "**Vascular bundle:** xylem and phloem lying together."] },
      { t: "table", head: ["Part of xylem", "Living or dead", "Work"], rows: [["Tracheids", "Dead", "Long tapering cells; water passes through pits"], ["Vessels", "Dead", "Wide tubes joined end to end; water flows freely"], ["Xylem parenchyma", "Living", "Stores food and passes water sideways"], ["Xylem fibres", "Dead", "Give strength"]] },
      { t: "dia", id: "tissue_fig06" },
      { t: "dia", id: "tissue_fig07" },
    ],
  },
  {
    id: "ti7", category: "Conduction", title: "Phloem and Tissue Systems", heading: "The Food Line",
    sub: "Carrying food to every part.",
    blocks: [
      { t: "ul", items: ["**Phloem:** the complex tissue that carries food from the leaves to the other parts of the plant.", "**Translocation:** the transport of food in the phloem.", "**Sieve plate:** an end wall with holes between two sieve tube cells."] },
      { t: "p", s: "Food moves both upwards and downwards in the phloem, and the process uses energy." },
      { t: "table", head: ["Part of phloem", "Living or dead", "Work"], rows: [["Sieve tubes", "Living, without a nucleus when mature", "Carry food"], ["Companion cells", "Living", "Control the sieve tubes and the loading of sugar"], ["Phloem parenchyma", "Living", "Stores food, resin, tannins and latex"], ["Phloem fibres", "Dead", "Give strength; jute and flax are such fibres"]] },
      { t: "dia", id: "tissue_fig08" },
      { t: "p", s: "Ferns and pines have simpler **sieve cells** in place of sieve tubes." },
      { t: "h", s: "Three tissue systems" },
      { t: "table", head: ["Tissue system", "What it includes"], rows: [["Dermal", "The outer covering that protects and saves water"], ["Ground", "Parenchyma, collenchyma and sclerenchyma"], ["Vascular", "Xylem and phloem"]] },
      { t: "note", title: "Plants from pollen", s: "Indian scientists Sipra Guha Mukherjee and S. C. Maheshwari grew complete plants from anthers on an artificial medium. This was a big step for plant tissue culture and crop improvement." },
    ],
  },
];
