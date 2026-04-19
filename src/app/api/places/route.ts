import { mapboxConfigured, mapboxForwardGeocode, mapboxPoiSearch } from "@/lib/mapbox-server";
import { NextResponse } from "next/server";

const HOTEL_IMAGES: Record<string, string> = {
  default:
    "https://images.unsplash.com/photo-1566073771259-6a850e9a6a9f?auto=format&fit=crop&w=900&q=80",
  goa: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=900&q=80",
  paris: "https://images.unsplash.com/photo-1501117716987-c8e1ecb210cc?auto=format&fit=crop&w=900&q=80",
  manali: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=900&q=80",
  jaipur: "https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=900&q=80"
};

function pickHotelImage(destination: string) {
  const d = destination.toLowerCase();
  if (d.includes("goa")) return HOTEL_IMAGES.goa;
  if (d.includes("paris")) return HOTEL_IMAGES.paris;
  if (d.includes("manali")) return HOTEL_IMAGES.manali;
  if (d.includes("jaipur")) return HOTEL_IMAGES.jaipur;
  return HOTEL_IMAGES.default;
}

function mockPlaces(destination: string, kind: string) {
  const image = pickHotelImage(destination);
  const base = destination || "Destination";
  if (kind === "hotel") {
    return [
      { id: "m1", name: `${base} Boutique Stay`, rating: 4.7, priceFromInr: 5200, distanceKm: 1.2, image },
      { id: "m2", name: `${base} Skyline Hotel`, rating: 4.5, priceFromInr: 6400, distanceKm: 2.4, image },
      { id: "m3", name: `${base} Heritage Inn`, rating: 4.8, priceFromInr: 7800, distanceKm: 3.1, image }
    ];
  }
  if (kind === "restaurant") {
    return [
      { id: "r1", name: `${base} Spice Table`, rating: 4.6, priceFromInr: 900, distanceKm: 0.6, image: HOTEL_IMAGES.default },
      { id: "r2", name: `${base} Rooftop Kitchen`, rating: 4.4, priceFromInr: 1400, distanceKm: 1.1, image: HOTEL_IMAGES.default }
    ];
  }
  return [
    { id: "a1", name: `${base} Old Town Walk`, rating: 4.8, priceFromInr: 0, distanceKm: 0.8, image: HOTEL_IMAGES.default },
    { id: "a2", name: `${base} Viewpoint`, rating: 4.7, priceFromInr: 300, distanceKm: 4.5, image: HOTEL_IMAGES.default }
  ];
}

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const destination = searchParams.get("destination")?.trim() ?? "";
  const kind = (searchParams.get("kind") ?? "hotel").toLowerCase();
  if (!destination) return NextResponse.json({ error: "Missing destination" }, { status: 400 });

  if (!mapboxConfigured()) {
    return NextResponse.json({ source: "curated", places: mockPlaces(destination, kind) });
  }

  const center = await mapboxForwardGeocode(destination);
  const proximity = center ? { lon: center.lon, lat: center.lat } : undefined;
  const query =
    kind === "hotel"
      ? `${destination} boutique hotel`
      : kind === "restaurant"
        ? `${destination} restaurant`
        : `${destination} viewpoint museum`;

  const pois = await mapboxPoiSearch(query, proximity);
  const image = pickHotelImage(destination);
  const places = pois.slice(0, 6).map((p, idx) => ({
    id: p.id || `p-${idx}`,
    name: p.name,
    rating: 4.2 + (idx % 3) * 0.15,
    priceFromInr: kind === "hotel" ? 4500 + idx * 600 : 500 + idx * 200,
    distanceKm: Number((0.8 + idx * 0.6).toFixed(1)),
    image,
    address: p.address
  }));

  if (!places.length) {
    return NextResponse.json({ source: "curated-fallback", places: mockPlaces(destination, kind) });
  }

  return NextResponse.json({ source: "mapbox", places });
}
