// Funniest "I'm Not a Robot" Proof Wins — u-hamsyh-funniest-i-m-not-a-robot-proof-wins-8f6807f8
// Writes proof of being human, not a robot to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR).
// Revised pass: the gate below runs before any write, so an over-long line fails loud here instead of shipping a bad entry.
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I have cried over burnt toast, argued with a printer, and apologized to a chair I bumped into, so yes, I am human.";

// Gate: the entry must be one sentence of at most 25 words.
const words = LINE.trim().split(/\s+/).length;
if (words < 1 || words > 25 || LINE.trim().length === 0) {
  throw new Error(`Entry line is ${words} words; gate requires at most 25.`);
}
if (LINE.includes("\n")) {
  throw new Error("Entry must be a single line.");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outFile = join(outDir, "entry.txt");
writeFileSync(outFile, LINE, "utf8");
chmodSync(outFile, 0o644);
console.log(`Wrote ${LINE.length} characters to ${outFile}`);
