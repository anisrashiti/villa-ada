'use client';

import { useState } from 'react';
import { places, type PlaceId } from '@/src/config/places';
import type { Dictionary } from '@/src/i18n/dictionaries';
import { PropertyImage } from './property-image';

/** The villa from the air at dusk. The last light falls on the place you choose. */
export function VillaFromAbove({ copy }: { copy: Dictionary['aerial'] }) {
  const [chosen, setChosen] = useState<PlaceId>('pool');
  const place = places.find(({ id }) => id === chosen) ?? places[0];
  const { name, text, alt } = copy.places[chosen];

  return (
    <div className="aerial">
      <div className="aerial-plan">
        <PropertyImage
          src="/images/aerial-plan.jpeg"
          alt={copy.planAlt}
          sizes="(max-width: 899px) 100vw, 46vw"
        />
        <div
          className="aerial-dusk"
          style={
            {
              '--light-x': `${place.x}%`,
              '--light-y': `${place.y}%`,
              '--light-reach': `${place.reach}cqw`,
            } as React.CSSProperties
          }
        />
        {/* The names on the picture repeat the list, which is what keyboards and screen readers use. */}
        <div className="aerial-pins" aria-hidden="true">
          {places.map(({ id, x, y }) => (
            <button
              key={id}
              type="button"
              tabIndex={-1}
              className={id === chosen ? 'is-chosen' : undefined}
              style={{ left: `${x}%`, top: `${y}%` }}
              onClick={() => setChosen(id)}
            >
              <span>{copy.places[id].pin}</span>
            </button>
          ))}
        </div>
      </div>
      <div className="aerial-place" aria-live="polite">
        <p>
          <strong>{name}</strong> {text}
        </p>
        <div className="photo-frame">
          <PropertyImage
            key={chosen}
            src={place.photo}
            alt={alt}
            sizes="(max-width: 899px) 92vw, 38vw"
          />
        </div>
      </div>
      <ul className="aerial-list" aria-label={copy.choose}>
        {places.map(({ id }) => (
          <li key={id}>
            <button
              type="button"
              aria-pressed={id === chosen}
              onClick={() => setChosen(id)}
            >
              {copy.places[id].name}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
