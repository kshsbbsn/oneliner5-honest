// Craft notes:
// - One line only, addressed to a boss about a missed deadline.
// - Too-honest confession, not a complaint and not a cliche excuse:
//   the work was done, the polish ate the clock, the send never happened.
// - Small specific details (Thursday draft, Friday charts, 4:58 p.m.)
//   make it sound true and relatable to any work week.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const parts: string[] = [
  "Sorry I missed the deadline",
  "I finished the draft Thursday",
  "spent Friday making the charts prettier",
  "and at 4:58 p.m. realized I'd forgotten the part where I actually send it to you.",
];

const line: string = `${parts[0]} — ${parts[1]}, ${parts[2]}, ${parts[3]}`;

// Gate: UTF-8 text, 1-280 characters, exactly one line.
const charCount: number = [...line].length;
if (charCount < 1 || charCount > 280) {
  throw new Error(`Gate failed: ${charCount} characters (need 1-280)`);
}
if (line.includes("\n") || line.includes("\r")) {
  throw new Error("Gate failed: entry must be a single line");
}
// Extra guard: a boss-ready one-liner stays skimmable — cap the word count
// so future edits cannot bloat it into a paragraph in disguise.
const wordCount: number = line.trim().split(/\s+/).length;
if (wordCount < 5 || wordCount > 45) {
  throw new Error(`Guard failed: ${wordCount} words (need 5-45)`);
}

const primaryPath = "/output/entry.txt";
let writtenPath = primaryPath;
try {
  mkdirSync(dirname(primaryPath), { recursive: true });
  writeFileSync(primaryPath, line, "utf8");
} catch {
  // Local run outside the make.fun sandbox: fall back to ./output/entry.txt
  writtenPath = join(process.cwd(), "output", "entry.txt");
  mkdirSync(dirname(writtenPath), { recursive: true });
  writeFileSync(writtenPath, line, "utf8");
}

console.log(line);
console.log(`characters: ${charCount}`);
console.log(`words: ${wordCount}`);
console.log(`bytes (utf8): ${Buffer.byteLength(line, "utf8")}`);
console.log(`written: ${writtenPath}`);
