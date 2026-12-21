import type { Locale } from '@/src/i18n/dictionaries';

export const practicalTopics = [
  'arrival',
  'minimumStay',
  'parking',
  'included',
  'pets',
  'events',
  'poolSeason',
] as const;

/**
 * House facts, in both languages. Null means the owner has not confirmed it:
 * the page then invites the question and never guesses an answer.
 */
type PracticalFacts = Record<
  (typeof practicalTopics)[number],
  Record<Locale, string> | null
>;

const practical: PracticalFacts = {
  arrival: null,
  minimumStay: null,
  parking: { sq: 'Privat, brenda pronës.', en: 'Private, on the property.' },
  included: null,
  pets: null,
  events: null,
  poolSeason: null,
};

export const property = {
  name: 'Villa Ada',
  siteUrl: 'https://www.villaada.info',
  shareImage: '/og/villa-ada.jpg',
  logo: '/branding/villa-ada-logo.jpg',
  airbnbUrl: '',
  film: {
    src: '/video/villa-ada-hero-720.mp4',
    wideSrc: '/video/villa-ada-hero-1080.mp4',
  },
  practical,
  location: {
    address: '',
    mapsUrl: 'https://maps.app.goo.gl/N1krcTrH2McjXhyw7',
    latitude: 42.8010278,
    longitude: 21.2371389,
    // Zoom 10 keeps both the villa and Prishtina in view.
    embedUrl:
      'https://www.google.com/maps?q=42.8010278,21.2371389&z=10&output=embed',
  },
  capacity: {
    guests: 10,
    bedrooms: 2,
    beds: 3,
    fullBathrooms: 1,
    additionalWCs: 1,
  },
  contact: {
    email: '',
    phone: '+383 44 545 434',
    phoneHref: 'tel:+38344545434',
    whatsappUrl: 'https://wa.me/38344545434',
  },
  /** The edited selection on the page, in rows. Each must also be in the full set below. */
  album: [
    ['/images/exterior-pool-01.jpeg', '/images/outdoor-poolside-01.jpeg'],
    [
      '/images/bathroom-01.jpeg',
      '/images/living-room-01.jpeg',
      '/images/kitchen-02.jpeg',
    ],
    [
      '/images/bedroom-02.jpeg',
      '/images/hot-tub-01.jpeg',
      '/images/winter-pool-snow.jpeg',
    ],
  ],
  gallery: [
    '/images/hero-pool-01.jpeg',
    '/images/hot-tub-01.jpeg',
    '/images/sauna-01.jpeg',
    '/images/outdoor-poolside-01.jpeg',
    '/images/exterior-pool-01.jpeg',
    '/images/outdoor-lounge-01.jpeg',
    '/images/outdoor-grill-01.jpeg',
    '/images/living-room-01.jpeg',
    '/images/living-room-02.jpeg',
    '/images/bedroom-02.jpeg',
    '/images/bedroom-01.jpeg',
    '/images/kitchen-01.jpeg',
    '/images/bathroom-01.jpeg',
    '/images/entrance-01.jpeg',
    '/images/living-room-03.jpeg',
    '/images/kitchen-02.jpeg',
    // Winter, cut from the December footage by scripts/prepare-winter-media.mjs.
    '/images/winter-window-dusk.jpeg',
    '/images/winter-hot-tub-steam.jpeg',
    '/images/winter-sauna-glow.jpeg',
    '/images/winter-pool-snow.jpeg',
    '/images/winter-garden-snow.jpeg',
    '/images/winter-lounge-snow.jpeg',
  ],
} as const;

export const socialLinks = {
  // Official Villa Ada Instagram profile.
  instagram: 'https://www.instagram.com/villaada__/',
  // Official Villa Ada Facebook profile.
  facebook: 'https://www.facebook.com/profile.php?id=61591542504363',
  // Official Villa Ada TikTok profile.
  tiktok: 'https://www.tiktok.com/@villaada_',
} as const;

export type Property = typeof property;
