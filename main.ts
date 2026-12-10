// Entry for "The Funniest One-Line Excuse for Being Late".
// Writes a single original excuse line to $MAKEFUN_OUTPUT_DIR/entry.txt.

import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

// Resolve this file's own directory from its URL, never from process.cwd().
const here = dirname(fileURLToPath(import.meta.url));
void here;

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

const excuse =
  "I got into the wrong Uber and spent twenty minutes politely pretending to be a man named Greg.";

// The gate allows 1 to 120 characters on exactly one line.
if (excuse.length < 1 || excuse.length > 120 || excuse.includes("\n")) {
  throw new Error(`excuse is ${excuse.length} chars; must be 1-120 chars, one line`);
}

mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, excuse, "utf8");
chmodSync(outPath, 0o644);
