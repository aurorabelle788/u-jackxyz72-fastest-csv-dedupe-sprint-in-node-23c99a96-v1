// Fastest CSV Dedupe Sprint in Node — entry program.
// Writes the judged Node program (main.mjs) to /output/entry.txt.
// Design: one pass over whole lines, no CSV parsing (rows compare as
// whole lines, so quoted commas stay untouched), a Set for O(1) exact
// lookups, one join, synchronous I/O, no dependencies.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const PROGRAM = `// main.mjs - CSV dedupe in one pass over whole lines (no CSV parsing,
// so quoted commas stay untouched). Synchronous I/O, no dependencies.
import { readFileSync, writeFileSync, readdirSync, mkdirSync } from 'node:fs';

// <id> from argv, else the .in file waiting in /input.
const id = process.argv[2] ??
  readdirSync('/input').find((f) => f.endsWith('.in'))?.slice(0, -3);
const text = readFileSync(\`/input/\${id}.in\`, 'utf8');
mkdirSync('/output', { recursive: true });
if (!text) { writeFileSync(\`/output/\${id}.out\`, ''); process.exit(0); }
const lines = text.split('\\n');
if (lines.at(-1) === '') lines.pop(); // ignore one trailing empty line
const seen = new Set([lines[0]]); // header: printed once, unchanged
const out = [lines[0]];
for (let i = 1; i < lines.length; i++) {
  const row = lines[i];
  if (!seen.has(row)) { seen.add(row); out.push(row); } // first, in order
}
writeFileSync(\`/output/\${id}.out\`, out.join('\\n') + '\\n');
`;

mkdirSync("/output", { recursive: true });
writeFileSync(join("/output", "entry.txt"), PROGRAM);
