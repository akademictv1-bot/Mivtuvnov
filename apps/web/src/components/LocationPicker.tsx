'use client';
import dynamic from 'next/dynamic';
import { Coords } from '@mivtuvnov/shared';

// Leaflet precisa de `window`: só carrega no browser.
const LocationMap = dynamic(() => import('./LocationMap'), {
  ssr: false,
  loading: () => <div className="h-80 animate-pulse rounded-2xl bg-line" aria-label="A carregar o mapa" />,
});

export function LocationPicker(props: { value: Coords | null; onChange: (c: Coords) => void; height?: number }) {
  return <LocationMap {...props} />;
}
