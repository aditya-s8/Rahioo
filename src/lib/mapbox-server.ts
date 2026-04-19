const MAPBOX_TOKEN = process.env.MAPBOX_ACCESS_TOKEN;

export function mapboxConfigured() {
  return Boolean(MAPBOX_TOKEN);
}

export async function mapboxForwardGeocode(query: string) {
  if (!MAPBOX_TOKEN) return null;
  const url = `https://api.mapbox.com/geocoding/v5/mapbox.places/${encodeURIComponent(query)}.json?limit=1&access_token=${MAPBOX_TOKEN}`;
  const res = await fetch(url);
  if (!res.ok) return null;
  const data = (await res.json()) as {
    features?: { center: [number, number]; place_name?: string; text?: string }[];
  };
  const f = data.features?.[0];
  if (!f?.center) return null;
  return { lon: f.center[0], lat: f.center[1], label: f.place_name ?? f.text ?? query };
}

export async function mapboxPoiSearch(query: string, proximity?: { lon: number; lat: number }) {
  if (!MAPBOX_TOKEN) return [];
  const proximityParam = proximity ? `&proximity=${proximity.lon},${proximity.lat}` : "";
  const url = `https://api.mapbox.com/geocoding/v5/mapbox.places/${encodeURIComponent(query)}.json?types=poi&limit=10&access_token=${MAPBOX_TOKEN}${proximityParam}`;
  const res = await fetch(url);
  if (!res.ok) return [];
  const data = (await res.json()) as {
    features?: {
      id: string;
      text?: string;
      place_name?: string;
      center?: [number, number];
      properties?: { category?: string };
    }[];
  };
  return (data.features ?? []).map((f) => ({
    id: f.id,
    name: f.text ?? f.place_name ?? "Place",
    address: f.place_name,
    lon: f.center?.[0] ?? 0,
    lat: f.center?.[1] ?? 0,
    category: f.properties?.category
  }));
}
