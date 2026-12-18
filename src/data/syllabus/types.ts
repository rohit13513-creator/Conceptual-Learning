// The public Syllabus pages. Every list is copied from an official document (see `source` on each page);
// nothing is filled in from memory.
export interface SylSection { title?: string; note?: string; text?: string; items?: string[] }
export interface SylSubject { name: string; book?: string; note?: string; hindi?: boolean; sections: SylSection[] }
export interface SylPage {
  title: string;
  subtitle?: string;
  facts?: [string, string][];
  notes?: string[];
  subjects: SylSubject[];
  source: string;
}

/** "a; b; c" to ['a', 'b', 'c'] -- keeps the long lists readable. */
export const list = (s: string): string[] => s.split(';').map((x) => x.trim()).filter(Boolean);
export const sec = (title: string, items: string, note?: string): SylSection => ({ title, items: list(items), note });
export const chapters = (items: string): SylSection[] => [{ items: list(items) }];
