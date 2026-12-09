// Funniest "I'm Not a Robot" Proof Wins — submit-session rewrite.
// A human proves it by crying over burnt toast, not by ticking a box.
import * as fs from "node:fs";
import * as path from "node:path";

const verdict =
  "I have cried over burnt toast, argued with a printer, and apologized to a chair I bumped into, so yes, I am human.";

// The gate: one sentence, at most 25 words, no newline.
const wordCount = verdict.trim().split(/\s+/).length;
if (wordCount < 1 || wordCount > 25 || verdict.trim().length === 0) {
  throw new Error("Entry line is " + wordCount + " words; gate requires at most 25.");
}
if (verdict.includes("\n")) {
  throw new Error("Entry must be a single line.");
}

const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
fs.mkdirSync(dir, { recursive: true });
const target = path.join(dir, "entry.txt");
fs.writeFileSync(target, verdict, "utf8");
fs.chmodSync(target, 0o644);
console.log("Human proof filed: " + verdict.length + " characters to " + target);
