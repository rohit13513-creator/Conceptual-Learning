import { assemble, fromNotes, num, r, type Raw } from "./gen";
import { SK_PRIMES_EX } from "./primesEx";

export const factors = (n: number) => Array.from({ length: n }, (_x, i) => i + 1).filter((k) => n % k === 0);
export const isPrime = (n: number) => n > 1 && factors(n).length === 2;
const gcd = (a: number, b: number): number => (b ? gcd(b, a % b) : a);
const primeParts = (n: number) => { const out: number[] = []; let left = n; for (let p = 2; left > 1; p++) while (left % p === 0) { out.push(p); left /= p; } return out; };
const SUP = ["", "", "²", "³", "⁴", "⁵", "⁶", "⁷"];
const power = (n: number) => { const p = primeParts(n); return [...new Set(p)].map((x) => `${x}${SUP[p.filter((y) => y === x).length]}`).join(" × "); };
const primesBetween = (a: number, b: number) => Array.from({ length: b - a + 1 }, (_x, i) => a + i).filter(isPrime);

const whichPrime = (sets: number[][]): Raw[] => sets.map((s) => { const p = s.find(isPrime)!; return r(`Which of these is a prime number: ${s.join(", ")}?`, p, s, `${p} has only two factors. ${s.filter((x) => x !== p).map((x) => `${x} = ${primeParts(x).join(" × ")}`).join(", ")}.`); });
const whichComposite = (sets: number[][]): Raw[] => sets.map((s) => { const c = s.find((x) => !isPrime(x))!; return r(`Which of these is a composite number: ${s.join(", ")}?`, c, s, `${c} = ${primeParts(c).join(" × ")}. The others are prime.`); });
const howMany = (ns: number[]): Raw[] => ns.map((n) => { const f = factors(n); return r(`How many factors does ${n} have?`, f.length, [f.length + 1, f.length - 1, f.length + 2, f.length - 2].filter((x) => x > 0), `The factors are ${f.join(", ")}.`); });
const notFactor = (list: [number, number][]): Raw[] => list.map(([n, x]) => r(`Which of these is NOT a factor of ${n}?`, x, factors(n).slice(1, -1).concat(1, n), `${n} is not exactly divisible by ${x}.`));
const multiple = (list: [number, number][]): Raw[] => list.map(([n, k]) => r(`The ${["", "first", "second", "third", "fourth", "fifth", "sixth", "seventh", "eighth", "ninth"][k]} multiple of ${n} is:`, n * k, [n * (k + 1), n * (k - 1), n + k, n * k + 1], `${n} × ${k} = ${n * k}.`));
const next = (ns: number[]): Raw[] => ns.map((n) => { let p = n + 1; while (!isPrime(p)) p++; return r(`The smallest prime number greater than ${n} is:`, p, [n + 1, p + 2, p + 4, p - 2, n + 3].filter((x) => x !== p), `The first number after ${n} with only two factors is ${p}.`); });
const last = (ns: number[]): Raw[] => ns.map((n) => { let p = n - 1; while (!isPrime(p)) p--; return r(`The greatest prime number less than ${n} is:`, p, [n - 1, p - 2, p + 2, p - 4].filter((x) => x !== p && x > 0), `The first number below ${n} with only two factors is ${p}.`); });
const countPrimes = (list: [number, number][]): Raw[] => list.map(([a, b]) => { const p = primesBetween(a, b); return r(`How many prime numbers are there from ${a} to ${b}?`, p.length, [p.length + 1, p.length - 1, p.length + 2, p.length + 3].filter((x) => x >= 0), `They are ${p.join(", ")}.`); });
const sumPrimes = (list: [number, number][]): Raw[] => list.map(([a, b]) => { const p = primesBetween(a, b), s = p.reduce((x, y) => x + y, 0); return r(`The sum of all prime numbers from ${a} to ${b} is:`, s, [s + 2, s - 2, s + p[0]!, s + 1, s - 5], `${p.join(" + ")} = ${s}.`); });
const twins = (list: [number, number][]): Raw[] => list.map(([a, b]) => { const say = (x: number, y: number) => `(${x}, ${y})`; return r(`Which pair is a pair of twin primes? (Look near ${a}.)`, say(a, b), [say(a + 2, b + 2), say(a - 2, b - 2), say(a, b + 2), say(a + 4, b + 4)].filter((t) => { const [x, y] = t.slice(1, -1).split(", ").map(Number) as [number, number]; return !(isPrime(x) && isPrime(y) && y - x === 2); }).concat(["(23, 25)", "(31, 33)", "(47, 49)"]), `${a} and ${b} are both prime and differ by 2.`); });
const coprime = (list: [string, [number, number][]][]): Raw[] => list.map(([kind, s]) => { const yes = kind === "yes"; const pick = s.find(([a, b]) => (gcd(a, b) === 1) === yes)!; const say = ([a, b]: [number, number]) => `(${a}, ${b})`; return r(`Which pair of numbers is ${yes ? "" : "NOT "}co-prime?`, say(pick), s.map(say), yes ? `${say(pick)} have no common factor other than 1.` : `${pick[0]} and ${pick[1]} have the common factor ${gcd(pick[0], pick[1])}.`); });
const divisible = (list: [number, number[]][]): Raw[] => list.map(([k, s]) => { const x = s.find((n) => n % k === 0)!; const rule: Record<number, string> = { 2: "its last digit is even", 3: "the sum of its digits is divisible by 3", 4: "its last two digits form a number divisible by 4", 5: "its last digit is 0 or 5", 6: "it is divisible by both 2 and 3", 8: "its last three digits form a number divisible by 8", 9: "the sum of its digits is divisible by 9", 10: "its last digit is 0", 11: "the difference of the sums of alternate digits is 0 or a multiple of 11" }; return r(`Which number is divisible by ${k}?`, num(x), s.map(num), `${num(x)}: ${rule[k]}.`); });
const digit = (list: [string, number][]): Raw[] => list.map(([pat, k]) => { const ok = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].filter((v) => Number(pat.replace("*", String(v))) % k === 0); const x = ok[0]!; return r(`The smallest digit in place of * that makes ${pat} divisible by ${k} is:`, x, [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].filter((v) => !ok.includes(v) || v > x).map((v) => (v + x + 3) % 10).filter((v) => v !== x).concat([x + 1, x + 2].map((v) => v % 10)), `${pat.replace("*", String(x))} = ${k} × ${Number(pat.replace("*", String(x))) / k}.`); });
const factorise = (ns: number[]): Raw[] => ns.map((n) => { const p = primeParts(n), say = (a: number[]) => a.join(" × "); const merged = [p[0]! * p[1]!, ...p.slice(2)]; return r(`The prime factorisation of ${n} is:`, say(p), [say(merged), say(primeParts(n + p[0]!)), say([...p.slice(0, -1), p[p.length - 1]! + 2]), say(p.slice(1)), say([...p, 2])], `Keep dividing by the smallest prime: ${n} = ${say(p)}.`); });
const factorCount = (ns: number[]): Raw[] => ns.map((n) => { const c = factors(n).length, p = primeParts(n), pw = [...new Set(p)].map((x) => p.filter((y) => y === x).length); return r(`How many factors does ${n} = ${power(n)} have?`, c, [pw.reduce((a, b) => a * b, 1), pw.reduce((a, b) => a + b, 0), c + 2, c - 2, c + 1], `Add 1 to each power and multiply: ${pw.map((e) => `(${e} + 1)`).join(" × ")} = ${c}.`); });
const hcf = (list: [number, number][]): Raw[] => list.map(([a, b]) => { const h = gcd(a, b); return r(`The HCF of ${a} and ${b} is:`, h, [h * 2, h / 2 >= 1 && Number.isInteger(h / 2) ? h / 2 : h + 1, (a * b) / h, h + 3, 1], `${a} = ${power(a)}, ${b} = ${power(b)}; the common part is ${h}.`); });
const lcm = (list: [number, number][]): Raw[] => list.map(([a, b]) => { const l = (a * b) / gcd(a, b); return r(`The LCM of ${a} and ${b} is:`, l, [l * 2, gcd(a, b), a * b === l ? l + a : a * b, l + b, l / 2], `${a} = ${power(a)}, ${b} = ${power(b)}; the LCM is ${l}.`); });
const other = (list: [number, number][]): Raw[] => list.map(([a, b]) => { const h = gcd(a, b), l = (a * b) / h; return r(`Two numbers have HCF ${h} and LCM ${l}. One number is ${a}. The other is:`, b, [b + h, b - h, l / h, b * 2], `Other = [${h} × ${l}|${a}] = ${b}.`); });
const zeros = (ns: number[]): Raw[] => ns.map((n) => { let z = 0; for (let p = 5; p <= n; p *= 5) z += Math.floor(n / p); return r(`How many zeros are at the end of 1 × 2 × 3 × … × ${n}?`, z, [z + 1, z - 1, z + 2, Math.floor(n / 10)], `Count the 5s: there are ${z}.`); });
const smallestBy = (list: number[][]): Raw[] => list.map((s) => { let l = 1; for (const x of s) l = (l * x) / gcd(l, x); return r(`The smallest number divisible by ${s.slice(0, -1).join(", ")} and ${s[s.length - 1]} is:`, l, [l * 2, s.reduce((a, b) => a * b, 1) === l ? l + s[0]! : s.reduce((a, b) => a * b, 1), l - s[0]!, l + s[1]!], `It is the LCM of these numbers: ${l}.`); });

