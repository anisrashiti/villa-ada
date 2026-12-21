import { ArrowUpRight, ChevronDown, MessageCircle, Phone } from 'lucide-react';
import { FaFacebookF, FaInstagram, FaTiktok } from 'react-icons/fa6';
import { BookingCta } from '@/components/booking-cta';
import { DaySky } from '@/components/day-sky';
import { Gallery } from '@/components/gallery';
import { HeroFilm } from '@/components/hero-film';
import { NightFilm } from '@/components/night-film';
import { PropertyImage } from '@/components/property-image';
import { SiteHeader } from '@/components/site-header';
import {
  ContactBar,
  StayRequestForm,
  StayRequestLink,
  StayRequestProvider,
} from '@/components/stay-request';
import {
  chapterTargets,
  chapterTopics,
  whatsappHref,
} from '@/src/config/chapters';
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

/** The hour and its name, opening each chapter of the day. */
function ChapterMark({ copy, index }: { copy: Dictionary; index: number }) {
  const chapter = copy.day.chapters[index];
  return (
    <p className="chapter-mark">
      <time>{chapter.time}</time>
      <span>{chapter.name}</span>
    </p>
  );
}

/** Two-sentence chapter title; the second sentence steps in rather than switching style. */
function ChapterTitle({
  id,
  lead,
  turn,
}: {
  id: string;
  lead: string;
  turn: string;
}) {
  return (
    <h2 id={id} className="chapter-title">
      <span>{lead}</span> <span className="chapter-title-turn">{turn}</span>
    </h2>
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
    chapterTargets.find((chapter) => chapter.id === id)?.phase;
  const [poolCard, hotTubCard, saunaCard] = copy.wellness.cards;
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
      <DaySky copy={copy.day} topics={chapterTopics(copy)} />
      <main id="main-content" tabIndex={-1}>
        {/* Prologue: the film stands between the two words of the name. */}
        <section className="hero" aria-labelledby="hero-title">
          <h1 id="hero-title" className="sr-only">
            Villa Ada
          </h1>
          <span className="hero-word hero-word-villa" aria-hidden="true">
            Villa
          </span>
          <HeroFilm copy={e} caption={copy.day.filmCaption} />
          <span className="hero-word hero-word-ada" aria-hidden="true">
            Ada
          </span>
          <div className="hero-intro">
            <p className="hero-lede">
              {e.escape} {e.near}
            </p>
            <div className="hero-actions">
              <StayRequestLink />
              <a className="button-quiet" href="#the-villa">
                {e.explore}
              </a>
            </div>
          </div>
          <ul className="hero-facts">
            <li>{e.distance}</li>
            <li>{copy.hero.capacity}</li>
            {copy.hero.highlights.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>

        {/* 08:00 — the stay */}
        <section
          id="the-villa"
          className="chapter chapter-morning"
          data-phase={phaseOf('the-villa')}
          aria-labelledby="stay-title"
        >
          <div className="shell morning-grid">
            <header className="chapter-head">
              <ChapterMark copy={copy} index={0} />
              <ChapterTitle
                id="stay-title"
                lead={e.stayLead}
                turn={e.stayEmphasis}
              />
            </header>
            <Photo
              className="morning-photo"
              src={property.images.living}
              alt={copy.images.living}
              caption={copy.villa.imageCaption}
              sizes="(max-width: 800px) 92vw, 46vw"
            />
            <div className="morning-copy">
              <p className="lede">{e.stayIntro}</p>
              <dl className="stay-figures">
                {[
                  property.capacity.guests,
                  property.capacity.bedrooms,
                  property.capacity.beds,
                  property.capacity.fullBathrooms,
                ].map((value, index) => (
                  <div key={e.stats[index]}>
                    <dt>{e.stats[index]}</dt>
                    <dd>
                      {value}
                      {index === 3 && property.capacity.additionalWCs > 0 && (
                        <small> + WC</small>
                      )}
                    </dd>
                  </div>
                ))}
              </dl>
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
              </div>
              <details className="amenities">
                <summary>
                  {e.details}
                  <ChevronDown size={18} strokeWidth={1.5} aria-hidden="true" />
                </summary>
                <div className="amenities-groups">
                  {copy.amenities.groups.map((group) => (
                    <div key={group.title}>
                      <h3>{group.title}</h3>
                      <ul>
                        {group.items.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </details>
            </div>
          </div>
        </section>

        {/* 11:00 — pool and wellness */}
        <section
          id="wellness"
          className="chapter chapter-midday"
          data-phase={phaseOf('wellness')}
          aria-labelledby="wellness-title"
        >
          <div className="shell midday-head">
            <header className="chapter-head">
              <ChapterMark copy={copy} index={1} />
              <ChapterTitle
                id="wellness-title"
                lead={copy.wellness.heading.lead}
                turn={copy.wellness.heading.emphasis}
              />
            </header>
            <p className="lede midday-intro">{copy.wellness.intro.join(' ')}</p>
          </div>
          <figure className="midday-pool">
            <PropertyImage
              src={property.images.hero}
              alt={copy.images.hero}
              sizes="100vw"
            />
            <figcaption className="shell">
              <strong>{poolCard.title}</strong> {poolCard.description}
            </figcaption>
          </figure>
          <div className="shell midday-grid">
            <Photo
              className="midday-hot-tub"
              src={property.images.hotTub}
              alt={copy.images.hotTub}
              sizes="(max-width: 800px) 92vw, 40vw"
              caption={
                <>
                  <strong>{hotTubCard.title}</strong> {hotTubCard.description}
                </>
              }
            />
            <Photo
              className="midday-sauna"
              src={property.images.sauna}
              alt={copy.images.sauna}
              sizes="(max-width: 800px) 92vw, 34vw"
              caption={
                <>
                  <strong>{saunaCard.title}</strong> {saunaCard.description}
                </>
              }
            />
            <p className="midday-coda">{copy.wellness.note}</p>
          </div>
        </section>

        {/* 15:00 — outdoor living */}
        <section
          id="outdoors"
          className="chapter chapter-afternoon"
          data-phase={phaseOf('outdoors')}
          aria-labelledby="outdoors-title"
        >
          <div className="shell afternoon-grid">
            <header className="chapter-head afternoon-head">
              <ChapterMark copy={copy} index={2} />
              <ChapterTitle
                id="outdoors-title"
                lead={copy.outdoors.heading.lead}
                turn={copy.outdoors.heading.emphasis}
              />
            </header>
            <Photo
              className="afternoon-lead"
              src={property.images.lounge}
              alt={copy.images.lounge}
              caption={copy.outdoors.leadCaption}
              sizes="(max-width: 800px) 92vw, 58vw"
            />
            <div className="afternoon-copy">
              {copy.outdoors.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
              <ul className="afternoon-places">
                {copy.outdoors.detail.split(' · ').map((place) => (
                  <li key={place}>{place}</li>
                ))}
              </ul>
            </div>
            <Photo
              className="afternoon-inset"
              src={property.images.grill}
              alt={copy.images.grill}
              caption={copy.outdoors.insetCaption}
              sizes="(max-width: 800px) 70vw, 28vw"
            />
            <Photo
              className="afternoon-poolside"
              src={property.images.poolside}
              alt={copy.images.poolside}
              sizes="(max-width: 800px) 92vw, 34vw"
            />
          </div>
        </section>

        {/* 19:30 — golden hour, every photograph */}
        <section
          id="gallery"
          className="chapter chapter-golden"
          data-phase={phaseOf('gallery')}
          aria-labelledby="gallery-title"
        >
          <div className="shell">
            <div className="golden-head">
              <header className="chapter-head">
                <ChapterMark copy={copy} index={3} />
                <ChapterTitle
                  id="gallery-title"
                  lead={copy.gallery.heading.lead}
                  turn={copy.gallery.heading.emphasis}
                />
              </header>
              <p className="lede">{copy.gallery.intro.join(' ')}</p>
              <figure className="photo golden-still">
                <div className="photo-frame">
                  {/* oxlint-disable-next-line next/no-img-element -- the film poster is already a sized WebP */}
                  <img
                    className="cover-image"
                    src={property.videoPoster}
                    alt={copy.day.filmCaption}
                    width={720}
                    height={1280}
                    loading="lazy"
                    decoding="async"
                  />
                </div>
              </figure>
            </div>
            <Gallery images={gallery} copy={copy.gallery} />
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
            <header className="chapter-head">
              <ChapterMark copy={copy} index={4} />
              <ChapterTitle
                id="inside-title"
                lead={copy.villa.heading.lead}
                turn={copy.villa.heading.emphasis}
              />
            </header>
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

        {/* 23:00 — find us, get in touch */}
        <section
          id="location"
          className="chapter chapter-night"
          data-phase={phaseOf('location')}
          aria-labelledby="night-title"
        >
          <div className="shell night-grid">
            <header className="chapter-head night-head">
              <ChapterMark copy={copy} index={5} />
              <ChapterTitle
                id="night-title"
                lead={e.finalLead}
                turn={e.finalEmphasis}
              />
            </header>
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
