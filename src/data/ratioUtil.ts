// Small helpers for the ratio chapters (Proportional Reasoning 1 and 2): every number in an answer is worked out here, not typed by hand.
export const gcd = (a: number, b: number): number => (b === 0 ? Math.abs(a) : gcd(b, a % b));
/** a ratio written "a : b" */
export const rt = (a: number, b: number) => `${a} : ${b}`;
/** a ratio in simplest form, "a : b" */
export const sr = (a: number, b: number) => { const g = gcd(a, b); return `${a / g} : ${b / g}`; };
/** a fraction in lowest terms, stacked in the bank ("⟦n¦d⟧"), or a whole number */
export const fr = (n: number, d: number) => { const g = gcd(n, d); const nn = n / g, dd = d / g; return dd === 1 ? String(nn) : `⟦${nn}¦${dd}⟧`; };
/** a number rounded to d places without trailing zeros */
export const rd = (x: number, d = 2) => String(Number(x.toFixed(d)));
/** a number with Indian-style grouping is not used: plain digits with commas every three places */
export const cm = (x: number) => Math.round(x).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
/** the fourth term of a : b :: c : x */
export const fourth = (a: number, b: number, c: number) => (b * c) / a;
/** a whole number with Indian grouping (the last three digits, then pairs), as in 60,00,000 */
export const ind = (x: number) => {
  const s = Math.round(x).toString();
  if (s.length <= 3) return s;
  return s.slice(0, -3).replace(/\B(?=(\d{2})+(?!\d))/g, ",") + "," + s.slice(-3);
};