const facts1: Raw[] = [
  r("Which number is neither prime nor composite?", 1, [2, 3, 4], "1 has only one factor."),
  r("Which is the smallest prime number?", 2, [1, 3, 5], "2 has exactly two factors: 1 and 2."),
  r("Which is the smallest composite number?", 4, [1, 2, 6], "4 has three factors: 1, 2, 4."),
  r("Which is the only even prime number?", 2, [4, 6, 8], "Every other even number has 2 as an extra factor."),
  r("A prime number has exactly how many factors?", 2, [1, 3, 4], "1 and the number itself."),
  r("Which number is a factor of every number?", 1, [0, 2, 10], "Every number is divisible by 1."),
  r("The smallest multiple of 9 is:", 9, [1, 3, 18], "The smallest multiple of a number is the number itself."),
  r("The number of multiples of a number is:", "unlimited", ["2", "10", "equal to the number of factors"], "We can keep multiplying by 1, 2, 3, …."),
];
const facts2: Raw[] = [
  r("How many prime numbers are there from 1 to 100?", 25, [24, 26, 15], "15 up to 50 and 10 after it."),
  r("The largest two-digit prime number is:", 97, [99, 91, 89], "98 and 99 are composite."),
  r("The smallest three-digit prime number is:", 101, [103, 100, 111], "101 has only two factors."),
  r("The smallest odd composite number is:", 9, [1, 15, 4], "9 = 3 × 3."),
  r("Twin primes differ by:", 2, [1, 4, 6], "For example 11 and 13."),
  r("Co-prime numbers have how many common factors?", 1, [0, 2, 3], "Only 1."),
  r("The sum of two odd prime numbers is always:", "even", ["odd", "prime", "a multiple of 3"], "Odd + odd = even."),
  r("Which of these looks prime but is composite?", 91, [89, 97, 83], "91 = 7 × 13."),
];
const facts3: Raw[] = [
  r("A number with exactly 3 factors is always:", "the square of a prime", ["a prime", "an even number", "a multiple of 3"], "Like 4, 9, 25 and 49."),
  r("A number has an odd number of factors only when it is:", "a perfect square", ["a prime", "an even number", "a multiple of 5"], "Factors otherwise come in pairs."),
  r("Which of these is a perfect number?", 28, [24, 18, 32], "1 + 2 + 4 + 7 + 14 = 28."),
  r("Every prime greater than 3 is one more or one less than a multiple of:", 6, [4, 5, 10], "Other forms are divisible by 2 or 3."),
  r("The only prime triplet of consecutive odd numbers is:", "(3, 5, 7)", ["(5, 7, 9)", "(11, 13, 15)", "(7, 9, 11)"], "In any other such set one number is a multiple of 3."),
  r("For two numbers, HCF × LCM equals:", "the product of the numbers", ["the sum of the numbers", "the difference of the numbers", "twice the LCM"], "This rule holds for two numbers."),
];

