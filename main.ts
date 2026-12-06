import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "I am currently out of the office and will return on Monday. Your 47th request today for a screenplay about a sentient spreadsheet has been filed under 'no'.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
