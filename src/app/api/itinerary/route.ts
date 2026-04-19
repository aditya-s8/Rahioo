import { generateItinerary } from "@/lib/ai";
import { buildItineraryPayload } from "@/lib/itinerary-engine";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  const body = await req.json().catch(() => ({}));
  const source = String(body.source ?? "Mumbai");
  const destination = String(body.destination ?? "Goa");
  const budget = Number(body.budget ?? 20000);
  const base = buildItineraryPayload(source, destination, budget);
  const itinerary = await generateItinerary(source, destination, base, budget);
  return NextResponse.json({ itinerary });
}
