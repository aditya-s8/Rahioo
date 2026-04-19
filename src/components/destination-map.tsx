"use client";

import dynamic from "next/dynamic";

const Inner = dynamic(() => import("./destination-map-inner"), {
  ssr: false,
  loading: () => <div className="h-[320px] animate-pulse rounded-xl bg-slate-200 dark:bg-slate-800" />
});

export function DestinationMap(props: { lat: number; lon: number; label: string }) {
  return <Inner {...props} />;
}
