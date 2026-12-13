import type { CTopic } from "./carbonNotesTypes";

// Class VIII Science, Health: The Ultimate Treasure (NCERT Curiosity, Chapter 3). Topics 1 to 9: what health is, Ayurveda,
// staying healthy, the clean environment, signs and symptoms, diseases and how communicable diseases spread, with the disease tables.
// In every text: **bold** makes bold, m^{2} gives a superscript, [a|b] a stacked fraction. A slash is never used.

export const HL_A: CTopic[] = [
  {
    id: "hl1", category: "What Is Health?", title: "Health: More Than Not Falling Sick", heading: "Complete Physical, Mental and Social Well-being",
    sub: "A new school, a lonely boy and a phone.",
    blocks: [
      { t: "key", title: "Health (World Health Organization)", s: "A state of **complete physical, mental and social well-being**, and **not merely the absence of disease**." },
      { t: "dia", id: "hl_triangle" },
      { t: "ul", items: [
        "A healthy person does tasks **efficiently** and copes well with **difficult situations**.",
        "A healthy person takes care of the body, keeps a **positive mindset** and **gets along** with friends and other people in society.",
        "**Health and happiness are closely linked**: being happy keeps a person active, and good health improves mood.",
      ] },
      { t: "note", title: "Activity 3.1: a lonely student", s: "A Grade 8 student moved to a new school in another city. With no friends and busy parents, he felt **lonely** and spent more time on his **phone and social media**. He got **headaches**, **lost weight** and could not **sleep well**. A doctor advised **less screen time** and meeting a **counsellor**, who helped him make friends. His **loneliness (social health)** and his **habits** harmed his body too." },
      { t: "qa", items: [
        ["Is health only the absence of disease?", "No. It is **complete physical, mental and social well-being**."],
        ["What was the cause of the boy's health problems?", "**Loneliness** and **too much screen time**, in a new surrounding without friends."],
      ] },
    ],
  },
  {
    id: "hl2", category: "What Is Health?", title: "Health in Ayurveda", heading: "A Balance of Body, Mind and Surroundings",
    sub: "Our scientific heritage.",
    blocks: [
      { t: "p", s: "**Ayurveda** teaches that true health is a **balance of body, mind and surroundings**. In this view health is a balance of body, mind and senses." },
      { t: "ul", items: [
        "**Dinacharya** is the **daily routine** and **ritucharya** is the **seasonal routine**. Following them helps keep the balance.",
        "Eating **fresh, wholesome food** suited to one's **prakriti** (body constitution) is essential.",
        "**Regular exercise, cleanliness, restful sleep** and a **calm mind** support well-being.",
        "**Yoga, meditation and mindfulness** also keep this balance.",
      ] },
      { t: "qa", items: [
        ["What do dinacharya and ritucharya mean?", "**Dinacharya** is the daily routine and **ritucharya** is the seasonal routine."],
        ["What is prakriti?", "One's **body constitution**."],
      ] },
    ],
  },
  {
    id: "hl3", category: "Staying Healthy", title: "A Healthy Lifestyle", heading: "Good Habits and Harmful Habits",
    sub: "What should we do and what should we avoid?",
    blocks: [
      { t: "p", s: "Our health depends on two main factors: our **lifestyle** (how we live) and our **environment** (our surroundings)." },
      { t: "dia", id: "hl_habits" },
      { t: "ul", items: [
        "Eat a **balanced diet** with plenty of fruits, vegetables and whole grains. Avoid **processed, fatty or sugary** food and drinks.",
        "Stay **physically active** by playing outdoors, walking, running, cycling or exercising.",
        "**Limit screen time** and spend more time in nature.",
        "Get **enough sleep** so the body and mind rest and recover.",
        "Practise **yoga** or simple breathing exercises like **pranayama**.",
        "Say **NO** to harmful substances like **tobacco, alcohol and addictive drugs**.",
      ] },
      { t: "qa", items: [
        ["On which two factors does our health depend?", "Our **lifestyle** and our **environment**."],
        ["Name two harmful habits.", "**Eating fast food every day** and **spending too much time on screens** (also sleeping very late, skipping breakfast)."],
      ] },
    ],
  },
  {
    id: "hl4", category: "Staying Healthy", title: "A Clean Environment", heading: "Clean Air, Safe Water and Clean Surroundings",
    sub: "Which playground would you like to play in?",
    blocks: [
      { t: "dia", id: "hl_playgrounds" },
      { t: "ul", items: [
        "A **clean, well-maintained playground** is pleasant. A **dirty, polluted** one full of **flies and mosquitoes** makes people fall sick more often.",
        "**Clean air and water** are important. Air pollution from **vehicles and factories** can cause **coughing and asthma**.",
        "The **Air Quality Index (AQI)** tells us how clean or polluted the air is.",
        "A clean environment means clean air, **safe water** and **proper waste disposal**.",
      ] },
      { t: "h", s: "Social and mental health" },
      { t: "p", s: "Even with good food and a clean place, **loneliness or sadness** can make a person unwell. **Talking, laughing and spending time** with family and friends keep the mind healthy." },
      { t: "qa", items: [
        ["Why do people in dirty places fall sick more often?", "The place is full of **flies and mosquitoes** that spread disease."],
        ["What does the AQI tell us?", "How **clean or polluted** the air is."],
      ] },
    ],
  },
  {
    id: "hl5", category: "Disease", title: "Signs and Symptoms", heading: "How Do We Know That We Are Unwell?",
    sub: "What we feel and what can be measured.",
    blocks: [
      { t: "table", head: ["Symptom", "Sign"], rows: [
        ["What a person **feels**", "What can be **seen or measured**"],
        ["Pain, tiredness, dizziness", "Fever (high body temperature), rash, high blood pressure, swelling"],
        ["Felt only by the patient", "Seen or measured by others"],
      ] },
      { t: "p", s: "Both help the **doctor** understand what is making us unwell." },
      { t: "qa", items: [
        ["Is fever a sign or a symptom?", "A **sign**, because high body temperature can be **measured**."],
        ["Is dizziness a sign or a symptom?", "A **symptom**, because only the patient **feels** it."],
      ] },
    ],
  },
  {
    id: "hl6", category: "Disease", title: "Diseases: Causes and Types", heading: "Communicable and Non-communicable Diseases",
    sub: "Pathogens, and diseases that do not spread.",
    blocks: [
      { t: "key", title: "Disease", s: "A condition that affects the **normal working of the body or mind**, when one or more organs or organ systems **stop working properly**." },
      { t: "p", s: "**Pathogens** are disease-causing organisms: **bacteria, viruses, fungi, worms and protozoa** (single-celled organisms)." },
      { t: "dia", id: "hl_diseases" },
      { t: "table", head: ["Communicable diseases", "Non-communicable diseases (NCDs)"], rows: [
        ["Caused by **pathogens**", "**Not** caused by pathogens"],
        ["**Spread** from one person to another", "**Do not spread**"],
        ["Typhoid, dengue, flu, chickenpox, COVID-19", "Cancer, diabetes, asthma, heart disease"],
        ["Prevented by **hygiene, clean water, vaccination**", "Linked to **lifestyle, diet and environment**"],
      ] },
      { t: "note", title: "Today's picture in India", s: "NCDs such as diabetes, heart disease and cancer have become more common because people eat **more processed food**, get **less exercise** and **live longer**. **Most deaths in India** are now caused by NCDs." },
      { t: "qa", items: [
        ["What are pathogens?", "**Disease-causing organisms** such as bacteria, viruses, fungi, worms and protozoa."],
        ["Give two examples of non-communicable diseases.", "**Diabetes and asthma** (also cancer, heart disease)."],
      ] },
    ],
  },
  {
    id: "hl7", category: "Communicable Diseases", title: "How Communicable Diseases Spread", heading: "Air, Water, Food, Contact and Insects",
    sub: "Vectors and parasites.",
    blocks: [
      { t: "dia", id: "hl_spread" },
      { t: "ul", items: [
        "**By air:** when an infected person coughs or sneezes.",
        "**Direct contact** (shaking hands) or **indirect contact** (sharing personal items such as towels).",
        "**Contaminated food and water.**",
        "**Insects** such as mosquitoes and houseflies, called **vectors**, carry pathogens.",
        "A **rabid animal** can also spread a disease.",
      ] },
      { t: "key", title: "Vector", s: "An **insect like a mosquito or housefly** that carries pathogens from one person to another." },
      { t: "key", title: "Parasite", s: "An **organism that lives in or on another living being** and feeds on it, such as **roundworms** in the intestine. Worms spread through contaminated food, water, soil or contact." },
      { t: "qa", items: [
        ["What is a vector?", "An **insect** such as a mosquito or housefly that **carries pathogens**."],
        ["What is a parasite?", "An organism that **lives in or on another living being** and feeds on it."],
      ] },
    ],
  },
  {
    id: "hl8", category: "Communicable Diseases", title: "Common Communicable Diseases", heading: "Table of Cause, Site, Symptoms and Prevention",
    sub: "Spread through air, food and water, and insects.",
    blocks: [
      { t: "h", s: "Spread through the air" },
      { t: "table", head: ["Disease", "Cause", "Site", "Main symptoms", "Prevention"], rows: [
        ["Common cold, flu", "Virus", "Respiratory tract", "Blocked nose, sore throat, fever, cough, body ache", "Wash hands, cover mouth and nose, mask, do not share items"],
        ["Chickenpox", "Virus", "Respiratory tract, skin", "Mild fever, itchy rashes, blisters", "Isolate patient, cover mouth and nose, vaccine"],
        ["Measles", "Virus", "Skin, respiratory tract", "Fever, sore throat, red rashes", "Isolate patient, hygiene, vaccine"],
        ["Tuberculosis (TB)", "Bacteria", "Lungs", "Cough, fever, tiredness, night sweats, poor appetite", "Avoid close contact, cover mouth, hygiene, vaccine"],
      ] },
      { t: "h", s: "Spread through food and water" },
      { t: "table", head: ["Disease", "Cause", "Site", "Main symptoms", "Prevention"], rows: [
        ["Hepatitis A", "Virus", "Liver", "Fever, vomiting, jaundice, pain in upper right abdomen", "Boiled water, vaccine"],
        ["Cholera", "Bacteria", "Intestine", "Diarrhoea, dehydration", "Hygiene, cooked food, boiled water, vaccine"],
        ["Typhoid", "Bacteria", "Intestine", "Headache, fever, stomach pain, diarrhoea", "Hygiene, cooked food, boiled water, vaccine"],
        ["Ascariasis (roundworm)", "Worms", "Intestine", "Worms in stool, weight loss, anaemia, poor growth", "Hygiene, cooked food, boiled water"],
      ] },
      { t: "h", s: "Spread by insects" },
      { t: "table", head: ["Disease", "Cause", "Site", "Main symptoms", "Prevention"], rows: [
        ["Malaria", "Protozoa", "Skin, blood", "High fever, sweating, chills at intervals", "Mosquito nets, repellents, long sleeves, no breeding sites"],
        ["Dengue (break-bone fever)", "Virus", "Skin, blood", "Fever, headache, muscle and joint pain", "Same as malaria; avoid still water"],
      ] },
    ],
  },
  {
    id: "hl9", category: "Communicable Diseases", title: "Simple Precautions", heading: "Habits That Stop Diseases from Spreading",
    sub: "A few habits prevent most communicable diseases.",
    blocks: [
      { t: "ol", items: [
        "**Wash hands** with soap and water to remove pathogens.",
        "**Cover the mouth and nose** while coughing or sneezing; wear a **mask** in crowded places.",
        "**Do not share** towels and handkerchiefs.",
        "Keep your **home, food, water and surroundings** clean.",
        "**Stay at home and rest** when unwell, so the body recovers and others are not infected.",
      ] },
      { t: "qa", items: [
        ["Name two simple precautions against communicable diseases.", "**Washing hands with soap and water** and **covering the mouth and nose** while coughing or sneezing."],
        ["Why should a sick person stay at home?", "The body **recovers** and **others are not infected**."],
      ] },
    ],
  },
];
