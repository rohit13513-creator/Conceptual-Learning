import type { CTopic } from "./carbonNotesTypes";
import { exm } from "./dmNotesA";

// Proportional Reasoning-2, topics 17 and 18: competition corner and the mind map.

export const PB_D: CTopic[] = [
  {
    id: "pb17", category: "Competition corner", title: "Competition Corner", heading: "Quick Results for Exams",
    sub: "Compound work, pipes, constant product; examples 33 to 38.",
    blocks: [
      { t: "p", s: "**Competition Corner:** exam questions on ratios and proportions use a few quick results." },
      { t: "h", s: "Useful results" },
      { t: "key", title: "Result 1: Compound work (men, days, hours)", s: "If M_{1} people working H_{1} hours a day finish W_{1} work in D_{1} days, then [M_{1} × D_{1} × H_{1}|W_{1}] = [M_{2} × D_{2} × H_{2}|W_{2}]." },
      { t: "key", title: "Result 2: Pipes filling and emptying", s: "Filling pipes add rates, emptying pipes subtract rates; time = [1|net rate]." },
      { t: "key", title: "Result 3: Product constant", s: "If xy = k, then increasing x by p% changes y by the factor [100|100 + p]." },
      { t: "dia", id: "pb_results" },
      { t: "h", s: "Competition worked examples" },
      exm(33, "10 men working 6 hours a day finish a job in 18 days. How many days will 15 men take working 8 hours a day?", ["Given: M_{1} = 10, H_{1} = 6, D_{1} = 18, M_{2} = 15, H_{2} = 8", "Idea: Result 1 (same work)", "10 × 18 × 6 = 15 × D_{2} × 8", "D_{2} = [10 × 18 × 6|15 × 8] = 9 days", "Check: 15 × 9 × 8 = 1080 ✓"], "9 days"),
      exm(34, "Pipes A and B fill a tank in 10 hours and 15 hours; pipe C empties it in 30 hours. All three open: time to fill?", ["Given: rates [1|10], [1|15], –[1|30]", "Idea: Result 2", "Net rate: [3|30] + [2|30] minus [1|30], which is [4|30] = [2|15]", "Time = [15|2] = 7.5 hours", "Check: 7.5 × [2|15] = 1 ✓"], "7.5 hours"),
      exm(35, "If the speed is increased by 25%, by what percent does the time for a fixed distance decrease?", ["Given: speed × time = constant", "Idea: Result 3", "New time = [100|125] = [4|5] of old time", "Decrease = [1|5] of the old time, that is 20%", "Check: 1.25 × 0.8 = 1 ✓"], "20%"),
      exm(36, "A, B and C share a profit in the ratio [1|2] : [1|3] : [1|4]. The profit is ₹2,600. Find each share.", ["Given: ratio of fractions", "Idea: multiply by LCM 12 to get whole numbers", "6 : 4 : 3, sum = 13; one part = [2600|13] = 200", "Shares: ₹1,200, ₹800, ₹600", "Check: 1200 + 800 + 600 = 2600 ✓"], "₹1,200, ₹800 and ₹600"),
      exm(37, "On a map, 2.5 cm represents 75 km. Two towns are 225 km apart. What is the map distance, and what is the RF?", ["Given: 2.5 cm → 75 km", "Idea: direct proportion", "Map distance = [2.5 × 225|75] = 7.5 cm", "1 cm = 30 km = 30,00,000 cm, so RF = 1 : 30,00,000", "Check: 7.5 × 30 = 225 ✓"], "7.5 cm; RF 1 : 30,00,000"),
      exm(38, "A camp has food for 120 people for 25 days. After 5 days, 30 more people join. How long will the remaining food last?", ["Given: 20 days of food left for 120 people", "Idea: inverse proportion", "120 × 20 = 150 × x", "x = [2400|150] = 16 days", "Check: 150 × 16 = 2400 ✓"], "16 days"),
    ],
  },
  { id: "pb18", category: "Mind map", title: "Mind Map of the Chapter", heading: "Proportional Reasoning-2 on One Page", sub: "Every idea of the chapter and how they connect.", blocks: [{ t: "mindmap" }] },
];
