// The data of Class VIII Maths "Tales by Dots and Lines" (NCERT Ganita Prakash Part II, Chapter 5), shared by the notes pictures, the
// question bank and the checker scripts/check-tales-bank.mts. Exact tables are typed from the textbook; values marked "read" were read
// from the printed graphs and are approximate.

export const sum = (v: number[]) => v.reduce((a, b) => a + b, 0);
export const mean = (v: number[]) => sum(v) / v.length;
export const median = (v: number[]) => { const s = [...v].sort((a, b) => a - b), m = s.length >> 1; return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2; };
/** the list of values of a frequency table [value, how many] */
export const spread = (table: [number, number][]) => table.flatMap(([v, n]) => Array.from({ length: n }, () => v));

/** the collections of dot plots on pages 103 and 104 */
export const COLLECTIONS_1 = [[6, 7, 8], [3, 6, 9], [2, 4, 9], [4, 11, 15]];
export const COLLECTIONS_2 = [[11, 13, 17, 19], [5, 6, 15, 16], [10, 10, 11, 17], [3, 5, 10, 12]];
export const EXPERIMENT = [2.5, 5, 6.5, 7, 7.5, 8, 8, 8, 8, 9, 10, 10.5, 11, 12, 12, 13, 15];
export const SHIFT = [8, 3, 10, 13, 4, 6, 7, 7, 8, 8, 5];
export const NOTES_11 = [4, 4, 6, 8, 10, 12, 13, 15, 16, 22];

export const FAMILY: [number, number][] = [[3, 3], [4, 11], [5, 9], [6, 7], [7, 3], [8, 1], [9, 1], [10, 1]];
export const RIDES: [number, number][] = [[0, 3], [1, 1], [2, 4], [3, 7], [4, 7], [5, 5], [6, 4], [7, 6], [8, 3], [10, 2]];
export const DARTS: [number, number][] = [[1, 1], [2, 0], [3, 0], [4, 1], [5, 4], [6, 9], [7, 12], [8, 15], [9, 10], [10, 10]];
export const CROSSES: [number, number][] = [[14, 2], [15, 2], [16, 3], [17, 5], [18, 4], [19, 4], [20, 3], [21, 1], [23, 1]];
export const SONGS_A = [5, 5, 5.25, 5.5, 5.75, 6, 6.5];
export const SONGS_B = [0.5, 0.75, 1.5, 1.5, 2, 3.75, 4.25, 5];
export const SONGS_C = [3.5, 3.5, 3.5, 4, 4, 4, 4.25, 4.5];

export const SUBJECTS = ["Odia", "Telugu", "English", "Maths", "Social Science", "Science"];
/** the mid-term marks of page 111; row 2 of the spreadsheet is Ratna */
export const MARKS: [string, number[]][] = [
  ["Ratna", [25, 39, 29, 36, 34, 37]], ["Nagesh", [41, 43, 48, 39, 40, 39]], ["Ashwin", [29, 31, 33, 34, 30, 28]], ["Farooq", [47, 46, 38, 42, 49, 44]],
  ["Mrinal", [33, 35, 28, 32, 30, 36]], ["Gowri", [27, 29, 34, 31, 32, 30]], ["Pankaj", [16, 19, 22, 17, 18, 20]], ["Jaya", [31, 38, 40, 50, 43, 46]],
  ["Ganesh", [39, 37, 35, 38, 36, 40]], ["Shravan", [12, 17, 21, 20, 14, 18]], ["Aishwarya", [48, 45, 46, 47, 44, 43]], ["Hari", [25, 28, 24, 21, 23, 26]],
  ["Trupti", [29, 36, 30, 33, 27, 33]], ["Veeresh", [23, 25, 28, 31, 19, 22]], ["Vidhya", [34, 36, 37, 40, 32, 34]], ["Sanskruti", [35, 42, 41, 46, 38, 40]],
  ["Shanker", [42, 45, 39, 36, 31, 39]], ["Vyshnavi", [37, 32, 29, 33, 31, 35]], ["Govind", [15, 18, 12, 20, 20, 18]], ["Shiva", [29, 24, 32, 34, 28, 30]],
  ["Tarun", [41, 44, 39, 43, 37, 42]], ["Jyothi", [29, 30, 33, 28, 34, 29]],
];
export const subjectMarks = (k: number) => MARKS.map(([, m]) => m[k]);

