// Helpers for the Class VIII Maths "A Square and a Cube" question bank (NCERT Ganita Prakash, Part I, Chapter 1).
// Every number in an answer is worked out here, not typed by hand. Powers are written ^{2}; a fraction is shown stacked (⟦a¦b⟧).
// Never use a slash, a division sign or an em dash in text a student sees.

export { mc, ar } from "./dm8Util";

export const n = (x: number): string => String(x);
export const sq = (x: number): number => x * x;
export const cu = (x: number): number => x * x * x;
export const isSq = (x: number): boolean => Number.isInteger(Math.sqrt(x));
export const isCube = (x: number): boolean => Number.isInteger(Math.round(Math.cbrt(x))) && Math.round(Math.cbrt(x)) ** 3 === x;
export const root = (x: number): number => Math.round(Math.sqrt(x));
export const croot = (x: number): number => Math.round(Math.cbrt(x));
/** prime factors with their exponents, smallest prime first */
export const pf = (x: number): [number, number][] => {
  const r: [number, number][] = [];
  for (let p = 2; p * p <= x; p++) { let e = 0; while (x % p === 0) { x /= p; e++; } if (e) r.push([p, e]); }
  if (x > 1) r.push([x, 1]);
  return r;
};
/** the prime factors written as 2^{4} × 3^{2} × 7 */
export const pfs = (x: number): string => pf(x).map(([p, e]) => (e === 1 ? `${p}` : `${p}^{${e}}`)).join(" × ");
/** the smallest number to multiply by to get a perfect square (k = 2) or a perfect cube (k = 3) */
export const mulBy = (x: number, k: 2 | 3): number => pf(x).reduce((a, [p, e]) => a * p ** ((k - (e % k)) % k), 1);
/** the smallest number to divide by to get a perfect square (k = 2) or a perfect cube (k = 3) */
export const divBy = (x: number, k: 2 | 3): number => pf(x).reduce((a, [p, e]) => a * p ** (e % k), 1);
export const nFactors = (x: number): number => pf(x).reduce((a, [, e]) => a * (e + 1), 1);
export const gcd = (a: number, b: number): number => (b === 0 ? a : gcd(b, a % b));
export const lcm = (a: number, b: number): number => (a / gcd(a, b)) * b;
export const sumOdd = (k: number): number => k * k;
