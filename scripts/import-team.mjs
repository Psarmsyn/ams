// Square-crops team portraits from _source/team/img into public/images/team (WebP).
// Uses sharp's "attention" strategy so faces stay in frame on tall, narrow photos.
import sharp from "sharp";
import { readdir, mkdir } from "node:fs/promises";

await mkdir("public/images/team", { recursive: true });
for (const f of await readdir("_source/team/img")) {
  const src = `_source/team/img/${f}`;
  const { width, height } = await sharp(src).metadata();
  const narrow = width / height < 0.6;
  // Very narrow photos: pad to square on white instead of cropping away most of the head.
  const img = narrow
    ? sharp(src)
        .extract({ left: 0, top: Math.round(height * 0.18), width, height: Math.min(height - Math.round(height * 0.18), Math.round(width * 1.2)) }) // head and shoulders
        .resize(320, 320, { fit: "contain", background: "#ffffff" })
    : sharp(src).resize(320, 320, { fit: "cover", position: sharp.strategy.attention });
  await img.flatten({ background: "#ffffff" }).webp({ quality: 82 }).toFile(`public/images/team/${f.replace(/\.jpe?g$/i, ".webp")}`);
  if (narrow) console.log("padded", f, `${width}x${height}`);
}
