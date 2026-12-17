import { chapters, sec, SylPage } from './types';

// Source: the contents pages of the NCERT textbooks on ncert.nic.in (2026-27 editions).
const SOURCE = 'Chapter names copied from the contents pages of the NCERT textbooks (ncert.nic.in, 2026-27), which CBSE schools follow. Read in December 2026.';
const NOTES = ['Sanskrit, the third language and activity subjects are not listed here. Schools may teach chapters in a different order.'];

export const CLASS6: SylPage = {
  title: 'Class 6, CBSE Board',
  subtitle: 'Session 2026-27',
  source: SOURCE,
  notes: NOTES,
  subjects: [
    { name: 'Mathematics', book: 'Ganita Prakash', sections: chapters('Patterns in Mathematics; Lines and Angles; Number Play; Data Handling and Presentation; Prime Time; Perimeter and Area; Fractions; Playing with Constructions; Symmetry; The Other Side of Zero') },
    { name: 'Science', book: 'Curiosity', sections: chapters('The Wonderful World of Science; Diversity in the Living World; Mindful Eating: A Path to a Healthy Body; Exploring Magnets; Measurement of Length and Motion; Materials Around Us; Temperature and its Measurement; A Journey through States of Water; Methods of Separation in Everyday Life; Living Creatures: Exploring their Characteristics; Nature’s Treasures; Beyond Earth') },
    { name: 'Social Science', book: 'Exploring Society: India and Beyond', sections: [
      sec('India and the World: Land and the People', 'Locating Places on the Earth; Oceans and Continents; Landforms and Life'),
      sec('Tapestry of the Past', 'Timeline and Sources of History; India, That Is Bharat; The Beginnings of Indian Civilisation'),
      sec('Our Cultural Heritage and Knowledge Traditions', 'India’s Cultural Roots; Unity in Diversity, or ‘Many in the One’'),
      sec('Governance and Democracy', 'Family and Community; Grassroots Democracy Part 1: Governance; Grassroots Democracy Part 2: Local Government in Rural Areas; Grassroots Democracy Part 3: Local Government in Urban Areas'),
      sec('Economic Life Around Us', 'The Value of Work; Economic Activities Around Us'),
    ] },
    { name: 'English', book: 'Poorvi', sections: [
      sec('Unit 1: Fables and Folk Tales', 'A Bottle of Dew; The Raven and the Fox; Rama to the Rescue'),
      sec('Unit 2: Friendship', 'The Unlikely Best Friends; A Friend’s Prayer; The Chair'),
      sec('Unit 3: Nurturing Nature', 'Neem Baba; What a Bird Thought; Spices that Heal Us'),
      sec('Unit 4: Sports and Wellness', 'Change of Heart; The Winner; Yoga: A Way of Life'),
      sec('Unit 5: Culture and Tradition', 'Hamara Bharat: Incredible India!; The Kites; Ila Sachani: Embroidering Dreams with her Feet; National War Memorial'),
    ] },
    { name: 'Hindi', book: 'मल्हार', hindi: true, sections: chapters('मातृभूमि; गोल; पहली बूँद; हार की जीत; रहीम के दोहे; मेरी माँ; जलाते चलो; सत्रिया और बिहू नृत्य; मैया मैं नहिं माखन खायो; परीक्षा; चेतक की वीरता; हिंद महासागर में छोटा-सा हिंदुस्तान; पेड़ की बात') },
  ],
};

