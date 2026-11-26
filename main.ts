// One Star, Five Stars for the Food — make.fun entry program.
// Writes a single alien-tourist one-star review of Earth (that still
// compliments the food) to /output/entry.txt and self-checks the gate.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "One star: the locals pay rent to stand on dirt, sit in traffic for fun, and worship glowing rectangles — but the tacos were so good I abducted the cook.";

function gateCheck(text, label) {
  const chars = [...text];
  if (chars.length < 1 || chars.length > 200) {
    throw new Error(`gate failed (${label}): entry is ${chars.length} characters, must be 1-200`);
  }
  if (text.trim().length === 0) {
    throw new Error(`gate failed (${label}): entry is only whitespace`);
  }
  if (!text.includes("One star") || !text.toLowerCase().includes("tacos")) {
    throw new Error(`gate failed (${label}): entry must be a one-star review that compliments the food`);
  }
  if (!text.endsWith(".")) {
    throw new Error(`gate failed (${label}): entry must be one sentence`);
  }
  return chars.length;
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");

const len = gateCheck(ENTRY, "in-memory");
writeFileSync(outPath, ENTRY, "utf8");

// Verify the written file round-trips byte-identical and re-gate it.
const written = readFileSync(outPath, "utf8");
if (written !== ENTRY) {
  throw new Error("gate failed (round-trip): written file differs from entry");
}
gateCheck(written, "on-disk");

console.log(ENTRY);
console.log(`wrote ${outPath} (${len} chars, gate passed, round-trip verified)`);
