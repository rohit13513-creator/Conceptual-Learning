// The Sainik School / RMS (Class VI entrance) course.

export interface SkExample {
  n: number;
  q: string;
  opts?: string[];
  right?: number; // index of the correct option
  sol: string[];
  group?: string; // "Type 2: ..." for the practice examples
  method?: string;
}
