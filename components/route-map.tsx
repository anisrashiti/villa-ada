'use client';

import { useState } from 'react';
import { property } from '@/src/config/property';
import type { Dictionary } from '@/src/i18n/dictionaries';

/** The map costs about a megabyte and sends data to Google, so it waits for a tap. */
export function RouteMap({ copy }: { copy: Dictionary['location'] }) {
  const [shown, setShown] = useState(false);
  if (!shown)
    return (
      <button
        type="button"
        className="button button-outline"
        onClick={() => setShown(true)}
      >
        {copy.showMap}
      </button>
    );
  return (
    <div className="destination-map">
      <iframe
        src={property.location.embedUrl}
        title={copy.mapTitle}
        referrerPolicy="no-referrer-when-downgrade"
        allowFullScreen
      />
    </div>
  );
}
