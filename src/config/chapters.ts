/** The page is one day at the villa: each chapter is an hour, in order. */
export const chapterTargets = [
  { id: 'the-villa', phase: 'morning' },
  { id: 'wellness', phase: 'midday' },
  { id: 'outdoors', phase: 'afternoon' },
  { id: 'gallery', phase: 'golden' },
  { id: 'inside', phase: 'evening' },
  { id: 'location', phase: 'night' },
] as const;

export type Phase = (typeof chapterTargets)[number]['phase'];

/** WhatsApp link that opens with the message already written. */
export function whatsappHref(base: string, text: string) {
  return `${base}?text=${encodeURIComponent(text)}`;
}
