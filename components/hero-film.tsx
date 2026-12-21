'use client';

import { Pause, Play } from 'lucide-react';
import { property } from '@/src/config/property';
import type { Dictionary } from '@/src/i18n/dictionaries';
import { PropertyImage } from './property-image';
import { useAmbientVideo } from './use-ambient-video';

export function HeroFilm({
  copy,
  alt,
}: {
  copy: Dictionary['editorial'];
  alt: string;
}) {
  const { video, playing, failed, toggle, events } = useAmbientVideo(
    property.film,
  );
  return (
    <div className="hero-film">
      {/* The film's own first frame: it paints first and stays if the film cannot play. */}
      <PropertyImage
        src="/images/film-still.jpeg"
        alt={alt}
        // Phones get a lighter frame: the film covers it within a moment.
        sizes="(max-width: 899px) 66vw, 54vw"
        priority
      />
      <video
        ref={video}
        muted
        loop
        playsInline
        preload="none"
        aria-label={copy.film}
        {...events}
      />
      {!failed && (
        <button
          type="button"
          className="film-toggle"
          aria-label={playing ? copy.pause : copy.play}
          onClick={toggle}
        >
          {playing ? (
            <Pause size={16} aria-hidden="true" />
          ) : (
            <Play size={16} aria-hidden="true" />
          )}
        </button>
      )}
    </div>
  );
}
