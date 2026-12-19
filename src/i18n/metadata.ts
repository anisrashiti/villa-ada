import type { Metadata, Viewport } from 'next';
import { property } from '@/src/config/property';
import { dictionaries, localePaths, type Locale } from './dictionaries';

export function createMetadata(locale: Locale): Metadata {
  const copy = dictionaries[locale].metadata;
  const canonical = localePaths[locale];

  return {
    metadataBase: new URL(property.siteUrl),
    title: copy.title,
    description: copy.description,
    alternates: {
      canonical,
      languages: {
        en: localePaths.en,
        sq: localePaths.sq,
        'x-default': localePaths.sq,
      },
    },
    icons: {
      icon: [
        { url: '/favicon.ico', sizes: '32x32' },
        { url: '/icons/icon-192.png', type: 'image/png', sizes: '192x192' },
        { url: '/icons/icon-512.png', type: 'image/png', sizes: '512x512' },
      ],
      apple: { url: '/icons/apple-touch-icon.png', sizes: '180x180' },
    },
    openGraph: {
      title: copy.title,
      description: copy.description,
      type: 'website',
      url: canonical,
      siteName: property.name,
      locale: copy.openGraphLocale,
      alternateLocale:
        locale === 'en'
          ? [dictionaries.sq.metadata.openGraphLocale]
          : [dictionaries.en.metadata.openGraphLocale],
      images: [
        {
          url: property.shareImage,
          width: 1200,
          height: 630,
          alt: dictionaries[locale].images.hero,
        },
      ],
    },
    robots: { index: true, follow: true },
    twitter: {
      card: 'summary_large_image',
      title: copy.title,
      description: copy.description,
      images: [property.shareImage],
    },
  };
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#14281a',
};
