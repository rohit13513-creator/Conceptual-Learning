import type { CompetencyQuestion } from "../types-custom";

// Class IX Biology, Cell: The Building Block of Life: case studies.
// No slash and no em dash.

export const CELL9_COMPETENCY: CompetencyQuestion[] = [
 {
  "id": 1,
  "caseTitle": "Reeta's Raisin Experiment",
  "caseDescription": "Reeta takes a few dried raisins and places them in a bowl of plain water. After a few hours, she observes that the raisins have become swollen and plump. She then takes another set of raisins and places them in a strong sugar solution, but this time they show no such swelling.",
  "subQuestions": [
   {
    "question": "Which process caused the raisins to swell up in plain water?",
    "options": [
     "Exosmosis",
     "Endosmosis",
     "Diffusion of sugar",
     "Plasmolysis"
    ],
    "correctIndex": 1,
    "answer": "Endosmosis",
    "explanation": "Plain water is hypotonic relative to the concentrated sugar and water content inside the raisin, so water moves into the raisin's cells by endosmosis, causing swelling.",
    "marks": 1
   },
   {
    "question": "Why did the raisins in the strong sugar solution NOT swell up?",
    "answer": "Because the strong sugar solution was hypertonic (or close to isotonic or hypertonic) relative to the raisin's contents, so little or no net water entered the raisin by osmosis, and swelling did not occur.",
    "explanation": "Since there was little or no water concentration gradient favouring entry into the raisin, endosmosis did not occur significantly.",
    "marks": 1
   },
   {
    "question": "What would you expect if the swollen raisins from plain water were now placed into the strong sugar solution?",
    "answer": "The raisins would shrink again as water moves out of them by exosmosis, since the surrounding sugar solution now has a lower water concentration than the raisin's cells.",
    "explanation": "This demonstrates exosmosis, water leaving the cells when placed in a hypertonic solution.",
    "marks": 2
   }
  ]
 },
 {
  "id": 2,
  "caseTitle": "Saline Drip for a Patient",
  "caseDescription": "A doctor is preparing an intravenous (IV) saline solution to be given to a patient. The nurse explains that the salt concentration of the solution must be very carefully matched to that of the patient's blood plasma before it can be administered.",
  "subQuestions": [
   {
    "question": "What term describes a solution whose water and solute concentration exactly matches that of blood cells?",
    "options": [
     "Hypotonic solution",
     "Hypertonic solution",
     "Isotonic solution",
     "Saturated solution"
    ],
    "correctIndex": 2,
    "answer": "Isotonic solution",
    "explanation": "An isotonic solution has the same concentration as the cell's contents, causing no net movement of water into or out of blood cells.",
    "marks": 1
   },
   {
    "question": "What would happen to red blood cells if a strongly hypotonic (very dilute) solution were injected instead?",
    "answer": "Water would rush into the red blood cells by endosmosis, causing them to swell and potentially burst (haemolysis), since RBCs have no rigid cell wall to resist the pressure.",
    "explanation": "Lacking a cell wall, animal cells like RBCs can lyse (burst) when placed in a strongly hypotonic environment.",
    "marks": 1
   },
   {
    "question": "What would happen to red blood cells if a strongly hypertonic (very concentrated) solution were injected instead?",
    "answer": "Water would move out of the red blood cells by exosmosis, causing them to shrink and become shrivelled, disrupting their normal function.",
    "explanation": "A hypertonic external solution draws water out of cells, causing them to shrink.",
    "marks": 2
   }
  ]
 },
 {
  "id": 3,
  "caseTitle": "The Wilting and Recovering Plant",
  "caseDescription": "Aryan forgets to water his potted plant for several days, and its leaves droop and wilt. He waters it thoroughly the next morning, and by evening, the leaves have become firm and upright again.",
  "subQuestions": [
   {
    "question": "What caused the plant's leaves to wilt in the first place?",
    "answer": "Lack of water caused the plant cells' vacuoles to lose water, reducing turgor pressure against the cell wall, making the cells (and hence the leaves) flaccid and droopy.",
    "explanation": "Wilting occurs when cells lose turgidity due to insufficient water.",
    "marks": 1
   },
   {
    "question": "Which physical process is mainly responsible for the plant recovering its firmness after watering?",
    "options": [
     "Diffusion of minerals",
     "Endosmosis (osmosis of water into the vacuole)",
     "Exosmosis",
     "Plasmolysis"
    ],
    "correctIndex": 1,
    "answer": "Endosmosis (osmosis of water into the vacuole)",
    "explanation": "Water entering the root cells and then the vacuoles by endosmosis restores turgor pressure, making the plant firm again.",
    "marks": 1
   },
   {
    "question": "Name the pressure that keeps a well-watered plant's cells firm and upright.",
    "answer": "Turgor pressure, the outward pressure exerted by the swollen vacuole against the rigid cell wall.",
    "explanation": "Turgor pressure is what physically keeps plant tissue rigid and upright.",
    "marks": 2
   }
  ]
 },
 {
  "id": 4,
  "caseTitle": "Examining Onion Peel Cells",
  "caseDescription": "In a school laboratory, students place a thin peel of onion epidermis on a glass slide, add a drop of iodine solution, and observe it under a microscope. They notice rectangular, brick-like cells, each with a clearly visible dark-stained round structure inside.",
  "subQuestions": [
   {
    "question": "What is the purpose of adding iodine solution to the onion peel?",
    "answer": "Iodine acts as a stain that highlights and darkens certain cell structures (especially the nucleus), making them easier to see clearly under the microscope.",
    "explanation": "Staining increases the contrast of otherwise near-transparent cell structures.",
    "marks": 1
   },
   {
    "question": "What is the dark, round structure visible inside each cell most likely to be?",
    "options": [
     "Mitochondria",
     "Nucleus",
     "Chloroplast",
     "Vacuole"
    ],
    "correctIndex": 1,
    "answer": "Nucleus",
    "explanation": "The nucleus, being dense and DNA and protein-rich, stains strongly with iodine and is usually the most prominent visible structure.",
    "marks": 1
   },
   {
    "question": "Why do the onion peel cells appear rectangular and brick-like, unlike many animal cells?",
    "answer": "Because plant cells like these have a rigid cellulose cell wall outside the plasma membrane, which gives them a fixed, regular, brick-like shape.",
    "explanation": "The presence of a rigid cell wall accounts for the fixed geometric shape typical of plant cells.",
    "marks": 2
   }
  ]
 },
 {
  "id": 5,
  "caseTitle": "Comparing Muscle Cells and Fat Cells",
  "caseDescription": "A biologist examines two types of human cells under an electron microscope: a muscle cell, which is packed with a very large number of a certain organelle, and a fat-storage cell, which has comparatively very few of that same organelle.",
  "subQuestions": [
   {
    "question": "Which organelle is most likely present in far greater numbers in the muscle cell?",
    "options": [
     "Ribosomes",
     "Mitochondria",
     "Lysosomes",
     "Golgi apparatus"
    ],
    "correctIndex": 1,
    "answer": "Mitochondria",
    "explanation": "Muscle cells require large amounts of ATP for repeated contraction, so they contain many more mitochondria than cells with lower energy demands, like fat-storage cells.",
    "marks": 1
   },
   {
    "question": "What is the main function of this organelle in the muscle cell?",
    "answer": "It carries out cellular respiration, breaking down food (glucose) in the presence of oxygen to release energy stored as ATP, which powers muscle contraction.",
    "explanation": "Mitochondria supply the ATP energy that muscle fibres need to contract repeatedly.",
    "marks": 1
   },
   {
    "question": "Why does a fat-storage cell need comparatively fewer of this organelle?",
    "answer": "A fat-storage cell's main role is to store energy (as fat) rather than actively use large amounts of energy for movement, so its energy (ATP) demand, and hence its mitochondria count, is much lower.",
    "explanation": "Organelle abundance often reflects a cell's specific functional demands.",
    "marks": 2
   }
  ]
 },
 {
  "id": 6,
  "caseTitle": "A Bacterium Under the Microscope",
  "caseDescription": "A microbiologist observes a bacterial cell under a high-powered microscope. She notes that, unlike a human cheek cell observed earlier, this cell has no distinct nucleus bounded by a membrane, and no visible membrane-bound organelles like mitochondria.",
  "subQuestions": [
   {
    "question": "Based on these observations, how would this bacterial cell be classified?",
    "options": [
     "Eukaryotic cell",
     "Prokaryotic cell",
     "Multicellular cell",
     "Plant cell"
    ],
    "correctIndex": 1,
    "answer": "Prokaryotic cell",
    "explanation": "The absence of a membrane-bound nucleus and membrane-bound organelles is the defining feature of a prokaryotic cell.",
    "marks": 1
   },
   {
    "question": "Where is the bacterium's genetic material located, since it lacks a true nucleus?",
    "answer": "In an undefined, non-membrane-bound region of the cytoplasm called the nucleoid.",
    "explanation": "Prokaryotic genetic material is concentrated in the nucleoid region rather than being enclosed by a nuclear membrane.",
    "marks": 1
   },
   {
    "question": "How does the human cheek cell observed earlier differ from this bacterium in terms of cell organisation?",
    "answer": "The human cheek cell is eukaryotic, it has a true, membrane-bound nucleus and possesses membrane-bound organelles such as mitochondria and endoplasmic reticulum, which the bacterium lacks.",
    "explanation": "This highlights the fundamental prokaryote-eukaryote distinction in cellular organisation.",
    "marks": 2
   }
  ]
 },
 {
  "id": 7,
  "caseTitle": "The Detoxifying Liver Cell",
  "caseDescription": "A pharmacology student studies liver cells and learns that they play a major role in breaking down and detoxifying drugs and alcohol consumed by the body. Under the microscope, these cells show an extensive network of smooth, tubular membranes.",
  "subQuestions": [
   {
    "question": "Which organelle is primarily responsible for this detoxifying network seen in liver cells?",
    "options": [
     "Rough endoplasmic reticulum",
     "Smooth endoplasmic reticulum",
     "Golgi apparatus",
     "Lysosome"
    ],
    "correctIndex": 1,
    "answer": "Smooth endoplasmic reticulum",
    "explanation": "Smooth ER (SER) plays a major role in detoxifying drugs and poisons, which is why it is abundant in liver cells.",
    "marks": 1
   },
   {
    "question": "How does the smooth ER's structure differ from the rough ER's structure?",
    "answer": "Smooth ER lacks ribosomes on its surface (giving it a smooth appearance), while rough ER has ribosomes attached to its surface (giving it a rough, granular appearance).",
    "explanation": "The presence or absence of surface ribosomes distinguishes the two types of ER.",
    "marks": 1
   },
   {
    "question": "Besides detoxification, what other major function does smooth ER perform in cells?",
    "answer": "It is the main site of lipid (fat) synthesis within the cell.",
    "explanation": "SER's primary general role across cell types is the synthesis of lipids.",
    "marks": 2
   }
  ]
 },
 {
  "id": 8,
  "caseTitle": "The Enzyme-Secreting Pancreatic Cell",
  "caseDescription": "A pancreatic cell is studied for its role in producing and secreting digestive enzymes that travel to the small intestine. Researchers trace the enzyme's journey: it is first made by ribosomes on a membrane network, then sent to another organelle for packaging, and finally released from the cell.",
  "subQuestions": [
   {
    "question": "On which organelle are the ribosomes making this enzyme most likely located?",
    "options": [
     "Smooth endoplasmic reticulum",
     "Rough endoplasmic reticulum",
     "Golgi apparatus",
     "Mitochondria"
    ],
    "correctIndex": 1,
    "answer": "Rough endoplasmic reticulum",
    "explanation": "Since the enzyme is a protein made by ribosomes on a membrane network, this network must be the rough endoplasmic reticulum (RER), which has ribosomes attached to it.",
    "marks": 1
   },
   {
    "question": "Which organelle packages the enzyme after it leaves the RER?",
    "answer": "The Golgi apparatus, which modifies and packages the protein into a vesicle for transport out of the cell.",
    "explanation": "The Golgi apparatus is the cell's packaging and dispatch centre for materials received from the ER.",
    "marks": 1
   },
   {
    "question": "What is the name of the process by which the packaged enzyme is finally released out of the cell?",
    "answer": "Exocytosis, the vesicle containing the enzyme fuses with the plasma membrane and releases its contents outside the cell.",
    "explanation": "Exocytosis is the reverse of endocytosis, used to export materials from the cell.",
    "marks": 2
   }
  ]
 },
 {
  "id": 9,
  "caseTitle": "White Blood Cells Fighting Infection",
  "caseDescription": "When bacteria enter a cut on the skin, white blood cells rush to the site of infection. Under a microscope, one white blood cell is seen engulfing a bacterium, forming an internal sac around it, which soon shrinks in size as the bacterium is broken down.",
  "subQuestions": [
   {
    "question": "What is the process by which the white blood cell engulfs the bacterium called?",
    "options": [
     "Exocytosis",
     "Osmosis",
     "Endocytosis",
     "Diffusion"
    ],
    "correctIndex": 2,
    "answer": "Endocytosis",
    "explanation": "Endocytosis is the process by which a cell engulfs external material (like a bacterium) by folding its plasma membrane around it.",
    "marks": 1
   },
   {
    "question": "Which organelle fuses with the internal sac to digest and destroy the bacterium?",
    "answer": "A lysosome, whose digestive enzymes break down the engulfed bacterium.",
    "explanation": "Lysosomes fuse with vacuoles containing engulfed material and digest it using their hydrolytic enzymes.",
    "marks": 1
   },
   {
    "question": "Name another organism, discussed in this chapter, that uses a similar engulfing method to obtain its food.",
    "answer": "Amoeba, which uses pseudopodia to engulf food particles by endocytosis (phagocytosis), just as the white blood cell engulfs the bacterium.",
    "explanation": "Both cells use the same fundamental engulfing mechanism, just for different purposes, nutrition versus immune defence.",
    "marks": 2
   }
  ]
 },
 {
  "id": 10,
  "caseTitle": "The Wilting Cabbage Leaf in Salt Water",
  "caseDescription": "A student places a fresh cabbage leaf into a bowl of concentrated salt water and observes it under a microscope after 30 minutes. The plant cells appear shrunken, and their cell membranes have visibly pulled away from the surrounding cell wall.",
  "subQuestions": [
   {
    "question": "What is this shrinking phenomenon, where the cell membrane pulls away from the cell wall, called?",
    "options": [
     "Turgidity",
     "Plasmolysis",
     "Endosmosis",
     "Phagocytosis"
    ],
    "correctIndex": 1,
    "answer": "Plasmolysis",
    "explanation": "Plasmolysis is the shrinking of the cell membrane away from the cell wall due to loss of water in a hypertonic solution.",
    "marks": 1
   },
   {
    "question": "Which type of solution (hypotonic, hypertonic, or isotonic) is the concentrated salt water relative to the cabbage cells?",
    "answer": "Hypertonic, it has a lower water concentration (more dissolved salt) than the cabbage cell's contents.",
    "explanation": "A hypertonic external solution draws water out of the cell by exosmosis.",
    "marks": 1
   },
   {
    "question": "If the same cabbage leaf were now transferred into plain water, what would you expect to happen?",
    "answer": "The cells would absorb water by endosmosis and regain their normal turgid shape, as the plain water is now hypotonic relative to the cell's contents.",
    "explanation": "This demonstrates the reversibility of plasmolysis when the external water concentration is increased.",
    "marks": 2
   }
  ]
 },
 {
  "id": 11,
  "caseTitle": "A Diagram-Based Comparison Task",
  "caseDescription": "In an exam, students are shown two unlabeled cell diagrams: Cell A has a rigid rectangular boundary, a large fluid-filled sac occupying most of its interior, and small green oval bodies scattered inside. Cell B has an irregular, rounded boundary, several small fluid sacs, and no green oval bodies.",
  "subQuestions": [
   {
    "question": "Which type of cell, plant or animal, is Cell A most likely to be?",
    "options": [
     "Animal cell",
     "Plant cell",
     "Bacterial cell",
     "Cannot be determined"
    ],
    "correctIndex": 1,
    "answer": "Plant cell",
    "explanation": "The rigid rectangular shape (cell wall), large central vacuole, and green plastids (chloroplasts) are all hallmark features of a plant cell.",
    "marks": 1
   },
   {
    "question": "Which type of cell is Cell B most likely to be, and why?",
    "answer": "Cell B is most likely an animal cell, because it has an irregular rounded shape (no rigid cell wall), small vacuoles, and lacks chloroplasts, all typical of animal cells.",
    "explanation": "The absence of a cell wall and chloroplasts, combined with an irregular shape, points to an animal cell.",
    "marks": 1
   },
   {
    "question": "What are the green oval bodies seen only in Cell A, and what is their function?",
    "answer": "They are chloroplasts, plastids containing chlorophyll that carry out photosynthesis, converting light energy into chemical energy (glucose).",
    "explanation": "Chloroplasts are unique to plant cells (and some protists) and are the site of photosynthesis.",
    "marks": 2
   }
  ]
 },
 {
  "id": 12,
  "caseTitle": "Healing a Cut on the Skin",
  "caseDescription": "A student accidentally cuts their finger while cooking. Over the next several days, they observe the wound gradually closing up and new skin forming over the injured area, until it eventually heals completely.",
  "subQuestions": [
   {
    "question": "Which fundamental biological process at the cellular level is mainly responsible for healing this wound?",
    "options": [
     "Osmosis",
     "Diffusion",
     "Cell division",
     "Plasmolysis"
    ],
    "correctIndex": 2,
    "answer": "Cell division",
    "explanation": "Repeated cell division near the wound produces new cells that replace the damaged tissue and close the wound.",
    "marks": 1
   },
   {
    "question": "Besides repair, name one other important role cell division plays in the human body.",
    "answer": "Cell division is also essential for growth, allowing the body to increase in size and develop from a single fertilised cell into a complex, multicellular organism.",
    "explanation": "Growth and repair both depend fundamentally on the ability of cells to divide.",
    "marks": 1
   },
   {
    "question": "Are the new skin cells produced during healing genetically identical to the original skin cells?",
    "answer": "Yes, in normal (mitotic) cell division, the genetic material is copied and equally distributed, so the new daughter cells are genetically identical to the parent cells.",
    "explanation": "Mitotic division ensures genetic continuity between parent and daughter cells during tissue repair.",
    "marks": 2
   }
  ]
 },
 {
  "id": 13,
  "caseTitle": "The Root Hair Cell Absorbing Water",
  "caseDescription": "A student studies a root hair cell of a plant growing in moist soil. The soil water surrounding the root hair has a much higher water concentration than the cell sap inside the root hair's vacuole.",
  "subQuestions": [
   {
    "question": "By which process will water move from the soil into the root hair cell?",
    "options": [
     "Exosmosis",
     "Endosmosis",
     "Active transport only",
     "Phagocytosis"
    ],
    "correctIndex": 1,
    "answer": "Endosmosis",
    "explanation": "Since the soil water has a higher water concentration than the cell sap, water moves into the root hair cell by endosmosis.",
    "marks": 1
   },
   {
    "question": "Which cell structure directly controls which substances can pass through, along with the water, into the root hair cell?",
    "answer": "The plasma membrane, which is selectively permeable and regulates the entry of water and dissolved substances into the cell.",
    "explanation": "The selectively permeable plasma membrane governs which substances can accompany or follow the osmotic movement of water.",
    "marks": 1
   },
   {
    "question": "Once inside the root hair cell, in which structure does most of the absorbed water get stored?",
    "answer": "The large central vacuole, which stores the absorbed water as part of the cell sap and helps generate turgor pressure.",
    "explanation": "The vacuole is the main water-storage compartment of a mature plant cell.",
    "marks": 2
   }
  ]
 },
 {
  "id": 14,
  "caseTitle": "Comparing an Egg Cell and a Nerve Cell",
  "caseDescription": "A biology class is shown two extreme examples of human cells: an egg (ovum) cell, which is one of the largest cells in the body, and a nerve cell (neuron), which can be one of the longest cells, sometimes stretching over a metre in the body.",
  "subQuestions": [
   {
    "question": "What general principle about cells does this comparison best illustrate?",
    "options": [
     "All cells are the same size and shape",
     "Cell shape and size are related to their specific function",
     "Only plant cells vary in size",
     "Cell size depends only on the organism's total body size"
    ],
    "correctIndex": 1,
    "answer": "Cell shape and size are related to their specific function",
    "explanation": "Cells are adapted in shape and size to best perform their specific role, a large egg cell stores nutrients for early development, while a long nerve cell transmits signals over distance.",
    "marks": 1
   },
   {
    "question": "Why might it be advantageous for an egg cell to be relatively large?",
    "answer": "A large size allows the egg cell to store sufficient nutrients and cellular machinery needed to support the very early stages of development after fertilisation.",
    "explanation": "Egg cells are packed with stored resources (like yolk in many animals) to nourish the developing embryo before other nutrient sources are available.",
    "marks": 1
   },
   {
    "question": "Why might it be advantageous for a nerve cell to be very long?",
    "answer": "Its extreme length allows a nerve cell to transmit electrical signals directly over long distances in the body (e.g. from the spinal cord to a toe) without requiring signal relay through many separate cells.",
    "explanation": "A long, continuous nerve cell allows faster, more direct signal transmission across the body.",
    "marks": 2
   }
  ]
 },
 {
  "id": 15,
  "caseTitle": "Muscle Cell Under Exercise Stress",
  "caseDescription": "During intense exercise, a muscle cell rapidly consumes its stored energy and requires a continuous, fast supply of ATP to keep contracting. Researchers note that trained athletes' muscle cells often contain a noticeably higher number of a specific organelle compared to untrained individuals.",
  "subQuestions": [
   {
    "question": "Which organelle is most likely increased in number in the muscle cells of trained athletes?",
    "options": [
     "Ribosomes",
     "Mitochondria",
     "Golgi apparatus",
     "Nucleus"
    ],
    "correctIndex": 1,
    "answer": "Mitochondria",
    "explanation": "Since mitochondria produce the ATP needed for muscle contraction, cells with greater endurance demands (like those of trained athletes) often develop more mitochondria.",
    "marks": 1
   },
   {
    "question": "Explain, in terms of cellular respiration, why more of this organelle helps meet the athlete's energy demands.",
    "answer": "More mitochondria means a greater capacity to carry out cellular respiration simultaneously, allowing the muscle cell to generate ATP faster and sustain contraction for longer periods.",
    "explanation": "Mitochondrial number directly relates to a cell's aerobic ATP-generating capacity.",
    "marks": 1
   },
   {
    "question": "What essential raw materials does cellular respiration in mitochondria require to produce ATP?",
    "answer": "Cellular respiration requires food molecules (such as glucose, broken down from stored carbohydrates) and oxygen, which are combined to release energy stored as ATP.",
    "explanation": "Aerobic cellular respiration combines glucose and oxygen to produce ATP, carbon dioxide, and water.",
    "marks": 2
   }
  ]
 },
 {
  "id": 16,
  "caseTitle": "The Cactus Plant in the Desert",
  "caseDescription": "A cactus growing in a hot, dry desert has fleshy, water-storing stems. Under the microscope, its cells are seen to contain unusually large, prominent, fluid-filled sacs occupying most of the cell's interior.",
  "subQuestions": [
   {
    "question": "What are these large, fluid-filled sacs inside the cactus cells called?",
    "options": [
     "Lysosomes",
     "Vacuoles",
     "Mitochondria",
     "Ribosomes"
    ],
    "correctIndex": 1,
    "answer": "Vacuoles",
    "explanation": "The large, prominent, fluid-filled storage sacs seen in plant cells are vacuoles.",
    "marks": 1
   },
   {
    "question": "Why would having unusually large vacuoles be especially advantageous for a plant living in a dry desert?",
    "answer": "Large vacuoles allow the cactus to store a substantial reserve of water within its cells, helping it survive long periods without rainfall in its dry desert environment.",
    "explanation": "Water storage in enlarged vacuoles is a key adaptation of succulent desert plants like cacti.",
    "marks": 1
   },
   {
    "question": "Besides water storage, name one other general function of plant cell vacuoles.",
    "answer": "Vacuoles also help maintain turgor pressure against the cell wall, keeping the plant's cells and tissues firm, and can store other substances like sugars, pigments, and waste products.",
    "explanation": "Vacuoles serve multiple roles: storage, turgor maintenance, and sometimes waste containment.",
    "marks": 2
   }
  ]
 },
 {
  "id": 17,
  "caseTitle": "A Sudden Physical Injury to a Cell",
  "caseDescription": "A researcher applies a harsh chemical to a group of cultured cells in a lab dish. Within minutes, the cells begin to break apart and disintegrate from the inside, well before any external structural damage is visible.",
  "subQuestions": [
   {
    "question": "Which organelle's rupture is most directly responsible for this rapid internal self-destruction of the cells?",
    "options": [
     "Nucleus",
     "Lysosome",
     "Ribosome",
     "Chloroplast"
    ],
    "correctIndex": 1,
    "answer": "Lysosome",
    "explanation": "When a cell is damaged, its lysosomes can rupture and release digestive enzymes into the cytoplasm, causing the cell to digest itself from within.",
    "marks": 1
   },
   {
    "question": "What is this self-digesting phenomenon commonly called, and why are lysosomes given a related nickname?",
    "answer": "This phenomenon is called autolysis (self-digestion). Because of this ability, lysosomes are nicknamed the 'suicide bags' of the cell.",
    "explanation": "The nickname 'suicide bags' directly reflects lysosomes' potential to cause the cell's self-destruction when damaged.",
    "marks": 1
   },
   {
    "question": "Under normal, undamaged conditions, what beneficial role do these same enzymes play in the cell?",
    "answer": "Under normal conditions, lysosomal enzymes safely digest foreign material (like engulfed bacteria) and break down and recycle worn-out cell organelles.",
    "explanation": "Lysosomal enzymes are only harmful to the cell itself when accidentally released due to damage; otherwise they perform essential cleanup functions.",
    "marks": 2
   }
  ]
 },
 {
  "id": 18,
  "caseTitle": "Studying a Cell Producing Export Proteins",
  "caseDescription": "An electron microscope image of a particular cell reveals an unusually extensive, ribosome-studded membrane network filling much of its cytoplasm, along with several nearby stacks of flattened, membrane-bound sacs.",
  "subQuestions": [
   {
    "question": "The ribosome-studded membrane network observed is most likely which organelle?",
    "options": [
     "Smooth endoplasmic reticulum",
     "Rough endoplasmic reticulum",
     "Golgi apparatus",
     "Mitochondria"
    ],
    "correctIndex": 1,
    "answer": "Rough endoplasmic reticulum",
    "explanation": "A membrane network 'studded' with ribosomes is, by definition, rough endoplasmic reticulum (RER).",
    "marks": 1
   },
   {
    "question": "What are the nearby stacks of flattened, membrane-bound sacs most likely to be?",
    "answer": "The Golgi apparatus, which is composed of stacked, flattened sac-like structures called cisternae.",
    "explanation": "Stacked flattened sacs near the ER are characteristic of the Golgi apparatus.",
    "marks": 1
   },
   {
    "question": "Based on these features, what kind of specialised role is this cell most likely suited for?",
    "answer": "This cell is likely specialised for producing and secreting large amounts of protein (such as enzymes or hormones) for export, since it has abundant machinery (RER and Golgi apparatus) for protein synthesis, processing, and packaging.",
    "explanation": "Cells extensively producing and exporting proteins typically show enlarged RER and Golgi apparatus under the microscope.",
    "marks": 2
   }
  ]
 },
 {
  "id": 19,
  "caseTitle": "Comparing a Leaf Cell and a Root Cell",
  "caseDescription": "A student compares two cells taken from the same plant: one from a green leaf exposed to sunlight, and one from a root growing underground. Both cells have similar basic structures, but one contains numerous small green bodies, while the other does not.",
  "subQuestions": [
   {
    "question": "Which cell, the leaf cell or the root cell, is more likely to contain the green bodies (chloroplasts)?",
    "options": [
     "The root cell",
     "The leaf cell",
     "Both equally",
     "Neither"
    ],
    "correctIndex": 1,
    "answer": "The leaf cell",
    "explanation": "Leaf cells, exposed to sunlight and responsible for photosynthesis, are rich in chloroplasts; underground root cells, lacking light, generally are not.",
    "marks": 1
   },
   {
    "question": "What is the main function of the green bodies found in the leaf cell?",
    "answer": "These are chloroplasts, and their main function is to carry out photosynthesis, using chlorophyll to convert light energy, water, and carbon dioxide into glucose and oxygen.",
    "explanation": "Chloroplasts are the site of photosynthesis in plant cells.",
    "marks": 1
   },
   {
    "question": "What type of plastid would you more likely expect to find in the underground root cell instead?",
    "answer": "Leucoplasts, colourless plastids that are typically found in non-photosynthetic parts like roots, mainly used to store starch and other food reserves.",
    "explanation": "Non-green, underground plant parts commonly contain leucoplasts rather than chloroplasts.",
    "marks": 2
   }
  ]
 },
 {
  "id": 20,
  "caseTitle": "The Amoeba's Full Life Cycle",
  "caseDescription": "A student observes a single amoeba in a drop of pond water under a microscope over the course of a day. They see it move across the slide, engulf a smaller organism, expel a bubble of fluid periodically, and eventually split into two separate amoebae.",
  "subQuestions": [
   {
    "question": "What is the process by which the amoeba moves across the slide called?",
    "answer": "Amoeboid movement, achieved by extending and retracting pseudopodia (temporary finger-like extensions of the cell).",
    "explanation": "Amoeboid movement relies on flowing extensions of the flexible plasma membrane and cytoplasm.",
    "marks": 1
   },
   {
    "question": "What is the process by which the amoeba engulfs the smaller organism, and what does it form inside the cell?",
    "options": [
     "Exocytosis, forming a contractile vacuole",
     "Endocytosis, forming a food vacuole",
     "Osmosis, forming a nucleus",
     "Diffusion, forming a lysosome"
    ],
    "correctIndex": 1,
    "answer": "Endocytosis, forming a food vacuole",
    "explanation": "The amoeba engulfs food via endocytosis, forming a food vacuole where digestion then occurs.",
    "marks": 1
   },
   {
    "question": "What is the purpose of the fluid bubble periodically expelled by the amoeba, and what is it called?",
    "answer": "This is the contractile vacuole expelling excess water from the cell, helping the amoeba maintain its internal water balance.",
    "explanation": "The contractile vacuole periodically empties to prevent the cell from over-absorbing water from its watery environment.",
    "marks": 1
   },
   {
    "question": "What is the process by which the amoeba splits into two separate amoebae called, and what type of reproduction is this?",
    "answer": "This is binary fission, a form of asexual reproduction in which the single parent cell divides to produce two genetically identical daughter cells.",
    "explanation": "Binary fission is both a method of cell division and a form of asexual reproduction in unicellular organisms like Amoeba.",
    "marks": 1
   }
  ]
 }
];
