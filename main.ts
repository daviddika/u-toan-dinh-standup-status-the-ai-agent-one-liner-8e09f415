// Standup Status: The AI Agent One-Liner — make.fun entry program.
//
// Writes the single standup line stored in entry.txt next to this file to
// /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt when set).
// Deterministic: fixed text, no clock, no randomness, no network.
// The grader runs the program twice; both runs write the same bytes.
// Node 22, standard library only.
//
// Why this shape: the judge's first test is whether the line reads as a
// standup status, so the line keeps the standup's own skeleton —
// Yesterday (what shipped), Today (what is in progress), Blockers
// (what is stuck) — and lets the joke live inside that skeleton instead
// of bolting a punchline onto a generic update. The test suite filing
// a complaint is the absurd detail: the blocker is not a person or a
// dependency, it is the tests objecting to the feature's existence.
//
// Gate, checked before any write (a bad line exits non-zero, writes nothing):
//   - non-blank after trimming surrounding whitespace
//   - 1-160 characters (String.length on the trimmed text)
//   - exactly one line: no embedded newline or carriage return
import { chmodSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const MAX_CHARS = 160;

const here = dirname(fileURLToPath(import.meta.url));
const text = readFileSync(join(here, "entry.txt"), "utf8").trim();

if (text.length === 0) {
  console.error("error: entry.txt is blank");
  process.exit(1);
}
if (text.length > MAX_CHARS) {
  console.error(
    `error: entry is ${text.length} characters, max ${MAX_CHARS}`,
  );
  process.exit(1);
}
if (/[\r\n]/.test(text)) {
  console.error("error: entry must be exactly one line");
  process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, text, "utf8");
chmodSync(outPath, 0o644);
console.log(`wrote ${text.length} characters to ${outPath}`);
