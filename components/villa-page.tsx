import { ArrowUpRight, MessageCircle, Phone } from 'lucide-react';
import { FaFacebookF, FaInstagram, FaTiktok } from 'react-icons/fa6';
import { BookingCta } from '@/components/booking-cta';
import { DaySky } from '@/components/day-sky';
import { Gallery } from '@/components/gallery';
import { HeroFilm } from '@/components/hero-film';
import { NightFilm } from '@/components/night-film';
import { PropertyImage, photoSrcSet } from '@/components/property-image';
import { SiteHeader } from '@/components/site-header';
import { VillaFromAbove } from '@/components/villa-from-above';
import {
  ContactBar,
  StayRequestForm,
  StayRequestLink,
  StayRequestProvider,
} from '@/components/stay-request';
import { skySections, whatsappHref } from '@/src/config/chapters';
import { property, socialLinks } from '@/src/config/property';
import {
  dictionaries,
  localePaths,
  type Dictionary,
  type Locale,
} from '@/src/i18n/dictionaries';

const socialPlatforms = [
  { platform: 'instagram', label: 'Instagram', Icon: FaInstagram },
  { platform: 'facebook', label: 'Facebook', Icon: FaFacebookF },
  { platform: 'tiktok', label: 'TikTok', Icon: FaTiktok },
] as const;

const activeSocialLinks = socialPlatforms.flatMap(
  ({ platform, label, Icon }) => {
    const url = socialLinks[platform];
    return url ? [{ platform, label, Icon, url }] : [];
  },
);

/** Gallery indexes of the evening chapter: the window at dusk, the fireside room, the kitchen. */
const eveningPhotos = [16, 14, 15] as const;

