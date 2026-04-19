"use client";

import Map, { Marker } from "react-map-gl/mapbox";
import "mapbox-gl/dist/mapbox-gl.css";

type Props = {
  lat: number;
  lon: number;
  label: string;
};

export default function DestinationMapInner({ lat, lon, label }: Props) {
  const token = process.env.NEXT_PUBLIC_MAPBOX_ACCESS_TOKEN;
  if (!token) {
    const delta = 0.08;
    const left = lon - delta;
    const bottom = lat - delta;
    const right = lon + delta;
    const top = lat + delta;
    const src = `https://www.openstreetmap.org/export/embed.html?bbox=${left}%2C${bottom}%2C${right}%2C${top}&layer=mapnik&marker=${lat}%2C${lon}`;
    return (
      <div className="overflow-hidden rounded-xl border border-slate-200 shadow-soft dark:border-slate-800">
        <iframe title={`Map of ${label}`} src={src} className="h-[320px] w-full" loading="lazy" />
        <p className="border-t border-slate-200 bg-white px-3 py-2 text-xs text-muted dark:border-slate-800 dark:bg-slate-900">
          Add <code className="font-mono">NEXT_PUBLIC_MAPBOX_ACCESS_TOKEN</code> for the interactive Mapbox GL map.
        </p>
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-xl border border-slate-200 shadow-soft dark:border-slate-800">
      <Map
        mapboxAccessToken={token}
        initialViewState={{ latitude: lat, longitude: lon, zoom: 10.5 }}
        style={{ width: "100%", height: 320 }}
        mapStyle="mapbox://styles/mapbox/streets-v12"
        attributionControl
      >
        <Marker longitude={lon} latitude={lat} anchor="bottom">
          <div className="rounded-full bg-primary px-2 py-1 text-[10px] font-semibold text-white shadow-lg">{label}</div>
        </Marker>
      </Map>
    </div>
  );
}
