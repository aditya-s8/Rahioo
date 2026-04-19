"use client";

import { Navbar } from "@/components/navbar";
import { Button, Card } from "@/components/ui";
import { useTripStore } from "@/store/trip-store";

export default function SavedPage() {
  const trips = useTripStore((s) => s.savedTrips);
  const remove = useTripStore((s) => s.removeTrip);
  return (
    <main className="min-h-screen bg-surface">
      <Navbar />
      <section className="mx-auto max-w-5xl px-4 py-10">
        <h1 className="font-heading text-3xl font-bold text-primary">Saved trips</h1>
        {trips.length === 0 ? (
          <Card className="mt-6">
            <p className="text-muted">No saved trips yet. Heart a route on the results page to pin it here.</p>
          </Card>
        ) : (
          <div className="mt-6 grid gap-4">
            {trips.map((trip) => (
              <Card key={trip.id} className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <p className="text-lg font-semibold text-primary">
                    {trip.headline} {trip.icon}
                  </p>
                  <p className="text-sm text-muted">
                    {trip.mode} • ₹{trip.price.toLocaleString("en-IN")} • {trip.duration}
                  </p>
                </div>
                <Button type="button" className="bg-slate-800" onClick={() => remove(trip.id)}>
                  Remove
                </Button>
              </Card>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}