export const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
/** monthly maximum temperature of 2023 in °C (read) */
export const KERALA = [30.6, 31.4, 32.5, 33.1, 31.8, 30.4, 28.8, 29.2, 29.6, 30.2, 30.8, 31.1];
export const PUNJAB = [18.8, 25.8, 28.8, 34.1, 37.1, 38.2, 34.4, 35.3, 35.6, 33.1, 27.9, 23];
/** objects launched into space, 2012 to 2024 (read) */
export const YEARS = [2012, 2013, 2014, 2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024];
export const WORLD = [150, 245, 260, 250, 230, 480, 450, 600, 1270, 1800, 2480, 2910, 2860];
export const USA = [45, 100, 120, 115, 110, 310, 210, 375, 1000, 1235, 1940, 2235, 2265];
export const CHINA = [30, 30, 55, 50, 50, 60, 120, 105, 90, 140, 210, 220, 290];
export const RUSSIA = [30, 22, 45, 33, 18, 40, 22, 50, 28, 33, 77, 83, 120];
/** monthly average rainfall in mm (read) */
export const RAIN_WEST: [string, number[]][] = [["Kovalam", [25, 47, 85, 147, 217, 297, 198, 168, 171, 260, 218, 80]], ["Udupi", [0, 2, 16, 48, 168, 780, 878, 605, 310, 245, 78, 15]], ["Mumbai", [0, 0, 0, 0, 18, 433, 597, 431, 294, 66, 8, 5]]];
export const RAIN_EAST: [string, number[]][] = [["Rameswaram", [65, 36, 31, 75, 58, 14, 11, 21, 48, 218, 355, 200]], ["Chennai", [17, 8, 8, 18, 40, 73, 76, 101, 113, 215, 232, 120]], ["Puri", [13, 18, 13, 15, 50, 230, 366, 359, 288, 203, 57, 17]]];

export const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
export const VISITING = [16, 19, 10, 14, 20, 22, 35];
export const PURCHASING = [10, 8, 7, 11, 12, 16, 26];
/** average number of rainy days in each month (page 122); New Delhi is read from its line and rounded */
export const MANGALURU = [0.1, 0, 0.1, 1.8, 6.2, 24.1, 27.7, 24.5, 14, 8.8, 3.9, 0.9];
export const PORT_BLAIR = [2.4, 1.3, 0.9, 3.3, 15.5, 18.7, 17.3, 18.8, 16.8, 14.1, 11.3, 5.4];
export const RAMESWARAM = [2.6, 1.3, 1.9, 3.4, 2.5, 0.4, 1, 1, 1.9, 8.1, 10.4, 7.8];
export const NEW_DELHI = [1, 2, 2, 1, 2, 4, 10, 10, 4, 1, 0, 1];

/** live births in India, April 2017 to March 2020, in millions (read) */
export const BIRTHS = [1.43, 1.58, 1.63, 1.77, 1.96, 1.99, 1.98, 1.85, 1.77, 1.68, 1.55, 1.69, 1.46, 1.59, 1.55, 1.7, 1.9, 1.96, 1.96, 1.92, 1.77, 1.76, 1.56, 1.79, 1.5, 1.64, 1.64, 1.79, 1.99, 1.96, 1.99, 1.93, 1.87, 1.78, 1.62, 1.61];

/** the wheat and rice infographic: +100 mostly rice, −100 mostly wheat (Karnataka's value is hidden in the book) */
export const PREFERENCE: [string, number][] = [
  ["Manipur", 100], ["Nagaland", 99], ["Mizoram", 97], ["Tripura", 96], ["Meghalaya", 95], ["Arunachal Pradesh", 93], ["Andhra (undivided)", 92], ["Assam", 91],
  ["Sikkim", 86], ["Odisha", 86], ["Tamil Nadu", 85], ["Chhattisgarh", 80], ["Lakshadweep", 80], ["Puducherry", 80], ["Kerala", 79], ["West Bengal", 68],
  ["Andaman and Nicobar", 65], ["Goa", 57], ["Jharkhand", 45], ["Jammu and Kashmir", 41], ["Bihar", 3], ["Maharashtra", -15], ["Uttarakhand", -18],
  ["Himachal Pradesh", -19], ["Uttar Pradesh", -30], ["Gujarat", -37], ["Delhi", -45], ["Madhya Pradesh", -60], ["Punjab", -78], ["Haryana", -81], ["Rajasthan", -93],
];

export type Act = "sleep" | "ready" | "study" | "eat" | "travel" | "free";
/** Manoj's three activity strips: runs of half-hour boxes from midnight (48 boxes in each strip) */
export const STRIPS: [Act, number][][] = [
  [["sleep", 13], ["ready", 3], ["study", 2], ["eat", 1], ["free", 6], ["eat", 1], ["travel", 1], ["free", 6], ["travel", 1], ["sleep", 1], ["study", 2], ["eat", 1], ["free", 3], ["sleep", 7]],
  [["sleep", 14], ["ready", 2], ["eat", 1], ["travel", 1], ["study", 7], ["eat", 1], ["free", 1], ["study", 6], ["travel", 1], ["free", 3], ["eat", 1], ["study", 1], ["free", 2], ["sleep", 7]],
  [["sleep", 14], ["ready", 2], ["eat", 1], ["travel", 1], ["study", 7], ["free", 1], ["travel", 1], ["eat", 1], ["sleep", 2], ["free", 7], ["travel", 1], ["eat", 1], ["study", 1], ["free", 3], ["sleep", 5]],
];
export const boxesOf = (strip: number, a: Act) => sum(STRIPS[strip].filter((r) => r[0] === a).map((r) => r[1]));

