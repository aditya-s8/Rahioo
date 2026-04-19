"use client";

import { Button, Card, Input } from "@/components/ui";
import { useRouter } from "next/navigation";
import { FormEvent, useState } from "react";

type Props = {
  onDestinationPreview?: (destination: string) => void;
};

export function HeroSearchForm({ onDestinationPreview }: Props) {
  const router = useRouter();
  const [form, setForm] = useState({
    source: "Mumbai",
    destination: "Goa",
    startDate: "",
    endDate: "",
    budget: "20000"
  });

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    const query = new URLSearchParams(form).toString();
    router.push(`/results?${query}`);
  };

  return (
    <Card className="mx-auto mt-8 w-full max-w-5xl border-white/40 bg-white/95 shadow-xl">
      <form onSubmit={onSubmit} className="grid gap-3 md:grid-cols-5">
        <Input
          value={form.source}
          onChange={(e) => setForm((s) => ({ ...s, source: e.target.value }))}
          placeholder="Source city"
          required
        />
        <Input
          value={form.destination}
          onChange={(e) => {
            const destination = e.target.value;
            setForm((s) => ({ ...s, destination }));
            onDestinationPreview?.(destination);
          }}
          placeholder="Destination city"
          required
        />
        <Input type="date" value={form.startDate} onChange={(e) => setForm((s) => ({ ...s, startDate: e.target.value }))} required />
        <Input type="date" value={form.endDate} onChange={(e) => setForm((s) => ({ ...s, endDate: e.target.value }))} required />
        <select
          className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-[#191B23] shadow-sm focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/30 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
          value={form.budget}
          onChange={(e) => setForm((s) => ({ ...s, budget: e.target.value }))}
        >
          <option value="10000">Budget up to ₹10,000</option>
          <option value="20000">Budget up to ₹20,000</option>
          <option value="40000">Budget up to ₹40,000</option>
          <option value="80000">Budget up to ₹80,000</option>
        </select>
        <Button type="submit" className="md:col-span-5">
          Plan My Trip
        </Button>
      </form>
    </Card>
  );
}
