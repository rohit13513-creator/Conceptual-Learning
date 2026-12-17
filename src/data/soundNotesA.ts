import type { CTopic } from "./carbonNotesTypes";

// Class IX Physics, Sound Waves: Characteristics and Applications (NCERT Exploration, Chapter 10). Topics 1 to 10:
// production, propagation, the wave picture, its characteristics and how we hear. From the teacher's notes and the textbook.

export const SOUND_A: CTopic[] = [
  {
    id: "sw0", category: "Basics", title: "Waves: A Basic Introduction", heading: "What Is a Wave?",
    sub: "Energy moves on, the material stays.",
    blocks: [
      { t: "ul", items: ["**Wave:** a disturbance that travels from one place to another and carries energy, without carrying the matter of the medium with it."] },
      { t: "p", s: "Ripples move across a pond while a floating leaf only bobs up and down. A Mexican wave runs round a stadium while each person stays at their own seat." },
      { t: "table", head: ["Kind of wave", "Needs a medium?", "Examples"], rows: [["Mechanical", "Yes", "Sound, water waves, waves on a rope, earthquake waves"], ["Electromagnetic", "No", "Light, radio waves, microwaves, X-rays"], ["Matter waves", "Linked with tiny moving particles", "Electrons, as used in the electron microscope"]] },
      { t: "p", s: "All electromagnetic waves travel at about 3 × 10^{8} m s^{−1} in vacuum. That is why light from the Sun reaches the Earth through empty space." },
    ],
  },
  {
    id: "sw1", category: "Basics", title: "Production of Sound", heading: "Vibrations Make Sound",
    sub: "What vibrates when we hear something.",
    blocks: [
      { t: "ul", items: ["**Sound:** a form of energy produced by vibrating objects.", "**Vibration:** the to and fro motion of an object.", "**Source of sound:** the object that produces the sound."] },
      { t: "p", s: "Once the vibration stops, the sound stops." },
      { t: "table", head: ["Way of producing sound", "Example"], rows: [["Plucking a stretched string or rubber band", "Sitar, guitar"], ["Striking a metal object or a membrane", "Taal, drum"], ["Blowing air into a pipe", "Bansuri (the air column vibrates)"], ["Vibrating vocal cords", "Human voice"], ["Rubbing wings or legs together", "Crickets and grasshoppers"]] },
      { t: "p", s: "Vocal cords are tightly stretched muscular flaps in the voice box (larynx). The tongue, lips, mouth and nasal cavity shape the sound into speech or music." },
      { t: "ul", items: ["**Tuning fork:** a U-shaped metal bar with a stem; its two sides are called prongs."] },
      { t: "p", s: "A prong is struck on a rubber pad to make it vibrate. Touching water with it makes ripples, which shows the vibration." },
      { t: "note", title: "A village of tunes", s: "In **Kongthong**, the Whistling Village in Meghalaya, each person has a tune name composed by the mother at birth. The tradition is called **Jingrwai Iawbei**." },
    ],
  },
  {
    id: "sw2", category: "Propagation", title: "Propagation of Sound", heading: "Sound Needs a Medium",
    sub: "Solids, liquids, gases and vacuum.",
    blocks: [
      { t: "ul", items: ["**Medium:** the material through which sound travels from the source to the listener.", "**Vacuum:** a space with no matter in it."] },
      { t: "table", head: ["State", "How we know sound travels through it"], rows: [["Solid", "A knock on a desk is heard clearly with an ear on it"], ["Liquid", "Spoons tapped under water are heard outside"], ["Gas", "Most everyday sounds reach us through air"]] },
      { t: "dia", id: "sound_belljar" },
      { t: "h", s: "Bell jar experiment" },
      { t: "ul", items: ["As air is pumped out, the sound of the ringing bell becomes fainter.", "In a near vacuum almost no sound is heard, though the bell is seen ringing.", "When air is let in again, the sound becomes loud.", "So sound needs a medium and cannot travel through vacuum."] },
      { t: "p", s: "Astronauts on a spacewalk cannot hear each other directly, because space is a near vacuum. They talk through radios in their suits." },
    ],
  },
  {
    id: "sw3", category: "Sound waves", title: "Sound Waves", heading: "Compressions and Rarefactions",
    sub: "How a disturbance travels without the particles travelling.",
    blocks: [
      { t: "ul", items: ["**Compression (C):** a region of the medium with density higher than the average density.", "**Rarefaction (R):** a region of the medium with density lower than the average density.", "**Sound wave:** a disturbance of alternate compressions and rarefactions travelling through a medium, without any flow of the particles of the medium."] },
      { t: "p", s: "A compression forms when the source pushes the particles forward and a rarefaction when it moves back. A stretched slinky shows the same thing: the close and spread out parts travel along, while a marked turn only moves to and fro." },
      { t: "dia", id: "sound_wave" },
      { t: "ul", items: ["The particles only vibrate about their mean positions; it is energy that is transferred.", "From a small source sound spreads in all directions as spherical waves."] },
    ],
  },
  {
    id: "sw4", category: "Sound waves", title: "Kinds of Waves", heading: "Longitudinal and Transverse",
    sub: "Which way the particles vibrate.",
    blocks: [
      { t: "ul", items: ["**Direction of propagation:** the direction in which a wave travels.", "**Longitudinal wave:** a wave in which the particles of the medium vibrate parallel to the direction of propagation.", "**Transverse wave:** a wave in which the particles vibrate perpendicular to the direction of propagation.", "**Mechanical wave:** a wave that needs a material medium."] },
      { t: "dia", id: "sound_kinds" },
      { t: "p", s: "Sound is a longitudinal and mechanical wave. Light is a transverse wave and can travel through vacuum." },
      { t: "p", s: "Rapid heating and expansion of gases in thunder or firecrackers makes a sudden loud pulse, and a supersonic aircraft makes a sonic boom. Earthquake (seismic) waves may be longitudinal or transverse; the longitudinal ones reach the seismograph first." },
    ],
  },
  {
    id: "sw5", category: "Sound waves", title: "Energy of Sound Waves", heading: "Sound Carries Energy",
    sub: "Jumping grains, microphones and speakers.",
    blocks: [
      { t: "ul", items: ["Grains on a sheet stretched over a bowl jump when a loud sound is made nearby, without the bowl being touched.", "A louder sound makes the grains jump higher.", "Sound energy is carried by the vibrations and collisions of the particles of the medium.", "What reaches the ear from a tuning fork is the energy of the wave, not the air near the fork."] },
      { t: "table", head: ["Device", "Energy change"], rows: [["Microphone", "Sound energy to electrical energy, using a thin membrane called a diaphragm"], ["Speaker", "Electrical energy to sound energy, using a vibrating cone or diaphragm"]] },
    ],
  },
  {
    id: "sw6", category: "Characteristics", title: "Graph of a Sound Wave", heading: "Density Against Distance",
    sub: "Crests, troughs and wavelength.",
    blocks: [
      { t: "p", s: "At any instant the density of the medium changes periodically with distance from the source. The graph puts distance on the X-axis and density on the Y-axis, with the average density as a dashed line." },
      { t: "dia", id: "sound_graph" },
      { t: "ul", items: ["**Crest:** the highest point of the graph, showing maximum density.", "**Trough:** the lowest point of the graph, showing minimum density.", "**Wavelength (λ):** the distance between two consecutive crests or two consecutive troughs. Its SI unit is the metre."] },
    ],
  },
  {
    id: "sw7", category: "Characteristics", title: "Frequency and Time Period", heading: "How Often It Vibrates",
    sub: "Frequency, time period and two examples.",
    blocks: [
      { t: "ul", items: ["**One oscillation:** the change in density at a point from maximum to minimum and back to maximum.", "**Frequency (ν):** the number of density oscillations at a fixed point in unit time. Its SI unit is hertz (Hz).", "**Time period (T):** the time taken for one complete density oscillation at a fixed point. Its SI unit is the second."] },
      { t: "eq", lines: ["ν = ⟦1¦T⟧", "1 Hz = 1 s^{−1}"] },
      { t: "p", s: "A shorter time period means a higher frequency. Everyday sounds contain many frequencies, while a tuning fork or a whistle gives nearly one. The swaras Sa, Re, Ga, Ma, Pa, Dha and Ni have increasing frequencies." },
      { t: "ex", title: "Example 1", q: "There are 10 density oscillations in 2 s at a point. Find the frequency and the time period.", steps: ["ν = ⟦10¦2⟧ = 5 Hz", "T = ⟦1¦5⟧ = 0.2 s"], ans: "5 Hz and 0.2 s" },
      { t: "ex", title: "Example 2", q: "A piston oscillates at 20 Hz. How many oscillations does it make in a minute?", steps: ["20 × 60"], ans: "1200" },
    ],
  },
  {
    id: "sw8", category: "Characteristics", title: "Amplitude and Intensity", heading: "How Strong the Wave Is",
    sub: "Why sound fades with distance.",
    blocks: [
      { t: "ul", items: ["**Amplitude:** the maximum change in density of the medium compared with the average density.", "**Intensity of sound:** the sound energy passing through unit area, perpendicular to the direction of propagation, in unit time."] },
      { t: "dia", id: "sound_compare" },
      { t: "ul", items: ["A larger amplitude carries more energy.", "As sound spreads, the same energy is shared over a larger area, so the intensity falls with distance.", "Sounds with a larger starting amplitude travel farther before fading."] },
    ],
  },
  {
    id: "sw9", category: "Speed", title: "Speed of Sound", heading: "v = λν",
    sub: "What the speed depends on.",
    blocks: [
      { t: "ul", items: ["**Speed of sound:** the distance travelled in unit time by a point on the wave, such as a crest."] },
      { t: "p", s: "A crest moves one wavelength in one time period, so:" },
      { t: "eq", lines: ["v = ⟦λ¦T⟧ = λν", "speed = wavelength × frequency"] },
      { t: "table", head: ["State", "Medium", "Speed at about 15 °C"], rows: [["Solid", "Steel", "5000 m s^{−1}"], ["Liquid", "Water", "1500 m s^{−1}"], ["Gas", "Air", "340 m s^{−1}"]] },
      { t: "ul", items: ["Sound is fastest in solids and slowest in gases.", "Its speed rises with temperature and humidity: about 331 m s^{−1} at 0 °C and 344 m s^{−1} at 22 °C in dry air.", "It does not depend on the frequency. A change of frequency changes the wavelength."] },
      { t: "ex", title: "Example 3", q: "Human hearing spans 20 Hz to 20 kHz. Find the wavelengths in air (v = 344 m s^{−1}).", steps: ["At 20 Hz: λ = ⟦344¦20⟧ = 17.2 m", "At 20000 Hz: λ = ⟦344¦20000⟧ = 0.0172 m"], ans: "17.2 m to 1.72 cm" },
      { t: "ex", title: "Example 4", q: "Thunder is heard 5 s after the lightning. How far away was the strike (v = 340 m s^{−1})?", steps: ["Light arrives almost at once", "d = 340 × 5"], ans: "1700 m, which is 1.7 km." },
      { t: "ex", title: "Example 5", q: "A wave in steel has a wavelength of 50 m and speed 5000 m s^{−1}. Find the frequency and the time period.", steps: ["ν = ⟦5000¦50⟧ = 100 Hz", "T = ⟦1¦100⟧ = 0.01 s"], ans: "100 Hz and 0.01 s" },
      { t: "ex", title: "Example 6", q: "Compare the speed of sound in water with air, and in steel with water.", steps: ["Water to air = ⟦1500¦340⟧", "Steel to water = ⟦5000¦1500⟧"], ans: "About 4.4 and 3.3 times." },
      { t: "ex", title: "Example 7", q: "Two friends stand 340 m apart along a steel fence and one knocks it. Find the time gap between the sounds through steel and through air.", steps: ["Air: ⟦340¦340⟧ = 1 s", "Steel: ⟦340¦5000⟧ = 0.068 s"], ans: "About 0.93 s, so two separate sounds are heard." },
    ],
  },
  {
    id: "sw10", category: "Hearing", title: "How We Hear Sound", heading: "Pitch, Loudness and the Ear",
    sub: "Audible range, noise, timbre and the octave.",
    blocks: [
      { t: "ul", items: ["**Pitch:** how the frequency of a sound is perceived.", "**Loudness:** how the amplitude of a sound is perceived.", "**Audible range:** the range of frequencies a person can hear, 20 Hz to 20000 Hz for humans.", "**Infrasonic waves:** sound waves of frequency below 20 Hz.", "**Ultrasonic waves:** sound waves of frequency above 20 kHz.", "**Noise:** unwanted or harmful sound."] },
      { t: "p", s: "Whistles and sirens have a high pitch; thunder has a low pitch. Intensity can be measured, but loudness also depends on the listener. The audible range varies from person to person and shrinks with age. Elephants can detect infrasound; dogs, cats, bats and dolphins can detect ultrasound." },
      { t: "p", s: "Sound level is measured in decibel (dB): rustling leaves are a few dB, conversation about 60 dB and firecrackers over 100 dB. Long exposure to loud sound harms health, sleep and hearing. Hearing is tested with audiograms, and hearing aids help." },
      { t: "h", s: "The human ear" },
      { t: "table", head: ["Part of the ear", "What it does"], rows: [["Pinna", "Collects sound and sends it into the ear canal"], ["Ear canal", "Carries the sound to the eardrum"], ["Eardrum", "A thin stretched membrane that vibrates"], ["Three tiny bones (hammer, anvil, stirrup)", "Amplify the vibrations and pass them on"], ["Cochlea", "Changes the vibrations into electrical signals"], ["Auditory nerve", "Carries the signals to the brain"]] },
      { t: "p", s: "Two ears help us to find the direction of a sound. Voices differ in frequency and in how the throat, mouth and nose shape them. In the teenage years the vocal cords of boys grow longer and thicker, so their voice deepens." },
      { t: "ul", items: ["**Tone:** a sound of a single frequency.", "**Note:** a sound combining a fundamental frequency with overtones.", "**Timbre:** the quality that makes two instruments sound different on the same note.", "**Octave:** the interval between two sounds, one having double the frequency of the other, such as 200 Hz and 400 Hz."] },
      { t: "note", title: "Sir C. V. Raman", s: "He won India’s first Nobel Prize in Science, for the Raman Effect, and also studied how the tabla and mridangam make rich sounds: the black **syaahi** patch changes the way the drum head vibrates." },
    ],
  },
];
