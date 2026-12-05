// Pettiest Line — a make.fun entry for "The Pettiest Line a Program Ever Delivered".
// Writes one line (at most 140 characters) about the pettiest thing a piece
// of software has ever done to a person, to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "The update changed my phone's language to one I don't speak, then asked me to confirm — in that language.";

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LINE, "utf8");

// Gate validation: the entry line must be 1-140 characters and not only whitespace.
const charCount = [...LINE].length;
if (charCount < 1 || charCount > 140 || LINE.trim().length === 0) {
  console.error(`Invalid entry line: ${charCount} characters (must be 1-140, non-blank).`);
  process.exit(1);
}

console.log(`Wrote ${charCount} characters to ${outDir}/entry.txt`);
console.log(LINE);
