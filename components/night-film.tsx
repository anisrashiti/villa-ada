'use client';

import { Pause, Play } from 'lucide-react';
import { property } from '@/src/config/property';
import type { Dictionary } from '@/src/i18n/dictionaries';
import { useAmbientVideo } from './use-ambient-video';

/** The day's last frame: the pool on a snowy night, answering the opening film. */
export function NightFilm({
  label,
  caption,
  pause,
  play,
}: {
  label: string;
  caption: string;
  pause: Dictionary['editorial']['pause'];
  play: Dictionary['editorial']['play'];
}) {
  const { video, playing, failed, toggle, events } = useAmbientVideo(
    property.nightFilm.src,
  );
  return (
    <figure className="photo night-film">
      <div className="photo-frame">
        <video
          ref={video}
          className="cover-image"
          poster={property.nightFilm.poster}
          muted
          loop
          playsInline
          preload="none"
          aria-label={label}
          {...events}
        />
        {!failed && (
          <button
            type="button"
            className="film-toggle"
            aria-label={playing ? pause : play}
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
      <figcaption>{caption}</figcaption>
    </figure>
  );
}
