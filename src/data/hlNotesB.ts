import type { CTopic } from "./carbonNotesTypes";

// Class VIII Science, Health: The Ultimate Treasure (NCERT Curiosity, Chapter 3). Topics 10 to 18: non-communicable diseases,
// prevention, immunity, vaccines, the history of the first vaccine, treatment and antibiotics, Important Differences and Facts,
// Activities and the mind map.
// In every text: **bold** makes bold, m^{2} gives a superscript, [a|b] a stacked fraction. A slash is never used.

export const HL_B: CTopic[] = [
  {
    id: "hl10", category: "Non-communicable Diseases", title: "Non-communicable Diseases", heading: "Deficiency, Chronic and Lifestyle Diseases",
    sub: "Not caused by germs, and often preventable.",
    blocks: [
      { t: "ul", items: [
        "**Deficiency diseases** are caused by a **lack of a nutrient** in the diet, such as **scurvy, anaemia and goitre**. They are non-communicable.",
        "**Chronic diseases** last a **long time (more than 3 months)**, such as **cancer, diabetes and asthma**.",
        "**Diabetes** is becoming common in adults and children. **India has one of the highest numbers of diabetics** in the world.",
        "Its causes include **hormonal imbalance, unhealthy eating, lack of exercise** and **being overweight**.",
        "Taking **too much of any vitamin or mineral** can also harm the body.",
      ] },
      { t: "table", head: ["Lifestyle disease", "Signs and symptoms", "Lifestyle change"], rows: [
        ["Obesity", "Too much body fat, weight gain", "Balanced diet, regular exercise"],
        ["Diabetes", "Frequent urination, excessive thirst, weight loss, tiredness, slow healing", "Less sugar and oil, exercise, healthy weight"],
        ["High blood pressure", "Headache, dizziness (often no symptom)", "Less salt, exercise, less stress"],
      ] },
      { t: "note", title: "Be a scientist: Kamal Ranadive", s: "**Kamal Ranadive (1917 to 2001)** was a pioneering biomedical researcher known for her work on **cancer and leprosy**. She studied how **hormones and certain viruses** are linked to cancer and showed that **tobacco, diet and pollution** raise the risk of cancer." },
      { t: "qa", items: [
        ["What are chronic diseases?", "Diseases that last a **long time (more than 3 months)**, such as cancer, diabetes and asthma."],
        ["Name three deficiency diseases.", "**Scurvy, anaemia and goitre.**"],
      ] },
    ],
  },
  {
    id: "hl11", category: "Prevention and Control", title: "Prevention and Control of Diseases", heading: "Prevention Is Better Than Cure",
    sub: "A sanitation campaign in Odisha.",
    blocks: [
      { t: "p", s: "'**Prevention is better than cure.**' It is important to protect ourselves from **both communicable and non-communicable** diseases." },
      { t: "note", title: "Activity 3.6: Bhadrak, Odisha", s: "A **community sanitation campaign** helped more people build and use **toilets**. **Open defecation fell** significantly and children had **fewer cases of diarrhoea and infections**. Simple steps like **good sanitation** greatly reduce the spread of communicable diseases." },
      { t: "qa", items: [
        ["What did the Bhadrak campaign teach us?", "**Good sanitation** greatly reduces the spread of communicable diseases."],
      ] },
    ],
  },
  {
    id: "hl12", category: "Prevention and Control", title: "Immunity", heading: "The Body's Own Ability to Fight Diseases",
    sub: "Why the second exposure is stronger.",
    blocks: [
      { t: "key", title: "Immunity", s: "The **natural ability of the body to fight diseases**. The **immune system** is the body system that fights pathogens." },
      { t: "p", s: "Some people get sick more often than others, even in the same place, because their immunity differs." },
      { t: "dia", id: "hl_immune" },
      { t: "ul", items: [
        "The **first time** a pathogen enters, the immune response is **slow and weak**.",
        "The body **remembers** it. The **next time** the same pathogen enters, the response is **much faster and stronger**.",
      ] },
      { t: "qa", items: [
        ["What is immunity?", "The **natural ability of the body** to fight diseases."],
        ["Why is the response stronger on the second exposure?", "The body **remembers** the pathogen from the first exposure."],
      ] },
    ],
  },
  {
    id: "hl13", category: "Prevention and Control", title: "Vaccines", heading: "Training the Immune System Before the Germ Arrives",
    sub: "Drops and injections of childhood.",
    blocks: [
      { t: "key", title: "Vaccine", s: "A medicine (drops or injection) that **trains the immune system** to recognise and attack a germ, **before the germ causes disease**." },
      { t: "p", s: "**Acquired immunity** is the protection developed after exposure to a pathogen or a vaccine." },
      { t: "dia", id: "hl_vaccine" },
      { t: "ol", items: [
        "From **weakened or dead** pathogens (viruses or bacteria).",
        "From **inactive or harmless parts** of the pathogen.",
        "**Newer vaccines** instruct our own body cells to make a **harmless part** of the germ, which the immune system learns to fight.",
      ] },
      { t: "ul", items: [
        "A **tetanus shot**, often given after an injury, contains an **inactivated bacterial toxin**.",
        "Vaccines protect against **polio, measles, tetanus and hepatitis**.",
        "Vaccines are **preventive, not curative**: they prevent disease but do not treat it once someone is sick.",
        "They are **carefully tested for safety**, and getting vaccinated also **protects others**.",
      ] },
      { t: "note", title: "Ever heard of: India and vaccines", s: "**India is one of the world's largest vaccine producers**. It makes vaccines on a massive scale, supplies many countries, and its companies played a key role during **COVID-19**." },
      { t: "note", title: "Be a scientist: Maharaj Kishan Bhan", s: "An Indian doctor and scientist and Secretary of the Department of Biotechnology. He played a key role in developing the **Rotavirus vaccine (Rotavac)**, which protects children from **diarrhoea**, and believed in research for **affordable healthcare**." },
      { t: "qa", items: [
        ["What is a vaccine?", "A medicine that **trains the immune system** to recognise and attack a germ before it causes disease."],
        ["Are vaccines preventive or curative?", "**Preventive**, not curative."],
      ] },
    ],
  },
  {
    id: "hl14", category: "Prevention and Control", title: "Edward Jenner and Smallpox", heading: "The First Vaccine",
    sub: "Think like a scientist.",
    blocks: [
      { t: "p", s: "**Smallpox** was a deadly disease that caused blisters and killed millions. **Cowpox**, a milder disease of cows, could also infect humans." },
      { t: "dia", id: "hl_jenner" },
      { t: "ol", items: [
        "**Observation:** **milkmaids who had cowpox did not catch smallpox**.",
        "**Hypothesis:** content in the **pus of cowpox blisters** protected people from smallpox.",
        "**Experiment:** Jenner put **cowpox material into a boy**, who later showed no illness when exposed to smallpox.",
        "**Application:** **mass vaccination** (campaign from **1965**) **eradicated smallpox** from the world by **1979**.",
      ] },
      { t: "note", title: "Our scientific heritage: variolation", s: "Long before modern vaccines, India had a traditional method called **variolation**. **Material from a smallpox sore was scratched into the skin** to give a **mild infection** and build immunity. The people who did it were known as **teekedaars**." },
      { t: "qa", items: [
        ["Who made the first vaccine and for which disease?", "**Edward Jenner** (1796), for **smallpox**."],
        ["What was variolation?", "An old Indian method of scratching **material from a smallpox sore** into the skin to give a **mild infection** and immunity."],
      ] },
    ],
  },
  {
    id: "hl15", category: "Treatment", title: "Treatment and Antibiotics", heading: "Medicines That Kill Bacteria",
    sub: "Penicillin and antibiotic resistance.",
    blocks: [
      { t: "key", title: "Antibiotics", s: "Medicines that **kill bacteria**. They attack parts of bacterial cells that **human cells do not have**, so they work **only against bacteria**, not against **viruses (cold, flu)** or **protozoa (malaria)**." },
      { t: "note", title: "Think like a scientist: penicillin", s: "**Alexander Fleming**, a bacteriologist from London, noticed in **1928** that a **mould on a discarded petri dish** stopped bacteria from growing. The substance it released became **penicillin**, the **first antibiotic**." },
      { t: "key", title: "Antibiotic resistance", s: "Bacteria once killed by an antibiotic **survive and multiply despite it**. It makes common infections **harder to treat** and can cause longer illness and even death. It is caused by **careless use** of antibiotics." },
      { t: "dia", id: "hl_resistance" },
      { t: "ul", items: [
        "Resistant bacteria spread **in hospitals**, **when patients go home**, and through **animal food, manure and crops** when cattle are given antibiotics.",
        "Take antibiotics **only when prescribed by a doctor**, in the **correct dose**, and for the **full duration** (never leave the course incomplete).",
        "Do **not give antibiotics to cattle** without need.",
      ] },
      { t: "h", s: "Other treatments" },
      { t: "ul", items: [
        "**Rest, fluids** and traditional systems like **Ayurveda, Siddha and Unani**, which use herbs, oils and minerals and stress diet and lifestyle. They help some conditions but **not all diseases at all stages**.",
        "NCDs are managed by **medicines, lifestyle changes and rehabilitation** (helping a person return to normal life). **Early diagnosis and regular care** prevent complications.",
      ] },
      { t: "qa", items: [
        ["Why do antibiotics not work against the common cold?", "The cold is caused by a **virus**, and antibiotics work **only against bacteria**."],
        ["What is antibiotic resistance?", "Bacteria that were earlier killed by an antibiotic **survive and multiply** despite it."],
      ] },
    ],
  },
  {
    id: "hl16", category: "Quick Revision", title: "Important Differences", heading: "Pairs That Are Easy to Mix Up",
    sub: "Communicable and non-communicable, sign and symptom, vaccine and antibiotic.",
    blocks: [
      { t: "table", head: ["Communicable diseases", "Non-communicable diseases"], rows: [
        ["**Spread** from one person to another", "**Do not spread** from person to person"],
        ["Caused by **pathogens**", "Caused by **lifestyle, genes or environment**"],
        ["Malaria, tuberculosis", "Diabetes, heart disease"],
      ] },
      { t: "table", head: ["Sign", "Symptom"], rows: [
        ["Can be **seen or measured** by others", "**Felt** only by the patient"],
        ["Fever, rash", "Headache, tiredness"],
      ] },
      { t: "table", head: ["Vaccine", "Antibiotic"], rows: [
        ["**Prevents** a disease", "**Treats** a disease caused by bacteria"],
        ["Given **before** infection", "Given **after** infection"],
        ["**Trains the immune system**", "**Kills or stops** the growth of bacteria"],
      ] },
    ],
  },
  {
    id: "hl17", category: "Quick Revision", title: "Important Facts", heading: "Facts to Remember",
    sub: "Answers to the questions at the end of the chapter.",
    blocks: [
      { t: "ul", items: [
        "**Cold and flu, typhoid and chickenpox** are **communicable**; **diabetes and asthma** are **non-communicable**. Among typhoid, asthma, diabetes and measles, the NCDs are **asthma and diabetes**.",
        "**Flu outbreak in school:** sick students should **stay at home**; **masks, handwashing and covering coughs** stop the spread. Kindly advise a sick bench-mate to **rest and see a doctor**.",
        "**Travelling to a malaria area:** carry **mosquito nets and repellents**, wear **long sleeves**, avoid **still water**, and see a doctor if **fever** comes after the trip.",
        "**Smoking** harms the lungs and heart and can cause death. Politely **refuse** if someone offers a cigarette.",
        "**Antibiotics do not cure every infection**: they do not work on viruses or protozoa, and misuse causes **resistance**.",
        "**Antibiotic for cold or flu:** not taken, as these are **viral**; it would not help and would add to resistance.",
        "Diseases that can spread when drinking water is contaminated by excreta: **Hepatitis A, poliomyelitis and cholera** (not TB or chickenpox, which spread through air).",
        "**Health campaign messages:** wash hands, drink clean water, get vaccinated, eat a balanced diet, exercise, limit screen time and say no to tobacco.",
      ] },
      { t: "h", s: "Dengue cases in a year" },
      { t: "dia", id: "hl_dengue" },
      { t: "ul", items: [
        "Cases were **highest in July, August and September (65 each)**, the monsoon months, and **lowest in January (10)**.",
        "Rain leaves **stagnant water where mosquitoes breed**, so cases rise.",
        "**Before the monsoon:** remove still water, spray insecticides, use nets and spread awareness.",
      ] },
    ],
  },
  {
    id: "hl18", category: "Activities", title: "Activities", heading: "Five Activities",
    sub: "Aim, steps, observation and conclusion.",
    blocks: [
      { t: "act", title: "Activity 1: Reading a story on mental health",
        steps: ["Read the story of a student who moved to a new city, felt **lonely** and spent more time on the phone.", "List his problems: **headaches, weight loss, poor sleep**.", "Note the advice of the **doctor and the counsellor**."],
        see: ["Too much **screen time and loneliness** harmed both his **body and mind**."],
        why: ["**Mental and social health** are as important as physical health."] },
      { t: "act", title: "Activity 2: Listing good habits",
        steps: ["List habits such as a **balanced diet, exercise, sleeping on time and washing hands**.", "**Tick** the habits you already follow.", "Plan to add **one new habit each week**."],
        see: ["Many **simple daily habits** keep the body healthy."],
        why: ["A healthy lifestyle is built from **small, regular habits**."] },
      { t: "act", title: "Activity 3: Comparing two playgrounds",
        steps: ["Look at pictures of a **clean playground** and a **dirty one** with garbage and stagnant water.", "List the **health risks** in each."],
        see: ["The dirty playground can **breed mosquitoes** and spread diseases."],
        why: ["**Clean surroundings** prevent many diseases."] },
      { t: "act", title: "Activity 4: Survey of lifestyle diseases",
        steps: ["Ask families about **diabetes, high blood pressure and obesity**.", "Record the answers in a **table**.", "Find the **three most common** ones."],
        see: ["**Diabetes and high blood pressure** are often the most common."],
        why: ["Lifestyle diseases can be reduced by **healthy food and regular exercise**."] },
      { t: "act", title: "Activity 5: Antibiotic resistance",
        steps: ["Study the **infographic** on antibiotic resistance.", "Discuss what happens when antibiotics are **misused** or the course is **not completed**."],
        see: ["Bacteria that **survive incomplete treatment** can multiply and become resistant."],
        why: ["Antibiotics must be taken **only on a doctor's advice and for the full course**."] },
    ],
  },
  {
    id: "hl19", category: "Quick Revision", title: "Mind Map and Quick Revision", heading: "The Whole Chapter on One Page",
    sub: "Read this once the night before a test.",
    blocks: [
      { t: "mindmap" },
      { t: "table", head: ["Idea", "In simple words"], rows: [
        ["Health", "Complete physical, mental and social well-being, not just no disease"],
        ["Lifestyle and environment", "Balanced diet, exercise, sleep, hygiene, clean surroundings"],
        ["Symptom and sign", "Symptom is felt; sign is seen or measured"],
        ["Communicable disease", "Caused by pathogens; spreads; prevented by hygiene and vaccines"],
        ["Non-communicable disease", "Not caused by germs; linked to lifestyle; does not spread"],
        ["Vector and parasite", "Insect that carries pathogens; organism living on another and feeding on it"],
        ["Immunity", "Body's natural ability to fight disease; stronger on second exposure"],
        ["Vaccine", "Trains the immune system; prevents but does not cure"],
        ["Antibiotic", "Kills bacteria only; take on a doctor's advice for the full course"],
        ["Antibiotic resistance", "Bacteria survive an antibiotic because of careless use"],
      ] },
    ],
  },
];
