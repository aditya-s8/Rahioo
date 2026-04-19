import { mapboxConfigured, mapboxForwardGeocode } from "@/lib/mapbox-server";
import { NextResponse } from "next/server";

function fallbackCoords(query: string) {
  const q = query.toLowerCase();
  if (q.includes("goa")) return { lat: 15.4989, lon: 73.8282, label: "Goa, India" };
  if (q.includes("manali")) return { lat: 32.2396, lon: 77.1887, label: "Manali, India" };
  if (q.includes("jaipur")) return { lat: 26.9124, lon: 75.7873, label: "Jaipur, India" };
  if (q.includes("paris")) return { lat: 48.8566, lon: 2.3522, label: "Paris, France" };
  if (q.includes("bangalore") || q.includes("bengaluru")) return { lat: 12.9716, lon: 77.5946, label: "Bengaluru, India" };
  if (q.includes("mumbai")) return { lat: 19.076, lon: 72.8777, label: "Mumbai, India" };
  if (q.includes("delhi")) return { lat: 28.6139, lon: 77.209, label: "Delhi, India" };
  if (q.includes("chennai")) return { lat: 13.0827, lon: 80.2707, label: "Chennai, India" };
  return { lat: 20.5937, lon: 78.9629, label: query };
}

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const q = searchParams.get("q")?.trim();
  if (!q) return NextResponse.json({ error: "Missing q" }, { status: 400 });

  if (mapboxConfigured()) {
    const geo = await mapboxForwardGeocode(q);
    if (geo) {
      return NextResponse.json({
        configured: true,
        lat: geo.lat,
        lon: geo.lon,
        label: geo.label
      });
    }
  }

  const fb = fallbackCoords(q);
  return NextResponse.json({
    configured: false,
    lat: fb.lat,
    lon: fb.lon,
    label: fb.label,
    message: mapboxConfigured() ? "Unable to resolve place" : "Add MAPBOX_ACCESS_TOKEN for precise geocoding."
  });
}
