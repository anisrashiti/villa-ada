import type { Dictionary } from '@/src/i18n/dictionaries';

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

/** What each hour is about, in the visitor's words, shared by the rail and the menu. */
export function chapterTopics(copy: Dictionary) {
  return [
    copy.editorial.stay,
    copy.wellness.label,
    copy.outdoors.label,
    copy.gallery.label,
    copy.villa.label,
    copy.editorial.location,
  ] as const;
}

/** WhatsApp link that opens with a short, fill-in-the-blanks enquiry. */
export function whatsappHref(base: string, text: string) {
  return `${base}?text=${encodeURIComponent(text)}`;
}
