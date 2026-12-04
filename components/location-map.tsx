'use client';

import { MapPin } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { property } from '@/src/config/property';
import type { Dictionary } from '@/src/i18n/dictionaries';

function formatCoordinate(value: number, positive: string, negative: string) {
  return `${Math.abs(value).toFixed(4)}° ${value >= 0 ? positive : negative}`;
}

export function LocationMap({
  copy,
}: {
  copy: Dictionary['location'];
}) {
  const [showMap, setShowMap] = useState(false);
  const frame = useRef<HTMLIFrameElement>(null);
  useEffect(() => {
    if (showMap) frame.current?.focus();
  }, [showMap]);
  const { latitude, longitude, embedUrl } = property.location;

  if (showMap) {
    return (
      <div className="destination-map is-live">
        <iframe
          ref={frame}
          src={embedUrl}
          title={copy.mapTitle}
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
        />
      </div>
    );
  }

  return (
    <div className="destination-map location-card">
      <MapPin
        className="location-card-pin"
        size={22}
        strokeWidth={1.4}
        aria-hidden="true"
      />
      <p className="location-card-coords">
        <span className="sr-only">{copy.coordinates}: </span>
        {formatCoordinate(latitude, 'N', 'S')}
        <span aria-hidden="true"> · </span>
        {formatCoordinate(longitude, 'E', 'W')}
      </p>
      <p className="location-card-place">{copy.short}</p>
      <button
        type="button"
        className="location-card-button"
        onClick={() => setShowMap(true)}
      >
        {copy.showMap}
      </button>
    </div>
  );
}
