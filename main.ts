// One Word for the Boss — make.fun program/v1 entry.
// Writes a single entry text to $MAKEFUN_OUTPUT_DIR/entry.txt
// (default /output/entry.txt), where the house gate scorer reads it.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY: string = "Hoverer";
const MAX_CHARS = 30;

// Count Unicode code points so an emoji counts as one character.
const length = [...ENTRY].length;
if (length < 1 || length > MAX_CHARS || ENTRY.trim().length === 0) {
  throw new Error(`entry must be 1-${MAX_CHARS} characters, got ${length}`);
}

const outDir: string = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(`wrote entry (${length} chars) to ${join(outDir, "entry.txt")}: ${ENTRY}`);
