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
- Confirm the listing details and canonical URL before publishing. The gallery and other local interactions do not submit booking enquiries.

## Assets and accessibility

The supplied photographs remain intact. The site serves generated 480, 960 and 1600 pixel WebP variants from `public/images/optimized/`. Regenerate them with `node scripts/optimize-images.mjs`, using Sharp from the existing locked toolchain. Generated images are included in source control so deployment does not require image processing.

Bodoni Moda and Manrope are self-hosted; their licenses are included in `public/fonts/`. `public/branding/villa-ada-mark.png` is a transparent cut of the spruce from the supplied logo, used as a CSS mask so the mark takes the colour of each hour.

The homepage opens with the portrait film between the two words of the name, then six chapters: the stay (08:00), pool and wellness (11:00), outdoor living (15:00), the photographs (19:30), the interiors (21:00) and location and contact (23:00). Chapter hours and names live in the `day` block of the dictionaries; the section ids and their colour phases live in `src/config/chapters.ts`, and the phase colours in `app/globals.css`. All amenities remain accessible in the stay disclosure, and all 22 photographs are on the page in the 19:30 chapter, one continuous masonry in their natural proportions with nothing to filter or expand; tapping one opens the lightbox. The 21:00 chapter shows three fixed photographs, and the night chapter embeds the Google Map directly (loaded lazily as it nears the screen). Photo sizes come from `src/data/photo-sizes.ts`, which `scripts/optimize-images.mjs` writes, so every image reserves its space before it loads.

The sky is driven by `components/day-sky.tsx`, which sets `data-phase` on the document. Without JavaScript each chapter paints its own hour, so the story still reads in order. Reduced-motion preferences make the colour changes instant and skip the opening film animation.

The photo gallery and mobile menu use native modal dialogs with keyboard controls and focus restoration. Motion respects the visitor's reduced-motion preference, and all content is visible without JavaScript.

The supplied portrait film is preserved in `public`. The website uses `public/video/villa-ada-hero.mp4`: a silent H.264 derivative at the original 720 × 1280 resolution, with fast-start metadata (4.83 MB, versus the original 6.98 MB). Its WebP poster is a frame from the supplied film. No new runtime library is needed. Autoplay is muted and inline; playback pauses outside the viewport and in hidden tabs. Reduced-motion and data-saving preferences initially show the poster without fetching the film. The accessible play/pause button lets visitors choose playback, and the poster remains the fallback when playback fails.

The night chapter answers the opening film with `public/video/villa-ada-night.mp4`: the snowy pool at night, a 3-second gimbal slide played forward and back (5.9 s, 720 × 900, 1.6 MB, no audio). Both films share `components/use-ambient-video.ts`, so they behave alike. The winter stills in the gallery and the dusk window in the evening chapter come from the same December footage. `node scripts/prepare-winter-media.mjs <folder>` cuts all of them from the source clips (kept outside the repository in `../winter-footage`). It needs ffmpeg, and tone-maps the iPhone clips from HDR (HLG) to SDR. Run `node scripts/optimize-images.mjs` after it.

The film carries a burned-in "#VILLA ADA" mark just above its centre. On phones, where the film fills the screen behind the title, it is anchored to the bottom and enlarged (`--film-lift` in `app/globals.css`) so the mark sits clear above the name.

The app uses standard Next.js commands and can be deployed through either Vercel or Netlify (the live domain is served by Vercel). Local development and production checks do not publish the site.