export const CLASS7: SylPage = {
  title: 'Class 7, CBSE Board',
  subtitle: 'Session 2026-27',
  source: SOURCE,
  notes: NOTES,
  subjects: [
    { name: 'Mathematics', book: 'Ganita Prakash, Parts 1 and 2', sections: [
      sec('Part 1', 'Large Numbers Around Us; Arithmetic Expressions; A Peek Beyond the Point; Expressions using Letter-Numbers; Parallel and Intersecting Lines; Number Play; A Tale of Three Intersecting Lines; Working with Fractions'),
      sec('Part 2', 'Geometric Twins; Operations with Integers; Finding Common Ground; Another Peek Beyond the Point; Connecting the Dots; Constructions and Tilings; Finding the Unknown'),
    ] },
    { name: 'Science', book: 'Curiosity', sections: chapters('The Ever-Evolving World of Science; Exploring Substances: Acidic, Basic, and Neutral; Electricity: Circuits and their Components; The World of Metals and Non-metals; Changes Around Us: Physical and Chemical; Adolescence: A Stage of Growth and Change; Heat Transfer in Nature; Measurement of Time and Motion; Life Processes in Animals; Life Processes in Plants; Light: Shadows and Reflections; Earth, Moon, and the Sun') },
    { name: 'Social Science', book: 'Exploring Society: India and Beyond, Parts 1 and 2', sections: [
      sec('Part 1', 'Geographical Diversity of India; Understanding the Weather; Climates of India; New Beginnings: Cities and States; The Rise of Empires; The Age of Reorganisation; The Gupta Era: An Age of Tireless Creativity; How the Land Becomes Sacred; From the Rulers to the Ruled: Types of Governments; The Constitution of India: An Introduction; From Barter to Money; Understanding Markets'),
      sec('Part 2', 'The Story of Indian Farming; India and Her Neighbours; Empires and Kingdoms: 6th to 10th Centuries; Turning Tides: 11th and 12th Centuries; India, a Home to Many; The State, the Government, and You; Infrastructure: Engine of India’s Development; Banks and the Magic of Finance'),
    ] },
    { name: 'English', book: 'Poorvi', sections: [
      sec('Unit 1: Learning Together', 'The Day the River Spoke; Try Again; Three Days to See'),
      sec('Unit 2: Wit and Humour', 'Animals, Birds, and Dr. Dolittle; A Funny Man; Say the Right Thing'),
      sec('Unit 3: Dreams and Discoveries', 'My Brother’s Great Invention; Paper Boats; North, South, East, West'),
      sec('Unit 4: Travel and Adventure', 'The Tunnel; Travel; Conquering the Summit'),
      sec('Unit 5: Bravehearts', 'A Homage to Our Brave Soldiers; My Dear Soldiers; Rani Abbakka'),
    ] },
    { name: 'Hindi', book: 'मल्हार', hindi: true, sections: chapters('माँ, कह एक कहानी; तीन बुद्धिमान; फूल और काँटा; पानी रे पानी; नहीं होना बीमार; गिरिधर कविराय की कुंडलिया; वर्षा-बहार; बिरजू महाराज से साक्षात्कार; चिड़िया; मीरा के पद') },
  ],
};

export const CLASS8: SylPage = {
  title: 'Class 8, CBSE Board',
  subtitle: 'Session 2026-27',
  source: SOURCE,
  notes: NOTES,
  subjects: [
    { name: 'Mathematics', book: 'Ganita Prakash, Parts 1 and 2', sections: [
      sec('Part 1', 'A Square and A Cube; Power Play; A Story of Numbers; Quadrilaterals; Number Play; We Distribute, Yet Things Multiply; Proportional Reasoning 1'),
      sec('Part 2', 'Fractions in Disguise; The Baudhayana-Pythagoras Theorem; Proportional Reasoning 2; Exploring Some Geometric Themes; Tales by Dots and Lines; Algebra Play; Area'),
    ] },
    { name: 'Science', book: 'Curiosity', sections: chapters('Exploring the Investigative World of Science; The Invisible Living World: Beyond Our Naked Eye; Health: The Ultimate Treasure; Electricity: Magnetic and Heating Effects; Exploring Forces; Pressure, Winds, Storms, and Cyclones; Particulate Nature of Matter; Nature of Matter: Elements, Compounds, and Mixtures; The Amazing World of Solutes, Solvents, and Solutions; Light: Mirrors and Lenses; Keeping Time with the Skies; How Nature Works in Harmony; Our Home: Earth, a Unique Life Sustaining Planet') },
    { name: 'Social Science', book: 'Exploring Society: India and Beyond, Parts 1 and 2', sections: [
      sec('Part 1', 'Natural Resources and Their Use; Reshaping India’s Political Map; The Rise of the Marathas; The Colonial Era in India; Universal Franchise and India’s Electoral System; The Parliamentary System: Legislature and Executive; Factors of Production'),
      sec('Part 2', 'World Geography: Some Glimpses; India’s Long Road to Independence; A Journey Through Indian Architecture; The Role of the Judiciary in Our Society; Citizenship: Rights and Duties; Dynamics of Population; India’s Urban Landscape; Cultural Currents: 13th to 17th Centuries'),
    ] },
    { name: 'English', book: 'Poorvi', sections: [
      sec('Unit 1: Wit and Wisdom', 'The Wit that Won Hearts; A Concrete Example; Wisdom Paves the Way'),
      sec('Unit 2: Values and Dispositions', 'A Tale of Valour: Major Somnath Sharma and the Battle of Badgam; Somebody’s Mother; Verghese Kurien: I Too Had A Dream'),
      sec('Unit 3: Mystery and Magic', 'The Case of the Fifth Word; The Magic Brush of Dreams; Spectacular Wonders'),
      sec('Unit 4: Environment', 'The Cherry Tree; Harvest Hymn; Waiting for the Rain'),
      sec('Unit 5: Science and Curiosity', 'Feathered Friend; Magnifying Glass; Bibha Chowdhuri: The Beam of Light that Lit the Path for Women in Indian Science'),
    ] },
    { name: 'Hindi', book: 'मल्हार', hindi: true, sections: chapters('स्वदेश; दो गौरैया; एक आशीर्वाद; हरिद्वार; कबीर के दोहे; एक टोकरी भर मिट्टी; मत बाँधो; नए मेहमान; आदमी का अनुपात; तरुण के स्वप्न') },
  ],
};
