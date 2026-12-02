// The Dinner Table Argument Line — entry program.
//
// Writes one single-sentence, unpopular food opinion to /output/entry.txt.
// The line is fixed, so every run produces byte-identical output.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const LINE =
  "Cilantro tastes like soap because your genes are unfinished, and the rest of us are seasoning while you are suffering.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const OUTPUT_PATH = outDir.endsWith("/") ? outDir + "entry.txt" : outDir + "/entry.txt";
const MAX_CHARS = 180; // the gate accepts 1..180 characters
const MAX_WORDS = 25; // the judge brief caps the opinion at about 25 words

function main(): void {
  const line = LINE.trim();
  const words = line.split(/\s+/).length;
  if (line.length < 1 || line.length > MAX_CHARS) {
    throw new Error(`line must fit the gate, got ${line.length} chars`);
  }
  if (words > MAX_WORDS) {
    throw new Error(`line must stay within the brief, got ${words} words`);
  }
  if (line.includes("\n")) {
    throw new Error("line must be a single line");
  }
  const sentenceEnders = (line.match(/[.!?]/g) ?? []).length;
  if (sentenceEnders !== 1 || !line.endsWith(".")) {
    throw new Error("line must be exactly one sentence");
  }
  mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
  writeFileSync(OUTPUT_PATH, line + "\n", "utf8");
}

main();