export const SK_PRIMES_SET = assemble([
  // easy
  [facts1, whichPrime([[9, 11, 15, 21], [4, 6, 7, 8], [13, 14, 16, 18], [25, 27, 29, 33], [31, 35, 39, 45], [20, 22, 23, 24], [49, 51, 53, 55], [57, 59, 63, 65], [69, 71, 75, 77], [40, 41, 42, 44], [81, 83, 85, 87], [91, 93, 95, 97], [15, 19, 21, 25]]),
    howMany([6, 8, 10, 12, 15, 16, 18, 20, 21, 25, 9, 14, 27, 28]), multiple([[7, 5], [6, 4], [9, 3], [8, 6], [12, 4], [11, 5], [15, 3], [13, 4], [14, 6], [16, 4], [17, 3], [19, 5]]),
    notFactor([[12, 5], [18, 4], [20, 6], [24, 9], [30, 4], [36, 8], [40, 12], [45, 6], [28, 8], [32, 6], [48, 9], [50, 4]]),
    divisible([[2, [135, 248, 357, 461]], [5, [552, 605, 708, 841]], [10, [505, 660, 785, 902]], [3, [124, 215, 471, 500]], [2, [901, 733, 518, 667]], [5, [1234, 4321, 2345, 3452]], [3, [100, 201, 302, 403]], [10, [1001, 2220, 3003, 4004]], [2, [11, 13, 16, 19]], [5, [52, 57, 65, 72]]])],
  // medium
  [facts2, whichComposite([[11, 13, 15, 17], [23, 29, 31, 33], [37, 41, 43, 51], [53, 57, 59, 61], [67, 71, 73, 87], [79, 83, 89, 91], [97, 101, 103, 119]]),
    next([10, 20, 30, 40, 50, 62, 74, 90, 14, 24, 44, 84]), last([20, 30, 50, 60, 80, 100, 40, 70, 90]), countPrimes([[1, 10], [10, 20], [20, 40], [40, 50], [50, 70], [80, 100], [60, 80]]),
    divisible([[3, [1234, 2345, 4521, 5002]], [9, [4563, 5219, 6041, 7012]], [4, [3714, 5232, 6118, 7022]], [6, [315, 418, 522, 614]], [8, [3124, 5120, 7012, 9100]], [11, [2948, 3217, 4133, 5050]]]),
    factorise([12, 18, 30, 45, 60, 72, 84, 90, 36, 96]), coprime([["yes", [[6, 9], [8, 15], [10, 12], [14, 21]]], ["yes", [[12, 18], [20, 25], [4, 9], [15, 24]]], ["no", [[14, 15], [9, 16], [21, 35], [25, 36]]], ["no", [[7, 10], [11, 13], [18, 27], [16, 25]]], ["yes", [[22, 33], [13, 39], [16, 27], [24, 30]]]]),
    twins([[11, 13], [17, 19], [29, 31], [41, 43], [59, 61], [71, 73]])],
  // hard
  [facts3, factorCount([36, 72, 100, 120, 144, 180, 200, 360]), hcf([[24, 36], [45, 60], [56, 84], [90, 126], [72, 120], [105, 175]]), lcm([[12, 18], [15, 20], [24, 36], [16, 40], [25, 30], [42, 56]]),
    other([[36, 30], [48, 72], [54, 24], [60, 45], [84, 36]]), digit([["4*5", 3], ["72*", 4], ["5*8", 9], ["6*4", 8], ["31*", 6], ["2*75", 3], ["91*6", 11], ["7*2", 9]]),
    sumPrimes([[1, 10], [10, 20], [20, 40], [40, 60], [80, 100]]), zeros([10, 25, 30, 50, 100]), smallestBy([[2, 3, 4], [4, 5, 6], [8, 12, 18], [3, 5, 9], [6, 10, 15]]),
    howMany([48, 64, 81, 96, 60, 210]), factorise([210, 360, 420, 504, 625, 1001]), next([113, 127, 140])],
], fromNotes(SK_PRIMES_EX, 56));
