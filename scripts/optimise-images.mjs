// Re-encode every JPG in public/images to WebP (quality 72) and print the savings.
// Usage: node scripts/optimise-images.mjs   (sharp ships with Next.js)
import sharp from "sharp";
import { readdir, stat, unlink } from "node:fs/promises";
import path from "node:path";

const dir = path.resolve("public/images");
let before = 0, after = 0;
for (const f of await readdir(dir)) {
  if (!/\.jpe?g$/i.test(f)) continue;
  const src = path.join(dir, f);
  const out = src.replace(/\.jpe?g$/i, ".webp");
  before += (await stat(src)).size;
  await sharp(src).webp({ quality: 72, effort: 6 }).toFile(out);
  after += (await stat(out)).size;
  await unlink(src);
}
console.log(`images: ${(before / 1e6).toFixed(1)} MB -> ${(after / 1e6).toFixed(1)} MB`);
