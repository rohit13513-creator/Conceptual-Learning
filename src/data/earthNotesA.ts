import type { CTopic } from "./carbonNotesTypes";

// Class IX General Science, Earth as a System: Energy, Matter and Life (NCERT Exploration, Chapter 13).
// Topics 1 to 8: the spheres, solar radiation, albedo, latitude, the atmosphere, winds and ocean currents.
// Taken from the teacher's notes and the textbook chapter. A definition line holds only the definition.

export const EARTH_A: CTopic[] = [
  {
    id: "es1", category: "Spheres", title: "One Earth, Five Spheres", heading: "Earth as a System: Energy, Matter and Life",
    sub: "The five spheres and how a change in one affects the others.",
    blocks: [
      { t: "ul", items: ["**Earth system:** the Earth seen as one system of interacting spheres, through which energy and matter flow.", "The Sun is the main source of energy. The Earth’s hot interior and chemical reactions in air, water and rocks also drive the flow of energy and matter."] },
      { t: "dia", id: "earth_spheres" },
      { t: "table", head: ["Sphere", "What it is", "Examples"], rows: [["Geosphere", "Solid rocks, soil, landforms and the Earth’s interior", "Deccan plateau, Thar desert"], ["Hydrosphere", "Liquid water", "Oceans, rivers such as the Ganga and Brahmaputra, lakes, groundwater"], ["Cryosphere", "Water in solid form", "Himalayan glaciers, snow in Ladakh, polar ice caps"], ["Atmosphere", "The air surrounding the Earth", "The air we breathe"], ["Biosphere", "All living organisms and their habitats", "Mangroves, forests, farms, plankton, coral reefs"]] },
      { t: "h", s: "A change in one affects the others" },
      { t: "ul", items: ["Less winter snowfall → less water in the lake in summer → less grass for sheep.", "Warmer Arabian Sea water → more evaporation → an uneven southwest monsoon → floods in some regions, drought in others.", "Higher air temperature → faster melting of glaciers and polar ice → rising sea level, flooding of low lying areas and loss of habitats."] },
    ],
  },
  {
    id: "es2", category: "Solar energy", title: "Solar Radiation", heading: "Energy from the Sun",
    sub: "Electromagnetic waves, the spectrum, insolation and the solar constant.",
    blocks: [
      { t: "ul", items: ["**Solar radiation:** the energy that the Sun sends out; it is the main source of energy on the Earth.", "It travels as **electromagnetic (EM) waves** through vacuum at the speed of light, 3 × 10^{8} m s^{−1}.", "Sound is different: it is a mechanical wave and needs a medium.", "**Electromagnetic spectrum:** the whole range of EM radiation, from gamma rays (short wavelength, high frequency) to radio waves (long wavelength, low frequency)."] },
      { t: "dia", id: "earth_spectrum" },
      { t: "h", s: "Parts of solar radiation" },
      { t: "ul", items: ["About **99%** of the Sun’s energy is in the ultraviolet (UV), visible and infrared (IR) parts.", "Gamma rays and X-rays are mostly filtered by the upper atmosphere. Microwaves and radio waves carry very little energy.", "**UV** (100 nm to 400 nm) is mostly absorbed by the ozone layer. It can harm eyes and skin, but it kills germs in water purifiers.", "**Visible light** reaches the surface and powers photosynthesis.", "**Infrared** warms the surface, which sends heat back up. Greenhouse gases (CO_{2}, CH_{4} and water vapour) trap part of it and keep the Earth warm."] },
      { t: "h", s: "How much arrives" },
      { t: "ul", items: ["**Insolation:** the amount of the Sun’s radiation that reaches the Earth’s surface.", "**Solar constant:** the average solar energy received per unit time on a unit area held perpendicular to the Sun’s rays at the top of the atmosphere.", "Its value is about 1.4 kW m^{−2} (1400 J s^{−1} m^{−2}).", "Gases, clouds and dust absorb and scatter some energy, so the most that reaches the ground is about 1 kW m^{−2} under a clear sky."] },
      { t: "note", title: "Meet a scientist", s: "**Anna Mani**, India’s pioneering atmospheric scientist, mapped insolation across India. With S. Rangarajan she published **Solar Radiation Over India** (1982), the country’s first insolation atlas." },
      { t: "eq", lines: ["Energy = intensity × area × time"] },
      { t: "ex", title: "Example 1", q: "How much solar energy falls on 1 m^{2} in one hour if the insolation is 1 kW m^{−2}?", steps: ["E = 1000 J s^{−1} m^{−2} × 1 m^{2} × 3600 s"], ans: "3.6 × 10^{6} J, which equals one unit (1 kWh) of household electricity." },
    ],
  },
  {
    id: "es3", category: "Solar energy", title: "Albedo", heading: "Reflect or Absorb",
    sub: "Why some surfaces stay cool and others heat up.",
    blocks: [
      { t: "ul", items: ["**Albedo:** the fraction of solar radiation reflected by a surface.", "The word comes from Latin and means whiteness.", "High albedo surfaces stay cool. Low albedo surfaces absorb more and heat up faster."] },
      { t: "dia", id: "earth_albedo" },
      { t: "table", head: ["Surface", "Albedo"], rows: [["Snow", "0.80 to 0.90"], ["Ice", "0.50 to 0.70"], ["Crushed rock", "0.25 to 0.30"]] },
      { t: "h", s: "Effects of albedo" },
      { t: "ul", items: ["Snow and ice reflect most sunlight, so the polar regions stay very cold.", "Black soil, dark roads and ocean water absorb more and become warmer.", "Dark clothes feel hotter than white clothes in summer.", "Melting ice uncovers darker ground or water, which absorbs more heat and speeds up warming."] },
      { t: "h", s: "Heat given back" },
      { t: "ul", items: ["**Re-radiation:** the giving out again of heat that a surface has absorbed.", "Concrete houses feel hot at night because concrete re-radiates stored heat. Thick mud and wooden walls keep traditional houses cool.", "**Urban heat island effect:** cities being warmer than the rural areas around them.", "Steel, concrete, brick and asphalt absorb and re-radiate heat, while rural areas stay cool through shade and transpiration. It raises the demand for air conditioning."] },
    ],
  },
  {
    id: "es4", category: "Solar energy", title: "Latitude and Uneven Heating", heading: "Why the Poles Are Cold",
    sub: "The round Earth and the tilt of its axis.",
    blocks: [
      { t: "ul", items: ["The Earth is a sphere, so the Sun’s rays strike different latitudes at different angles.", "Near the **equator** the radiation is concentrated on a small area, so it stays warm all year.", "Near the **poles** the same radiation is spread over a larger area, so it is much colder.", "The tilt of the Earth’s axis causes seasons and changing day length.", "This uneven heating drives global winds and ocean currents."] },
      { t: "dia", id: "earth_latitude" },
    ],
  },
  {
    id: "es5", category: "Atmosphere", title: "Layers of the Atmosphere", heading: "The Blanket of Air",
    sub: "What each layer does and how the atmosphere protects life.",
    blocks: [
      { t: "ul", items: ["**Atmosphere:** the air surrounding the Earth, held by gravity.", "It is mainly nitrogen (78%) and oxygen (21%), with argon, carbon dioxide, water vapour and other gases."] },
      { t: "dia", id: "earth_layers" },
      { t: "table", head: ["Layer", "Height", "Features"], rows: [["Troposphere", "0 to 12 km", "All weather happens here. It is heated from the surface; temperature falls about 6.5 °C per km. It is highest over the equator and lowest over the poles."], ["Stratosphere", "12 to 50 km", "The ozone layer absorbs UV. Temperature rises with height, so there is little vertical mixing and weather stays below."], ["Mesosphere, thermosphere, exosphere", "Above 50 km", "Play only a minor role in the climate at the surface. Outer space begins at about 100 km."]] },
      { t: "h", s: "Two protective roles" },
      { t: "ol", items: ["It absorbs part of the incoming radiation; the ozone layer blocks harmful UV.", "It traps outgoing infrared heat through greenhouse gases. Without the atmosphere the Earth would be too cold for life."] },
      { t: "h", s: "When the balance is disturbed" },
      { t: "ul", items: ["Extra CO_{2} from human activities strengthens the greenhouse effect and causes **global warming**.", "Venus is hotter than Mercury, though farther from the Sun, because of a runaway greenhouse effect.", "**Ozone hole:** the severe thinning of the ozone layer over Antarctica.", "It was caused by chlorofluorocarbons (CFCs) from refrigerators and aerosols. The Montreal Protocol cut their use and the layer is slowly recovering."] },
      { t: "note", title: "Meet a scientist", s: "**K. R. Ramanathan** climbed to 18,000 feet in the Himalayas in 1934 to measure ozone, found lower levels than expected, and later led early monsoon forecasting." },
    ],
  },
  {
    id: "es6", category: "Winds", title: "Local Winds", heading: "Breezes of the Mountains",
    sub: "Valley breeze by day and mountain breeze by night.",
    blocks: [
      { t: "ul", items: ["**Wind:** the movement of air from a region of high pressure to a region of low pressure.", "The pressure differences come mainly from uneven heating, as in land and sea breezes."] },
      { t: "dia", id: "earth_breeze" },
      { t: "ul", items: ["**Valley breeze:** the flow of air from the valley up the mountain slopes during the day.", "Sunny slopes heat faster than the valley floor. Warm air over the slopes rises, making low pressure, and cooler valley air moves up.", "**Mountain breeze:** the flow of air from the slopes down into the valley after sunset.", "Slopes cool faster than the valley floor, and the cool, dense air flows down."] },
      { t: "p", s: "These daily changes are common in Shimla, Dehradun and other Himalayan valleys. They regulate temperature and moisture and support soil and crop health. The cool mountain breeze lowers night temperatures and reduces the loss of water from crops and soil." },
    ],
  },
  {
    id: "es7", category: "Winds", title: "Planetary Winds", heading: "Belts Around the Globe",
    sub: "Pressure belts and the turning of the Earth.",
    blocks: [
      { t: "ul", items: ["**Planetary winds:** winds that blow over long distances between the pressure belts of the Earth."] },
      { t: "dia", id: "earth_belts" },
      { t: "ol", items: ["**Equatorial low:** intense heating makes warm air rise near the equator.", "**Sub-tropical highs:** the air moves towards the poles high up, cools and sinks near 30° N and 30° S.", "Surface air flows back to the equator, completing one circulation cell.", "**Sub-polar lows:** some air moves towards the poles along the surface and rises near 60° N and 60° S, where it meets cold polar air.", "**Polar highs:** very cold, dense air sinks near the poles and flows towards the sub-polar belts."] },
      { t: "key", title: "Deflection by rotation", s: "The Earth’s rotation makes planetary winds follow curved paths: to the **right** in the Northern Hemisphere and to the **left** in the Southern Hemisphere." },
    ],
  },
  {
    id: "es8", category: "Ocean currents", title: "Ocean Currents", heading: "Rivers Inside the Sea",
    sub: "What moves ocean water and why it matters.",
    blocks: [
      { t: "ul", items: ["**Ocean currents:** continuous movements of large masses of ocean water."] },
      { t: "h", s: "Causes" },
      { t: "ul", items: ["Planetary winds drag the surface water by friction.", "Warm equatorial water moves towards the poles at the surface, while colder, denser water returns at depth.", "Less salty water stays near the surface; saltier, denser water sinks.", "The Earth’s rotation and the shape of the continents."] },
      { t: "ul", items: ["**Gyres:** large circular patterns of ocean currents.", "They turn clockwise in the Northern Hemisphere and anticlockwise in the Southern Hemisphere.", "The **Gulf Stream** and its extension, the **North Atlantic Drift**, carry warm water to north western Europe and keep many ports free of ice in winter."] },
      { t: "p", s: "Ocean currents carry heat from the equator towards the poles, reduce temperature differences across the planet and transport nutrients that support huge marine ecosystems." },
      { t: "note", title: "India’s contribution", s: "The **Indian Institute of Tropical Meteorology (IITM), Pune** runs computer models that join atmosphere, oceans, land and ice, using satellites, buoys in the Indian Ocean and stations in Antarctica, to forecast the monsoon." },
    ],
  },
];
