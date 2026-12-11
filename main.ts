// Writes this entry's one line to /output/entry.txt, then reads it back and checks the
// gate's own rules: 1-160 characters, not only white space, a single line, and the file
// on disk is byte for byte the line it was meant to write. Exits non-zero otherwise.
import { mkdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { createHash } from "node:crypto";

const LINE = "Potatoes, butter and garlic, roasted cut-side down in a hot pan until their edges lace with crisp gold — three ingredients, one pan, a bistro side.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outFile = `${outDir}/entry.txt`;

const problems: string[] = [];
if (LINE.length !== 147) problems.push(`line is ${LINE.length} characters, expected 147`);
if (LINE.length < 1 || LINE.length > 160) problems.push("line fails the gate: 1-160 characters");
if (!LINE.trim()) problems.push("line is only white space");
if (LINE.includes("\n") || LINE.includes("\r")) problems.push("line is not a single line");

mkdirSync(outDir, { recursive: true });
writeFileSync(outFile, LINE, "utf8");

const written = readFileSync(outFile, "utf8");
if (written !== LINE) problems.push(`read-back mismatch: ${JSON.stringify(written)}`);
const digest = createHash("sha256").update(written).digest("hex");
const bytes = Buffer.byteLength(LINE, "utf8");
if (bytes > 1024) problems.push(`line is ${bytes} bytes, over the 1024-byte cap`);
if (statSync(outFile).size !== bytes) problems.push(`read-back size mismatch: ${statSync(outFile).size} bytes, expected ${bytes}`);

if (problems.length > 0) {
  console.error(problems.join("; "));
  process.exit(1);
}
console.log(`wrote ${outFile}: ${written.length} characters, sha256 ${digest}`);
