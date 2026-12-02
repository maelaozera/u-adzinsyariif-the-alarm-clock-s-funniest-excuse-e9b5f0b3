// The Alarm Clock's Funniest Excuse — entry program.
//
// Writes a single-line excuse, spoken by the alarm clock itself,
// to /output/entry.txt. The line must be 1-100 characters.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const EXCUSE =
  "I rang at 7 sharp — you slept through me, the dog, and a fire drill. I'm an alarm, not a miracle.";

function main(): void {
  const outDir = process.env.OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, EXCUSE, "utf8");
}

main();
