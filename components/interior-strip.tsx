'use client';

import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useRef } from 'react';
import { PropertyImage } from './property-image';

type StripPhoto = { src: string; caption: string };

/**
 * A horizontal walk through the rooms. Touch users swipe; mouse users get
 * previous/next controls, since a wheel cannot scroll sideways easily.
 */
export function InteriorStrip({
  photos,
  label,
  hint,
  previous,
  next,
}: {
  photos: readonly StripPhoto[];
  label: string;
  hint: string;
  previous: string;
  next: string;
}) {
  const strip = useRef<HTMLUListElement>(null);
  const step = (direction: number) => {
    const node = strip.current;
    if (!node) return;
    const item = node.querySelector('li');
    const distance = item ? item.getBoundingClientRect().width + 24 : 400;
    const reduce = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;
    node.scrollBy({
      left: direction * distance,
      behavior: reduce ? 'auto' : 'smooth',
    });
  };

  return (
    <div className="evening-walk">
      <ul ref={strip} className="evening-strip" aria-label={label}>
        {photos.map((photo) => (
          <li key={photo.src}>
            <figure className="photo">
              <div className="photo-frame">
                {/* The caption below describes the room, so the image itself stays silent. */}
                <PropertyImage
                  src={photo.src}
                  alt=""
                  sizes="(max-width: 800px) 78vw, 30vw"
                />
              </div>
              <figcaption>{photo.caption}</figcaption>
            </figure>
          </li>
        ))}
      </ul>
      <div className="shell evening-controls">
        <p className="evening-hint" aria-hidden="true">
          {hint}
        </p>
        <div className="evening-buttons">
          <button type="button" onClick={() => step(-1)} aria-label={previous}>
            <ChevronLeft size={20} strokeWidth={1.5} aria-hidden="true" />
          </button>
          <button type="button" onClick={() => step(1)} aria-label={next}>
            <ChevronRight size={20} strokeWidth={1.5} aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}
