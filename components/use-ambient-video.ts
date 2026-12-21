'use client';

import { useEffect, useRef, useState } from 'react';

/**
 * A muted, looping film that plays only while it is on screen, after the page
 * has loaded, and never under reduced motion or data saving. The poster carries
 * the frame until then; `src` is attached only when playback starts, so a
 * visitor who never plays it never downloads it.
 */
export function useAmbientVideo({
  src,
  wideSrc = src,
}: {
  src: string;
  /** Sharper file for screens where the film is shown large. */
  wideSrc?: string;
}) {
  const video = useRef<HTMLVideoElement>(null);
  const manuallyPaused = useRef(false);
  const attachSource = useRef(() => {});
  const [playing, setPlaying] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const node = video.current;
    if (!node) return;
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const connection = (
      navigator as Navigator & { connection?: { saveData?: boolean } }
    ).connection;
    const attach = () => {
      node.src ||= window.matchMedia('(min-width: 900px)').matches
        ? wideSrc
        : src;
    };
    attachSource.current = attach;
    let visible = false;
    let pageLoaded = document.readyState === 'complete';
    const sync = () => {
      if (
        !pageLoaded ||
        !visible ||
        motion.matches ||
        connection?.saveData ||
        document.hidden ||
        manuallyPaused.current
      )
        node.pause();
      else {
        attach();
        void node.play().catch(() => setPlaying(false));
      }
    };
    const observer = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        sync();
      },
      { threshold: 0.05 },
    );
    observer.observe(node);
    motion.addEventListener('change', sync);
    document.addEventListener('visibilitychange', sync);
    const onLoad = () => {
      pageLoaded = true;
      sync();
    };
    if (!pageLoaded) window.addEventListener('load', onLoad, { once: true });
    return () => {
      window.removeEventListener('load', onLoad);
      observer.disconnect();
      motion.removeEventListener('change', sync);
      document.removeEventListener('visibilitychange', sync);
      node.pause();
    };
  }, [src, wideSrc]);

  const toggle = () => {
    const node = video.current;
    if (!node) return;
    manuallyPaused.current = playing;
    if (playing) node.pause();
    else {
      attachSource.current();
      void node.play().catch(() => setPlaying(false));
    }
  };

  return {
    video,
    playing,
    failed,
    toggle,
    events: {
      onPlay: () => setPlaying(true),
      onPause: () => setPlaying(false),
      onError: () => {
        setFailed(true);
        setPlaying(false);
      },
    },
  };
}
