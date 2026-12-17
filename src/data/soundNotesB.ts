import type { CTopic } from "./carbonNotesTypes";

// Class IX Physics, Sound Waves. Topics 11 onwards: reflection, ultrasonics and sonar, numericals, differences, facts,
// activities, competition corner and the mind map.

export const SOUND_B: CTopic[] = [
  {
    id: "sw11", category: "Reflection", title: "Reflection, Echo and Reverberation", heading: "Sound Bounces Back",
    sub: "Why the wall must be at least 17 m away for an echo.",
    blocks: [
      { t: "ul", items: ["**Reflection of sound:** the bouncing back of sound from an obstacle.", "**Echo:** a reflected sound heard separately after the original sound.", "**Reverberation:** the persistence of sound because of many reflections."] },
      { t: "p", s: "Sound obeys the same laws of reflection as light. Echoes are heard near mountains, cliffs or in long corridors." },
      { t: "dia", id: "sound_echo" },
      { t: "h", s: "Condition for an echo" },
      { t: "ul", items: ["The two sounds are heard separately only if the time gap is at least 0.1 s.", "In 0.1 s sound travels 340 × 0.1 = 34 m, going and returning.", "So the reflecting surface must be at least 17 m away.", "Hard, smooth surfaces give strong echoes; curtains absorb sound and rough surfaces scatter it."] },
      { t: "eq", lines: ["distance of the surface = ⟦v × t¦2⟧"] },
      { t: "ex", title: "Example 8", q: "A clap in an empty corridor gives an echo after 0.5 s. Find the distance of the wall (v = 340 m s^{−1}).", steps: ["d = ⟦340 × 0.5¦2⟧"], ans: "85 m" },
      { t: "ex", title: "Example 9", q: "Echoes must arrive at least 0.2 s after the sound. Find the least distance of the surface (v = 343 m s^{−1}).", steps: ["d = ⟦343 × 0.2¦2⟧"], ans: "34.3 m" },
      { t: "h", s: "Reverberation" },
      { t: "ul", items: ["It happens when reflections arrive less than 0.05 s apart, as in large halls.", "Auditoriums are designed for the right amount so that speech and music are clear.", "Sound absorbing panels, padded chairs, curtains and soft porous surfaces reduce it."] },
      { t: "p", s: "In the Whispering Gallery of the **Gol Gumbaz** at Bijapur, a faint whisper is heard many times across the dome." },
    ],
  },
  {
    id: "sw12", category: "Applications", title: "Ultrasonic and Infrasonic Waves", heading: "Sounds We Cannot Hear",
    sub: "Scans, sonar and echolocation.",
    blocks: [
      { t: "ul", items: ["**Echolocation:** locating objects using reflected sound waves.", "**Sonar (sound navigation and ranging):** a method that uses reflected ultrasonic waves to find the distance, direction and speed of objects under water."] },
      { t: "table", head: ["Waves", "Uses"], rows: [["Infrasonic", "Detecting earthquakes, volcanic eruptions and severe storms"], ["Ultrasonic", "Ultrasonography of internal organs, breaking kidney stones, welding, cleaning delicate parts, finding defects inside metal blocks, sonar"]] },
      { t: "p", s: "Bats send out short bursts of ultrasound and sense the echoes from obstacles and prey; dolphins, whales and some birds do the same. Sensitive sound sensors can detect the low humming of drones that are hard to see (audio surveillance)." },
      { t: "p", s: "Sound also helps to explore: space probes have recorded sounds on Mars, scientists time earthquake sounds through the sea to track ocean temperature, and the buzz of mosquitoes helps to identify those that carry disease." },
      { t: "dia", id: "sound_sonar" },
      { t: "ex", title: "Example 10", q: "A sonar signal returns after 0.90 s; the speed in sea water is 1530 m s^{−1}. How far is the object?", steps: ["Time one way = 0.45 s", "d = 1530 × 0.45"], ans: "688.5 m" },
      { t: "ex", title: "Example 11", q: "A sonar signal to the ocean floor returns after 4 s (v = 1500 m s^{−1}). Find the depth.", steps: ["d = ⟦1500 × 4¦2⟧"], ans: "3000 m" },
    ],
  },
  {
    id: "sw13", category: "Numericals", title: "Numerical Problems 1", heading: "Frequency, Time and Echo",
    sub: "Practice with solutions.",
    blocks: [
      { t: "ex", title: "Example 12", q: "20 compressions pass a point in 4 s. Find the frequency.", steps: ["ν = ⟦20¦4⟧"], ans: "5 Hz" },
      { t: "ex", title: "Example 13", q: "A wave of wavelength 3.44 m travels at 344 m s^{−1}. Find its time period.", steps: ["T = ⟦λ¦v⟧ = ⟦3.44¦344⟧"], ans: "0.01 s" },
      { t: "ex", title: "Example 14", q: "A sonar echo from a sunken ship returns after 5 s (v = 1525 m s^{−1}). How deep is it?", steps: ["d = ⟦1525 × 5¦2⟧"], ans: "3812.5 m" },
      { t: "ex", title: "Example 15", q: "A parking sensor (40 kHz) finds an obstacle 1.2 m away. Find the echo time (v = 345 m s^{−1}).", steps: ["Distance travelled = 2 × 1.2 = 2.4 m", "t = ⟦2.4¦345⟧"], ans: "about 0.007 s" },
      { t: "ex", title: "Example 16", q: "How much extra time does thunder take to cover 1720 m when the air cools from 22 °C (344 m s^{−1}) to 0 °C (331 m s^{−1})?", steps: ["At 22 °C: ⟦1720¦344⟧ = 5 s", "At 0 °C: ⟦1720¦331⟧ ≈ 5.2 s"], ans: "about 0.2 s" },
    ],
  },
  {
    id: "sw14", category: "Numericals", title: "Numerical Problems 2", heading: "Reading Waves and Graphs",
    sub: "Wavelength from pictures and graphs.",
    blocks: [
      { t: "ex", title: "Example 17", q: "8 cm of air holds two complete compression and rarefaction pairs of a wave travelling at 340 m s^{−1}. Find λ and ν.", steps: ["λ = ⟦8¦2⟧ = 4 cm = 0.04 m", "ν = ⟦340¦0.04⟧"], ans: "4 cm and 8500 Hz" },
      { t: "ex", title: "Example 18", q: "Waves A and B travel at 345 m s^{−1}. From their graphs, λ is 2.5 cm for A and 5 cm for B. Find their frequencies.", steps: ["A: ν = ⟦345¦0.025⟧ = 13800 Hz", "B: ν = ⟦345¦0.05⟧ = 6900 Hz"], ans: "13800 Hz and 6900 Hz" },
      { t: "ex", title: "Example 19", q: "Identical sources in air and in water send sound to a cliff and back over the same distance. The echo in air takes 4.5 times as long. Find the ratio of the speeds in air and in water.", steps: ["For the same distance, speed is inversely proportional to time"], ans: "1 : 4.5, which is 2 : 9" },
      { t: "ex", title: "Example 20", q: "A wave graph crosses the average line at 0, 1.5, 3.0 and 4.5 cm. Find half its wavelength.", steps: ["One wavelength has two crossings, so λ = 3.0 cm"], ans: "1.5 cm" },
    ],
  },
  {
    id: "sw15", category: "Differences", title: "Important Differences", heading: "Side by Side",
    sub: "The comparisons most often asked.",
    blocks: [
      { t: "table", head: ["Longitudinal wave", "Transverse wave"], rows: [["Particles vibrate parallel to the wave", "Particles vibrate perpendicular to the wave"], ["Compressions and rarefactions", "Crests and troughs of displacement"], ["Sound in air", "Light, a wave on a string"]] },
      { t: "table", head: ["Pitch", "Loudness"], rows: [["Perception of frequency", "Perception of amplitude"], ["High frequency sounds shrill", "Large amplitude sounds loud"], ["Whistle is high, thunder is low", "Firecracker is loud, a whisper is soft"]] },
      { t: "table", head: ["Echo", "Reverberation"], rows: [["A reflection heard separately", "Many reflections that merge"], ["Gap of at least 0.1 s", "Reflections less than 0.05 s apart"], ["Surface at least 17 m away", "Large halls and auditoriums"]] },
      { t: "table", head: ["Infrasonic waves", "Ultrasonic waves"], rows: [["Below 20 Hz", "Above 20 kHz"], ["Heard by elephants", "Heard by bats, dogs, dolphins"], ["Earthquake and storm detection", "Ultrasonography, sonar, cleaning"]] },
    ],
  },
  {
    id: "sw16", category: "Important facts", title: "Important Facts", heading: "Points That Get Asked",
    sub: "Facts drawn from the textbook questions.",
    blocks: [
      { t: "ul", items: ["The need for a medium shows that sound is a mechanical wave.", "A higher frequency gives more compressions in each second; wavelength and time period fall while the speed stays the same.", "Compressions and rarefactions move through the medium, but the particles do not move forward with the wave.", "A reflection reaching the ear only 0.05 s after the sound merges with it: that is reverberation, not an echo.", "On the same scales, the wave with fewer crests over a distance has the greater wavelength.", "The wave with the most crests in a given distance has the highest frequency.", "A film showing an explosion in space with sound is wrong, as sound cannot travel through vacuum.", "A thin rubber band vibrates faster than a thick one, so it has a higher frequency and a shorter time period."] },
    ],
  },
  {
    id: "sw17", category: "Activities", title: "Activities", heading: "Try and See",
    sub: "Two activities with what is seen and why.",
    blocks: [
      { t: "act", title: "Activity 1: vibrating rubber band", steps: ["Stretch a rubber band over an open cardboard box and pluck it.", "Watch it while it sounds and after it stops.", "Change its tension and pluck again."], see: ["Sound is heard only while the band vibrates. A tighter band gives a higher sound, and the box makes it louder."], why: ["Sound is produced by vibrating objects."] },
      { t: "act", title: "Activity 2: sound through solids and liquids", steps: ["Press an ear to a desk while a friend scratches the other end.", "Tap two spoons together inside a bucket of water and listen."], see: ["Both sounds are heard clearly."], why: ["Sound travels through solids and liquids as well as gases."] },
    ],
  },
  {
    id: "sw18", category: "Competition", title: "Competition Corner", heading: "A Step Beyond",
    sub: "Two media, two cliffs, a bat and a warm day.",
    blocks: [
      { t: "ul", items: ["The speed of sound in air rises by about 0.6 m s^{−1} for each 1 °C rise in temperature.", "When sound goes into another medium its frequency stays the same, and the wavelength changes with the speed.", "For echoes between two walls, each time gap gives the distance to one wall."] },
      { t: "ex", title: "Example 21", q: "A 500 Hz sound goes from air (340 m s^{−1}) into water (1500 m s^{−1}). Find the wavelengths.", steps: ["Air: λ = ⟦340¦500⟧ = 0.68 m", "Water: λ = ⟦1500¦500⟧ = 3 m"], ans: "0.68 m and 3 m" },
      { t: "ex", title: "Example 22", q: "A person between two cliffs hears echoes after 2 s and 3 s (v = 340 m s^{−1}). Find the distance between the cliffs.", steps: ["d_{1} = ⟦340 × 2¦2⟧ = 340 m", "d_{2} = ⟦340 × 3¦2⟧ = 510 m"], ans: "850 m" },
      { t: "ex", title: "Example 23", q: "A bat sends out 50 kHz ultrasound (v = 340 m s^{−1}). Find the wavelength.", steps: ["λ = ⟦340¦50000⟧"], ans: "0.0068 m, which is 6.8 mm" },
      { t: "ex", title: "Example 24", q: "The speed of sound is 331 m s^{−1} at 0 °C. Find it at 30 °C.", steps: ["Increase = 0.6 × 30 = 18 m s^{−1}"], ans: "about 349 m s^{−1}" },
    ],
  },
  {
    id: "sw19", category: "Revision", title: "Mind Map and Quick Check", heading: "The Chapter at a Glance",
    sub: "One picture of the whole chapter, then a few quick questions.",
    blocks: [
      { t: "mindmap" },
      { t: "qa", title: "Check yourself", items: [["Can sound travel through vacuum?", "No, it needs a medium."], ["How are speed, wavelength and frequency related?", "Speed is wavelength multiplied by frequency."], ["How far must a wall be for an echo?", "At least 17 m."], ["What is the audible range of humans?", "20 Hz to 20000 Hz."]] },
    ],
  },
];