/** night sleep in hours at different ages (read) */
export const SLEEP: [number, number][] = [[6, 9.7], [8, 9.3], [10, 9], [15, 8.55], [20, 8.3], [25, 8.14], [30, 8.05], [35, 8.02], [40, 8.02], [45, 8.05], [50, 8.1], [55, 8.18], [60, 8.28], [65, 8.4], [70, 8.52], [75, 8.65]];

/** retail price of iodised salt in January, in rupees (page 129) */
export const SALT_YEARS = [2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024, 2025];
export const SALT: [string, number[]][] = [
  ["Andaman and Nicobar", [16, 12, 12, 12, 13.88, 18.22, 18.73, 20.63, 19.73, 20.99]], ["Assam", [6, 12, 12, 12, 12, 15, 14, 12.02, 13.72, 12.35]],
  ["Gujarat", [16.5, 14.75, 14.75, 14.75, 13, 14.45, 14.28, 14.54, 14.8, 19.2]], ["Mizoram", [20, 20, 22, 22, 20, 22, 25, 27.65, 29.03, 29.8]],
  ["Uttar Pradesh", [16.15, 16.97, 16.18, 18.24, 18.96, 20.63, 21.3, 25.39, 26.9, 24.81]], ["West Bengal", [9.47, 11.65, 11.63, 11.43, 11.11, 12.79, 16.14, 18.43, 21.66, 23.99]],
];

/** share of households (per cent) using each source for lighting (read) */
export const LIGHT_YEARS = [1983, 1992, 2002, 2012, 2023];
export const RURAL_ELEC = [15, 34, 52, 72, 98], RURAL_KERO = [84, 64, 47, 27, 0];
export const URBAN_ELEC = [64, 79, 91, 96, 100], URBAN_KERO = [34, 20, 8, 3, 0];
/** hours a day on hobbies and games at different ages (read) */
export const AGES = [6, 8, 10, 12, 14, 15, 16, 18, 20, 22, 24];
export const HOB_URBAN = [2.6, 2.38, 2.1, 1.78, 1.36, 1.12, 0.92, 0.56, 0.35, 0.2, 0.16];
export const HOB_RURAL = [2.86, 2.69, 2.41, 2.07, 1.58, 1.32, 1.06, 0.62, 0.33, 0.19, 0.17];

/** sunrise and sunset times through the year in hours (read) */
export const SUN: { name: string; rise: number[]; set: number[] }[] = [
  { name: "Kibithu", rise: [5.9, 5.65, 5.2, 4.6, 4.2, 4.05, 4.25, 4.63, 4.75, 5.05, 5.4, 5.8], set: [16.45, 16.85, 17.15, 17.42, 17.72, 17.96, 18, 17.66, 17.1, 16.52, 16.13, 16.1] },
  { name: "Ghuar Moti", rise: [7.66, 7.45, 7.06, 6.58, 6.22, 6.13, 6.31, 6.52, 6.7, 6.88, 7.15, 7.51], set: [18.47, 18.8, 19.04, 19.25, 19.49, 19.7, 19.73, 19.46, 18.98, 18.47, 18.14, 18.17] },
  { name: "Srinagar", rise: [7.6, 7.24, 6.7, 5.98, 5.5, 5.32, 5.5, 5.89, 6.22, 6.58, 7.03, 7.4], set: [17.72, 18.2, 18.62, 19.01, 19.4, 19.7, 19.67, 19.25, 18.59, 17.9, 17.45, 17.36] },
  { name: "Kanyakumari", rise: [6.64, 6.61, 6.43, 6.16, 6.01, 6.04, 6.13, 6.19, 6.16, 6.1, 6.19, 6.4], set: [18.32, 18.47, 18.5, 18.44, 18.5, 18.62, 18.68, 18.56, 18.29, 18.05, 17.93, 18.02] },
];
/** moonrise and moonset times (hours) on days 1 to 31; null where there is none on that date (read) */
export const MOONRISE: (number | null)[] = [8.4, 9.1, 9.8, 10.5, 11.1, 11.7, 12.3, 12.9, 13.6, 14.4, 15.3, 16.4, 17.4, 18.5, 19.5, 20.4, 21.3, 22.1, 22.9, 23.7, null, 0.7, 1.5, 2.4, 3.4, 4.3, 5.3, 6.2, 7, 7.8, 8.5];
export const MOONSET: (number | null)[] = [19.3, 20.3, 21.3, 22.3, 23.3, null, 0.3, 1.3, 2.4, 3.5, 4.6, 5.7, 6.7, 7.5, 8.3, 8.9, 9.5, 10, 10.5, 11, 11.5, 12.1, 12.6, 13.3, 14.1, 15, 16, 17, 18.1, 19.1, 20.2];

export const GRID_1 = [[7, 14, 9], [12, 10, 8], [11, 6, 13]];
export const GRID_2 = [[6, 15, 9], [13, 10, 7], [11, 5, 14]];
