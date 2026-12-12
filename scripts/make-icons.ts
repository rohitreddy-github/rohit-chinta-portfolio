/**
 * Favicon set from the RNRC monogram (§11.5): app/icon.svg, app/apple-icon.png, app/favicon.ico.
 * Usage: npx tsx scripts/make-icons.ts
 */
import fs from 'node:fs';
import sharp from 'sharp';
import { MONOGRAM } from '../lib/pixel';

const svg = (bg?: string) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" shape-rendering="crispEdges">${
    bg ? `<rect width="24" height="24" fill="${bg}"/>` : ''
  }<path d="${MONOGRAM.plate}" fill="#F7B500"/><path d="${MONOGRAM.letters}" fill="#0B0B0A"/></svg>`;

async function main() {
  fs.writeFileSync('app/icon.svg', svg());
  // apple touch icon: opaque, with padding
  const inner = await sharp(Buffer.from(svg()))
    .resize(140, 140, { kernel: 'nearest' })
    .png()
    .toBuffer();
  await sharp({ create: { width: 180, height: 180, channels: 4, background: '#0B0B0A' } })
    .composite([{ input: inner, top: 20, left: 20 }])
    .png()
    .toFile('app/apple-icon.png');
  // favicon.ico containing a single 32x32 PNG
  const png = await sharp(Buffer.from(svg()))
    .resize(32, 32, { kernel: 'nearest' })
    .png()
    .toBuffer();
  const header = Buffer.alloc(22);
  header.writeUInt16LE(0, 0);
  header.writeUInt16LE(1, 2);
  header.writeUInt16LE(1, 4);
  header.writeUInt8(32, 6);
  header.writeUInt8(32, 7);
  header.writeUInt16LE(1, 10);
  header.writeUInt16LE(32, 12);
  header.writeUInt32LE(png.length, 14);
  header.writeUInt32LE(22, 18);
  fs.writeFileSync('app/favicon.ico', Buffer.concat([header, png]));
  console.log('icons: app/icon.svg, app/apple-icon.png, app/favicon.ico');
}
main();
