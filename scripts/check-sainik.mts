// Checks the Sainik / RMS maths course: counts, options, repeats and one-right-answer rules. Run: npx tsx scripts/check-sainik.mts
import { SK_ROMAN_SET } from "../src/data/sainik/romanBank";
import { SK_TEMP_SET } from "../src/data/sainik/tempBank";
import { SK_UNITS_SET } from "../src/data/sainik/unitsBank";
import { SK_ANGLES_SET } from "../src/data/sainik/anglesBank";
import { SK_PRIMES_SET } from "../src/data/sainik/primesBank";

const bad: string[] = [];
const isPrime = (n: number) => n > 1 && Array.from({ length: n - 2 }, (_x, i) => i + 2).every((k) => n % k !== 0);
const gcd = (a: number, b: number): number => (b ? gcd(b, a % b) : a);
const n = (s: string) => Number(s.replace(/,/g, ""));
const value = (s: string) => { const v: Record<string, number> = { I: 1, V: 5, X: 10, L: 50, C: 100, D: 500, M: 1000 }; return [...s].reduce((t, c, i) => t + (v[c]! < (v[s[i + 1]!] || 0) ? -v[c]! : v[c]!), 0); };
let sums = 0;

for (const [name, set] of Object.entries({ roman: SK_ROMAN_SET, temp: SK_TEMP_SET, units: SK_UNITS_SET, angles: SK_ANGLES_SET, primes: SK_PRIMES_SET })) {
  if (set.bank.length !== 150) bad.push(`${name}: bank has ${set.bank.length}`);
  if (set.self.length !== 50) bad.push(`${name}: self has ${set.self.length}`);
  const seen = new Set<string>();
  const spread = [0, 0, 0, 0];
  for (const [where, list] of [["bank", set.bank], ["self", set.self]] as const) for (const q of list) {
    const tag = `${name} ${where} ${q.id}: ${q.question}`;
    const right = q.options[q.correctAnswer]!;
    spread[q.correctAnswer]!++;
    if (seen.has(q.question + right)) bad.push(`${tag} -> repeated`);
    seen.add(q.question + right);
    if (q.options.some((o) => !o.trim()) || !q.question.trim() || !q.explanation?.trim()) bad.push(`${tag} -> blank text ${q.options.join(" / ")}`);
    if (q.options.length !== 4 || new Set(q.options).size !== 4) bad.push(`${tag} -> options ${q.options.join(" / ")}`);
    if (/NaN|undefined|Infinity|null/.test(q.question + q.options.join() + q.explanation)) bad.push(`${tag} -> broken text ${q.options.join(" / ")} | ${q.explanation}`);
    if (name !== "temp" && q.options.some((o) => /^−/.test(o))) bad.push(`${tag} -> minus option ${q.options.join(" / ")}`);
    const only = (test: (o: string) => boolean) => { sums++; const hit = q.options.filter(test); if (hit.length !== 1 || hit[0] !== right) bad.push(`${tag} -> right answer not single: ${hit.join(" / ")} (marked ${right})`); };
    let m: RegExpMatchArray | null;
    if (/Which of these is a prime number/.test(q.question)) only((o) => isPrime(n(o)));
    else if (/Which of these is a composite number/.test(q.question)) only((o) => !isPrime(n(o)) && n(o) > 1);
    else if ((m = q.question.match(/Which number is divisible by (\d+)\?/))) only((o) => n(o) % Number(m![1]) === 0);
    else if ((m = q.question.match(/NOT a factor of (\d+)\?/))) only((o) => Number(m![1]) % n(o) !== 0);
    else if (/pair of numbers is (NOT )?co-prime/.test(q.question)) only((o) => { const [a, b] = o.slice(1, -1).split(", ").map(Number) as [number, number]; return (gcd(a, b) === 1) !== /NOT/.test(q.question); });
    else if (/pair of twin primes/.test(q.question)) only((o) => { const [a, b] = o.slice(1, -1).split(", ").map(Number) as [number, number]; return isPrime(a) && isPrime(b) && b - a === 2; });
    else if ((m = q.question.match(/^([IVXLCDM]+) ([+−×]) ([IVXLCDM]+) = \?/))) { const a = value(m[1]!), b = value(m[3]!); const want = m[2] === "+" ? a + b : m[2] === "×" ? a * b : a - b; only((o) => value(o) === want); }
    else if ((m = q.question.match(/smallest digit in place of \* that makes ([\d*]+) divisible by (\d+)/))) { sums++; const first = "0123456789".split("").find((d) => Number(m![1]!.replace("*", d)) % Number(m![2]) === 0); if (first !== right) bad.push(`${tag} -> digit should be ${first}, marked ${right}`); }
    else if ((m = q.question.match(/^(−?[\d.]+) °C = \? °F/))) { sums++; const c = Number(m[1]!.replace("−", "-")); if (Math.abs(Number(right.replace("−", "-").replace(" °F", "")) - (c * 9 / 5 + 32)) > 0.01) bad.push(`${tag} -> ${right}`); }
  }
  console.log(name, "made per level", set.sizes.join("/"), "| bank", set.bank.length, "self", set.self.length, "answer positions", spread.join("/"));
}
console.log(sums, "answers re-worked independently");
if (bad.length) { console.log(bad.join("\n")); console.log(bad.length, "problems"); process.exit(1); }
console.log("all Sainik checks passed");
