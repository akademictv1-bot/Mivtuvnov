'use client';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';
import { useEffect } from 'react';
import { MapContainer, Marker, TileLayer, useMap, useMapEvents } from 'react-leaflet';
import { Coords, DEFAULT_MAP_CENTER } from '@mivtuvnov/shared';

// Pino VERDE (nunca vermelho). divIcon evita o problema dos ícones por omissão do Leaflet com bundlers.
const pin = L.divIcon({
  className: '',
  html: '<div style="width:22px;height:22px;border-radius:50% 50% 50% 0;background:#00A651;border:3px solid #fff;box-shadow:0 1px 4px rgba(0,0,0,.4);transform:rotate(-45deg)"></div>',
  iconSize: [22, 22], iconAnchor: [11, 22],
});

function Clicks({ onChange }: { onChange: (c: Coords) => void }) {
  useMapEvents({ click: (e) => onChange({ lat: e.latlng.lat, lng: e.latlng.lng }) });
  return null;
}
function Recenter({ value }: { value: Coords | null }) {
  const map = useMap();
  useEffect(() => { if (value) map.setView([value.lat, value.lng], Math.max(map.getZoom(), 15)); }, [value, map]);
  return null;
}

// Só mostra/escolhe o local da denúncia. Zonas agregadas virão do servidor (PostGIS) — nunca geo em JavaScript.
export default function LocationMap({ value, onChange, height = 320 }: { value: Coords | null; onChange: (c: Coords) => void; height?: number }) {
  const c = value ?? DEFAULT_MAP_CENTER; // Chimoio
  return (
    <MapContainer center={[c.lat, c.lng]} zoom={value ? 15 : 13} style={{ height, width: '100%', borderRadius: 16 }} scrollWheelZoom>
      <TileLayer attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>' url="https://tile.openstreetmap.org/{z}/{x}/{y}.png" />
      <Clicks onChange={onChange} />
      <Recenter value={value} />
      {value && (
        <Marker position={[value.lat, value.lng]} icon={pin} draggable
          eventHandlers={{ dragend: (e) => { const p = (e.target as L.Marker).getLatLng(); onChange({ lat: p.lat, lng: p.lng }); } }} />
      )}
    </MapContainer>
  );
}
