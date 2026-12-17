import type { CTopic } from "./carbonNotesTypes";

// Class IX Science, Tissues in Action. Topics 8 to 18: animal tissues, joints and skeleton, totipotency,
// differences, the mind map and the Competition Corner.

export const TISSUE_B: CTopic[] = [
  {
    id: "ti8", category: "Epithelium", title: "Epithelial Tissue", heading: "Cover and Lining",
    sub: "The sheet of cells on every surface.",
    blocks: [
      { t: "p", s: "Animals have four main kinds of tissue: **epithelial**, **connective**, **muscular** and **nervous**." },
      { t: "ul", items: ["**Epithelial tissue:** a covering tissue of closely packed cells that forms the outer layer of the body and lines its organs.", "**Basement membrane:** a thin fibrous layer that separates an epithelium from the tissue below."] },
      { t: "p", s: "Epithelium keeps out germs, reduces water loss and helps absorption and secretion. Whatever enters or leaves the body must cross it." },
      { t: "dia", id: "tissue_fig09" },
      { t: "table", head: ["Type", "Structure", "Where it is found"], rows: [["Simple squamous", "One layer of very thin flat cells", "Blood vessels, lung alveoli"], ["Stratified squamous", "Many layers of flat cells", "Skin, mouth, oesophagus"], ["Simple cuboidal", "One layer of cube shaped cells", "Kidney tubules, ducts of salivary glands"], ["Stratified cuboidal", "Several layers with cube shaped cells on top", "Ducts of sweat glands"], ["Simple columnar", "One layer of tall cells", "Stomach, intestine, uterus"], ["Stratified columnar", "Several layers of column shaped cells", "Male urethra and vas deferens"], ["Pseudostratified columnar", "One layer that looks like many", "Trachea, bronchi"], ["Ciliated", "Cells with hair like cilia", "Windpipe, fallopian tube"], ["Glandular", "Cells that make and release substances", "Sweat, tear and milk glands"], ["Transitional", "Layers that flatten on stretching", "Urinary bladder, ureters"]] },
    ],
  },
  {
    id: "ti9", category: "Connective", title: "Areolar and Adipose Tissue", heading: "Loose Connective Tissues",
    sub: "Packing, joining and storing.",
    blocks: [
      { t: "ul", items: ["**Connective tissue:** a tissue that joins, supports and protects other tissues and organs.", "**Matrix:** the material in which the cells and fibres of a connective tissue lie.", "**Areolar tissue:** a loose connective tissue with cells and fibres in a jelly like matrix.", "**Adipose tissue:** a loose connective tissue of fat cells."] },
      { t: "p", s: "A connective tissue has loosely spaced cells, protein fibres (collagen for strength and elastic fibres for stretch) and matrix. The matrix may be fluid, jelly like, dense or rigid." },
      { t: "dia", id: "tissue_fig10" },
      { t: "table", head: ["In areolar tissue", "Work"], rows: [["Fibroblasts", "Make the fibres"], ["Macrophages", "Swallow germs and dead pieces"], ["Mast cells", "Help the body to respond against germs"]] },
      { t: "p", s: "Areolar tissue lies between skin and muscles and around blood vessels and nerves. It fills spaces, holds organs in place and helps repair." },
      { t: "dia", id: "tissue_fig11" },
      { t: "p", s: "Adipose tissue lies below the skin and around organs. It stores energy, keeps the body warm and cushions organs such as the kidneys." },
    ],
  },
  {
    id: "ti10", category: "Connective", title: "Tendon, Ligament, Bone and Cartilage", heading: "Holding the Frame Together",
    sub: "Dense and skeletal connective tissues.",
    blocks: [
      { t: "ul", items: ["**Tendon:** a strong cord like tissue that joins a muscle to a bone.", "**Ligament:** a tough, flexible band that joins one bone to another.", "**Bone:** a hard and rigid tissue with cells in a matrix of calcium and phosphorus compounds.", "**Cartilage:** a strong but flexible tissue with a soft, jelly like matrix."] },
      { t: "p", s: "Tendons and ligaments are **dense connective tissues**: they have many closely packed fibres and little matrix. A tendon passes the pull of a muscle to the bone and takes up part of the shock. A ligament keeps a joint within its limits." },
      { t: "dia", id: "tissue_fig12" },
      { t: "h", s: "Bone" },
      { t: "p", s: "Bone cells are called **osteocytes**. Tiny **Haversian canals** carry blood vessels and nerves through the bone. Bones give shape and support, protect organs, store calcium, and their marrow makes blood cells. A newborn has about 270 to 300 bones and an adult has 206, because many join together." },
      { t: "dia", id: "tissue_fig13" },
      { t: "h", s: "Cartilage" },
      { t: "p", s: "Cartilage cells, called **chondrocytes**, lie in small spaces called **lacunae**. Cartilage is found in the ear, the tip of the nose, the windpipe and on the ends of bones at joints." },
      { t: "dia", id: "tissue_fig14" },
      { t: "act", title: "Activity 2: feel the connective tissues", steps: ["Touch your elbow.", "Fold your ear and press your nose.", "Hold your forearm and wiggle your fingers.", "Sit on a chair and raise your leg from the knee."], see: ["The elbow is hard.", "The ear and nose bend and spring back.", "Something moves in the forearm.", "The knee stops at a limit."], why: ["They show bone, cartilage, tendon and ligament in turn."] },
    ],
  },
  {
    id: "ti11", category: "Connective", title: "Blood and Lymph", heading: "Fluid Connective Tissues",
    sub: "Carrying, clotting and defending.",
    blocks: [
      { t: "ul", items: ["**Blood:** a fluid connective tissue that flows in blood vessels.", "**Plasma:** the liquid matrix of blood, containing proteins, salts and hormones.", "**Lymph:** a colourless fluid connective tissue that flows in lymph vessels."] },
      { t: "p", s: "Plasma is 55 per cent of the blood and the formed elements are 45 per cent." },
      { t: "table", head: ["Formed element", "Work"], rows: [["Red blood cells", "Carry oxygen with haemoglobin; live about 4 months"], ["White blood cells", "Fight infection"], ["Platelets", "Help the blood to clot"]] },
      { t: "dia", id: "tissue_fig15" },
      { t: "p", s: "The five kinds of white blood cells are neutrophils, eosinophils, basophils, lymphocytes and monocytes. Blood also carries food, hormones and wastes and helps keep the body temperature steady." },
      { t: "p", s: "Lymph is like plasma with less protein, and its cells are mainly lymphocytes. It returns extra fluid from the tissues to the blood, absorbs fats from the small intestine and helps to fight disease." },
    ],
  },
  {
    id: "ti12", category: "Muscles", title: "Muscular Tissue", heading: "The Movers",
    sub: "Skeletal, smooth and cardiac muscle.",
    blocks: [
      { t: "ul", items: ["**Muscular tissue:** a tissue of long cells that contract and relax to cause movement.", "**Voluntary movement:** movement under our conscious control.", "**Involuntary movement:** movement that happens without our conscious control."] },
      { t: "p", s: "Muscle cells are called **muscle fibres** and contain the proteins actin and myosin. Running and writing are voluntary. The heartbeat and the movement of food in the intestine are involuntary." },
      { t: "dia", id: "tissue_fig16" },
      { t: "table", head: ["Feature", "Skeletal", "Smooth", "Cardiac"], rows: [["Control", "Voluntary", "Involuntary", "Involuntary"], ["Shape", "Long, cylindrical, unbranched", "Spindle shaped", "Cylindrical, branched"], ["Nuclei in a cell", "Many", "One", "One"], ["Stripes", "Present", "Absent", "Present, faint"], ["Place", "Attached to bones", "Stomach, intestine, blood vessels", "Heart only"]] },
      { t: "p", s: "Skeletal muscle also keeps posture and produces heat, for example by shivering. Smooth muscle moves food along by waves of contraction and changes the size of blood vessels and the pupil. Cardiac muscle works all through life without fatigue." },
    ],
  },
  {
    id: "ti13", category: "Nerves", title: "Nervous Tissue", heading: "The Message Network",
    sub: "Neurons, impulses and reflexes.",
    blocks: [
      { t: "ul", items: ["**Nervous tissue:** the tissue that receives, processes and carries messages quickly through the body.", "**Neuron:** a nerve cell, the unit of nervous tissue.", "**Nerve impulse:** the electrical signal that travels along a nerve fibre.", "**Synapse:** the small gap between one neuron and the next cell.", "**Nerve:** a bundle of nerve fibres held together by connective tissue."] },
      { t: "p", s: "The brain, spinal cord and nerves are made of nervous tissue. A single neuron may be up to a metre long." },
      { t: "dia", id: "tissue_fig17" },
      { t: "table", head: ["Part of a neuron", "Work"], rows: [["Cell body", "Holds the nucleus and controls the cell"], ["Dendrites", "Short branches that receive signals"], ["Axon", "One long fibre that carries the impulse away"], ["Axon terminals", "Pass the message on with chemicals"]] },
      { t: "dia", id: "tissue_fig18" },
      { t: "p", s: "Nervous tissue helps us sense, think, remember and control muscles and glands. A **reflex** is a quick automatic response, such as pulling the hand away from something hot." },
    ],
  },
  {
    id: "ti14", category: "Skeleton", title: "Joints and the Skeleton", heading: "Standing and Moving",
    sub: "The musculoskeletal system.",
    blocks: [
      { t: "ul", items: ["**Musculoskeletal system:** bones, muscles, joints, cartilage, tendons and ligaments working together.", "**Joint:** a junction between two or more bones.", "**Skeletal system:** the framework of bones that gives strength and protects internal organs."] },
      { t: "p", s: "A muscle contracts and pulls a tendon, the tendon pulls a bone, and the bone moves at a joint. Joints allow movement, but muscles actually move the bones." },
      { t: "dia", id: "tissue_fig19" },
      { t: "table", head: ["Joint", "Movement", "Example"], rows: [["Ball and socket", "In all directions", "Shoulder and hip"], ["Hinge", "In one direction, like a door", "Elbow and knee"], ["Pivot", "Turning from side to side", "Skull on the backbone"], ["Fixed", "No movement", "Bones of the skull"]] },
      { t: "h", s: "Main parts of the skeleton" },
      { t: "ul", items: ["The **skull** protects the brain.", "The **backbone** is made of small bones called vertebrae, with discs of cartilage between them. It protects the spinal cord.", "The **rib cage** has 12 pairs of ribs. It protects the heart and lungs, and expands and contracts as we breathe."] },
      { t: "p", s: "The skeleton is about 12 to 15 per cent of the body weight of an adult. Muscle is about 40 to 50 per cent in males and 30 to 40 per cent in females." },
      { t: "ex", title: "Example 1", q: "A student weighs 50 kg. Estimate the mass of bones (13 per cent) and of muscles (40 per cent).", steps: ["Bones = 0.13 × 50 = 6.5 kg", "Muscles = 0.40 × 50 = 20 kg"], ans: "About 6.5 kg of bone and 20 kg of muscle." },
      { t: "note", title: "Yoga", s: "Yoga improves flexibility, posture and breathing and reduces stress. 21 June is International Yoga Day." },
    ],
  },
  {
    id: "ti15", category: "Totipotency", title: "Totipotency and Tissue Culture", heading: "A Whole Plant from One Cell",
    sub: "Steward and the carrot.",
    blocks: [
      { t: "ul", items: ["**Totipotency:** the ability of a single plant cell to divide and develop into a complete plant."] },
      { t: "p", s: "In 1958, **F. C. Steward** grew phloem cells of carrot in a nutrient medium with sugars and hormones." },
      { t: "ol", items: ["The cells regained the ability to divide. This is called dedifferentiation.", "They formed a mass of unspecialised cells.", "The cells differentiated again into roots and shoots.", "A complete carrot plant was formed."] },
      { t: "note", title: "Crown gall disease", s: "The bacterium Agrobacterium tumefaciens causes tumour like swellings on stems, because it passes its genes into plant cells. Scientists now use it to put useful genes into crops." },
    ],
  },
  {
    id: "ti16", category: "Revision", title: "Important Differences", heading: "Told Apart",
    sub: "The pairs that are asked most.",
    blocks: [
      { t: "table", head: ["Meristematic tissue", "Permanent tissue"], rows: [["Cells divide actively", "Cells do not divide"], ["Thin walls, no large vacuoles", "Walls may be thick; vacuoles present"], ["Only in growing regions", "In the rest of the plant"]] },
      { t: "table", head: ["Xylem", "Phloem"], rows: [["Carries water and minerals", "Carries food"], ["Upwards from the roots", "Upwards and downwards from the leaves"], ["Mostly dead cells", "Mostly living cells"]] },
      { t: "table", head: ["Tendon", "Ligament"], rows: [["Joins muscle to bone", "Joins bone to bone"], ["Passes on the pull of a muscle", "Limits movement and keeps the joint stable"]] },
      { t: "table", head: ["Bone", "Cartilage"], rows: [["Hard, rigid matrix", "Soft, jelly like matrix"], ["Support and protection", "Flexibility and cushioning"]] },
      { t: "table", head: ["Blood", "Lymph"], rows: [["Red, because of red blood cells", "Colourless"], ["Flows in blood vessels", "Flows in lymph vessels"], ["More protein in its plasma", "Less protein"]] },
    ],
  },
  {
    id: "ti17", category: "Revision", title: "Mind Map and Check", heading: "The Chapter at a Glance",
    sub: "Join the ideas, then test yourself.",
    blocks: [
      { t: "mindmap" },
      { t: "qa", title: "Check yourself", items: [["Why do meristematic cells have no large vacuole?", "A large vacuole would make the cell rigid and slow down division."], ["Which tissue lets a young stem bend without breaking?", "Collenchyma."], ["Why is phloem called living tissue?", "Most of its cells are alive; only the fibres are dead."], ["Which muscle never tires?", "Cardiac muscle."]] },
    ],
  },
  {
    id: "ti18", category: "Competition", title: "Competition Corner", heading: "A Step Beyond",
    sub: "Extra facts and problems for tests and olympiads.",
    blocks: [
      { t: "ul", items: ["The largest cell in the human body is the ovum and the longest is the neuron.", "The smallest bone is the stapes in the ear and the longest is the femur.", "Neutrophils are the most common white blood cells.", "Jute and flax fibres are phloem fibres."] },
      { t: "ex", title: "Example 2", q: "A cut tree trunk shows 36 annual rings. Estimate the age of the tree.", steps: ["One ring is formed each year"], ans: "About 36 years." },
      { t: "ex", title: "Example 3", q: "Plasma is 55 per cent of the blood. Find the volume of formed elements in 5 L of blood.", steps: ["Formed elements = 100 − 55 = 45 per cent", "Volume = 0.45 × 5 = 2.25 L"], ans: "2.25 L." },
      { t: "ex", title: "Example 4", q: "A red blood cell lives about 120 days. About what share of red blood cells is replaced each day?", steps: ["Share replaced each day = ⟦1¦120⟧", "⟦1¦120⟧ × 100 ≈ 0.8 per cent"], ans: "About 0.8 per cent each day." },
    ],
  },
];
