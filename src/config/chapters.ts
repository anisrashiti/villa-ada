/** The page is one day at the villa: each chapter is an hour, in order. */
export const chapterTargets = [
  { id: 'the-villa', phase: 'morning' },
  { id: 'wellness', phase: 'midday' },
  { id: 'outdoors', phase: 'afternoon' },
  { id: 'from-above', phase: 'golden' },
  { id: 'inside', phase: 'evening' },
  { id: 'location', phase: 'night' },
] as const;

/** Sections with a colour of their own that are not an hour of the day. */
const interludes = [{ id: 'gallery', phase: 'album' }] as const;

/** Everything that sets the colour of the page. The order is read from the page. */
export const skySections = [...chapterTargets, ...interludes];

/** WhatsApp link that opens with the message already written. */
export function whatsappHref(base: string, text: string) {
  return `${base}?text=${encodeURIComponent(text)}`;
}
