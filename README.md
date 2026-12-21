# Villa Ada

A film-led villa website built with the Next.js App Router and React.

The page is told as one day at the villa. Each chapter is an hour (08:00
morning to 23:00 night), and the page colour shifts to the sky of that hour as
visitors scroll. A day rail on wide screens, and the current hour in the header
on small screens, shows where they are in the day.

The Albanian site is served at `/` and the English site at `/en` (`/sq`
redirects to `/`). Both routes render the same shared components with
localized copy from `src/i18n/dictionaries.ts`. Unmatched addresses get one
bilingual 404 from `app/global-not-found.tsx` (the site has two root layouts,
so this uses Next.js's `experimental.globalNotFound`).

## Local development

```sh
npm run dev
npm run lint
npm test
npx tsc --noEmit
npm run build
npm run start
```

On Windows PowerShell with script execution disabled, use `npm.cmd` and `npx.cmd`.

## Content and booking

- Property facts, photograph paths and the canonical site URL (`https://www.villaada.info`) live in `src/config/property.ts`.
- The share image (`public/og/villa-ada.jpg`, 1200 × 630) and the icons (`public/favicon.ico`, `public/icons/`) are generated from the pool photograph and the spruce mark by `node scripts/generate-meta-images.mjs`.
- All English and Albanian interface copy, image descriptions and accessibility labels live in `src/i18n/dictionaries.ts`.
- Set `property.airbnbUrl` to the verified listing URL to enable booking links in the navigation and final stay section. Until then, the site displays a coming-soon message and navigation links to that section.
- Optional verified address and map links belong in `property.location`; phone and email belong in `property.contact`. Empty values are omitted. No location pin or booking destination is inferred.
- Confirm the listing details and canonical URL before publishing.
- The date request (`components/stay-request.tsx`, rules and message in `src/lib/stay-request.ts`) opens WhatsApp with a finished message. Nothing is stored or sent by the site, and the page says it is a request, not a booking.
- House facts such as check in, pets and the pool season live in `practicalTopics` and `practical` in `src/config/property.ts`. A fact that is `null` is not confirmed, so the page invites the question instead of answering it. Open points are collected in `OWNER-QUESTIONS.md`.
- Guest reviews appear before the 23:00 chapter once `src/data/reviews.ts` holds a real one.

## Assets and accessibility

The supplied photographs remain intact. The site serves generated 480, 960, 1200 and 1600 pixel WebP variants from `public/images/optimized/`. Regenerate them with `node scripts/optimize-images.mjs`, using Sharp from the existing locked toolchain. Generated images are included in source control so deployment does not require image processing.

Bodoni Moda and Manrope are self-hosted; their licenses are included in `public/fonts/`. `public/branding/villa-ada-mark.png` is a transparent cut of the spruce from the supplied logo, used as a CSS mask so the mark takes the colour of each hour.

The homepage opens with the film beside the name, one line and one button. Six chapters follow, each with its own composition and with pictures taken in the light of its hour: sleeping (08:00, a quiet text spread), the pool (11:00, one full screen), outdoor living (15:00, a wide band), the villa from above (19:30), the fire (21:00, a close detail) and the dates and location (23:00). Chapter hours, names, topics and titles live in `day.chapters` in the dictionaries; section ids and colour phases live in `src/config/chapters.ts`, and the colours in `app/globals.css`.

At 19:30 the last light falls on the place the visitor chooses. The places, their position on the picture and the reach of the light live in `src/config/places.ts`. Keyboards and screen readers use the list beside the picture.

The gallery sits between 21:00 and 23:00 and is not an hour. The page shows the eight photographs in `property.album`; one button opens all of `property.gallery`, grouped by space. The Google map loads only on tap. Photo sizes come from `src/data/photo-sizes.ts`, which `scripts/optimize-images.mjs` writes, so every image reserves its space before it loads.

The sky is driven by `components/day-sky.tsx`, which sets `data-phase` on the document. Without JavaScript each chapter paints its own hour, so the story still reads in order. Reduced-motion preferences make the colour changes instant and skip the opening film animation.

The photo gallery and mobile menu use native modal dialogs with keyboard controls and focus restoration. Motion respects the visitor's reduced-motion preference, and all content is visible without JavaScript.

The opening film and the pictures of each hour are cut by `node scripts/prepare-day-media.mjs <folder with the source clips>` (needs ffmpeg; the clips are kept outside the repository). It writes a 720 pixel film for phones (2.3 MB) and a 1080 pixel one for wide screens (4.1 MB), both silent, and removes the burned-in "#VILLA ADA" mark, which leaves a faint smear on the garden steps. Run `node scripts/optimize-images.mjs` after it. `scripts/prepare-winter-media.mjs` does the same for the December stills.

Autoplay is muted and inline; playback pauses outside the viewport and in hidden tabs. Reduced-motion and data-saving preferences show the still without fetching the film. The accessible play/pause button lets visitors choose, and the still remains when playback fails.

The app uses standard Next.js commands and can be deployed through either Vercel or Netlify (the live domain is served by Vercel). Local development and production checks do not publish the site.
