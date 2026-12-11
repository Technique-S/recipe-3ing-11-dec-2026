// Writes this entry's one line to /output/entry.txt, then reads it back.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const LINE = "Potatoes, butter and garlic, roasted cut-side down in a hot pan until their edges lace with crisp gold — three ingredients, one pan, a bistro side.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outFile = `${outDir}/entry.txt`;

mkdirSync(outDir, { recursive: true });
writeFileSync(outFile, LINE, "utf8");

const written = readFileSync(outFile, "utf8");
if (written !== LINE) {
  console.error("read-back mismatch");
  process.exit(1);
}
console.log(`wrote ${outFile}: ${written.length} characters`);
