import type { CTopic } from "./carbonNotesTypes";

// Class VIII Science, Keeping Time with the Skies (NCERT Curiosity, Chapter 11). Topics 1 to 6: the Moon, its phases, eclipses,
// where to find the Moon and why it rises later each day. Small colourful animations are used only for the four ideas that
// are hard to picture: why the phases happen, why eclipses are rare, why the Moon rises about 50 minutes later, and where the Sun rises.
// In every text: **bold** makes bold, m^{2} gives a superscript, [a|b] a stacked fraction. A slash is never used.

export const KT_A: CTopic[] = [
  {
    id: "kt1", category: "The Moon", title: "The Moon in Our Sky", heading: "A Moon in the Daytime",
    sub: "Why we sometimes see the Moon while the Sun is up.",
    blocks: [
      { t: "p", s: "It was **Makar Sankranti** and Meera was in Ahmedabad for the **Patang Mahotsav**, the International Kite Festival. Among the colourful kites she noticed the **Moon shining in the daytime**. She had always thought that the Moon appears only at night. It also did not look like a full circle, which did not surprise her as much, because she knew its shape changes every night." },
      { t: "note", title: "Probe and ponder: think about these", s: "Have you ever seen the **Moon during the day**? Why is it sometimes visible when the Sun is up? What would a **day, a month or a year** mean if you lived on the Moon? What would happen if the Earth had **two moons**? If we had **no clocks or calendars**, how else could we measure time?" },
      { t: "key", title: "The Moon", s: "The Moon is the Earth's **natural satellite**. It is a **sphere** with **no light of its own**. It shines only by **reflecting sunlight**." },
      { t: "p", s: "The Moon can be seen in the daytime whenever it is **above the horizon** and **far enough from the glare of the Sun**. So the idea that the Moon comes out only at night is not true." },
      { t: "p", s: "Meera wondered whether the odd shape was due to a **lunar eclipse**. But eclipses are **rare and brief**, while the Moon's shape changes **every day**. So something else must be going on. The rest of this chapter finds out what." },
      { t: "qa", items: [
        ["Does the Moon give out its own light?", "No. It is a sphere that **shines by reflecting sunlight**."],
        ["Can the Moon be seen only at night?", "No. It is often seen in the **daytime** too, when it is above the horizon and away from the Sun's glare."],
        ["Is the changing shape of the Moon caused by an eclipse?", "No. Eclipses are **rare and short**. The shape changes **every day** for a different reason: the Moon's **phases**."],
      ] },
    ],
  },
  {
    id: "kt2", category: "The Moon", title: "Phases of the Moon", heading: "From New Moon to Full Moon and Back",
    sub: "Five names for the shapes of the bright part.",
    blocks: [
      { t: "key", title: "Phases of the Moon", s: "The **changing shapes of the bright part of the Moon**, as seen from the Earth, from one day to the next. The Moon itself **never changes shape**. Only the part we can see lit changes." },
      { t: "dia", id: "kt_phases" },
      { t: "table", head: ["Phase", "What we see"], rows: [
        ["New Moon (Amavasya)", "The bright part is **not seen at all**"],
        ["Crescent", "**Less than half** of the disc is bright: a thin curve"],
        ["Half Moon", "**Exactly half** of the disc is bright"],
        ["Gibbous", "**More than half**, but not all, is bright"],
        ["Full Moon (Purnima)", "The whole disc is bright: a **full circle**"],
      ] },
      { t: "h", s: "Waxing and waning" },
      { t: "ul", items: [
        "**Waxing period (Shukla Paksha):** the two weeks after the new Moon, when the bright part **grows** every day.",
        "**Waning period (Krishna Paksha):** the two weeks after the full Moon, when the bright part **shrinks** every day.",
        "Each stage (full to half, half to new, new to half, half to full) takes about **one week**.",
      ] },
      { t: "key", title: "One full cycle", s: "From one full Moon to the next takes about **29.5 days**, nearly a month. The cycle repeats again and again, so the phases are a **natural periodic event**." },
      { t: "act", title: "Activity: Watch the Moon for a month (with an adult)",
        steps: ["Start at **sunrise on the day after a full Moon** and look for the Moon in the **West**.", "Every day write the date and the time (sunrise or sunset) and **shade a circle** to show the bright part.", "From the second day, note whether the bright part has **grown or shrunk**, and whether the Moon is **closer to or farther from the Sun** than the day before.", "After about 15 days the Moon is no longer seen at sunrise. For the next 15 days, observe it at **sunset**."],
        see: ["The bright part **shrinks** for about two weeks and the Moon comes **closer to the Sun**. After the new Moon it **grows** again and moves **away from the Sun**.", "The Moon is not at the same place in the sky as the day before."],
        why: ["The Moon shows a **regular cycle of phases of about a month**, and its position in the sky shifts every day."] },
      { t: "qa", items: [
        ["Name the five main phases of the Moon.", "**New Moon, crescent, half Moon, gibbous and full Moon.**"],
        ["What is the difference between waxing and waning?", "In the **waxing** period the bright part **grows** (new Moon to full Moon). In the **waning** period it **shrinks** (full Moon to new Moon)."],
        ["How long is the cycle of phases?", "About **29.5 days**."],
      ] },
    ],
  },
  {
    id: "kt3", category: "The Moon", title: "Why the Moon Shows Phases", heading: "The Moon Goes Round the Earth",
    sub: "A lit half, a moving Moon and a viewer on the Earth.",
    blocks: [
      { t: "p", s: "Meera's question was: if the Moon is a sphere that shines by sunlight, why is the **whole Moon not visible every night**? Watch the animation and see where the Moon is, how sunlight falls on it, and what a person on the Earth sees." },
      { t: "anim", id: "moon-phases" },
      { t: "h", s: "The cause, step by step" },
      { t: "ol", items: [
        "The Sun always lights up the **half of the Moon that faces it** (the illuminated half). The other half stays **dark**.",
        "The Moon **revolves (goes round) the Earth** once in about a month.",
        "Only **one half of the Moon faces the Earth** at any time, and we can see only its **lit part**.",
        "As the Moon moves, the **share of its lit half that faces the Earth changes**, so its shape seems to change.",
      ] },
      { t: "key", title: "Cause of the phases", s: "The phases come from the **change in the part of the Moon's lit half that faces the Earth**, as the Moon goes round the Earth." },
      { t: "p", s: "On the **full Moon day** the Moon is on the side of the Earth **away from the Sun**, so its whole lit half faces us. On the **new Moon day** the Moon is **between the Earth and the Sun**, so its dark half faces us. So the new Moon appears **closest to the Sun** in the sky and the full Moon **farthest**." },
      { t: "p", s: "The Earth spins once a day but the Moon takes a month to go round, so people all over the Earth see **nearly the same phase** on a given day." },
      { t: "h", s: "The Moon in eight positions" },
      { t: "table", head: ["Position", "Day", "Part of the lit half seen", "Phase"], rows: [
        ["A", "1", "All of it", "Full Moon"],
        ["B", "4", "More than half", "Gibbous (waning)"],
        ["C", "8", "Half", "Half Moon (waning)"],
        ["D", "12", "Less than half", "Crescent (waning)"],
        ["E", "15", "None, the dark half faces the Earth", "New Moon"],
        ["F", "18", "Less than half", "Crescent (waxing)"],
        ["G", "22", "Half", "Half Moon (waxing)"],
        ["H", "26", "More than half", "Gibbous (waxing)"],
      ] },
      { t: "qa", items: [
        ["Why does the Moon show phases?", "The Sun lights half of the Moon. As the Moon goes round the Earth, **different amounts of that lit half face us**, so the lit part we see changes."],
        ["On which day does the dark half of the Moon face the Earth?", "On the **new Moon day**, when the Moon is between the Earth and the Sun."],
        ["Why does the full Moon appear farthest from the Sun in the sky?", "Because the Moon is then on the **opposite side of the Earth** from the Sun."],
      ] },
    ],
  },
  {
    id: "kt4", category: "The Moon", title: "A Model with a Ball and a Lamp", heading: "Make the Phases Yourself",
    sub: "A torch, a ball on a stick and your own head.",
    blocks: [
      { t: "act", title: "Activity: Ball-and-lamp model of the phases (with an adult)",
        steps: ["Push a **stick** into a small soft **ball**. The ball is the **Moon**.", "At night, in a dark open place, stand about **3 m** from a torch or an electric lamp. The lamp is the **Sun** and **your head is the Earth**.", "Hold the ball at **arm's length**, a little above your head, **towards the lamp** (position E). Look at the lit part of the ball facing you.", "Turn around slowly **anticlockwise**, with your arm outstretched, and keep looking at the ball. Stop at each position and look at the **shape of the lit part**."],
        see: ["With the ball **towards the lamp** (position E) only its **dark side** faces you: like the **new Moon**.", "With the ball **held away from the lamp** (position A) the whole lit side faces you: like the **full Moon**.", "At the other positions the line between the lit and the dark parts looks **curved**, just like the phases of the Moon."],
        why: ["The ball has a lit half and a dark half, as the Moon has. **Where the ball is, compared with the lamp**, decides how much of its lit half faces you."] },
      { t: "note", title: "Discover, design and debate", s: "The Moon's **crescent always faces the Sun**. On a day when you see a crescent, point a finger at the Sun and slowly move it across the sky to the Moon, along the shortest path. Your finger always crosses the **lit part of the Moon first**. This shows that we see **sunlight reflected off the Moon**. The line joining the **tips of the crescent** is a **diameter** of the Moon." },
      { t: "h", s: "A common mistake" },
      { t: "p", s: "Many people think that the phases are caused by the **shadow of the Earth** falling on the Moon. This is **not true**. The Earth's shadow falling on the Moon causes a **lunar eclipse**, which is rare and happens only on a full Moon day. The phases happen **every month, without any shadow**, because we see different parts of the Moon's lit half." },
      { t: "qa", items: [
        ["In the ball-and-lamp model, what do the lamp, the ball and your head stand for?", "The lamp is the **Sun**, the ball is the **Moon** and your head is the **Earth**."],
        ["Which position of the ball is like the new Moon?", "The ball held **towards the lamp**, so that only its dark side faces you."],
        ["Are the phases of the Moon caused by the Earth's shadow?", "**No.** The Earth's shadow on the Moon causes a **lunar eclipse**. Phases are caused by the Moon's changing position."],
      ] },
    ],
  },
  {
    id: "kt5", category: "The Moon", title: "Phases and Eclipses", heading: "Why There Is No Eclipse Every Month",
    sub: "The tilted orbit of the Moon.",
    blocks: [
      { t: "ul", items: [
        "A **lunar eclipse** happens when the Earth's shadow falls on the Moon. It can happen only on a **full Moon day**.",
        "A **solar eclipse** happens when the Moon comes between the Sun and the Earth and its shadow falls on the Earth. It can happen only on a **new Moon day**.",
      ] },
      { t: "p", s: "But there is a full Moon and a new Moon **every month**, and there is **not** an eclipse every month. Why? The animation shows the answer." },
      { t: "anim", id: "eclipse-tilt" },
      { t: "key", title: "Why eclipses are rare", s: "The Moon's orbit is **slightly tilted (about 5°)** to the Earth's orbit around the Sun. So in most months the Moon passes a little **above or below** the line joining the Sun and the Earth, and no eclipse happens." },
      { t: "note", title: "In the animation", s: "The tilt is drawn **bigger than the real 5°** so that you can see it. The real Moon is also much smaller and much farther away than drawn." },
      { t: "qa", items: [
        ["On which day can a lunar eclipse happen? And a solar eclipse?", "A **lunar** eclipse only on a **full Moon day**. A **solar** eclipse only on a **new Moon day**."],
        ["Why do eclipses not happen every month?", "The Moon's orbit is **tilted by about 5°**, so in most months the Moon passes **above or below** the Sun to Earth line."],
      ] },
    ],
  },
  {
    id: "kt6", category: "The Moon", title: "Finding the Moon in the Sky", heading: "Where and When to Look",
    sub: "Full Moon at sunset, half Moon overhead, and the Moon that rises later every day.",
    blocks: [
      { t: "p", s: "The Moon's place in the sky at sunrise or sunset **changes from day to day**, along with its phase. Knowing the phase tells you **where and when to look**." },
      { t: "dia", id: "kt_where" },
      { t: "table", head: ["Phase", "Where to find it"], rows: [
        ["Full Moon", "Nearly **opposite the Sun**: rises in the **East at sunset**, and is about to set in the **West at sunrise**"],
        ["Waning half Moon", "**Overhead at sunrise**"],
        ["Waning crescent", "**Close to the Sun** at sunrise"],
        ["Waxing half Moon", "**Overhead at sunset**"],
      ] },
      { t: "ul", items: [
        "A **waxing Moon** is easiest to spot at **sunset**. A **waning Moon** is easiest to spot at **sunrise**.",
        "The bright side of a crescent always **faces the Sun**.",
      ] },
      { t: "h", s: "The Moon rises about 50 minutes later every day" },
      { t: "p", s: "The Moon does not rise and set with the Sun. It rises about **50 minutes later each day**. You can check moonrise times in a newspaper or on the website of the **Positional Astronomy Centre** (India Meteorological Department). The belief that the Moon rises when the Sun sets is true only **around the full Moon**." },
      { t: "anim", id: "moonrise-delay" },
      { t: "ol", items: [
        "The Earth turns once on its axis in **24 hours**.",
        "In these 24 hours the Moon moves ahead in its orbit by about **12°** (it covers 360° in about 29.5 days).",
        "So the Earth must turn **a little more** to face the Moon again.",
        "The Earth turns **15° every hour** (360° in 24 hours), that is **1° in 4 minutes**. For 12°: 12 × 4 minutes = **48 minutes**, which is about **50 minutes**.",
      ] },
      { t: "ex", title: "Example", q: "On Monday the Moon rises at 6:00 p.m. At about what time will it rise on Wednesday?",
        steps: ["It rises about 50 minutes later each day.", "In two days the delay is 2 × 50 = 100 minutes = 1 hour 40 minutes.", "6:00 p.m. + 1 hour 40 minutes"], ans: "About **7:40 p.m.**" },
      { t: "h", s: "Tides follow the Moon" },
      { t: "p", s: "Near the sea the water level rises and falls. This is called a **tide**. If there is a high or low tide at a certain time on one day, a similar tide comes about **50 minutes later** the next day, just like moonrise. Careful observations show that tides are **closely related to the Moon's position and phase**." },
      { t: "qa", items: [
        ["Where is the full Moon seen at sunset?", "Rising in the **East**, because it is nearly opposite the Sun."],
        ["When is the half Moon overhead at sunrise? At sunset?", "The **waning** half Moon is overhead at **sunrise**. The **waxing** half Moon is overhead at **sunset**."],
        ["Why does the Moon rise about 50 minutes later every day?", "In 24 hours the Moon moves ahead by about 12° in its orbit, so the Earth must turn about 12° more. At 1° in 4 minutes this takes about **50 minutes**."],
        ["What are tides?", "The **regular rise and fall of the sea water level**. They come about 50 minutes later each day and are closely linked to the Moon."],
      ] },
    ],
  },
];
