"use client";

import { Card } from "@/components/ui";
import { ItineraryPayload } from "@/types/trip";
import { useQuery } from "@tanstack/react-query";
import Image from "next/image";
import { Compass, Gem, Lightbulb, MapPin, Wallet } from "lucide-react";

type Props = {
  tripId: string;
  source: string;
  destination: string;
  budget: number;
  startDate: string;
  endDate: string;
};

type PlaceCard = {
  id: string;
  name: string;
  rating: number;
  priceFromInr: number;
  distanceKm: number;
  image: string;
  address?: string;
};

export function ItineraryClient({ tripId, source, destination, budget, startDate, endDate }: Props) {
  const { data, isLoading } = useQuery({
    queryKey: ["itinerary", tripId, source, destination, budget],
    queryFn: async () => {
      const res = await fetch("/api/itinerary", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ source, destination, budget })
      });
      if (!res.ok) throw new Error("itinerary");
      return (await res.json()) as { itinerary: ItineraryPayload };
    }
  });

  const { data: hotels } = useQuery({
    queryKey: ["places", "hotel", destination],
    queryFn: async () => {
      const res = await fetch(`/api/places?destination=${encodeURIComponent(destination)}&kind=hotel`);
      if (!res.ok) throw new Error("places");
      return (await res.json()) as { places: PlaceCard[] };
    }
  });

  const { data: restaurants } = useQuery({
    queryKey: ["places", "restaurant", destination],
    queryFn: async () => {
      const res = await fetch(`/api/places?destination=${encodeURIComponent(destination)}&kind=restaurant`);
      if (!res.ok) throw new Error("restaurants");
      return (await res.json()) as { places: PlaceCard[] };
    }
  });

  const { data: attractions } = useQuery({
    queryKey: ["places", "attraction", destination],
    queryFn: async () => {
      const res = await fetch(`/api/places?destination=${encodeURIComponent(destination)}&kind=attraction`);
      if (!res.ok) throw new Error("attractions");
      return (await res.json()) as { places: PlaceCard[] };
    }
  });

  if (isLoading || !data?.itinerary) {
    return (
      <div className="grid gap-4 lg:grid-cols-[1fr_360px]">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="h-48 animate-pulse rounded-xl bg-slate-200 dark:bg-slate-800" />
        ))}
      </div>
    );
  }

  const itinerary = data.itinerary;
  const mergedHotels = hotels?.places?.length ? hotels.places : itinerary.hotels;

  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_380px]">
      <div className="space-y-6">
        <Card className="border-primary/15 bg-gradient-to-br from-white to-primary/5">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-accent">Trip {tripId}</p>
              <h1 className="mt-2 font-heading text-4xl font-bold text-primary">{itinerary.route}</h1>
              <p className="mt-2 text-sm text-muted">
                {itinerary.days} days • Est. ₹{itinerary.estimatedCost.toLocaleString("en-IN")} • Budget cap ₹
                {budget.toLocaleString("en-IN")}
              </p>
              <p className="mt-1 text-xs text-muted">
                {startDate && endDate ? `${startDate} → ${endDate}` : "Flexible dates"}
              </p>
            </div>
            <div className="rounded-2xl bg-primary px-4 py-3 text-white shadow-lg">
              <p className="text-xs uppercase tracking-wide text-white/80">AI concierge</p>
              <p className="text-lg font-semibold">Curated for {destination}</p>
            </div>
          </div>
        </Card>

        {itinerary.dayPlans.map((day) => (
          <Card key={day.day}>
            <div className="flex items-center gap-2 text-sm font-semibold text-accent">
              <Compass className="h-4 w-4" />
              Day {day.day}: {day.title}
            </div>
            <div className="mt-4 space-y-4">
              {day.segments.map((segment) => (
                <div key={segment.slot} className="rounded-xl border border-slate-100 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-900/40">
                  <p className="text-xs font-bold uppercase tracking-wide text-muted">{segment.slot}</p>
                  <ul className="mt-3 space-y-3">
                    {segment.items.map((item) => (
                      <li key={item.title} className="rounded-lg bg-white/90 p-3 shadow-sm dark:bg-slate-900">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <p className="font-semibold text-text">{item.title}</p>
                          {item.estimateInr ? (
                            <span className="text-xs font-semibold text-primary">≈ ₹{item.estimateInr.toLocaleString("en-IN")}</span>
                          ) : null}
                        </div>
                        {item.detail ? <p className="mt-1 text-sm text-muted">{item.detail}</p> : null}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </Card>
        ))}

        <Card>
          <div className="flex items-center gap-2 text-lg font-semibold">
            <Gem className="h-5 w-5 text-secondary" />
            Hidden gems & tips
          </div>
          <div className="mt-4 grid gap-4 md:grid-cols-2">
            <div>
              <p className="text-xs font-semibold uppercase text-muted">Hidden gems</p>
              <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-text">
                {itinerary.hiddenGems.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
            <div>
              <p className="text-xs font-semibold uppercase text-muted">Travel tips</p>
              <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-text">
                {itinerary.travelTips.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
        </Card>
      </div>

      <div className="space-y-4">
        <Card>
          <div className="flex items-center gap-2 text-lg font-semibold">
            <MapPin className="h-5 w-5 text-primary" />
            Stays near {destination}
          </div>
          <div className="mt-4 space-y-3">
            {mergedHotels.map((hotel) => (
              <div key={hotel.id} className="flex gap-3 rounded-xl border border-slate-100 p-3 dark:border-slate-800">
                <div className="relative h-24 w-28 overflow-hidden rounded-lg">
                  <Image src={hotel.image} alt={hotel.name} fill className="object-cover" sizes="120px" />
                </div>
                <div className="flex-1 text-sm">
                  <p className="font-semibold">{hotel.name}</p>
                  <p className="text-xs text-muted">⭐ {hotel.rating.toFixed(1)} • {hotel.distanceKm} km</p>
                  <p className="mt-1 font-semibold text-primary">from ₹{hotel.priceFromInr.toLocaleString("en-IN")}</p>
                  {"address" in hotel && hotel.address ? <p className="text-xs text-muted">{hotel.address}</p> : null}
                </div>
              </div>
            ))}
          </div>
        </Card>

        <Card>
          <p className="text-lg font-semibold">Nearby dining</p>
          <ul className="mt-3 space-y-2 text-sm">
            {(restaurants?.places?.length ? restaurants.places : itinerary.foods.map((name, idx) => ({ id: `food-${idx}`, name, rating: 4.5 }))).map((place) => (
              <li key={place.id} className="rounded-lg bg-slate-50 px-3 py-2 dark:bg-slate-900/60">
                <span className="font-semibold">{place.name}</span>{" "}
                <span className="text-muted">• ⭐ {place.rating.toFixed(1)}</span>
              </li>
            ))}
          </ul>
        </Card>

        <Card>
          <p className="text-lg font-semibold">Attractions & vibes</p>
          <ul className="mt-3 space-y-2 text-sm">
            {(attractions?.places?.length ? attractions.places.map((p) => p.name) : itinerary.attractions).map((name) => (
              <li key={name} className="rounded-lg bg-slate-50 px-3 py-2 dark:bg-slate-900/60">
                <span className="font-semibold">{name}</span>
              </li>
            ))}
          </ul>
        </Card>

        <Card>
          <div className="flex items-center gap-2 text-lg font-semibold">
            <Wallet className="h-5 w-5 text-primary" />
            Budget breakdown
          </div>
          <div className="mt-3 space-y-2 text-sm">
            {itinerary.budgetBreakdown.map((item) => (
              <div key={item.label} className="flex justify-between rounded-lg bg-slate-50 px-3 py-2 dark:bg-slate-900/60">
                <span>{item.label}</span>
                <span className="font-semibold">₹{item.amount.toLocaleString("en-IN")}</span>
              </div>
            ))}
          </div>
        </Card>

        <Card>
          <div className="flex items-center gap-2 text-lg font-semibold">
            <Lightbulb className="h-5 w-5 text-accent" />
            Savings playbook
          </div>
          <ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-muted">
            {itinerary.savingsTips.map((tip) => (
              <li key={tip}>{tip}</li>
            ))}
          </ul>
        </Card>
      </div>
    </div>
  );
}
