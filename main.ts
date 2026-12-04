// One Day on Earth — Friday 4 December 2026.
// Entry for the make.fun news-image-20261204 bounty: a 1024x1024 newspaper
// front page summing up 44 verified stories from Friday 4 December 2026.
// This script only copies the finished artwork (entry.png) into the output
// directory, verifying it is a real PNG first.

import { chmodSync, copyFileSync, mkdirSync, readFileSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const PNG_SIGNATURE = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);

// Resolve entry.png relative to this file, not the process working directory:
// the grader may run the program from / (or any other cwd).
const sourcePath = join(dirname(fileURLToPath(import.meta.url)), "entry.png");
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const targetPath = join(outDir, "entry.png");

const bytes = readFileSync(sourcePath);

if (!bytes.subarray(0, PNG_SIGNATURE.length).equals(PNG_SIGNATURE)) {
  console.error(`entry.png is not a PNG file (bad magic bytes)`);
  process.exit(1);
}

const width = bytes.readUInt32BE(16);
const height = bytes.readUInt32BE(20);

mkdirSync(outDir, { recursive: true });
copyFileSync(sourcePath, targetPath);
chmodSync(targetPath, 0o644);
console.error(`output permissions set to 0644 for ${targetPath}`);

const copied = statSync(targetPath);
console.error(`source verified: ${bytes.length} bytes read from ${sourcePath}`);
console.error(
  `copied entry.png: ${copied.size} bytes, ${width}x${height} px -> ${targetPath}`,
);
