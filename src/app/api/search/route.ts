import { buildSyntheticTrips, demoTrips } from "@/lib/mock-data";
import { TripOption } from "@/types/trip";
import { NextResponse } from "next/server";

function normalizeKey(source: string, destination: string) {
  return `${source.trim().toLowerCase()}-${destination.trim().toLowerCase()}`;
}

function orderTrips(options: TripOption[]) {
  const rank: Record<string, number> = { best: 0, cheapest: 1, fastest: 2 };
  return [...options].sort((a, b) => rank[a.bucket] - rank[b.bucket]);
}

export async function POST(req: Request) {
  const body = await req.json().catch(() => ({}));
  const source = String(body.source ?? "Mumbai");
  const destination = String(body.destination ?? "Goa");
  const key = normalizeKey(source, destination);
  const raw = demoTrips[key] ?? buildSyntheticTrips(source, destination);
  const options = orderTrips(raw);
  return NextResponse.json({ options });
}
