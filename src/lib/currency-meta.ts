/** Guess target currency from destination name for demo conversion UX. */
export function guessCurrencyForDestination(destination: string): { code: string; label: string } {
  const d = destination.toLowerCase();
  if (d.includes("paris") || d.includes("france")) return { code: "EUR", label: "Euro" };
  if (d.includes("london") || d.includes("uk") || d.includes("england")) return { code: "GBP", label: "British Pound" };
  if (d.includes("dubai") || d.includes("uae")) return { code: "AED", label: "UAE Dirham" };
  if (d.includes("usa") || d.includes("new york") || d.includes("san francisco")) return { code: "USD", label: "US Dollar" };
  if (d.includes("tokyo") || d.includes("japan")) return { code: "JPY", label: "Japanese Yen" };
  if (d.includes("bali") || d.includes("indonesia")) return { code: "IDR", label: "Indonesian Rupiah" };
  if (d.includes("thailand") || d.includes("bangkok")) return { code: "THB", label: "Thai Baht" };
  return { code: "INR", label: "Indian Rupee" };
}
