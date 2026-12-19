import sharp from 'sharp';
import { mkdir, writeFile } from 'node:fs/promises';

// Share image and icons, derived from the supplied photograph and the spruce mark.
// Run with: node scripts/generate-meta-images.mjs
const spruce = '#1d3b22';
const needle = '#dde6d3';

await mkdir('public/og', { recursive: true });
await mkdir('public/icons', { recursive: true });

await sharp('public/images/hero-pool-01.jpeg')
  .rotate()
  .resize(1200, 630, { fit: 'cover', position: 'attention' })
  .jpeg({ quality: 82, mozjpeg: true })
  .toFile('public/og/villa-ada.jpg');

/** The spruce mark in needle green, centred on a spruce square. */
async function icon(size, markShare = 0.62) {
  const markHeight = Math.round(size * markShare);
  const alpha = await sharp('public/branding/villa-ada-mark.png')
    .resize({ height: markHeight })
    .extractChannel('alpha')
    .raw()
    .toBuffer({ resolveWithObject: true });
  const tinted = await sharp({
    create: {
      width: alpha.info.width,
      height: alpha.info.height,
      channels: 3,
      background: needle,
    },
  })
    .joinChannel(alpha.data, {
      raw: { width: alpha.info.width, height: alpha.info.height, channels: 1 },
    })
    .png()
    .toBuffer();
  return sharp({
    create: { width: size, height: size, channels: 4, background: spruce },
  })
    .composite([{ input: tinted, gravity: 'centre' }])
    .png({ compressionLevel: 9 })
    .toBuffer();
}

await writeFile('public/icons/icon-512.png', await icon(512));
await writeFile('public/icons/icon-192.png', await icon(192));
await writeFile('public/icons/apple-touch-icon.png', await icon(180));

// favicon.ico holding a single 32px PNG (supported by every current browser).
const png32 = await icon(32, 0.72);
const header = Buffer.alloc(22);
header.writeUInt16LE(0, 0);
header.writeUInt16LE(1, 2);
header.writeUInt16LE(1, 4);
header.writeUInt8(32, 6);
header.writeUInt8(32, 7);
header.writeUInt8(0, 8);
header.writeUInt8(0, 9);
header.writeUInt16LE(1, 10);
header.writeUInt16LE(32, 12);
header.writeUInt32LE(png32.length, 14);
header.writeUInt32LE(22, 18);
await writeFile('public/favicon.ico', Buffer.concat([header, png32]));

console.log(
  'Wrote public/og/villa-ada.jpg, public/icons/*, public/favicon.ico',
);
