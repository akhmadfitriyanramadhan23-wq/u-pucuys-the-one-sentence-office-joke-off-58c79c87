// The One-Sentence Office Joke-Off — make.fun entry
// The program writes one office-life joke sentence to /output/entry.txt.
// Gate: 1-199 UTF-8 characters, a single sentence, no newline.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// Joke structure — three escalating beats, then a deadpan punchline:
// 1. The rule: HR bans reply-all after Dave's 47-person microwave thread.
// 2. The literal violation: Dave prints the whole thread and staples it to the fridge.
// 3. The flat consequence: he now signs every memo "per my last stapler."
// Specific and named (Dave, 47 people, microwave, fridge); ends on the quoted
// artifact, never on an explanation.
const LINE =
  "After HR banned reply-all, Dave printed the 47-person microwave thread, stapled it to the fridge, and now signs every memo \u201cper my last stapler.\u201d";

const MAX_CHARS = 199;

const chars = [...LINE].length;
if (/\n/.test(LINE)) throw new Error("entry must be a single line");
if (chars < 1 || chars > MAX_CHARS)
  throw new Error(`entry is ${chars} chars, must be 1-${MAX_CHARS}`);

// Read back what was written so a truncated write can never pass silently.
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
if (readFileSync("/output/entry.txt", "utf8") !== LINE)
  throw new Error("entry.txt does not match the line");
console.log(`wrote ${chars} chars to /output/entry.txt`);
