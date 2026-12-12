import type { CTopic } from "./carbonNotesTypes";

// Class VIII Science, Our Home: Earth, a Unique Life Sustaining Planet (NCERT Curiosity, Chapter 13). Topics 1 to 6: why the Earth is
// unique, the planets, the greenhouse effect, the habitable zone, Mars and Mangalyaan, and the size of the Earth with its air.
// Three small colourful educational videos are used only for ideas that are hard to picture: the greenhouse effect, why the Earth
// keeps its air and how the magnetic field shields it. Everything else is written text and flat pictures.
// In every text: **bold** makes bold, m^{2} gives a superscript, [a|b] a stacked fraction. A slash is never used.

export const EH_A: CTopic[] = [
  {
    id: "eh1", category: "A Unique Planet", title: "Why Is the Earth Unique?", heading: "A Thin Layer of Life",
    sub: "Mountains, oceans, deserts and forests, and all of life on one thin skin.",
    blocks: [
      { t: "p", s: "This is the **last chapter** of the Grade 8 science book. It puts together all that you have learnt and asks one big question: **why is our home, planet Earth, like no other place in the known universe?** The Earth is a planet orbiting the Sun, but it is not just any planet. It is a planet that **sustains life**, with towering mountains, vast oceans, endless deserts and lush forests." },
      { t: "key", title: "Unique planet", s: "There may be **billions of planets** in the universe, but the Earth is the **only one known so far** where life exists and thrives in all its forms." },
      { t: "note", title: "Probe and ponder: think about these", s: "What would the Earth look like if there were **no life** at all? Life has survived for **billions of years**: what lets it keep going despite big changes and disasters? Why don't **dogs lay eggs**, or **hens give birth** to live chicks? If a spaceship carried **soil and water to Mars**, could plants start growing there? Keep these in mind. The chapter answers them." },
      { t: "h", s: "The Earth seen from space" },
      { t: "ul", items: [
        "Satellites take amazing pictures of the Earth. One picture by an **ISRO Earth Observation Satellite** was made by joining nearly **3000 smaller images**, like a mosaic.",
        "It is a **false colour image**: scientists use **different colours to show different kinds of information**, so the colours are not the real colours.",
        "Such images help us study **plants on land** and **tiny organisms in the ocean**, and can detect **ocean temperature, oil spills and wind direction**.",
      ] },
      { t: "h", s: "Life lives in a very thin layer" },
      { t: "p", s: "All the mountains, rivers, forests, animals and people are found on just a **very thin layer on the surface**: the **crust**. From the tallest mountain to the deepest ocean trench, the crust is tiny compared with the size of the Earth." },
      { t: "key", title: "The apple picture", s: "If the Earth were the **size of an apple**, the crust would be as thin as the **skin of the apple**. This **delicate, life-supporting layer** is what makes the Earth truly special." },
      { t: "dia", id: "eh_layers" },
      { t: "ol", items: ["**Crust:** thin, rocky, all life is here.", "**Upper mantle.**", "**Lower mantle.**", "**Outer core.**", "**Inner core.**"] },
      { t: "h", s: "Gifts of the Earth that we take for granted" },
      { t: "ul", items: [
        "The **air** we breathe does not fly off into space, even though the particles of a gas move freely and a gas has no fixed volume (Chapter 7).",
        "We stand on the ground held by **gravity** (Chapter 5), yet our **heart can still pump blood up to the head**.",
        "**Water** to drink and **soil** to grow crops.",
        "**Rock and timber** to build homes, buildings and roads.",
      ] },
      { t: "act", title: "Activity 13.1: Features that make the Earth unique",
        steps: ["List some features of the Earth that we **often take for granted**, but that are interesting and important.", "Write them in a **table** with serial numbers, for example: the air does not escape into space; the heart can pump blood up to the head.", "**Discuss** the list with your teacher and friends."],
        see: ["The Earth gives us **air, water, soil, rocks and timber**, and gravity holds everything to the ground."],
        why: ["The Earth is unique because it **allows life to exist and also sustains it**."] },
      { t: "qa", items: [
        ["Why is the Earth called a unique planet?", "It is the **only planet known so far where life exists and thrives in all its forms**."],
        ["What is a false colour image?", "A satellite picture in which scientists use **different colours to show different types of information**."],
        ["What is the crust, and why is it important?", "The **thin, rocky outer layer** of the Earth. **All mountains, rivers, forests, animals and people are found on it.**"],
        ["Write the layers of the Earth from outside to inside.", "**Crust, upper mantle, lower mantle, outer core, inner core.**"],
        ["How thin is the crust compared with the Earth?", "If the Earth were the size of an apple, the crust would be as thin as the **skin of the apple**."],
      ] },
    ],
  },
  {
    id: "eh2", category: "A Unique Planet", title: "The Planets of the Solar System", heading: "Rocky Planets and Gas Giants",
    sub: "Eight planets in nearly circular orbits, and one surprise: Venus.",
    blocks: [
      { t: "p", s: "In Grade 6 you studied the solar system in the chapter Beyond Earth. The solar system has **eight planets** that go around the Sun in **nearly circular orbits**. In order of **increasing distance from the Sun** they are **Mercury, Venus, Earth, Mars, Jupiter, Saturn, Uranus and Neptune**." },
      { t: "table", head: ["Type", "Planets", "What they are like"], rows: [
        ["Rocky planets", "Mercury, Venus, Earth, Mars", "**Relatively small** and made of **rock**"],
        ["Gas giants", "Jupiter, Saturn, Uranus, Neptune", "**Large** planets, **mostly made of gases**"],
      ] },
      { t: "dia", id: "eh_planets" },
      { t: "table", head: ["Planet", "Average temperature (°C)", "Radius (Earth = 1)", "Atmosphere?"], rows: [
        ["Mercury", "170", "0.38", "No"], ["Venus", "450", "0.95", "Yes, thick, mostly carbon dioxide"], ["Earth", "15", "1", "Yes"], ["Mars", "−65", "0.53", "Yes, very thin"],
        ["Jupiter", "−110", "11", "Yes"], ["Saturn", "−140", "9", "Yes"], ["Uranus", "−195", "4", "Yes"], ["Neptune", "−200", "4", "Yes"],
      ] },
      { t: "note", title: "Approximate values", s: "These numbers are **approximate average values**. Collect them from your school library, trusted websites or your teacher when you do the activity." },
      { t: "h", s: "Do planets get colder with distance?" },
      { t: "p", s: "All the planets get their **energy from the Sun**. A planet close to the Sun should be very hot, and planets should get **colder as we move away**. This is **generally correct**, with one surprise." },
      { t: "key", title: "Venus is the exception", s: "**Venus**, the **second** planet from the Sun, has the **highest average temperature**. It is the **hottest** planet, even hotter than **Mercury**, which is closer to the Sun. Venus is hot **not because it is closest to the Sun, but because its thick atmosphere traps heat**." },
      { t: "act", title: "Activity 13.2: Comparing the planets",
        steps: ["Collect the **temperature, size and atmosphere** of every planet from the school library, trusted websites or teachers.", "Fill the **table** of temperature, radius (compared with the Earth) and atmosphere.", "Check **whether planets get colder as the distance from the Sun grows**."],
        see: ["Planets usually get **colder farther from the Sun**, but **Venus is hotter than Mercury**."],
        why: ["**Distance is not the only factor.** The thick carbon dioxide atmosphere of Venus **traps heat**."] },
      { t: "qa", items: [
        ["Name the eight planets in order from the Sun.", "**Mercury, Venus, Earth, Mars, Jupiter, Saturn, Uranus, Neptune.**"],
        ["Which planets are rocky and which are gas giants?", "**Rocky:** Mercury, Venus, Earth, Mars. **Gas giants:** Jupiter, Saturn, Uranus, Neptune."],
        ["Which is the hottest planet? Is it the closest to the Sun?", "**Venus.** No. Mercury is closer. Venus is hottest because its **thick atmosphere traps heat**."],
        ["Where do all the planets get their energy from?", "From the **Sun**."],
      ] },
    ],
  },
  {
    id: "eh3", category: "A Unique Planet", title: "The Greenhouse Effect", heading: "Why Venus Is Hot and the Earth Is Just Right",
    sub: "Gases that trap heat, and why a plant greenhouse is different.",
    blocks: [
      { t: "p", s: "The air on Venus is almost entirely **carbon dioxide**, a gas that **does not let heat escape**. This is called the **greenhouse effect**. It makes Venus even hotter than Mercury. On the Earth, too, gases like carbon dioxide trap heat, and this plays an important role in keeping **just the right temperature**." },
      { t: "key", title: "Greenhouse effect", s: "Gases such as **carbon dioxide** in the atmosphere **absorb the heat (radiation) given out by the Earth's surface** after the Sun has warmed it. Part of this heat is sent back, so the planet stays warm." },
      { t: "anim", id: "greenhouse-effect" },
      { t: "ol", items: [
        "**Sunlight** reaches the Earth and **warms its surface**.",
        "The warm surface **gives out heat** (radiation).",
        "**Greenhouse gases** in the air **absorb part of this heat and send some of it back**, so the Earth stays warm.",
        "The **rest of the heat escapes** into space.",
      ] },
      { t: "h", s: "Good and bad" },
      { t: "ul", items: [
        "On the Earth the greenhouse effect is **mild**. It keeps the temperature **just high enough for water to remain liquid**.",
        "**Without it**, the Earth would lose heat to space and become **too cold** (in Grade 7 you learnt heat transfer by radiation).",
        "On **Venus** the effect is very strong, so it is the hottest planet.",
      ] },
      { t: "h", s: "A greenhouse for plants is different" },
      { t: "table", head: ["", "Greenhouse effect", "Plant greenhouse"], rows: [
        ["What traps the heat?", "Gases like **carbon dioxide absorb heat** given out by the Earth", "**Glass walls** keep the warm air in"],
        ["Where?", "In the **open atmosphere**", "In a **closed space**"],
        ["How?", "**Absorbing radiation** and sending part back", "The air is simply **not allowed to escape**"],
      ] },
      { t: "p", s: "A plant greenhouse is a closed space, usually with glass walls, used to grow plants in a **cool climate**. It heats up during the day, but the air stays in and the heat does not escape easily. So both keep things warm, but they **do it differently**." },
      { t: "qa", items: [
        ["What is the greenhouse effect?", "Gases such as **carbon dioxide absorb the heat given out by the warmed surface** of a planet and keep it warm."],
        ["Why is Venus hotter than Mercury?", "Its air is almost all **carbon dioxide**, which **does not let heat escape**."],
        ["Why is a mild greenhouse effect useful on the Earth?", "It keeps the temperature **just right for water to stay liquid**. Without it the Earth would become **too cold**."],
        ["How is a plant greenhouse different from the greenhouse effect?", "A plant greenhouse keeps warm air **inside a closed glass space**. The greenhouse effect is the **absorption of heat by gases** in the open atmosphere."],
      ] },
    ],
  },
  {
    id: "eh4", category: "Conditions for Life", title: "The Right Distance from the Sun", heading: "The Habitable (Goldilocks) Zone",
    sub: "Not too hot, not too cold: liquid water is the key.",
    blocks: [
      { t: "p", s: "What makes the Earth suitable for life? Scientists list **four conditions**: the **position** of the Earth, its **size**, its **atmosphere and ozone layer**, and its **magnetic field**. The most important is the position." },
      { t: "dia", id: "eh_conditions" },
      { t: "key", title: "Position of the Earth", s: "The Earth is at **just the right distance from the Sun**, where the temperature allows **water to exist as a liquid**. This is the **most important reason** why the Earth can support life." },
      { t: "ul", items: [
        "**Closer to the Sun:** too hot and **all the water would evaporate**.",
        "**Farther away:** too cold and **all the water would freeze**.",
        "Some microbes, like certain bacteria, can survive in **frozen places**, but from what we know, **liquid water is essential for life to develop**.",
      ] },
      { t: "key", title: "Habitable zone (Goldilocks zone)", s: "The **range of distances from the Sun (or another star)** over which **water remains liquid**." },
      { t: "dia", id: "eh_zone" },
      { t: "h", s: "The Blue Planet" },
      { t: "p", s: "Most of the Earth's surface is covered with **water**. Seen from space the Earth looks **blue**, which is why it is called the **Blue Planet**." },
      { t: "h", s: "A nearly circular orbit" },
      { t: "p", s: "The orbits of most planets, including the Earth, are **almost circular**. So the amount of sunlight and heat reaching the Earth stays **nearly steady through the year**. This prevents extreme summers and winters at most places." },
      { t: "note", title: "A step further", s: "Is the temperature (the distance from the Sun) the **only** factor that makes the Earth habitable? What would happen if the **size** of the Earth were too small or too big? The next topic answers this." },
      { t: "qa", items: [
        ["What is the habitable zone?", "The **range of distances from a star** over which **water stays liquid**. It is also called the **Goldilocks zone**."],
        ["Why is the distance of the Earth from the Sun so important?", "At this distance **water stays liquid**, and liquid water is **essential for life**. Closer, the water would evaporate; farther, it would freeze."],
        ["Why is the Earth called the Blue Planet?", "From space it looks **blue**, as **most of its surface is covered with water**."],
        ["How does the nearly circular orbit help life?", "The Sun's heat on the Earth stays **nearly steady through the year**, so there are no extreme summers and winters at most places."],
      ] },
    ],
  },
  {
    id: "eh5", category: "Conditions for Life", title: "Mars and Mangalyaan", heading: "Did Mars Ever Support Life?",
    sub: "A planet at the edge of the habitable zone, and India's low-cost mission to it.",
    blocks: [
      { t: "key", title: "Mars", s: "Mars lies at the **edge of the Sun's habitable zone**. Many spacecraft have been sent to it and **rovers have landed and explored its surface**, but **no proof of life has been found yet**." },
      { t: "ul", items: [
        "Scientists think that in the **past** Mars may have had **liquid water, maybe even lakes**, and conditions that could support **simple life forms**.",
        "This is one reason Mars keeps interesting scientists. It also reminds us that **science does not always have final answers**. As we explore more we may find **new clues** or even **new kinds of life**. Science stays open to change.",
        "Today the air of Mars is about **100 times thinner** than that of the Earth, and it has **no liquid water** on its surface.",
      ] },
      { t: "h", s: "Our scientific heritage: Mangalyaan" },
      { t: "key", title: "Mangalyaan (Mars Orbiter Mission)", s: "India's mission to Mars, **launched in 2013 by ISRO**. It carried instruments to study the planet's **atmosphere, surface and signs of past water**." },
      { t: "ul", items: [
        "Its sensors help answer a big question: **was Mars ever suitable for life?**",
        "It showed the world that **India can do space science with smart, low-cost technology**.",
      ] },
      { t: "p", s: "**Think:** if a spaceship carried soil and water to Mars, could plants start growing there? Soil and water are only **two** of the needs. Plants also need **air with carbon dioxide and a suitable temperature**, and the life on Mars would need **protection from harmful rays**. The whole chapter helps you answer this." },
      { t: "qa", items: [
        ["Where does Mars lie with respect to the habitable zone?", "At the **edge** of the Sun's habitable zone."],
        ["Has life been found on Mars?", "**No proof of life has been found yet.** Scientists think Mars may once have had **liquid water and lakes**."],
        ["What is Mangalyaan?", "India's **Mars Orbiter Mission**, launched by **ISRO in 2013** to study the atmosphere, surface and signs of past water on Mars."],
        ["What did Mangalyaan show the world?", "That **India can do space science with smart, low-cost technology**."],
      ] },
    ],
  },
  {
    id: "eh6", category: "Conditions for Life", title: "The Right Size of the Earth", heading: "Why the Earth Keeps Its Air",
    sub: "Gravity that is just enough, and the oxygen and ozone it holds.",
    blocks: [
      { t: "p", s: "A moderate temperature from the right distance is **not the only factor**. The Earth is also the **right size to support an atmosphere**. The atmosphere is the **layer of gases that surrounds the Earth**, and it plays a major role in sustaining life. The Earth's **gravity** pulls objects towards it, and also holds on to the gases of the air." },
      { t: "anim", id: "atmosphere-gravity" },
      { t: "table", head: ["If the planet is...", "What happens", "Example"], rows: [
        ["**Much smaller** (same average density)", "**Weaker gravity**; it cannot hold the gases, so they **escape into space**", "**Mars:** air about 100 times thinner. **Mercury:** no atmosphere at all"],
        ["**Just right**", "Gravity holds the **atmosphere**, which is essential for life", "**The Earth**"],
        ["**Much larger**", "Gravity so strong that it would **pull us down with great force; bones could be crushed**", "No such planet is home to life"],
      ] },
      { t: "key", title: "Size of the Earth", s: "The Earth is **just the right size** for its gravity to **hold an atmosphere**, which is essential for life. It is also **not so large** that gravity would crush us." },
      { t: "h", s: "Oxygen and the ozone layer" },
      { t: "ul", items: [
        "**Oxygen** in the atmosphere lets us **breathe** and is needed by almost all forms of life.",
        "Some of the oxygen turns into **ozone**, a **three-atom oxygen molecule** (O3). It forms the **ozone layer**, an important part of the atmosphere.",
        "The ozone layer acts like a **shield**. It blocks the harmful **ultraviolet (UV) rays** of the Sun, which can **damage living cells**.",
      ] },
      { t: "qa", items: [
        ["What would happen if the Earth were much smaller but had the same average density?", "Its gravity would be **too weak to hold the gases**, and the atmosphere would **escape into space**."],
        ["What would happen if the Earth were much larger?", "Gravity would be **very strong**, and it could **crush our bones**."],
        ["What is ozone? What does the ozone layer do?", "Ozone is a **three-atom form of oxygen (O3)**. The ozone layer **blocks harmful ultraviolet rays** of the Sun, which damage living cells."],
        ["Compare the atmosphere of Mars and Mercury with that of the Earth.", "The air of **Mars is about 100 times thinner** than the Earth's, and **Mercury has no atmosphere**."],
      ] },
    ],
  },
];
