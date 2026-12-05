// Pettiest Line — a make.fun entry for "The Pettiest Line a Program Ever Delivered".
// Writes one line (at most 140 characters) about the pettiest thing a piece
// of software has ever done to a person, to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "The update changed my phone's language to one I don't speak, then asked me to confirm — in that language.";

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LINE, "utf8");

console.log(`Wrote ${[...LINE].length} characters to ${outDir}/entry.txt`);
console.log(LINE);
