import { spawnSync } from 'node:child_process';
import { existsSync } from 'node:fs';
import { join } from 'node:path';

// Cuts the winter footage into the night film and the winter stills.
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

/**
 * The night film: the slow slide past the snowy pool, played there and back.
 * Cropped to 4:5 from the bottom: the top third of the shot is empty night sky.
 */
const night = { clip: 'IMG_1145.MP4', start: 26.4, duration: 2.95 };
const nightFrame = 'crop=iw:iw*5/4:0:ih-iw*5/4,scale=720:900:flags=lanczos';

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

const { clip, start, duration } = night;
const prep = [hdr.has(clip) ? toneMap : null, nightFrame, 'setsar=1']
  .filter(Boolean)
  .join(',');
run([
  '-ss',
  String(start),
  '-t',
  String(duration),
  '-i',
  input(clip),
  '-filter_complex',
  `[0:v]${prep},split[a][b];[b]reverse,trim=start_frame=1,setpts=PTS-STARTPTS[r];` +
    `[a][r]concat=n=2:v=1:a=0,format=yuv420p[v]`,
  '-map',
  '[v]',
  '-an',
  '-c:v',
  'libx264',
  '-preset',
  'slow',
  '-crf',
  '25',
  '-profile:v',
  'high',
  '-pix_fmt',
  'yuv420p',
  '-color_primaries',
  'bt709',
  '-color_trc',
  'bt709',
  '-colorspace',
  'bt709',
  '-movflags',
  '+faststart',
  'public/video/villa-ada-night.mp4',
]);
run([
  '-ss',
  String(start),
  '-i',
  input(clip),
  '-frames:v',
  '1',
  '-vf',
  prep,
  '-c:v',
  'libwebp',
  '-quality',
  '80',
  'public/video/villa-ada-night-poster.webp',
]);

console.log(`Wrote ${stills.length} stills, the night film and its poster.`);
