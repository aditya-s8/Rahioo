import { ItineraryClient } from "@/components/itinerary-client";
import { Navbar } from "@/components/navbar";

type SearchParams = Record<string, string | string[] | undefined>;

function pick(param: SearchParams[string] | undefined, fallback: string) {
  if (!param) return fallback;
  return Array.isArray(param) ? param[0] : param;
}

export default function ItineraryPage({ params, searchParams }: { params: { id: string }; searchParams?: SearchParams }) {
  const source = pick(searchParams?.source, "Mumbai");
  const destination = pick(searchParams?.destination, "Goa");
  const budget = Number(pick(searchParams?.budget, "20000"));
  const startDate = pick(searchParams?.startDate, "");
  const endDate = pick(searchParams?.endDate, "");

  return (
    <main className="min-h-screen bg-surface">
      <Navbar />
      <section className="mx-auto max-w-6xl px-4 py-10">
        <ItineraryClient
          tripId={params.id}
          source={source}
          destination={destination}
          budget={Number.isFinite(budget) ? budget : 20000}
          startDate={startDate}
          endDate={endDate}
        />
      </section>
    </main>
  );
}
