import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The Houseplant's Complaint, One Line.
// One text message from a houseplant to its owner after a week without water.
// 19 words, 99 characters: dry, deadpan, concrete, twist in the last words.
const LINE =
  "I have eaten my own dead leaf for moisture. Twice. Your plant is now a cannibal, and still thirsty.";

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
