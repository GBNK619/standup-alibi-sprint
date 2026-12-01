import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "My alarm and I had a disagreement about what 'morning' means. It lost, and so did the standup.";

if (LINE.length < 1 || LINE.length > 180) {
  throw new Error(`entry line must be 1 to 180 characters, got ${LINE.length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

mkdirSync(outDir, { recursive: true });
const entryPath = join(outDir, "entry.txt");
writeFileSync(entryPath, LINE, "utf8");

const readBack = readFileSync(entryPath, "utf8");
if (readBack !== LINE) {
  throw new Error("read-back validation failed: entry.txt differs from the line");
}
