import type { CTopic } from "./carbonNotesTypes";

// Class IX Science, Cell: The Building Block of Life. Topics 9 to 17: organelles, cell division, the life of
// a cell, differences, the mind map and the Competition Corner.

export const CELL_B: CTopic[] = [
  {
    id: "ce9", category: "Organelles", title: "Nucleus", heading: "House of Coded Instructions",
    sub: "The control centre of the cell.",
    blocks: [
      { t: "ul", items: ["**Nucleus:** the control centre of a eukaryotic cell.", "**Nucleolus:** a dense round body in the nucleus where the small parts of ribosomes are made.", "**Chromatin:** a tangled mass of thread like material in a cell that is not dividing.", "**Chromosomes:** rod shaped bodies of DNA and proteins, seen only when a cell is about to divide.", "**DNA (deoxyribonucleic acid):** the molecule that carries information for inheritance from parents to offspring.", "**Gene:** a working segment of DNA."] },
      { t: "p", s: "The nucleus has a double layered **nuclear membrane** with pores, through which materials pass between the nucleus and the cytoplasm. It controls cell division and, along with the surroundings, decides how a cell develops." },
      { t: "dia", id: "cell_fig07" },
      { t: "note", title: "Cells without a nucleus, and with two", s: "A mature human red blood cell has no nucleus. This leaves more room for haemoglobin, but the cell cannot repair or divide and lives only about 120 days. Paramecium has a large macronucleus for daily work and a small micronucleus for reproduction." },
    ],
  },
  {
    id: "ce10", category: "Organelles", title: "Ribosomes and Endoplasmic Reticulum", heading: "Making and Moving",
    sub: "Protein factories and the network of tubes.",
    blocks: [
      { t: "ul", items: ["**Ribosome:** a tiny structure without a membrane that makes proteins.", "**Endoplasmic reticulum (ER):** a large network of membrane bound tubes and sacs in the cytoplasm that makes and carries proteins and fats."] },
      { t: "p", s: "Ribosomes lie free in the cytoplasm or are attached to the ER. The ER is continuous with the outer nuclear membrane." },
      { t: "table", head: ["Rough ER", "Smooth ER"], rows: [["Has ribosomes on its surface", "Has no ribosomes"], ["Makes and sends out proteins", "Makes and stores fats and some hormones"], ["Seen in gland cells of the pancreas", "In liver cells it removes the poison of many drugs"]] },
      { t: "ul", items: ["The ER carries materials, mainly proteins, between parts of the cell.", "It gives a surface for chemical activities.", "**Membrane biogenesis:** building the cell membrane from proteins and lipids made by the ER."] },
    ],
  },
  {
    id: "ce11", category: "Organelles", title: "Golgi Apparatus and Lysosomes", heading: "Packing and Cleaning",
    sub: "The post office and the clean up system.",
    blocks: [
      { t: "ul", items: ["**Golgi apparatus:** stacks of flat membrane bound sacs (cisternae) that change, sort and pack proteins and lipids.", "**Lysosome:** a single membrane sac full of digestive enzymes."] },
      { t: "p", s: "Material from the ER enters at the **cis face** and leaves in small sacs called vesicles from the **trans face**. The Golgi apparatus also forms lysosomes." },
      { t: "dia", id: "cell_fig08" },
      { t: "h", s: "The path of a protein" },
      { t: "dia", id: "cell_path" },
      { t: "p", s: "**Camillo Golgi**, an Italian scientist, first saw this network in 1898 in nerve cells of a barn owl. He shared the Nobel Prize in 1906, and electron microscopes confirmed the structure later." },
      { t: "h", s: "Work of lysosomes" },
      { t: "ul", items: ["They digest germs, food particles and worn out organelles, and keep the cell clean.", "The simple substances formed are used again.", "They are called **suicide bags**, because in a badly damaged cell they may burst and digest their own cell.", "Enzymes of this kind in a human sperm help it to break into the egg."] },
      { t: "note", title: "Peroxisome", s: "A peroxisome is a small single membrane sac with enzymes that break down harmful substances such as hydrogen peroxide, and some fats." },
    ],
  },
  {
    id: "ce12", category: "Organelles", title: "Mitochondria and Plastids", heading: "Energy and Food",
    sub: "Two organelles with their own DNA.",
    blocks: [
      { t: "ul", items: ["**Mitochondrion:** a double membrane organelle that releases energy from glucose by cellular respiration.", "**ATP (adenosine triphosphate):** the molecule that stores this energy; it is called the energy currency of the cell.", "**Plastid:** a double membrane organelle of plant cells that makes or stores food or pigments."] },
      { t: "p", s: "The outer membrane of a mitochondrion is smooth and porous. The inner one is folded into **cristae**, which give a larger surface for making energy." },
      { t: "dia", id: "cell_fig10" },
      { t: "table", head: ["Plastid", "Colour", "Work"], rows: [["Chloroplast", "Green, due to chlorophyll", "Photosynthesis"], ["Chromoplast", "Yellow, orange or red", "Colour to flowers and fruits, which attracts animals"], ["Leucoplast", "Colourless", "Stores starch, oils or proteins"]] },
      { t: "p", s: "Inside a chloroplast are discs with chlorophyll in a semi fluid substance called the **stroma**." },
      { t: "dia", id: "cell_fig11" },
      { t: "p", s: "Leucoplasts that store starch are amyloplasts, those that store oils are elaioplasts and those that store proteins are proteinoplasts. An etioplast forms in the dark and becomes a chloroplast in light." },
      { t: "key", title: "A shared history", s: "Mitochondria and plastids have their own DNA and ribosomes and make some of their own proteins. This suggests that they share an evolutionary history with bacteria." },
    ],
  },
  {
    id: "ce13", category: "Organelles", title: "Vacuoles and Other Structures", heading: "Storage, Support and Movement",
    sub: "The central vacuole, centrioles, cilia and flagella.",
    blocks: [
      { t: "ul", items: ["**Vacuole:** a storage sac with a single selectively permeable membrane, filled with a watery fluid called cell sap.", "**Centrioles:** a pair of small rod like structures near the nucleus of most animal cells that help in cell division.", "**Cilia:** many short hair like outgrowths used for movement.", "**Flagella:** long whip like structures used for movement."] },
      { t: "p", s: "A mature plant cell has one large central vacuole. It stores water, minerals, sugars and wastes and keeps the cell firm. Without enough water the plant wilts. Animal cells have only small vacuoles, if any." },
      { t: "p", s: "Amoeba has a **food vacuole** that holds food, and a **contractile vacuole** that removes extra water. Cilia are seen on Paramecium and in the windpipe. Flagella are seen in sperm and Euglena." },
      { t: "note", title: "The synthetic cell", s: "In 2010, J. Craig Venter and his team made a copy of the DNA of a bacterium in the laboratory and put it into a related bacterium whose own DNA had been removed. The cell grew and divided as the new DNA directed. Only the DNA was synthetic, so a completely new cell was not made." },
    ],
  },
  {
    id: "ce14", category: "Cell division", title: "Cell Division", heading: "One Becomes Two",
    sub: "Mitosis and meiosis.",
    blocks: [
      { t: "ul", items: ["**Cell division:** the process by which new cells are formed from cells that already exist.", "**Cell cycle:** the controlled, orderly sequence of growth and division in eukaryotic cells.", "**Mitosis:** division of one cell into two identical daughter cells with the same number of chromosomes.", "**Meiosis:** division in two steps that forms four gametes, each with half the number of chromosomes."] },
      { t: "p", s: "Cells grow only up to a certain size, so the body grows mainly because cells divide. Cuts heal and hair grows again for the same reason. About 1 per cent of the cells of our body are replaced every day." },
      { t: "dia", id: "cell_fig12" },
      { t: "p", s: "Mitosis is for growth, repair and asexual reproduction. Meiosis happens only in reproductive organs: testes and ovaries in animals, anthers and ovaries in plants. When two gametes join at fertilisation, the original number of chromosomes comes back. Meiosis also creates variation." },
      { t: "dia", id: "cell_fig13" },
      { t: "act", title: "Activity 4: dividing cells in onion root tips", steps: ["Grow the roots of an onion in water for 5 to 6 days.", "Keep 2 to 3 cm root tips in aceto alcohol, soften them with dilute hydrochloric acid and stain with aceto carmine.", "Warm gently, press under a coverslip and observe."], see: ["The cells look different from one another."], why: ["The cells of a growing root tip divide all the time, so they are caught at different stages of division."] },
      { t: "note", title: "When division goes wrong", s: "Errors in mitosis can cause uncontrolled division and tumours. Errors in meiosis can cause genetic disorders. Arun Kumar Sharma, a famous Indian botanist, is known for his work on chromosomes." },
    ],
  },
  {
    id: "ce15", category: "Cell division", title: "The Life of a Cell", heading: "Growth Under Control",
    sub: "Cells also stop, die and are replaced.",
    blocks: [
      { t: "ul", items: ["**Contact inhibition:** the stopping of cell division when a cell touches its neighbours.", "**Programmed cell death:** the planned removal of selected cells, controlled by genes.", "**Tumour:** a mass of cells formed by uncontrolled division.", "**Cell culture:** growing plant or animal cells outside the body in a clean, nutrient rich medium."] },
      { t: "p", s: "Cancer cells lose contact inhibition and keep dividing. Plant cells, with rigid walls, do not show contact inhibition. Programmed cell death separates the fingers of an embryo; without it our hands would be webbed. Cell culture is used to make medicines, vaccines and food." },
    ],
  },
  {
    id: "ce16", category: "Revision", title: "Important Differences", heading: "Told Apart",
    sub: "The pairs that are asked most.",
    blocks: [
      { t: "table", head: ["Cell membrane", "Cell wall"], rows: [["In all cells", "Only in plants, fungi and bacteria"], ["Thin and flexible, of lipids and proteins", "Thick and rigid, of cellulose in plants"], ["Selectively permeable", "Freely permeable"]] },
      { t: "table", head: ["Prokaryotic cell", "Eukaryotic cell"], rows: [["No nuclear membrane; has a nucleoid", "Nucleus with a nuclear membrane"], ["No membrane bound organelles", "Membrane bound organelles present"], ["1 to 10 µm", "10 to 100 µm"], ["Usually unicellular", "Unicellular or multicellular"]] },
      { t: "table", head: ["Plant cell", "Animal cell"], rows: [["Cell wall present", "Cell wall absent"], ["Plastids present", "Plastids absent"], ["One large central vacuole", "Small or no vacuoles"], ["Centrioles usually absent", "Centrioles present"], ["Fixed, regular shape", "Flexible shape"]] },
      { t: "table", head: ["Mitosis", "Meiosis"], rows: [["One division", "Two divisions"], ["Two daughter cells", "Four daughter cells"], ["Same number of chromosomes", "Half the number of chromosomes"], ["For growth and repair", "For forming gametes"]] },
      { t: "table", head: ["Diffusion", "Osmosis"], rows: [["Movement of any particles", "Movement of water only"], ["No membrane needed", "Needs a selectively permeable membrane"]] },
    ],
  },
  {
    id: "ce17", category: "Revision", title: "Mind Map and Check", heading: "The Chapter at a Glance",
    sub: "Join the ideas, then test yourself.",
    blocks: [
      { t: "mindmap" },
      { t: "qa", title: "Check yourself", items: [["Why is the cell called the unit of life?", "All organisms are made of cells, and every basic function of life takes place in them."], ["Why do plant cells not burst in pure water?", "The rigid cell wall presses back on the swelling cell."], ["Which organelles have their own DNA?", "Mitochondria and plastids."], ["Why are lysosomes called suicide bags?", "In a damaged cell they can burst and digest their own cell."]] },
    ],
  },
  {
    id: "ce18", category: "Competition", title: "Competition Corner", heading: "A Step Beyond",
    sub: "Extra facts and problems for tests and olympiads.",
    blocks: [
      { t: "ul", items: ["The largest cell is the ostrich egg; the longest human cell is the nerve cell; the smallest cells are mycoplasmas.", "Ribosomes have no membrane and are found in both prokaryotes and eukaryotes.", "Human body cells have 46 chromosomes; human gametes have 23.", "Mitochondria and chloroplasts are called semi autonomous organelles."] },
      { t: "ex", title: "Example 2", q: "A 15X eyepiece and a 40X objective are used. A cell looks 6 mm wide. Find its real size.", steps: ["Total magnification = 15 × 40 = 600", "Real size = ⟦6 mm¦600⟧ = 0.01 mm", "0.01 mm = 10 µm"], ans: "The real size is 10 µm." },
      { t: "ex", title: "Example 3", q: "One cell divides by mitosis every hour. How many cells are there after 5 hours?", steps: ["The number doubles every hour", "Number of cells = 2^{5} = 32"], ans: "32 cells." },
      { t: "ex", title: "Example 4", q: "A cube shaped cell of side 10 µm is split into eight cubes of side 5 µm. Compare the total surface areas.", steps: ["Large cube: 6 × 10^{2} = 600 µm^{2}", "Eight small cubes: 8 × 6 × 5^{2} = 1200 µm^{2}", "⟦1200¦600⟧ = 2"], ans: "The surface area doubles, so small cells exchange materials faster." },
    ],
  },
];
