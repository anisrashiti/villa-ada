import { spawn } from 'node:child_process';
import { existsSync } from 'node:fs';
import { cpus } from 'node:os';
import { join } from 'node:path';

// Cuts the pictures of each hour, the aerial plan and the opening film from
// the supplied photographs and clips. The supplied files are never changed.
// Usage: node scripts/prepare-day-media.mjs <folder holding the source clips>
// Needs ffmpeg (set FFMPEG to its path when it is not on PATH). Safe to rerun.
// Then run `node scripts/optimize-images.mjs`.
const source = process.argv[2];
const ffmpeg = process.env.FFMPEG ?? 'ffmpeg';
if (!source) {
  console.error('Usage: node scripts/prepare-day-media.mjs <source folder>');
  process.exit(1);
}

const film = join(source, 'tik tok edit tjeter.mp4');
const winter = join(source, 'winter-footage', 'IMG_1145.MP4');
const photo = (name) => `public/images/${name}.jpeg`;

// The film carries a burned-in "#VILLA ADA" mark at its exact centre; this
// fills that small strip from the pixels around it. A clean export would
// replace it: then drop `unmark` and point `film` at the new file.
const unmark = 'delogo=x=450:y=940:w=172:h=40';

// Grades only move light and white balance towards the hour of the chapter.
const grade = {
  morning: 'colorbalance=rm=-0.05:bm=0.07:rh=-0.03:bh=0.06,eq=brightness=0.03',
  // The pink floats keep their colour but stop shouting over the water.
  midday: 'huesaturation=saturation=-0.45:colors=m',
  afternoon: 'colorbalance=rm=0.04:bm=-0.05:rh=0.03:bh=-0.05',
  evening: 'eq=brightness=0.02:contrast=1.04',
};

/** Every still: where it comes from, the moment (clips only), its crop and grade. */
const stills = [
  {
    out: 'day-morning',
    from: photo('bedroom-01'),
    crop: '1400:1750:780:50',
    grade: grade.morning,
  },
  {
    out: 'day-midday-wide',
    from: photo('hero-pool-01'),
    crop: '2400:1350:0:110',
    grade: grade.midday,
  },
  {
    out: 'day-midday-tall',
    from: photo('hero-pool-01'),
    crop: '1020:1800:330:0',
    grade: grade.midday,
  },
  {
    out: 'day-afternoon',
    from: photo('outdoor-lounge-01'),
    crop: '1800:1000:0:780',
    grade: grade.afternoon,
  },
  {
    out: 'day-afternoon-grill',
    from: photo('outdoor-grill-01'),
    crop: '1000:1250:330:700',
    grade: grade.afternoon,
  },
  {
    out: 'day-evening-fire',
    from: winter,
    at: 20,
    crop: '860:548:40:1052',
    grade: grade.evening,
  },
  {
    out: 'day-evening-living',
    from: winter,
    at: 9.4,
    crop: '1080:1180:0:200',
    grade: grade.evening,
  },
  {
    out: 'day-night-wellness',
    from: winter,
    at: 24.6,
    crop: '1080:1080:0:330',
  },
  { out: 'film-still', from: film, at: 0, crop: '1080:1920:0:0' },
  { out: 'aerial-plan', from: film, at: 4.4, crop: '1080:1450:0:110' },
  { out: 'place-house', from: film, at: 4.4, crop: '720:540:140:120' },
  { out: 'place-sauna', from: film, at: 14.3, crop: '1080:810:0:560' },
  { out: 'place-hot-tub', from: film, at: 5.7, crop: '1080:810:0:240' },
  { out: 'place-pool', from: film, at: 1.6, crop: '1080:810:0:760' },
  { out: 'place-lounge', from: film, at: 17, crop: '1080:810:0:760' },
  { out: 'place-grill', from: film, at: 12.3, crop: '1080:810:0:460' },
];

/** The opening film keeps the shots with the best light, in the supplied order. */
const shots = [
  [0, 2.3],
  [2.57, 5.2],
  [5.44, 7.4],
  [8.11, 10.2],
  [14.68, 16.9],
];
const cuts = shots.map(([from, to]) => `between(t,${from},${to})`).join('+');
const films = [
  { out: 'villa-ada-hero-720', size: 'scale=720:1280:flags=lanczos', crf: 31 },
  { out: 'villa-ada-hero-1080', size: 'null', crf: 32 },
];

for (const path of [film, winter]) {
  if (!existsSync(path)) {
    console.error(`Missing source clip: ${path}`);
    process.exit(1);
  }
}

function run(args) {
  return new Promise((resolve, reject) => {
    const child = spawn(ffmpeg, ['-v', 'error', '-y', ...args], {
      stdio: 'inherit',
    });
    child.on('error', reject);
    child.on('exit', (code) =>
      code === 0
        ? resolve()
        : reject(new Error(`ffmpeg failed: ${args.at(-1)}`)),
    );
  });
}

const stillJob = ({ out, from, at, crop, grade: look }) => {
  const filters = [from === film && unmark, `crop=${crop}`, look].filter(
    Boolean,
  );
  return run([
    ...(at === undefined ? [] : ['-ss', String(at)]),
    '-i',
    from,
    '-frames:v',
    '1',
    '-vf',
    [...filters, 'format=yuvj444p'].join(','),
    '-q:v',
    '2',
    `public/images/${out}.jpeg`,
  ]);
};

const filmJob = ({ out, size, crf }) =>
  run([
    '-i',
    film,
    '-vf',
    `${unmark},select='${cuts}',setpts=N/FRAME_RATE/TB,${size}`,
    '-an',
    '-c:v',
    'libx264',
    '-preset',
    'slow',
    '-crf',
    String(crf),
    '-profile:v',
    'high',
    '-pix_fmt',
    'yuv420p',
    '-movflags',
    '+faststart',
    `public/video/${out}.mp4`,
  ]);

const jobs = [
  ...stills.map((still) => () => stillJob(still)),
  ...films.map((cut) => () => filmJob(cut)),
];
const workers = Math.max(1, Math.floor(cpus().length / 3));
await Promise.all(
  Array.from({ length: workers }, async () => {
    for (let job = jobs.shift(); job; job = jobs.shift()) await job();
  }),
);
console.log(`Wrote ${stills.length} stills and two films.`);
