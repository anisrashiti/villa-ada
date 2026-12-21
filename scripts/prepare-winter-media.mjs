import { spawnSync } from 'node:child_process';
import { existsSync } from 'node:fs';
import { join } from 'node:path';

// Cuts the winter footage into the winter stills.
// Usage: node scripts/prepare-winter-media.mjs <folder with the source clips>
// Needs ffmpeg (set FFMPEG to its path when it is not on PATH). Safe to rerun:
// every output is overwritten. Then run `node scripts/optimize-images.mjs`.
const source = process.argv[2];
const ffmpeg = process.env.FFMPEG ?? 'ffmpeg';
if (!source) {
  console.error('Usage: node scripts/prepare-winter-media.mjs <source folder>');
  process.exit(1);
}

// The iPhone clips are HDR (HLG, BT.2020); map them to SDR BT.709 for the web.
const toneMap =
  'zscale=t=linear:npl=203,format=gbrpf32le,zscale=p=bt709,' +
  'tonemap=hable:desat=0,zscale=t=bt709:m=bt709:r=tv,format=yuv420p';
const hdr = new Set(['IMG_1045.MOV', 'IMG_1047.MOV', 'IMG_1048.MOV']);

/** Each still: the frame chosen by eye from the contact sheets. */
const stills = [
  { out: 'winter-window-dusk', clip: 'IMG_1145.MP4', at: 15.8 },
  { out: 'winter-hot-tub-steam', clip: 'IMG_1145.MP4', at: 3.2 },
  { out: 'winter-sauna-glow', clip: 'IMG_1145.MP4', at: 7.3 },
  { out: 'winter-pool-snow', clip: 'IMG_1145.MP4', at: 27.0 },
  { out: 'winter-garden-snow', clip: 'IMG_1047.MOV', at: 7.5 },
  { out: 'winter-lounge-snow', clip: 'IMG_1048.MOV', at: 14.8 },
];

function run(args) {
  const result = spawnSync(ffmpeg, ['-v', 'error', '-y', ...args], {
    stdio: 'inherit',
  });
  if (result.error) throw result.error;
  if (result.status !== 0) process.exit(result.status ?? 1);
}

function input(clip) {
  const path = join(source, clip);
  if (!existsSync(path)) {
    console.error(`Missing source clip: ${path}`);
    process.exit(1);
  }
  return path;
}

for (const { out, clip, at } of stills) {
  const filters = [hdr.has(clip) ? toneMap : null, 'format=yuvj420p']
    .filter(Boolean)
    .join(',');
  run([
    '-ss',
    String(at),
    '-i',
    input(clip),
    '-frames:v',
    '1',
    '-vf',
    filters,
    '-q:v',
    '2',
    `public/images/${out}.jpeg`,
  ]);
}

console.log(`Wrote ${stills.length} stills.`);
