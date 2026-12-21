/* oxlint-disable next/no-img-element -- Local pre-optimized WebP assets use responsive sources without a runtime image service. */
import { photoSizes } from '@/src/data/photo-sizes';

type PropertyImageProps = {
  src: string;
  alt: string;
  sizes: string;
  className?: string;
  priority?: boolean;
};

const widths = [480, 960, 1200, 1600];

const optimized = (src: string) =>
  src.replace('/images/', '/images/optimized/').replace('.jpeg', '');

export function photoSrcSet(src: string) {
  return widths
    .map((width) => `${optimized(src)}-${width}.webp ${width}w`)
    .join(', ');
}

export function PropertyImage({
  src,
  alt,
  sizes,
  className = 'cover-image',
  priority = false,
}: PropertyImageProps) {
  const [width, height] = photoSizes[src] ?? [];
  return (
    <img
      src={`${optimized(src)}-1600.webp`}
      srcSet={photoSrcSet(src)}
      sizes={sizes}
      width={width}
      height={height}
      alt={alt}
      className={className}
      loading={priority ? 'eager' : 'lazy'}
      fetchPriority={priority ? 'high' : undefined}
      decoding="async"
    />
  );
}
