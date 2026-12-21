'use client';

import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { useCallback, useEffect, useRef, useState } from 'react';
import type { Dictionary } from '@/src/i18n/dictionaries';
import { PropertyImage } from './property-image';

type GalleryImage = { src: string; alt: string };

/** Every photograph is on the page, kept together by space in this order; nothing hides behind a control. */
const groups = ['wellness', 'outdoors', 'interiors', 'winter'] as const;
type Group = (typeof groups)[number];

function groupOf(src: string): Group {
  if (src.includes('winter-')) return 'winter';
  if (src.includes('outdoor-')) return 'outdoors';
  if (/pool|hot-tub|sauna/.test(src)) return 'wellness';
  return 'interiors';
}

export function Gallery({
  images,
  copy,
}: {
  images: readonly GalleryImage[];
  copy: Dictionary['gallery'];
}) {
  /** Page order, which the lightbox steps through. */
  const order = groups.flatMap((group) =>
    images.flatMap((image, index) =>
      groupOf(image.src) === group ? [index] : [],
    ),
  );

  /** Position in `order` of the open photograph. */
  const [active, setActive] = useState<number | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);
  const opener = useRef<HTMLButtonElement | null>(null);
  const touchStart = useRef<{ x: number; y: number } | null>(null);
  const isOpen = active !== null;
  const total = order.length;
  const close = useCallback(() => setActive(null), []);
  const move = useCallback(
    (direction: number) =>
      setActive((index) =>
        index === null ? null : (index + direction + total) % total,
      ),
    [total],
  );

  useEffect(() => {
    const node = dialog.current;
    if (!isOpen || !node) {
      node?.close();
      return;
    }
    const overflow = document.body.style.overflow;
    node.showModal();
    closeButton.current?.focus();
    document.body.style.overflow = 'hidden';
    const keydown = (event: KeyboardEvent) => {
      if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
        event.preventDefault();
        move(event.key === 'ArrowLeft' ? -1 : 1);
      }
    };
    node.addEventListener('keydown', keydown);
    return () => {
      node.removeEventListener('keydown', keydown);
      node.close();
      document.body.style.overflow = overflow;
      opener.current?.focus({ preventScroll: true });
    };
  }, [isOpen, move]);

  // Warm the neighbouring photographs so stepping through never shows an empty frame.
  useEffect(() => {
    if (active === null || total < 2) return;
    for (const step of [1, -1]) {
      const base = images[order[(active + step + total) % total]].src
        .replace('/images/', '/images/optimized/')
        .replace('.jpeg', '');
      const preload = new Image();
      preload.sizes = '90vw';
      preload.srcset = `${base}-480.webp 480w, ${base}-960.webp 960w, ${base}-1200.webp 1200w, ${base}-1600.webp 1600w`;
    }
  }, [active, images, order, total]);

  const shown = active === null ? null : images[order[active]];

  return (
    <>
      <div className="gallery-masonry">
        {order.map((index, position) => (
          <button
            className="gallery-item"
            key={images[index].src}
            type="button"
            onClick={(event) => {
              opener.current = event.currentTarget;
              setActive(position);
            }}
            aria-label={`${copy.openPhotograph} ${position + 1} ${copy.of} ${total}: ${images[index].alt}`}
          >
            <PropertyImage
              {...images[index]}
              className="gallery-image"
              sizes="(max-width: 899px) 46vw, 30vw"
            />
          </button>
        ))}
      </div>
      <p className="gallery-close">{copy.bottomNote}</p>
      <dialog
        ref={dialog}
        className="lightbox"
        aria-label={copy.lightboxAria}
        onCancel={close}
        onClose={close}
        onTouchStart={(event) => {
          const touch = event.changedTouches[0];
          touchStart.current = touch
            ? { x: touch.clientX, y: touch.clientY }
            : null;
        }}
        onTouchEnd={(event) => {
          const start = touchStart.current;
          const end = event.changedTouches[0];
          if (
            start &&
            end &&
            Math.abs(end.clientX - start.x) > 55 &&
            Math.abs(end.clientX - start.x) > Math.abs(end.clientY - start.y)
          )
            move(end.clientX > start.x ? -1 : 1);
          touchStart.current = null;
        }}
      >
        <div className="lightbox-top">
          <span>
            Villa Ada <i>/</i> {copy.closerLook}
          </span>
          <button
            ref={closeButton}
            type="button"
            onClick={close}
            aria-label={copy.close}
          >
            <X aria-hidden="true" />
          </button>
        </div>
        <button
          className="lightbox-prev"
          type="button"
          onClick={() => move(-1)}
          aria-label={copy.previous}
        >
          <ChevronLeft aria-hidden="true" />
        </button>
        {active !== null && shown && (
          <figure className="lightbox-figure">
            <div className="lightbox-image-wrap">
              <PropertyImage
                {...shown}
                sizes="90vw"
                className="lightbox-image"
                priority
              />
            </div>
            <figcaption aria-live="polite">
              <span>{shown.alt}</span>
              <span className="lightbox-counter">
                {String(active + 1).padStart(2, '0')} /{' '}
                {String(total).padStart(2, '0')}
              </span>
            </figcaption>
          </figure>
        )}
        <button
          className="lightbox-next"
          type="button"
          onClick={() => move(1)}
          aria-label={copy.next}
        >
          <ChevronRight aria-hidden="true" />
        </button>
      </dialog>
    </>
  );
}
