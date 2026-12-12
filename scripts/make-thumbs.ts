/**
 * Renders page 1 of each certificate PDF in public/certs to a WebP thumbnail
 * in public/certs/thumbs (§9.4). Run once after adding a certificate; commit the output.
 *
 * Usage: npm run make:thumbs
 */
import fs from 'node:fs';
import path from 'node:path';
import { pdf } from 'pdf-to-img';
import sharp from 'sharp';

const DIR = 'public/certs';
const OUT = path.join(DIR, 'thumbs');

async function main() {
  fs.mkdirSync(OUT, { recursive: true });
  const files = fs.readdirSync(DIR).filter((f) => f.endsWith('.pdf'));
  for (const file of files) {
    const doc = await pdf(path.join(DIR, file), { scale: 2 });
    const first = await doc.getPage(1);
    const target = path.join(OUT, file.replace(/\.pdf$/, '.webp'));
    await sharp(first)
      .resize({ width: 640, withoutEnlargement: true })
      .webp({ quality: 78 })
      .toFile(target);
    console.log(`thumb: ${target}`);
  }
}

main();
