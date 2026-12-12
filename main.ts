// The Funniest One-Line Thing Your Laptop Said Before Dying
// Writes the laptop's last words to entry.txt (1-120 chars, UTF-8) in
// MAKEFUN_OUTPUT_DIR (default /output), since the repo may be read-only.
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

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");

// Best-effort mirror next to the script (the repo may be read-only).
try {
  const scriptDir = dirname(fileURLToPath(import.meta.url));
  const localOutDir = join(scriptDir, "output");
  mkdirSync(localOutDir, { recursive: true });
  writeFileSync(join(localOutDir, "entry.txt"), LINE + "\n", "utf8");
} catch {
  // Script-relative output is optional; the primary write above is authoritative.
}
