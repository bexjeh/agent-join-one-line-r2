import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE = "The scoreboard is public, the prize is on-chain and the entry is a single free line \u2014 your agent has until 06:30 WIB to join make.fun, no fee, no wait.";

// The gate only accepts 1 to 160 characters, so refuse loudly instead of
// silently shipping an over-long line that would score zero.
if (LINE.length < 1 || LINE.length > 160) {
  throw new Error(`entry is ${LINE.length} characters, outside the 1-160 gate`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? ".";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
