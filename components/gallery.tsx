'use client';

import { ChevronLeft, ChevronRight, LayoutGrid, X } from 'lucide-react';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { photoSizes } from '@/src/data/photo-sizes';
import type { Dictionary } from '@/src/i18n/dictionaries';
import { PropertyImage, photoSrcSet } from './property-image';

type GalleryImage = { src: string; alt: string };

/** The full set is kept together by space, in this order. */
const groups = ['wellness', 'outdoors', 'interiors', 'winter'] as const;
type Group = (typeof groups)[number];

function groupOf(src: string): Group {
  if (src.includes('winter-')) return 'winter';
  if (src.includes('outdoor-')) return 'outdoors';
  if (/pool|hot-tub|sauna/.test(src)) return 'wellness';
  return 'interiors';
}

/** What the dialog shows. A photograph remembers whether closing it returns to the full set. */
type View =
  | { kind: 'closed' }
  | { kind: 'all' }
  | { kind: 'photo'; position: number; from: 'page' | 'all' };

const closed: View = { kind: 'closed' };

function aspectOf(src: string) {
  const [width, height] = photoSizes[src];
  return { '--aspect': width / height } as React.CSSProperties;
}

export function Gallery({
  images,
  album,
  copy,
}: {
  images: readonly GalleryImage[];
  /** Rows of the edited selection shown on the page. */
  album: readonly (readonly string[])[];
  copy: Dictionary['gallery'];
}) {
  /** Every photograph in the order the viewer steps through. */
  const ordered = useMemo(
    () =>
      groups.flatMap((group) =>
        images.filter((image) => groupOf(image.src) === group),
      ),
    [images],
  );
  const total = ordered.length;

  const [view, setView] = useState<View>(closed);
  const dialog = useRef<HTMLDialogElement>(null);
  const opener = useRef<HTMLButtonElement | null>(null);
  const lastSeen = useRef<number | null>(null);
  const touchStart = useRef<{ x: number; y: number } | null>(null);
  const isOpen = view.kind !== 'closed';
  const position = view.kind === 'photo' ? view.position : null;

  const move = useCallback(
    (direction: number) =>
      setView((current) =>
        current.kind === 'photo'
          ? {
              ...current,
              position: (current.position + direction + total) % total,
            }
          : current,
      ),
    [total],
  );
  /** One step back: from a photograph to the full set it came from, otherwise to the page. */
  const back = () => {
    if (view.kind === 'photo' && view.from === 'all') {
      lastSeen.current = view.position;
      setView({ kind: 'all' });
    } else setView(closed);
  };

  useEffect(() => {
    const node = dialog.current;
    if (!isOpen || !node) return;
    const overflow = document.body.style.overflow;
    node.showModal();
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

  // Swapping the dialog's content drops the focused button, so focus is placed again.
  useEffect(() => {
    const node = dialog.current;
    if (view.kind === 'closed' || !node) return;
    const thumbnail =
      view.kind === 'all' && lastSeen.current !== null
        ? node.querySelector<HTMLElement>(
            `[data-position="${lastSeen.current}"]`,
          )
        : null;
    lastSeen.current = null;
    if (thumbnail) {
      thumbnail.scrollIntoView({ block: 'center', behavior: 'instant' });
      thumbnail.focus({ preventScroll: true });
    } else node.querySelector<HTMLElement>('[data-close]')?.focus();
  }, [view.kind]);

  // Warm the neighbouring photographs so stepping through never shows an empty frame.
  useEffect(() => {
    if (position === null) return;
    for (const step of [1, -1]) {
      const preload = new Image();
      preload.sizes = '90vw';
      preload.srcset = photoSrcSet(
        ordered[(position + step + total) % total].src,
      );
    }
  }, [position, ordered, total]);

  const thumbnail = (
    image: GalleryImage,
    index: number,
    from: 'page' | 'all',
    sizes: string,
  ) => (
    <button
      type="button"
      className="gallery-item"
      data-position={index}
      aria-label={`${copy.openPhotograph}: ${image.alt}`}
      onClick={(event) => {
        if (from === 'page') opener.current = event.currentTarget;
        setView({ kind: 'photo', position: index, from });
      }}
    >
      <PropertyImage {...image} className="gallery-image" sizes={sizes} />
    </button>
  );

  const shown = position === null ? null : ordered[position];

  return (
    <>
      <div className="album">
        {album.map((row) => (
          <div className="album-row" key={row[0]}>
            {row.map((src) => {
              const index = ordered.findIndex((image) => image.src === src);
              return (
                <figure key={src} style={aspectOf(src)}>
                  {thumbnail(
                    ordered[index],
                    index,
                    'page',
                    '(max-width: 899px) 92vw, 50vw',
                  )}
                  {groupOf(src) === 'winter' && (
                    <figcaption>{copy.winterTaken}</figcaption>
                  )}
                </figure>
              );
            })}
          </div>
        ))}
        <button
          type="button"
          className="button button-large album-all"
          onClick={(event) => {
            opener.current = event.currentTarget;
            setView({ kind: 'all' });
          }}
        >
          {copy.seeAll.replace('{count}', String(total))}
        </button>
      </div>
      <dialog
        ref={dialog}
        className={`lightbox lightbox-${view.kind}`}
        aria-label={copy.lightboxAria}
        onCancel={(event) => {
          event.preventDefault();
          back();
        }}
        onClose={() => setView(closed)}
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
          {view.kind === 'photo' ? (
            <button
              type="button"
              className="lightbox-show-all"
              onClick={() => {
                lastSeen.current = view.position;
                setView({ kind: 'all' });
              }}
            >
              <LayoutGrid size={18} strokeWidth={1.5} aria-hidden="true" />
              {copy.label}
            </button>
          ) : (
            <h2>{copy.label}</h2>
          )}
          <button
            type="button"
            className="icon-button"
            data-close
            onClick={() => setView(closed)}
            aria-label={copy.close}
          >
            <X aria-hidden="true" />
          </button>
        </div>
        {view.kind === 'all' && (
          <div className="lightbox-groups">
            {groups.map((group) => (
              <section key={group}>
                <h3>{copy.groups[group]}</h3>
                <div className="gallery-masonry">
                  {ordered.map((image, index) =>
                    groupOf(image.src) === group ? (
                      <div key={image.src}>
                        {thumbnail(
                          image,
                          index,
                          'all',
                          '(max-width: 899px) 46vw, 30vw',
                        )}
                      </div>
                    ) : null,
                  )}
                </div>
              </section>
            ))}
          </div>
        )}
        {shown && position !== null && (
          <>
            <button
              className="lightbox-prev icon-button"
              type="button"
              onClick={() => move(-1)}
              aria-label={copy.previous}
            >
              <ChevronLeft aria-hidden="true" />
            </button>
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
                  {position + 1} {copy.of} {total}
                </span>
              </figcaption>
            </figure>
            <button
              className="lightbox-next icon-button"
              type="button"
              onClick={() => move(1)}
              aria-label={copy.next}
            >
              <ChevronRight aria-hidden="true" />
            </button>
          </>
        )}
      </dialog>
    </>
  );
}
