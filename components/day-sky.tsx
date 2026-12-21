'use client';

import { useEffect, useRef, useState } from 'react';
import { chapterTargets, skySections } from '@/src/config/chapters';
import type { Dictionary } from '@/src/i18n/dictionaries';

/** Clock hour of each chapter, used to place it on the rail in proportion to the real day. */
function toHours(time: string) {
  const [hours, minutes] = time.split(':').map(Number);
  return hours + minutes / 60;
}

function railStops(chapters: Dictionary['day']['chapters']) {
  const hours = chapters.map((chapter) => toHours(chapter.time));
  const span = hours[hours.length - 1] - hours[0];
  return hours.map((hour) => (hour - hours[0]) / span);
}

/**
 * Drives the page "sky": the section crossing the middle of the viewport sets
 * html[data-phase], which CSS turns into the page colours. Also renders the
 * day rail, whose sun travels through the day in step with the scroll.
 */
export function DaySky({ copy }: { copy: Dictionary['day'] }) {
  const [active, setActive] = useState(-1);
  const sun = useRef<HTMLSpanElement>(null);
  const stops = railStops(copy.chapters);

  useEffect(() => {
    const root = document.documentElement;
    const stops = railStops(copy.chapters);
    const sections = chapterTargets.map(({ id }) =>
      document.getElementById(id),
    );
    const skies = skySections.map(({ id, phase }) => ({
      phase,
      section: document.getElementById(id),
    }));
    root.classList.add('has-sky');
    let frame = 0;
    let current = -2;
    let phase = '';

    const update = () => {
      frame = 0;
      const probe = window.scrollY + window.innerHeight * 0.5;
      const tops = sections.map((section) =>
        section ? section.getBoundingClientRect().top + window.scrollY : 0,
      );
      let index = -1;
      tops.forEach((top, i) => {
        if (probe >= top) index = i;
      });
      if (index !== current) {
        current = index;
        setActive(index);
      }
      // The lowest section already past the middle of the screen gives its colour.
      const middle = window.innerHeight * 0.5;
      let lowest = -Infinity;
      let next = 'film';
      for (const sky of skies) {
        const top = sky.section?.getBoundingClientRect().top ?? Infinity;
        if (top <= middle && top > lowest) {
          lowest = top;
          next = sky.phase;
        }
      }
      if (next !== phase) {
        phase = next;
        root.dataset.phase = phase;
      }
      let position = 0;
      if (index >= 0) {
        const start = tops[index];
        const end =
          tops[index + 1] ??
          document.documentElement.scrollHeight - window.innerHeight * 0.5;
        const fraction = Math.min(
          Math.max((probe - start) / Math.max(end - start, 1), 0),
          1,
        );
        const from = stops[index];
        const to = stops[index + 1] ?? 1;
        position = from + (to - from) * fraction;
      }
      sun.current?.style.setProperty('--sun', position.toFixed(4));
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      root.classList.remove('has-sky');
      delete root.dataset.phase;
    };
  }, [copy.chapters]);

  return (
    <nav
      className={`day-rail ${active >= 0 ? 'is-shown' : ''}`}
      aria-label={copy.rail}
    >
      <ol>
        {copy.chapters.map((chapter, index) => (
          <li
            key={chapter.time}
            style={{ '--at': stops[index] } as React.CSSProperties}
          >
            <a
              href={`#${chapterTargets[index].id}`}
              aria-current={active === index ? 'step' : undefined}
            >
              <time>{chapter.time}</time>
              <span>{chapter.topic}</span>
            </a>
          </li>
        ))}
      </ol>
      <span className="day-rail-sun" ref={sun} aria-hidden="true" />
    </nav>
  );
}
