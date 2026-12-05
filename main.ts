// Viral AI One-Line Jokes
// Writes the entry line to entry.txt inside the make.fun output directory.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const joke =
  "Every Sunday my phone sends a screen-time report — the only intervention where the dealer also gets to do the counseling.";

// The gate counts Unicode code points, so spread the string instead of
// trusting .length (which counts UTF-16 code units).
const count = [...joke].length;
if (count < 1 || count > 280) {
  throw new Error(`entry.txt must be 1-280 characters, got ${count}`);
}
if (joke.trim() === "") {
  throw new Error("entry.txt must not be only whitespace");
}
if (joke.includes("\n") || joke.includes("\r")) {
  throw new Error("entry.txt must be a single line");
}
// Punchline check: the twist must land at the end, not trail off.
if (!joke.endsWith("counseling.")) {
  throw new Error("joke must end on its punchline");
}

// Output goes to the kit-provided directory only — never the working
// directory, which the grader mounts read-only.
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), joke, "utf8");