function SocialLinks({
  label,
  opensNewTab,
  className = '',
}: {
  label: string;
  opensNewTab: string;
  className?: string;
}) {
  if (activeSocialLinks.length === 0) return null;
  return (
    <nav className={`social-links ${className}`} aria-label={label}>
      {activeSocialLinks.map(({ platform, label: name, Icon, url }) => (
        <a
          key={platform}
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${name}${opensNewTab}`}
        >
          <Icon aria-hidden="true" focusable="false" />
          <span>{name}</span>
        </a>
      ))}
    </nav>
  );
}

/** The hour, its name and the chapter's title. */
function ChapterHead({
  copy,
  index,
  id,
  className = '',
}: {
  copy: Dictionary;
  index: number;
  id: string;
  className?: string;
}) {
  const chapter = copy.day.chapters[index];
  return (
    <header className={`chapter-head ${className}`}>
      <p className="chapter-mark">
        <time>{chapter.time}</time>
        <span>{chapter.name}</span>
      </p>
      <h2 id={id} className="chapter-title">
        {chapter.title}
      </h2>
    </header>
  );
}

function Photo({
  src,
  alt,
  sizes,
  caption,
  className = '',
}: {
  src: string;
  alt: string;
  sizes: string;
  caption?: React.ReactNode;
  className?: string;
}) {
  return (
    <figure className={`photo ${className}`}>
      <div className="photo-frame">
        <PropertyImage src={src} alt={alt} sizes={sizes} />
      </div>
      {caption && <figcaption>{caption}</figcaption>}
    </figure>
  );
}

export function VillaPage({ locale }: { locale: Locale }) {
  const copy = dictionaries[locale];
  const e = copy.editorial;
  const gallery = property.gallery.map((src, index) => ({
    src,
    alt: copy.images.gallery[index],
  }));
  const phaseOf = (id: string) =>
    skySections.find((section) => section.id === id)?.phase;
  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'LodgingBusiness',
    name: property.name,
    url: new URL(localePaths[locale], property.siteUrl).href,
    description: copy.metadata.description,
    inLanguage: locale,
    image: [
      new URL(property.shareImage, property.siteUrl).href,
      new URL('/images/optimized/hero-pool-01-1600.webp', property.siteUrl)
        .href,
    ],
    logo: new URL(property.logo, property.siteUrl).href,
    numberOfRooms: property.capacity.bedrooms,
    telephone: property.contact.phone,
    hasMap: property.location.mapsUrl,
    geo: {
      '@type': 'GeoCoordinates',
      latitude: property.location.latitude,
      longitude: property.location.longitude,
    },
    address: { '@type': 'PostalAddress', addressCountry: 'XK' },
    sameAs: Object.values(socialLinks).filter(Boolean),
    amenityFeature: copy.amenities.groups.flatMap((group) =>
      group.items.map((name) => ({
        '@type': 'LocationFeatureSpecification',
        name,
        value: true,
      })),
    ),
  };

  return (
    <StayRequestProvider copy={copy.request}>
      <a className="skip-link" href="#main-content">
        {copy.accessibility.skipToContent}
      </a>
      <div id="top" />
      <SiteHeader locale={locale} copy={copy} />
      <DaySky copy={copy.day} />
      <main id="main-content" tabIndex={-1}>
        {/* Prologue: the film, the name as one unit, one line and one action. */}
        <section className="hero" aria-labelledby="hero-title">
          <HeroFilm copy={e} alt={copy.day.filmCaption} />
          <div className="hero-copy">
            <h1 id="hero-title">Villa Ada</h1>
            <p>{copy.hero.line}</p>
            <StayRequestLink className="button button-large" />
          </div>
        </section>

        {/* 08:00: a quiet spread. One window, and who sleeps where. */}
        <section
          id="the-villa"
          className="chapter chapter-morning"
          data-phase={phaseOf('the-villa')}
          aria-labelledby="stay-title"
        >
          <div className="shell morning-grid">
            <ChapterHead copy={copy} index={0} id="stay-title" />
            <Photo
              className="morning-photo"
              src="/images/day-morning.jpeg"
              alt={copy.day.morningAlt}
              sizes="(max-width: 899px) 92vw, 34vw"
            />
            <div className="sleeping">
              <h3>{copy.day.sleepsTitle}</h3>
              <ul>
                {copy.villa.sleeping.map((item) => (
                  <li key={item.space}>
                    <span>{item.space}</span>
                    <span className="sleeping-guests">{item.guests}</span>
                  </li>
                ))}
              </ul>
              <p>{copy.day.rooms}</p>
            </div>
          </div>
        </section>

        {/* 11:00: one picture fills the screen, the title stands in its sky. */}
        <section
          id="wellness"
          className="chapter chapter-midday"
          data-phase={phaseOf('wellness')}
          aria-labelledby="wellness-title"
        >
          <picture>
            <source
              media="(max-aspect-ratio: 1/1)"
              srcSet={photoSrcSet('/images/day-midday-tall.jpeg')}
              sizes="100vw"
            />
            <PropertyImage
              src="/images/day-midday-wide.jpeg"
              alt={copy.day.poolAlt}
              className="midday-pool"
              sizes="100vw"
            />
          </picture>
          <ChapterHead copy={copy} index={1} id="wellness-title" />
        </section>

        {/* 15:00: a wide band of shade, with the grill as a small detail. */}
        <section
          id="outdoors"
          className="chapter chapter-afternoon"
          data-phase={phaseOf('outdoors')}
          aria-labelledby="outdoors-title"
        >
          <div className="shell">
            <ChapterHead copy={copy} index={2} id="outdoors-title" />
          </div>
          <PropertyImage
            src="/images/day-afternoon.jpeg"
            alt={copy.day.loungeAlt}
            className="afternoon-panorama"
            sizes="100vw"
          />
          <div className="shell afternoon-grid">
            <p className="lede">{copy.outdoors.paragraphs[0]}</p>
            <Photo
              className="afternoon-grill"
              src="/images/day-afternoon-grill.jpeg"
              alt={copy.day.grillAlt}
              sizes="(max-width: 899px) 60vw, 22vw"
            />
          </div>
        </section>

        {/* 19:30: the villa from above. The last light falls where you tap. */}
        <section
          id="from-above"
          className="chapter chapter-golden"
          data-phase={phaseOf('from-above')}
          aria-labelledby="aerial-title"
        >
          <div className="shell golden-grid">
            <ChapterHead copy={copy} index={3} id="aerial-title" />
            <p className="aerial-prompt">{copy.aerial.choose}</p>
            <VillaFromAbove copy={copy.aerial} />
          </div>
        </section>

        {/* 21:00 — inside, by the fire */}
        <section
          id="inside"
          className="chapter chapter-evening"
          data-phase={phaseOf('inside')}
          aria-labelledby="inside-title"
        >
          <div className="shell evening-head">
            <ChapterHead copy={copy} index={4} id="inside-title" />
            <div className="evening-copy">
              <p>{copy.villa.description}</p>
              <ul className="evening-features">
                {copy.villa.features.map((feature) => (
                  <li key={feature}>{feature}</li>
                ))}
              </ul>
            </div>
          </div>
          <div className="shell evening-photos">
            {eveningPhotos.map((index, order) => (
              <Photo
                key={index}
                className={`evening-photo-${order + 1}`}
                src={property.gallery[index]}
                // The caption names the room, so the image itself stays silent.
                alt=""
                caption={copy.images.gallery[index]}
                sizes="(max-width: 899px) 92vw, 34vw"
              />
            ))}
          </div>
        </section>

        {/* Between the evening and the night: the album. */}
        <section
          id="gallery"
          className="chapter chapter-album"
          data-phase={phaseOf('gallery')}
          aria-labelledby="gallery-title"
        >
          <div className="shell">
            <h2 id="gallery-title" className="chapter-title">
              {copy.gallery.label}
            </h2>
            <Gallery images={gallery} copy={copy.gallery} />
          </div>
        </section>

        {/* 23:00 — find us, get in touch */}
        <section
          id="location"
          className="chapter chapter-night"
          data-phase={phaseOf('location')}
          aria-labelledby="night-title"
        >
          <div className="shell night-grid">
            <ChapterHead
              copy={copy}
              index={5}
              id="night-title"
              className="night-head"
            />
            <NightFilm
              label={copy.day.nightFilm}
              caption={copy.day.nightFilmCaption}
              pause={e.pause}
              play={e.play}
            />
            <div className="night-route">
              <p className="route">
                <span className="sr-only">{copy.location.routeAria}</span>
                <span aria-hidden="true">{copy.location.origin}</span>
                <span className="route-line" aria-hidden="true">
                  <span>{e.journey}</span>
                </span>
                <span aria-hidden="true">Villa Ada</span>
              </p>
              {property.location.address && (
                <p className="night-address">{property.location.address}</p>
              )}
              <div className="destination-map">
                <iframe
                  src={property.location.embedUrl}
                  title={copy.location.mapTitle}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
              </div>
              <a
                className="text-link"
                href={property.location.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                {copy.location.openInMaps}
                <ArrowUpRight size={16} aria-hidden="true" />
                <span className="sr-only">{copy.booking.opensNewTab}</span>
              </a>
            </div>
            <div id="your-stay" className="night-contact">
              <h3>{e.contact}</h3>
              <StayRequestForm />
              <div className="night-actions">
                <a
                  className="text-link"
                  href={whatsappHref(
                    property.contact.whatsappUrl,
                    copy.day.whatsappText,
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <MessageCircle
                    size={20}
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                  {copy.day.whatsappCta}
                  <span className="sr-only">{copy.booking.opensNewTab}</span>
                </a>
                <a className="night-phone" href={property.contact.phoneHref}>
                  <Phone size={18} strokeWidth={1.4} aria-hidden="true" />
                  <span className="contact-kind">{copy.day.call}</span>
                  <span className="contact-value">
                    {property.contact.phone}
                  </span>
                </a>
                {property.contact.email && (
                  <a
                    className="text-link"
                    href={'mailto:' + property.contact.email}
                  >
                    {property.contact.email}
                  </a>
                )}
              </div>
              <BookingCta copy={copy.booking} />
              <SocialLinks
                className="night-socials"
                label={copy.contact.social}
                opensNewTab={copy.booking.opensNewTab}
              />
            </div>
          </div>
        </section>
      </main>
      <ContactBar call={copy.day.call} />
      <footer className="site-footer">
        <div className="shell footer-inner">
          <a
            className="footer-brand"
            href="#top"
            aria-label={copy.accessibility.brandHome}
          >
            <span className="brand-mark" aria-hidden="true" />
          </a>
          <p className="footer-closing">{copy.footer.closing}</p>
          <div className="footer-meta">
            <span>© {new Date().getFullYear()} Villa Ada</span>
            <a className="text-link" href="#top">
              {copy.footer.backToTop}
            </a>
          </div>
        </div>
      </footer>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(/</g, '\\u003c'),
        }}
      />
    </StayRequestProvider>
  );
}
