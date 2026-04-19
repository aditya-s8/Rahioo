"use client";

import { DestinationMap } from "@/components/destination-map";
import { Button, Card, LinkButton } from "@/components/ui";
import { formatInr } from "@/utils/format";
import { useTripStore } from "@/store/trip-store";
import { TripOption } from "@/types/trip";
import { useQuery } from "@tanstack/react-query";
import { Leaf, Sparkles, Timer, Wallet } from "lucide-react";
import { useSearchParams } from "next/navigation";
import { useMemo, useState } from "react";
import { toast } from "sonner";

type WeatherPayload = {
  city: string;
  tempC: number;
  description: string;
  packing: string;
  condition: string;
};

type CurrencyPayload = {
  target: string;
  converted: number;
  rate: number;
  budgetInr: number;
  source?: string;
};

type GeoPayload = {
  lat: number;
  lon: number;
  label: string;
};

export function ResultsClient() {
  const params = useSearchParams();
  const source = params.get("source") ?? "Mumbai";
  const destination = params.get("destination") ?? "Goa";
  const budget = Number(params.get("budget") ?? 20000);
  const [filter, setFilter] = useState<"Best" | "Cheapest" | "Fastest" | "Eco">("Best");
  const saveTrip = useTripStore((s) => s.saveTrip);

  const { data, isLoading, isError } = useQuery({
    queryKey: ["search", source, destination, budget],
    queryFn: async () => {
      const res = await fetch("/api/search", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ source, destination, budget })
      });
      if (!res.ok) throw new Error("Failed to fetch trips");
      return (await res.json()) as { options: TripOption[] };
    }
  });

  const { data: weather } = useQuery({
    queryKey: ["weather", destination],
    queryFn: async () => {
      const res = await fetch(`/api/weather?q=${encodeURIComponent(destination)}`);
      if (!res.ok) throw new Error("weather");
      return (await res.json()) as WeatherPayload;
    }
  });

  const { data: currency } = useQuery({
    queryKey: ["currency", destination, budget],
    queryFn: async () => {
      const res = await fetch(`/api/currency?destination=${encodeURIComponent(destination)}&budgetInr=${budget}`);
      if (!res.ok) throw new Error("currency");
      return (await res.json()) as CurrencyPayload;
    }
  });

  const { data: geo } = useQuery({
    queryKey: ["geo", destination],
    queryFn: async () => {
      const res = await fetch(`/api/geocode?q=${encodeURIComponent(destination)}`);
      if (!res.ok) throw new Error("geo");
      return (await res.json()) as GeoPayload;
    }
  });

  const options = useMemo(() => {
    if (!data?.options) return [];
    if (filter === "Cheapest") return [...data.options].sort((a, b) => a.price - b.price);
    if (filter === "Fastest") return [...data.options].sort((a, b) => a.durationMinutes - b.durationMinutes);
    if (filter === "Eco") return [...data.options].sort((a, b) => b.ecoScore - a.ecoScore);
    return [...data.options].sort((a, b) => {
      const order: Record<string, number> = { best: 0, cheapest: 1, fastest: 2 };
      return order[a.bucket] - order[b.bucket];
    });
  }, [data?.options, filter]);

  const tripQuery = useMemo(() => {
    const qs = new URLSearchParams({
      source,
      destination,
      budget: String(budget),
      startDate: params.get("startDate") ?? "",
      endDate: params.get("endDate") ?? ""
    }).toString();
    return qs;
  }, [source, destination, budget, params]);

  if (isLoading) {
    return <div className="grid gap-4">{[1, 2, 3].map((v) => <div key={v} className="h-44 animate-pulse rounded-xl bg-slate-200 dark:bg-slate-800" />)}</div>;
  }

  if (isError || !data?.options?.length) {
    return (
      <Card>
        <p className="font-semibold">No routes found</p>
        <p className="mt-2 text-sm text-muted">Try another destination pair — Raahioo will still suggest smart defaults.</p>
      </Card>
    );
  }

  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_360px]">
      <div>
        <div className="mb-4 flex flex-wrap gap-2">
          {(["Best", "Cheapest", "Fastest", "Eco"] as const).map((label) => (
            <Button
              key={label}
              type="button"
              onClick={() => setFilter(label)}
              className={
                filter === label
                  ? "bg-accent shadow-lg"
                  : "bg-white text-text shadow-sm ring-1 ring-slate-200 hover:bg-slate-50 dark:bg-slate-900 dark:text-white dark:ring-slate-800"
              }
            >
              {label}
            </Button>
          ))}
        </div>
        <div className="grid gap-4">
          {options.map((trip) => (
            <Card key={trip.id} className="border-slate-200/80">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-sm font-semibold uppercase tracking-wide text-accent">
                    <Sparkles className="h-4 w-4" />
                    {trip.headline}
                  </div>
                  <div className="flex items-center gap-2 text-2xl font-bold text-primary">
                    <span>{trip.icon}</span>
                    <span>{trip.mode}</span>
                  </div>
                  <p className="text-sm text-muted">
                    {trip.departureTime} → {trip.arrivalTime} • {trip.duration} • {trip.stops}
                  </p>
                  <div className="flex flex-wrap gap-2 text-xs font-semibold">
                    <span className="rounded-full bg-emerald-50 px-3 py-1 text-secondary ring-1 ring-emerald-100 dark:bg-emerald-950/40 dark:text-emerald-200">
                      Eco score {trip.ecoScore}
                    </span>
                    <span className="rounded-full bg-slate-50 px-3 py-1 text-slate-700 ring-1 ring-slate-100 dark:bg-slate-800 dark:text-slate-100">
                      CO₂ {trip.co2}
                    </span>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-3xl font-bold text-primary">{formatInr(trip.price)}</p>
                  <div className="mt-3 flex flex-wrap justify-end gap-2">
                    <Button
                      type="button"
                      className="bg-white text-text ring-1 ring-slate-200 hover:bg-slate-50 dark:bg-slate-900 dark:text-white dark:ring-slate-800"
                      onClick={() => {
                        saveTrip(trip);
                        toast.success("Trip saved to your board");
                      }}
                    >
                      Save
                    </Button>
                    <LinkButton
                      href={`/itinerary/${trip.id}?${tripQuery}`}
                      className="bg-white text-primary ring-1 ring-primary/30 hover:bg-primary/5"
                    >
                      View details
                    </LinkButton>
                    <LinkButton href={`/itinerary/${trip.id}?${tripQuery}`}>Select trip</LinkButton>
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>

      <div className="space-y-4">
        {geo && (
          <Card className="p-0 overflow-hidden">
            <div className="border-b border-slate-100 px-4 py-3 text-sm font-semibold dark:border-slate-800">Live map</div>
            <DestinationMap lat={geo.lat} lon={geo.lon} label={geo.label} />
          </Card>
        )}

        <Card>
          <h3 className="text-lg font-semibold">Trip insights</h3>
          <p className="mt-2 text-sm text-muted">
            {source} → {destination} • Budget cap {formatInr(budget)}
          </p>
          <div className="mt-4 space-y-3 text-sm">
            <div className="flex items-center gap-2 rounded-xl bg-slate-50 px-3 py-2 dark:bg-slate-800/60">
              <Timer className="h-4 w-4 text-accent" />
              Smart layovers tuned for {destination} arrivals.
            </div>
            <div className="flex items-center gap-2 rounded-xl bg-slate-50 px-3 py-2 dark:bg-slate-800/60">
              <Wallet className="h-4 w-4 text-primary" />
              Pricing blends live currency + local demand heuristics.
            </div>
            <div className="flex items-center gap-2 rounded-xl bg-slate-50 px-3 py-2 dark:bg-slate-800/60">
              <Leaf className="h-4 w-4 text-secondary" />
              Eco score weights rail/bus higher than short flights.
            </div>
          </div>
        </Card>

        <Card>
          <h3 className="text-lg font-semibold">Weather & packing</h3>
          {weather ? (
            <div className="mt-3 space-y-2 text-sm">
              <p className="text-3xl font-bold text-primary">{Math.round(weather.tempC)}°C</p>
              <p className="text-muted">{weather.city}</p>
              <p className="font-medium">{weather.description}</p>
              <p className="rounded-xl bg-primary/5 px-3 py-2 text-sm text-text">{weather.packing}</p>
            </div>
          ) : (
            <p className="mt-2 text-sm text-muted">Loading weather…</p>
          )}
        </Card>

        <Card>
          <h3 className="text-lg font-semibold">Budget in local currency</h3>
          {currency ? (
            <div className="mt-3 space-y-2 text-sm">
              <p className="text-muted">{formatInr(currency.budgetInr)}</p>
              <p className="text-2xl font-bold text-primary">
                {currency.target}: {currency.converted.toLocaleString()} @ {currency.rate.toFixed(4)}
              </p>
              {currency.source === "mock" ? <p className="text-xs text-muted">Approximate rate (live feed optional).</p> : null}
            </div>
          ) : (
            <p className="mt-2 text-sm text-muted">Fetching exchange rates…</p>
          )}
        </Card>
      </div>
    </div>
  );
}
