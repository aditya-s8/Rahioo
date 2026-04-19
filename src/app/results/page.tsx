import { Navbar } from "@/components/navbar";
import { ResultsClient } from "@/components/results-client";
import { Suspense } from "react";

export default function ResultsPage() {
  return (
    <main className="min-h-screen bg-surface">
      <Navbar />
      <section className="mx-auto max-w-6xl px-4 py-10">
        <h1 className="mb-6 text-3xl font-bold">Compare Routes</h1>
        <Suspense fallback={<div className="h-40 animate-pulse rounded-premium bg-slate-200" />}>
          <ResultsClient />
        </Suspense>
      </section>
    </main>
  );
}
