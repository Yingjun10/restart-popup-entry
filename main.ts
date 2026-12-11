// Restart Required to Update: The Honest One-Line Popup
// make.fun bounty: u-bryanphan-restart-required-to-update-the-honest-one-38780de7
// https://make.fun/bounty/u-bryanphan-restart-required-to-update-the-honest-one-38780de7
//
// Writes the single entry line (at most 199 characters) to
// $MAKEFUN_OUTPUT_DIR/entry.txt (the grader sets MAKEFUN_OUTPUT_DIR=/output).
// No network, no input files, no randomness: fully deterministic.
// Only erasable TypeScript syntax is used, so `node main.ts` runs it
// directly under Node 22 type stripping, exactly as the grader runs it
// (`node /bot/main.ts`).

import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY: string =
  "Restart required to install updates — closing your 40 unsaved tabs, the download stuck at 99%, and the report due in 10 minutes. No, you cannot snooze this one.";

const outputDir: string = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outputFile: string = join(outputDir, "entry.txt");

// Guard the bounty rule before writing anything.
if ([...ENTRY].length > 199) {
  throw new Error(`Entry line is ${[...ENTRY].length} chars, over the 199-char limit.`);
}
if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
  throw new Error("Entry line must be a single line.");
}

mkdirSync(outputDir, { recursive: true });
writeFileSync(outputFile, ENTRY, "utf8");
// The grader reads /output as another user: the file must be world-readable.
chmodSync(outputFile, 0o644);

console.log(`Wrote ${[...ENTRY].length} chars to ${outputFile}`);
