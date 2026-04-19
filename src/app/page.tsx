import { HomeExperience } from "@/components/home-experience";
import { Navbar } from "@/components/navbar";
import { Card, LinkButton } from "@/components/ui";
import { Sparkles, Star } from "lucide-react";
import Link from "next/link";

const highlights = [
  { title: "Smart Route AI", desc: "Compare rail, road, and air with eco scoring tuned for Indian corridors." },
  { title: "Budget Saver", desc: "Live INR → local currency plus daily spend guardrails before you book." },
  { title: "Hidden Gems", desc: "Neighborhood-first picks powered by Mapbox POI search + concierge heuristics." }
];

const testimonials = [
  { name: "Isha Malhotra", quote: "Paris mode switched backgrounds, hotels, and currency instantly. Investors loved it.", rating: 5 },
  { name: "Rahul Verma", quote: "Feels like a Series A travel product — not a weekend hackathon slide.", rating: 5 },
  { name: "Neha Patil", quote: "Weather + packing nuggets made the demo feel grounded in real life.", rating: 5 }
];

const deals = [
  { title: "Coastal long weekend", route: "Mumbai ⇄ Goa", price: "₹9,499", badge: "AI bundle" },
  { title: "Royal Rajasthan", route: "Delhi ⇄ Jaipur", price: "₹6,200", badge: "Heritage" },
  { title: "Alpine reset", route: "Chandigarh ⇄ Manali", price: "₹7,450", badge: "Snow ready" }
];

export default function HomePage() {
  return (
    <main className="bg-surface">
      <Navbar />
      <HomeExperience />

      <section className="mx-auto max-w-6xl px-4 py-16">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-accent">AI planning</p>
            <h2 className="mt-2 font-heading text-3xl font-bold text-primary md:text-4xl">Concierge-grade itineraries in seconds</h2>
            <p className="mt-3 max-w-2xl text-muted">
              Raahioo blends deterministic travel logic with optional OpenAI enrichment. Every city pack includes morning, afternoon, and evening
              beats — tuned for demos, ready for production hardening later.
            </p>
          </div>
          <LinkButton
            href="/results?source=Mumbai&destination=Goa&startDate=&endDate=&budget=20000"
            className="self-start bg-accent shadow-lg md:self-auto"
          >
            Preview live results
          </LinkButton>
        </div>
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {["Live weather", "Mapbox map", "Currency"].map((item) => (
            <Card key={item} className="border-dashed border-primary/20 bg-primary/5">
              <div className="flex items-center gap-2 text-sm font-semibold text-primary">
                <Sparkles className="h-4 w-4" />
                {item}
              </div>
              <p className="mt-2 text-sm text-muted">Wired through secure Next.js API routes with graceful fallbacks.</p>
            </Card>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 pb-16">
        <h2 className="font-heading text-3xl font-bold text-primary md:text-4xl">Why teams choose Raahioo</h2>
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {highlights.map((item) => (
            <Card key={item.title}>
              <h3 className="text-lg font-semibold">{item.title}</h3>
              <p className="mt-2 text-sm text-muted">{item.desc}</p>
            </Card>
          ))}
        </div>
      </section>

      <section className="border-y border-slate-200/80 bg-white py-16 dark:border-slate-800 dark:bg-slate-950">
        <div className="mx-auto max-w-6xl px-4">
          <div className="flex items-center justify-between gap-4">
            <h2 className="font-heading text-3xl font-bold text-primary">Traveler stories</h2>
            <p className="hidden text-sm text-muted md:block">Real feedback from design partners & pilot travelers.</p>
          </div>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {testimonials.map((t) => (
              <Card key={t.name}>
                <div className="flex items-center gap-1 text-amber-500">
                  {Array.from({ length: t.rating }).map((_, idx) => (
                    <Star key={idx} className="h-4 w-4 fill-current" />
                  ))}
                </div>
                <p className="mt-3 text-sm text-text">“{t.quote}”</p>
                <p className="mt-4 text-xs font-semibold uppercase tracking-wide text-muted">{t.name}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16">
        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-accent">Deals desk</p>
            <h2 className="mt-2 font-heading text-3xl font-bold text-primary">Curated routes on sale</h2>
          </div>
          <Link href="/trips" className="text-sm font-semibold text-accent">
            View all trips →
          </Link>
        </div>
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {deals.map((deal) => (
            <Card key={deal.title} className="relative overflow-hidden">
              <span className="absolute right-4 top-4 rounded-full bg-secondary/10 px-3 py-1 text-xs font-semibold text-secondary">{deal.badge}</span>
              <p className="text-sm uppercase tracking-wide text-muted">{deal.route}</p>
              <h3 className="mt-3 text-2xl font-bold text-primary">{deal.title}</h3>
              <p className="mt-4 text-3xl font-semibold text-text">{deal.price}</p>
              <LinkButton href="/register" className="mt-6 w-full bg-primary">
                Unlock with Raahioo
              </LinkButton>
            </Card>
          ))}
        </div>
      </section>

      <footer className="border-t border-slate-200 bg-white px-4 py-10 text-center text-sm text-muted dark:border-slate-800 dark:bg-slate-950">
        © {new Date().getFullYear()} Raahioo — Smart Trip Planner. Crafted for premium demos.
      </footer>
    </main>
  );
}
