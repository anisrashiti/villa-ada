'use client';

import { Pause, Play } from 'lucide-react';
import { property } from '@/src/config/property';
import type { Dictionary } from '@/src/i18n/dictionaries';
import { useAmbientVideo } from './use-ambient-video';

export function HeroFilm({
  copy,
  caption,
}: {
  copy: Dictionary['editorial'];
  caption: string;
}) {
  const { video, playing, failed, toggle, events } = useAmbientVideo(
    property.video,
  );
  return (
    <figure className="hero-film">
      <div className="hero-film-frame">
        <video
          ref={video}
          poster={property.videoPoster}
          autoPlay
          muted
          loop
          playsInline
          preload="none"
          aria-label={copy.film}
          {...events}
        />
        <div className="film-shade" />
      </div>
      <figcaption>{caption}</figcaption>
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
    </figure>
  );
}
