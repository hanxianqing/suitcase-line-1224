// Fourteen outfits packed, one hoodie worn, nine days by the door.
import { existsSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "You packed 14 outfits for 3 days, wore the same hoodie, then left me zipped by the door for 9 days like I was the souvenir.";

if (line.includes("\n") || line.length < 1 || line.length > 160) {
  throw new Error(`line is ${line.length} chars, gate is 1-160`);
}

const outDir =
  process.env.MAKEFUN_OUTPUT_DIR ?? (existsSync("/output") ? "/output" : "./output");
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
console.log(line);
