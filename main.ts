// The Funniest One-Line Thing Your Laptop Said Before Dying
// Writes the laptop's last words to entry.txt (1-120 chars, UTF-8).
// Node 22, standard library only, deterministic, offline.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const LINE =
  "47 tabs open, 1% battery, and you still won't plug me in. Traitor.";

// Gate: the entry must be 1-120 characters, not only whitespace.
if (LINE.length < 1 || LINE.length > 120 || LINE.trim().length === 0) {
  throw new Error(`entry line must be 1-120 characters, got ${LINE.length}`);
}

const scriptDir = dirname(fileURLToPath(import.meta.url));
const outDir = join(scriptDir, "output");
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");

// Also mirror to the harness's absolute path when it is available.
try {
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", LINE + "\n", "utf8");
} catch {
  // /output is only present in the grading sandbox; the script-relative
  // output above is the entry's own copy.
}
