"use client";

import { HeroSearchForm } from "@/components/hero-search-form";
import { resolveDestinationTheme } from "@/lib/destination-assets";
import { Sparkles } from "lucide-react";
import { useMemo, useState } from "react";

export function HomeExperience() {
  const [destinationPreview, setDestinationPreview] = useState("Goa");
  const theme = useMemo(() => resolveDestinationTheme(destinationPreview), [destinationPreview]);

  return (
    <section
      className="relative min-h-[90vh] overflow-hidden bg-slate-950 px-4 py-24 transition-[background-image] duration-700"
      style={{
        backgroundImage: `linear-gradient(120deg, rgba(0,64,161,0.82), rgba(0,0,0,0.55)), url(${theme.image})`,
        backgroundSize: "cover",
        backgroundPosition: "center"
      }}
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(255,255,255,0.18),_transparent_55%)]" />
      <div className="relative mx-auto max-w-5xl text-center text-white">
        <div className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-4 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-white/90">
          <Sparkles className="h-4 w-4" />
          Raahioo AI Concierge
        </div>
        <h1 className="mt-6 font-[var(--font-heading)] text-4xl font-bold leading-tight md:text-6xl">
          Your Journey, Intelligently Crafted.
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-lg text-white/85">
          Live weather, currency, Mapbox routing context, and curated itineraries tuned to{" "}
          <span className="font-semibold text-white">{theme.label}</span>.
        </p>
        <HeroSearchForm onDestinationPreview={setDestinationPreview} />
      </div>
    </section>
  );
}
