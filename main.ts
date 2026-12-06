// News image entry: "Sum up 5 December's world news in one image".
// The image was drawn by render.py (PIL, code-drawn newspaper front page)
// and ships in this repository as entry.png. This program only validates
// that file and copies it byte-for-byte to the output directory, so both
// runs of the entry produce identical bytes.

import { copyFileSync, existsSync, mkdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";

const MAX_BYTES = 1048576;
const MAX_WIDTH = 1024;
const MAX_HEIGHT = 1024;

// PNG signature: 89 50 4E 47 0D 0A 1A 0A
const PNG_MAGIC = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);

function fail(message: string): never {
  console.error(`entry: ${message}`);
  process.exit(1);
}

function readPngSize(bytes: Buffer): { width: number; height: number } {
  // The IHDR chunk starts right after the 8-byte signature: 4-byte length,
  // 4-byte "IHDR", then width and height as big-endian uint32.
  if (bytes.length < 33) {
    fail("entry.png is too short to hold a PNG header");
  }
  if (!bytes.subarray(0, 8).equals(PNG_MAGIC)) {
    fail("entry.png is not a PNG file (bad signature)");
  }
  const chunkType = bytes.subarray(12, 16).toString("ascii");
  if (chunkType !== "IHDR") {
    fail("entry.png has no IHDR chunk where one is expected");
  }
  const width = bytes.readUInt32BE(16);
  const height = bytes.readUInt32BE(20);
  return { width, height };
}

function main(): void {
  const botDir = process.env.MAKEFUN_BOT_DIR ?? "/bot";
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  const source = join(botDir, "entry.png");
  const target = join(outDir, "entry.png");

  if (!existsSync(source)) {
    fail(`source image not found: ${source}`);
  }
  const size = statSync(source).size;
  if (size > MAX_BYTES) {
    fail(`entry.png is ${size} bytes, over the 1 MiB limit`);
  }
  const bytes = readFileSync(source);
  if (bytes.length !== size) {
    fail("entry.png changed size while being read");
  }
  const { width, height } = readPngSize(bytes);
  if (width > MAX_WIDTH || height > MAX_HEIGHT) {
    fail(`entry.png is ${width}x${height}, over the 1024x1024 limit`);
  }

  mkdirSync(outDir, { recursive: true });
  copyFileSync(source, target);

  // Verify the copy is byte-identical to the source before reporting success.
  const copied = readFileSync(target);
  if (!copied.equals(bytes)) {
    fail("copied entry.png differs from the source image");
  }
  console.log(
    `entry: wrote ${target} (${size} bytes, ${width}x${height} PNG, ` +
      `byte-identical to source)`,
  );
}

main();
