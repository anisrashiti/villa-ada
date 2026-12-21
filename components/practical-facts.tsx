import { ChevronDown } from 'lucide-react';
import { whatsappHref } from '@/src/config/chapters';
import { practicalTopics, property } from '@/src/config/property';
import type { Dictionary, Locale } from '@/src/i18n/dictionaries';

/** Shows what the owner has confirmed; everything still open becomes one question to ask. */
export function PracticalFacts({
  locale,
  copy,
}: {
  locale: Locale;
  copy: Dictionary;
}) {
  const { practical } = copy;
  const confirmed = practicalTopics.flatMap((topic) => {
    const fact = property.practical[topic];
    return fact ? [{ topic, fact: fact[locale] }] : [];
  });
  const open = practicalTopics.filter((topic) => !property.practical[topic]);

  return (
    <div className="practical">
      <h3>{practical.title}</h3>
      <dl>
        {confirmed.map(({ topic, fact }) => (
          <div key={topic}>
            <dt>{practical.topics[topic].name}</dt>
            <dd>{fact}</dd>
          </div>
        ))}
        {open.length > 0 && (
          <div>
            <dt>{practical.askTitle}</dt>
            <dd>
              {open.map((topic) => practical.topics[topic].asked).join(', ')}.
              <a
                className="text-link"
                href={whatsappHref(
                  property.contact.whatsappUrl,
                  copy.day.whatsappText,
                )}
                target="_blank"
                rel="noopener noreferrer"
              >
                {copy.day.whatsappCta}
                <span className="sr-only">{copy.booking.opensNewTab}</span>
              </a>
            </dd>
          </div>
        )}
      </dl>
      <details className="amenities">
        <summary>
          {copy.editorial.details}
          <ChevronDown size={18} strokeWidth={1.5} aria-hidden="true" />
        </summary>
        <div className="amenities-groups">
          {copy.amenities.groups.map((group) => (
            <div key={group.title}>
              <h4>{group.title}</h4>
              <ul>
                {group.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </details>
    </div>
  );
}
