import { NextResponse } from "next/server";

type WeatherJson = {
  name?: string;
  main?: { temp?: number; feels_like?: number; humidity?: number };
  weather?: { main?: string; description?: string }[];
  wind?: { speed?: number };
};

function packingAdvice(temp: number, main?: string) {
  if (temp >= 30) return "Pack light linen, sunscreen, and a wide hat.";
  if (temp <= 8) return "Pack layers, a warm jacket, and gloves.";
  if (main === "Rain" || main === "Drizzle") return "Bring a compact umbrella and quick-dry layers.";
  if (main === "Snow") return "Thermal base layers and waterproof boots are ideal.";
  return "Comfortable walking shoes and a light jacket for evenings.";
}

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const q = searchParams.get("q")?.trim();
  if (!q) return NextResponse.json({ error: "Missing q" }, { status: 400 });

  const key = process.env.OPENWEATHER_API_KEY;
  if (!key) {
    return NextResponse.json({
      source: "mock",
      city: q,
      tempC: 27,
      feelsLikeC: 28,
      condition: "Clear",
      description: "Pleasant demo weather (add OPENWEATHER_API_KEY for live data)",
      humidity: 62,
      windMs: 3.2,
      packing: packingAdvice(27, "Clear")
    });
  }

  const url = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(q)}&appid=${key}&units=metric`;
  const res = await fetch(url, { next: { revalidate: 600 } });
  if (!res.ok) {
    return NextResponse.json({ error: "Weather unavailable", detail: await res.text() }, { status: 502 });
  }
  const data = (await res.json()) as WeatherJson;
  const temp = data.main?.temp ?? 22;
  const main = data.weather?.[0]?.main;
  const description = data.weather?.[0]?.description ?? "Updated conditions";

  return NextResponse.json({
    source: "openweather",
    city: data.name ?? q,
    tempC: temp,
    feelsLikeC: data.main?.feels_like ?? temp,
    condition: main ?? "—",
    description,
    humidity: data.main?.humidity ?? 0,
    windMs: data.wind?.speed ?? 0,
    packing: packingAdvice(temp, main)
  });
}
