import sharp from "sharp";
import { readdir, mkdir } from "fs/promises";
import { join } from "path";

const INPUT_DIR = "public/frames";
const OUTPUT_DIR = "public/frames-optimized";
const WIDTH = 3406;
const HEIGHT = 2160;
const QUALITY = 92;
const CONCURRENCY = 10;

async function main() {
  await mkdir(OUTPUT_DIR, { recursive: true });

  const files = (await readdir(INPUT_DIR))
    .filter((f) => f.endsWith(".jpg"))
    .sort();

  console.log(`Found ${files.length} frames to optimize`);
  console.log(`Resizing to ${WIDTH}x${HEIGHT}, WebP quality ${QUALITY}`);

  let done = 0;
  const total = files.length;

  // Process in batches for controlled concurrency
  for (let i = 0; i < total; i += CONCURRENCY) {
    const batch = files.slice(i, i + CONCURRENCY);
    await Promise.all(
      batch.map(async (file) => {
        const name = file.replace(".jpg", ".webp");
        await sharp(join(INPUT_DIR, file))
          .resize(WIDTH, HEIGHT, { fit: "fill" })
          .webp({ quality: QUALITY })
          .toFile(join(OUTPUT_DIR, name));

        done++;
        if (done % 100 === 0 || done === total) {
          console.log(`  ${done}/${total} (${Math.round((done / total) * 100)}%)`);
        }
      })
    );
  }

  console.log("Done! Optimized frames saved to", OUTPUT_DIR);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
