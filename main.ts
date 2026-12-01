// The Friday Afternoon Alibi — entry for
// make.fun bounty u-ronigrv-the-friday-afternoon-alibi-aa9a426d
// Deterministic, standard library only, no network, no paid API.
// Writes the single alibi line to /output/entry.txt (the gate path in
// RULES.txt) and to output/entry.txt for local runs.
import { mkdirSync, writeFileSync } from "node:fs";

// Sharpened from "left at 4 p.m. for the weekend": "clocked out" lands the
// joke harder — a server behaving like a tired office worker — and the
// colon in "Fix scheduled: Monday" tightens the Friday-to-Monday shrug.
const LINE =
  "According to the logs, the server clocked out at 4 p.m. and took the database with it. Fix scheduled: Monday, 9 a.m. sharp.";

// Self-checks: exactly one line, 1 to 160 characters.
if (LINE.includes("\n") || LINE.includes("\r")) throw new Error("line must be a single line");
if (LINE.length === 0 || LINE.length > 160) throw new Error(`line must be 1-160 characters, got ${LINE.length}`);
if (LINE !== LINE.trim()) throw new Error("line must not have leading/trailing whitespace");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE + "\n", "utf8");
mkdirSync("output", { recursive: true });
writeFileSync("output/entry.txt", LINE + "\n", "utf8");
console.log(LINE);
console.log(`characters: ${LINE.length}`);
