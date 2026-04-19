"use client";

import { Button } from "@/components/ui";
import { useEffect } from "react";

export default function Error({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="mx-auto flex min-h-[60vh] max-w-lg flex-col items-center justify-center px-4 text-center">
      <div className="w-full rounded-2xl border border-slate-200 bg-white p-8 shadow-soft dark:border-slate-800 dark:bg-slate-900">
        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-accent">Raahioo</p>
        <h1 className="mt-3 text-2xl font-bold text-primary">Something went sideways</h1>
        <p className="mt-2 text-sm text-muted">Retry and the concierge will pick up where you left off.</p>
        <Button className="mt-6 w-full" onClick={() => reset()}>
          Try again
        </Button>
      </div>
    </div>
  );
}
