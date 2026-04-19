/** Hero imagery keyed by destination keywords (case-insensitive). */
export type DestinationTheme = {
  id: string;
  label: string;
  image: string;
};

const THEMES: DestinationTheme[] = [
  {
    id: "goa",
    label: "Coastal Goa",
    image:
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=2400&q=80"
  },
  {
    id: "manali",
    label: "Himalayan Manali",
    image:
      "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=2400&q=80"
  },
  {
    id: "jaipur",
    label: "Royal Jaipur",
    image:
      "https://images.unsplash.com/photo-1524492412932-b939afc2bfc7?auto=format&fit=crop&w=2400&q=80"
  },
  {
    id: "paris",
    label: "Parisian nights",
    image:
      "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=2400&q=80"
  },
  {
    id: "london",
    label: "London skyline",
    image:
      "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?auto=format&fit=crop&w=2400&q=80"
  },
  {
    id: "dubai",
    label: "Dubai modern",
    image:
      "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=2400&q=80"
  },
  {
    id: "tokyo",
    label: "Tokyo neon",
    image:
      "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?auto=format&fit=crop&w=2400&q=80"
  },
  {
    id: "bangalore",
    label: "Garden City",
    image:
      "https://images.unsplash.com/photo-1596176530529-78163a4f7af2?auto=format&fit=crop&w=2400&q=80"
  },
  {
    id: "default",
    label: "World explorer",
    image:
      "https://images.unsplash.com/photo-1488085061387-422e29b40080?auto=format&fit=crop&w=2400&q=80"
  }
];

export function resolveDestinationTheme(destination: string): DestinationTheme {
  const q = destination.trim().toLowerCase();
  if (!q) return THEMES.find((t) => t.id === "default")!;
  const match = THEMES.find((t) => t.id !== "default" && q.includes(t.id));
  return match ?? THEMES.find((t) => t.id === "default")!;
}
