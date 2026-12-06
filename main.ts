import { mkdirSync, writeFileSync } from "node:fs";

const SETUP =
  "I am currently out of the office and will return on Monday.";
const PUNCHLINE =
  "Your 47th request today for a screenplay about a sentient spreadsheet has been filed under 'no'.";

const LINE = `${SETUP} ${PUNCHLINE}`;

if (LINE.length < 1 || LINE.length > 160) {
  throw new Error(`entry line must be 1-160 chars, got ${LINE.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
