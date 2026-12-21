import { reviews } from '@/src/data/reviews';
import type { Dictionary } from '@/src/i18n/dictionaries';

/** Stays off the page until there is a real review in src/data/reviews.ts. */
export function ReviewsSection({ copy }: { copy: Dictionary['reviews'] }) {
  if (reviews.length === 0) return null;

  return (
    <section className="chapter reviews" aria-labelledby="reviews-title">
      <div className="shell">
        <h2 id="reviews-title" className="chapter-title">
          {copy.heading}
        </h2>
        <div className="reviews-list">
          {reviews.map((review) => (
            <figure key={`${review.guestName}-${review.quote}`}>
              <blockquote>{review.quote}</blockquote>
              <figcaption>
                {[review.guestName, review.stayDate, review.source]
                  .filter(Boolean)
                  .join(', ')}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
