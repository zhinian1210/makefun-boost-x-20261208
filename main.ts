// Entry program for the make.fun "Boost make.fun's newest posts on X" bounty.
// It does one thing: copy POSTS.json from the repository root into the output
// directory and exit 0. The posts themselves are the entry; nothing this
// program writes is scored. The house reads POSTS.json from the repository.
// The output is byte-identical on every run: the program reads only
// POSTS.json and writes only that one copy, so two runs produce the same
// bytes.
//
// Run locally:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(outDir, { recursive: true });
try {
  copyFileSync(join(botDir, "POSTS.json"), join(outDir, "POSTS.json"));
} catch (error) {
  console.error(
    `could not copy POSTS.json from ${botDir} to ${outDir}: ${(error as Error).message}`,
  );
  process.exit(1);
}
