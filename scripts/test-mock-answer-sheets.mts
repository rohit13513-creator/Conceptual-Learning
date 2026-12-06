// Checks the rules for the students' mock test answer sheets (mockAnswerSheets.ts). Run: npx tsx scripts/test-mock-answer-sheets.mts
import { parseSheetPart, sheetPartName, sheetBaseName, sheetStatus, mockTestIsOver, sheetFolder, MAX_SHEET_PARTS } from "../mockAnswerSheets.ts";

let failed = 0;
const check = (name: string, ok: boolean) => { console.log((ok ? "ok   " : "FAIL ") + name); if (!ok) failed++; };

check("part names round trip", JSON.stringify(parseSheetPart(sheetPartName(2, 3))) === JSON.stringify({ n: 2, m: 3 }));
check("a part number past the total is refused", parseSheetPart("part-4-of-3.pdf") === null);
check("more parts than allowed is refused", parseSheetPart(`part-1-of-${MAX_SHEET_PARTS + 1}.pdf`) === null);
check("other names are refused", parseSheetPart("../../etc.pdf") === null && parseSheetPart("part-1-of-1.exe") === null);
check("file name carries the test, subject and student", sheetBaseName({ number: 4, title: "Maths Mock Test" }, "Rohit Sharma") === "Mock-Test-4-Maths_Rohit-Sharma");
check("a name with accents or symbols stays plain", sheetBaseName({ number: 1, title: "Biology MCQ Test" }, "Zoë O'Brien-Singh!") === "Mock-Test-1-Biology_Zoe-O-Brien-Singh");
check("a name with no Latin letters gets a stand-in", sheetBaseName({ number: 3, title: "Chemistry Mock Test" }, "रोहित") === "Mock-Test-3-Chemistry_Student");
const base = sheetBaseName({ number: 4, title: "Maths Mock Test" }, "Rohit Sharma");
check("one part is simply the named PDF", sheetPartName(1, 1, base) === "Mock-Test-4-Maths_Rohit-Sharma.pdf" && JSON.stringify(parseSheetPart(sheetPartName(1, 1, base))) === JSON.stringify({ n: 1, m: 1 }));
check("several parts keep the name and a part suffix", sheetPartName(2, 3, base) === base + "_part-2-of-3.pdf" && JSON.stringify(parseSheetPart(sheetPartName(2, 3, base))) === JSON.stringify({ n: 2, m: 3 }));
check("a named file with a path in it is refused", parseSheetPart("../Mock-Test-4-Maths_X.pdf") === null && parseSheetPart("Mock-Test-4-Maths_X.exe") === null);
check("folder is per test and per student reference", sheetFolder("x-maths-2", "abc") === "mock-answers/x-maths-2/abc");

const f = (n: number, m: number, at: string, size = 1000) => ({ name: sheetPartName(n, m), created_at: at, metadata: { size } });
check("no files: not uploaded", sheetStatus([]).uploaded === false && sheetStatus([]).partial === false);
check("one complete part is an upload", sheetStatus([f(1, 1, "2026-12-06T10:00:00Z")]).uploaded === true);
const two = sheetStatus([f(1, 2, "2026-12-06T10:00:00Z", 500), f(2, 2, "2026-12-06T10:01:00Z", 700)]);
check("two of two parts is complete, size summed, latest time", two.uploaded && two.parts === 2 && two.bytes === 1200 && two.at === "2026-12-06T10:01:00Z");
const half = sheetStatus([f(1, 2, "2026-12-06T10:00:00Z")]);
check("one of two parts is incomplete", !half.uploaded && half.partial && half.parts === 2);
check("a stray file of another size is ignored", sheetStatus([{ name: "notes.txt" }, f(1, 1, "2026-12-06T10:00:00Z")]).uploaded === true);

const t = { date: "2026-12-06", startTime: "17:00", durationMinutes: 150 };
check("not over during the test", !mockTestIsOver(t, new Date("2026-12-06T19:00:00+05:30").getTime()));
check("over after the test ends", mockTestIsOver(t, new Date("2026-12-06T19:31:00+05:30").getTime()));
check("a test without a start time is over on its day", mockTestIsOver({ date: "2026-12-06" }, new Date("2026-12-06T09:00:00+05:30").getTime()) && !mockTestIsOver({ date: "2026-12-07" }, new Date("2026-12-06T23:00:00+05:30").getTime()));

console.log(failed ? `${failed} FAILED` : "all ok");
process.exit(failed ? 1 : 0);
