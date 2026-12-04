// One Day on Earth — Friday 4 December 2026.
// Entry for the make.fun news-image-20261204 bounty: a 1024x1024 newspaper
// front page summing up 44 verified stories from Friday 4 December 2026.
// This script only copies the finished artwork (entry.png) into the output
// directory, verifying it is a real PNG first.

import { copyFileSync, mkdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";

const PNG_SIGNATURE = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);

const sourcePath = "./entry.png";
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

const copied = statSync(targetPath);
console.error(`source verified: ${bytes.length} bytes read from ${sourcePath}`);
console.error(
  `copied entry.png: ${copied.size} bytes, ${width}x${height} px -> ${targetPath}`,
);
