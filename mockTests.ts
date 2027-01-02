// The Class X Mock Test Series shown on the home page. Shared by the server (which hands out the list and the PDFs
// after login) and the checks. To add a test: upload its PDFs with  node scripts/upload-mock-test.mjs  and add an entry
// below. Dates are the day of the test (YYYY-MM-DD). A test with no PDF files yet is shown as an upcoming test.
export type MockClass = "X" | "IX";

export interface MockTest {
  id: string;
  classLabel: MockClass;
  releaseAt?: string; // e.g. "2027-01-02T17:45:00+05:30": students cannot see or open the PDFs before this moment
  number: number; // counted separately for each class
  title: string;
  subject: string;
  date: string;
  startTime?: string; // India time on a 24-hour clock, e.g. "17:00"; with it the card stays "Upcoming" until the test is over
  durationMinutes?: number; // left out for a test whose paper is not announced yet
  maxMarks?: number; // left out for a test whose paper is not announced yet (a result needs it)
  note?: string; // one line shown on the card, e.g. the marking rule
  paperFile?: string; // file name in the private "downloads" storage folder
  keyFile?: string;
  solutionsFile?: string; // the worked solutions of the paper
  award?: { headline: string; conditions: string[] }; // a prize announced for the test, shown on its card with its conditions
}

export interface MockSeries { classLabel: MockClass; title: string; summary: string; totalTests?: number }

export const MOCK_SERIES_LIST: MockSeries[] = [
  { classLabel: "X", title: "Class X Mock Test Series", summary: "8 Maths and Science tests till the Board examinations.", totalTests: 8 },
  { classLabel: "IX", title: "Class IX Mock Test Series", summary: "Mock tests for Class IX, written offline." },
];
export const seriesFor = (classLabel: unknown): MockSeries | undefined => MOCK_SERIES_LIST.find((s) => s.classLabel === classLabel);

/** false while the PDFs of a test are still held back from students */
export const isReleased = (t: Pick<MockTest, "releaseAt">, now = Date.now()): boolean => !t.releaseAt || now >= Date.parse(t.releaseAt);

export const MOCK_TESTS: MockTest[] = [
  {
    id: "x-bio-1",
    classLabel: "X",
    number: 1,
    title: "Biology MCQ Test",
    subject: "Biology: complete syllabus",
    date: "2026-11-02",
    durationMinutes: 50,
    maxMarks: 75,
    note: "+1 for a correct answer, -0.25 for a wrong answer, 0 if not attempted. A correct answer written with the option letter or the statement missing loses 1 mark (at most 5 marks).",
    paperFile: "mock-x-bio-1-paper.pdf",
    keyFile: "mock-x-bio-1-key.pdf",
  },
  {
    id: "x-maths-1",
    classLabel: "X",
    number: 2,
    title: "Maths Mock Test",
    subject: "Mathematics (Standard)",
    date: "2026-11-22",
    durationMinutes: 150,
    maxMarks: 80,
    note: "Board pattern paper of 38 questions in five sections. Calculator is not allowed.",
    paperFile: "mock-x-maths-1-paper.pdf",
    keyFile: "mock-x-maths-1-key.pdf",
    solutionsFile: "mock-x-maths-1-solutions.pdf",
    award: {
      headline: "Cash award for the student who ranks first in this test, on these conditions:",
      conditions: [
        "The student must have the highest marks in the test.",
        "The marks must be 72 or more out of 80.",
        "The academic profile in the Profile section must be complete.",
      ],
    },
  },
  {
    id: "x-test-3",
    classLabel: "X",
    number: 3,
    title: "Chemistry Mock Test",
    subject: "Chemistry: complete syllabus (all 4 chapters)",
    date: "2026-11-29",
    durationMinutes: 60,
    maxMarks: 40,
    paperFile: "mock-x-test-3-paper.pdf",
    solutionsFile: "mock-x-test-3-solutions.pdf",
  },
  {
    id: "x-maths-2",
    classLabel: "X",
    number: 4,
    title: "Maths Mock Test",
    subject: "Mathematics (Standard)",
    date: "2026-12-06",
    startTime: "17:00",
    durationMinutes: 150,
    maxMarks: 80,
    paperFile: "mock-x-maths-2-paper.pdf",
    keyFile: "mock-x-maths-2-key.pdf",
    solutionsFile: "mock-x-maths-2-solutions.pdf",
  },
  {
    id: "x-physics-1",
    classLabel: "X",
    number: 5,
    title: "Physics Mock Test",
    subject: "Physics: complete syllabus",
    date: "2026-12-13",
    durationMinutes: 60,
    maxMarks: 40,
    paperFile: "mock-x-physics-1-paper.pdf",
    solutionsFile: "mock-x-physics-1-solutions.pdf",
  },
  {
    id: "x-maths-3",
    classLabel: "X",
    number: 6,
    title: "Maths Mock Test 3",
    subject: "Mathematics (Standard)",
    date: "2026-12-20",
    startTime: "16:00",
    durationMinutes: 150,
    maxMarks: 80,
    paperFile: "mock-x-maths-3-paper.pdf",
    keyFile: "mock-x-maths-3-key.pdf",
    solutionsFile: "mock-x-maths-3-solutions.pdf",
  },
  {
    id: "x-science-1",
    classLabel: "X",
    number: 7,
    title: "Science Mock Test",
    subject: "Science: complete syllabus",
    date: "2026-12-27",
    startTime: "16:30",
    durationMinutes: 150,
    maxMarks: 80,
    paperFile: "mock-x-science-1-paper.pdf",
    solutionsFile: "mock-x-science-1-solutions.pdf",
  },
  {
    id: "x-maths-4",
    classLabel: "X",
    number: 8,
    title: "Maths Mock Test 4",
    subject: "Mathematics (Standard): full syllabus",
    date: "2027-01-03",
    startTime: "16:15",
  },
  {
    id: "ix-maths-1",
    classLabel: "IX",
    number: 1,
    title: "Maths Mock Test",
    subject: "Mathematics",
    date: "2027-01-02",
    startTime: "15:00",
    durationMinutes: 150,
    maxMarks: 80,
    releaseAt: "2027-01-02T17:45:00+05:30",
    note: "Paper of 38 questions in five sections. Calculator is not allowed.",
    paperFile: "mock-ix-maths-1-paper.pdf",
    keyFile: "mock-ix-maths-1-key.pdf",
    award: {
      headline: "Cash award for the student who ranks first in this test, on these conditions:",
      conditions: [
        "The student must have the highest marks in the test.",
        "The marks must be 72 or more out of 80.",
        "The academic profile in the Profile section must be complete.",
        "The student must have written the test offline.",
      ],
    },
  },
];

export const findMockTest = (id: string): MockTest | undefined => MOCK_TESTS.find((t) => t.id === id);
