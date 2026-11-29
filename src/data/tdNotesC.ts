import type { CTopic } from "./carbonNotesTypes";
import { ex, more } from "./tdNotesA";

// Topics 18 to 25: line graphs, infographics, activity strips and the sleep graph.

export const TD_C: CTopic[] = [
  {
    id: "t18", category: "Line graphs", title: "Line Graphs: Read in Two Steps", heading: "Showing Change Over Time",
    sub: "Temperature in Kerala and Punjab.",
    blocks: [
      { t: "ul", items: [
        "**Line graph:** a graph in which data points are marked and joined by straight line segments.",
        "Line graphs are mainly used to show **change over time**.",
        "A **steeper** segment shows a faster increase or decrease.",
        "Different marker shapes (circles, squares, triangles) tell the lines apart, even in black and white print.",
        "A line graph is often better than a column graph when there are many time points or many groups.",
      ] },
      { t: "dia", id: "td_line_parts" },
      { t: "dia", id: "td_two_steps" },
      { t: "dia", id: "td_temp_col" },
      { t: "dia", id: "td_temp_line" },
      { t: "ul", items: [
        "The monthly maximum temperature of a state is the highest value recorded by its weather stations in that month.",
        "**Punjab:** rises from about 19°C in January to about 38°C in June, dips to just under 35°C in July, stays nearly flat till September, then falls to about 23°C in December.",
        "**Kerala:** stays nearly flat all year, from about 29°C (July, lowest) to about 33°C (April, highest).",
        "So Punjab's temperature **varies much more** than Kerala's.",
      ] },
      more("In which months is Punjab hotter than Kerala?", ["Compare the two lines month by month", "The red line is above the blue line from April to October"], "April to October"),
    ],
  },
  {
    id: "t19", category: "Line graphs", title: "Space Jam", heading: "Objects Launched into Space",
    sub: "Examples 23 and 24.",
    blocks: [
      { t: "dia", id: "td_space" },
      { t: "ul", items: [
        "Such data can be compiled from the official records that countries register for every object they launch.",
        "Worldwide launches were about **2900 in 2023** and about **2800 in 2024**.",
        "The three countries shown do not add up to the world total, so other countries are not shown.",
      ] },
      ex(23, "Which statements are valid? (a) The worldwide count increased every year from 2012 to 2024. (b) The USA launched about [3|4] of the worldwide count in 2022 to 2024. (c) Nepal did not launch any object in 2012 to 2024. (d) China and Russia together launched about 400 in 2024.",
        ["(a) Not valid: the count fell in some years, for example from 2023 to 2024", "(b) Valid: in 2023, about 2250 of about 2900 is close to three quarters", "(c) Not valid: the graph shows only three countries, so nothing can be said about Nepal", "(d) Valid: China about 290 and Russia about 120, roughly 400"], "(b) and (d) are valid"),
      ex(24, "Find two consecutive years in which the worldwide count increased 2 times or more.",
        ["2019: about 600 launches", "2020: about 1270 launches", "1270 ÷ 600 ≈ 2.12", "2016 to 2017 (about 230 to 480) also more than doubled"], "2019 to 2020"),
    ],
  },
  {
    id: "t20", category: "Line graphs", title: "Catch the Pattern in Rain", heading: "West Coast and East Coast",
    sub: "Rainfall in six cities.",
    blocks: [
      { t: "p", s: "**Monthly average rainfall** is found by averaging the rainfall of each month over many years." },
      { t: "dia", id: "td_rain_west" },
      { t: "dia", id: "td_rain_east" },
      { t: "ul", items: [
        "Kovalam, Udupi and Mumbai are on the **west** coast. Rameswaram, Chennai and Puri are on the **east** coast.",
        "West coast cities get much more rain, with peaks in **June to August** (south-west monsoon).",
        "Rameswaram gets most of its rain in **October to December** (north-east monsoon).",
        "Chennai gets rain from June, peaking in **November**.",
        "Puri, though on the east coast, peaks in **July to September**.",
        "**January to March** is dry for all six cities.",
      ] },
      more("Which city gets the most rain in July, and about how much?", ["Read the July points on both graphs", "Udupi's point is the highest"], "Udupi, about 880 mm"),
    ],
  },
  {
    id: "t21", category: "Line graphs", title: "A Shop and Rainy Days", heading: "Drawing Line Graphs",
    sub: "Examples 25 and 26.",
    blocks: [
      { t: "table", head: ["", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"], rows: [["Visiting", "16", "19", "10", "14", "20", "22", "35"], ["Purchasing", "10", "8", "7", "11", "12", "16", "26"]] },
      ex(25, "Draw a line graph of the shop data above. What does it show?",
        ["Mark the days on the horizontal axis and customers (0 to 40) on the vertical axis", "Plot both rows and join each set of points", "Both lines are lowest on Wednesday and highest on Sunday", "Purchases follow visits, and the weekend is the busiest"], "Lowest on Wednesday, highest on Sunday"),
      { t: "dia", id: "td_shop" },
      { t: "table", head: ["City", "Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"], rows: [
        ["Mangaluru", "0.1", "0", "0.1", "1.8", "6.2", "24.1", "27.7", "24.5", "14", "8.8", "3.9", "0.9"],
        ["Port Blair", "2.4", "1.3", "0.9", "3.3", "15.5", "18.7", "17.3", "18.8", "16.8", "14.1", "11.3", "5.4"],
        ["Rameswaram", "2.6", "1.3", "1.9", "3.4", "2.5", "0.4", "1", "1", "1.9", "8.1", "10.4", "7.8"],
      ] },
      { t: "p", s: "The table gives the average number of **days of rain** in each month. Rounded to the nearest whole number (0.5 and above rounds up), the values are plotted with New Delhi's line." },
      { t: "dia", id: "td_rain_days" },
      ex(26, "Using the rainy days data: (i) how could it be compiled? (ii) Read New Delhi's values from its line. (iii) Which city has the most and the least days of rain in a year? (iv) When is the rainy season in New Delhi and Rameswaram?",
        ["(i) Count the rainy days in each month for many years, then average them", "(ii) New Delhi (about): Jan 1, Feb 2, Mar 2, Apr 1, May 2, Jun 4, Jul 10, Aug 10, Sep 4, Oct 1, Nov 0, Dec 1", "(iii) Yearly totals: Port Blair about 126, Mangaluru about 112, Rameswaram about 42, New Delhi about 38", "(iv) New Delhi: July and August (June to September); Rameswaram: October to December"], "Most: Port Blair. Least: New Delhi"),
    ],
  },
  {
    id: "t22", category: "Line graphs", title: "Births in India", heading: "A Pattern That Repeats",
    sub: "Example 27.",
    blocks: [
      { t: "dia", id: "td_births" },
      ex(27, "From the births graph: (i) give observations (ii) find the births in July 2017 (iii) find the time period (iv) compare January of 2018, 2019 and 2020 (v) estimate the births in 2019.",
        ["(i) A yearly pattern repeats: births are highest around August to October (about 2 million) and lowest around April (about 1.5 million)", "(ii) About 1.75 to 1.8 million", "(iii) April 2017 to March 2020: 3 years, 36 months", "(iv) January 2018 was about 1.7 million; January 2019 and 2020 about 1.75 to 1.8 million, slightly more", "(v) The monthly values in 2019 are about 1.75 million on average: 12 × 1.75 = 21"], "About 21 million births in 2019"),
    ],
  },
  {
    id: "t23", category: "Infographics", title: "Wheat versus Rice", heading: "A Picture Full of Data",
    sub: "Example 28.",
    blocks: [
      { t: "ul", items: [
        "**Infographic:** a picture that presents data and insights clearly and quickly in a visually appealing way.",
        "The difference between per person rice and wheat consumption of a state is shown as a value from **−100** (mostly wheat) to **+100** (mostly rice).",
        "+100 does **not** mean no wheat at all; it means the strongest preference for rice.",
        "On the textbook map a line splits India: wheat is preferred in the north-west, rice in the south and east.",
      ] },
      { t: "dia", id: "td_preference" },
      ex(28, "From the infographic: (i) guess Karnataka's value (ii) name the top 5 rice states (iii) the top 5 wheat states (iv) states with a balanced preference.",
        ["(i) Karnataka is shaded like a rice state between Andhra (+92) and Kerala (+79): about +80 to +90", "(ii) Manipur (+100), Nagaland (+99), Mizoram (+97), Tripura (+96), Meghalaya (+95)", "(iii) Rajasthan (−93), Haryana (−81), Punjab (−78), Madhya Pradesh (−60), Delhi (−45)", "(iv) Bihar (+3), Maharashtra (−15), Uttarakhand (−18), Himachal Pradesh (−19)"], "Rice leads in the north-east, wheat in the north-west"),
    ],
  },
  {
    id: "t24", category: "Infographics", title: "What Can a Strip Say?", heading: "Manoj's Activity Strips",
    sub: "A day in 48 boxes.",
    blocks: [
      { t: "key", title: "Activity strip", s: "A strip of **48 boxes**, each for 30 minutes from midnight to midnight, coloured by activity." },
      { t: "dia", id: "td_strips" },
      { t: "table", head: ["Colour", "Activity"], rows: [["Light blue", "Sleeping"], ["Yellow", "Classes, study and homework"], ["Green", "Eating"], ["Purple", "Showering, getting dressed, yoga or exercise"], ["Grey", "Travelling"], ["Orange", "Friends, hobbies, media and family time"]] },
      { t: "ul", items: [
        "**Strip 2** is a full school day, so it is most likely **Friday**.",
        "**Strip 3** has school only till about midday, then home, so it is most likely **Saturday**.",
        "**Strip 1** has no school, so it is most likely **Sunday**.",
        "The long movie with friends is most likely the long orange block in the Sunday afternoon, between two grey (travel) boxes.",
        "The lunch break is the single green box in the middle of the school block, around 1 pm.",
      ] },
      more("How long does Manoj sleep on the day shown by Strip 2?", ["Count the light blue boxes: 14 at the start and 7 at the end", "21 boxes of half an hour = 21 ÷ 2 = 10.5"], "10.5 hours"),
    ],
  },
  {
    id: "t25", category: "Infographics", title: "Sleep Across Ages", heading: "Why Zoom a Graph?",
    sub: "A data story.",
    blocks: [
      { t: "dia", id: "td_sleep" },
      { t: "ul", items: [
        "With many points very close together, the line graph looks like a **smooth curve**. Seventy columns would look cluttered.",
        "6 year olds sleep about **9.5 hours** a day.",
        "Sleep time falls through the teenage years to about **8 hours** between ages 30 and 50.",
        "After 50 it rises again to about **8.5 hours**.",
        "The zoomed graph is easier to read because its vertical scale starts at 7 hours instead of 0.",
      ] },
      { t: "note", title: "Careful", s: "A scale that does not start at 0 makes changes look **bigger**. Always read the numbers on the axis." },
    ],
  },
];
