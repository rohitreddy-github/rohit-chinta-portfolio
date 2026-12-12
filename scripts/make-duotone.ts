/**
 * Generates the portrait assets (§3.6, §13):
 *   public/img/rohit.jpg            original, cropped to 4:5
 *   public/img/rohit-color.webp     colour version (shown on hover / focus)
 *   public/img/rohit-duotone.png    ordered-dither duotone, warm black + signal yellow
 *
 * Usage: npm run make:duotone -- [path/to/rohit.jpg]
 */
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const candidates = [
  process.argv[2],
  'assets/photo/rohit.jpg',
  'portfolio_assets/assets/photo/rohit.jpg',
].filter(Boolean) as string[];
const src = candidates.find((p) => fs.existsSync(p));
if (!src) throw new Error(`Photo not found. Tried: ${candidates.join(', ')}`);

const OUT = 'public/img';
const DARK = [0x0b, 0x0b, 0x0a];
const YELLOW = [0xf7, 0xb5, 0x00];
// 4x4 Bayer matrix for ordered dithering
const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5].map((v) => (v + 0.5) / 16);
const PIXEL = 2; // each dither cell is 2x2 output pixels: chunky, arcade-like

async function main() {
  fs.mkdirSync(OUT, { recursive: true });
  const meta = await sharp(src!).metadata();
  const w = meta.width!;
  const h = Math.min(meta.height!, Math.round((w * 5) / 4));
  const top = Math.max(0, Math.round((meta.height! - h) * 0.6)); // keep a little more headroom off the top
  const cropped = sharp(src!).extract({ left: 0, top, width: w, height: h });

  await cropped.clone().jpeg({ quality: 88, mozjpeg: true }).toFile(path.join(OUT, 'rohit.jpg'));
  await cropped.clone().webp({ quality: 82 }).toFile(path.join(OUT, 'rohit-color.webp'));

  const sw = Math.floor(w / PIXEL);
  const sh = Math.floor(h / PIXEL);
  const { data } = await cropped
    .clone()
    .resize(sw, sh)
    .greyscale()
    .normalise()
    .linear(1.15, -12) // a bit more contrast so the face reads after dithering
    .raw()
    .toBuffer({ resolveWithObject: true });

  const out = Buffer.alloc(sw * sh * 3);
  for (let y = 0; y < sh; y++) {
    for (let x = 0; x < sw; x++) {
      const g = data[y * sw + x] / 255;
      const on = g > BAYER[(y % 4) * 4 + (x % 4)];
      const c = on ? YELLOW : DARK;
      out.set(c, (y * sw + x) * 3);
    }
  }
  await sharp(out, { raw: { width: sw, height: sh, channels: 3 } })
    .resize(sw * PIXEL, sh * PIXEL, { kernel: 'nearest' })
    .png({ palette: true, colours: 2, compressionLevel: 9 })
    .toFile(path.join(OUT, 'rohit-duotone.png'));

  console.log(
    `portrait: ${w}x${h} from ${src} -> ${OUT}/rohit.jpg, rohit-color.webp, rohit-duotone.png`,
  );
}

main();
