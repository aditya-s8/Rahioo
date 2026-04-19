import { guessCurrencyForDestination } from "@/lib/currency-meta";
import { NextResponse } from "next/server";

type RatesResponse = { rates?: Record<string, number> };

async function fetchRates() {
  const res = await fetch("https://api.exchangerate.host/latest?base=INR", { next: { revalidate: 3600 } });
  if (!res.ok) return null;
  return (await res.json()) as RatesResponse;
}

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const destination = searchParams.get("destination")?.trim() ?? "";
  const override = searchParams.get("to")?.trim();
  const budgetInr = Number(searchParams.get("budgetInr") ?? "20000");

  const { code, label } = override
    ? { code: override.toUpperCase(), label: override.toUpperCase() }
    : guessCurrencyForDestination(destination);

  const ratesData = await fetchRates();
  const rate = code === "INR" ? 1 : ratesData?.rates?.[code];

  if (!rate) {
    const mockRate = code === "EUR" ? 0.011 : code === "USD" ? 0.012 : code === "GBP" ? 0.0095 : 1;
    const converted = Math.round(budgetInr * mockRate);
    return NextResponse.json({
      source: "mock",
      base: "INR",
      target: code,
      targetLabel: label,
      rate: mockRate,
      budgetInr,
      converted,
      note: "Live rates unavailable; showing approximate conversion."
    });
  }

  const converted = Math.round(budgetInr * rate);
  return NextResponse.json({
    source: "exchangerate.host",
    base: "INR",
    target: code,
    targetLabel: label,
    rate,
    budgetInr,
    converted
  });
}
