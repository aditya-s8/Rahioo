import { Navbar } from "@/components/navbar";
import { Card, LinkButton } from "@/components/ui";
import Link from "next/link";

export default function TripsPage() {
  return (
    <main className="min-h-screen bg-surface">
      <Navbar />
      <section className="mx-auto max-w-5xl px-4 py-10">
        <h1 className="font-heading text-3xl font-bold text-primary md:text-4xl">Trips hub</h1>
        <p className="mt-2 max-w-2xl text-muted">Kick off a new route search or revisit curated deals from the home page.</p>
        <Card className="mt-6">
          <p className="text-muted">Start by searching routes from the home page.</p>
          <div className="mt-4 flex flex-wrap gap-3">
            <LinkButton href="/">Go to Explore</LinkButton>
            <Link href="/results" className="text-sm font-semibold text-accent">
              Open last results view →
            </Link>
          </div>
        </Card>
      </section>
    </main>
  );
}
