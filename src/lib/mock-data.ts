import { buildItineraryPayload } from "@/lib/itinerary-engine";
import { ItineraryPayload, TripOption } from "@/types/trip";

function hashSeed(s: string) {
  let h = 0;
  for (let i = 0; i < s.length; i += 1) h = Math.imul(31, h) + s.charCodeAt(i) | 0;
  return Math.abs(h);
}

export function buildSyntheticTrips(source: string, destination: string): TripOption[] {
  const seed = hashSeed(`${source}-${destination}`);
  const base = 1200 + (seed % 5000);
  return [
    {
      id: `gen-${seed}-best`,
      bucket: "best",
      headline: "Best option",
      icon: "✨",
      mode: "Hybrid rail + rideshare",
      departureTime: "08:10",
      arrivalTime: "15:40",
      duration: "7h 30m",
      durationMinutes: 450,
      stops: "1 stop",
      price: base + 900,
      co2: "Medium",
      ecoScore: 72
    },
    {
      id: `gen-${seed}-cheap`,
      bucket: "cheapest",
      headline: "Cheapest",
      icon: "🚆",
      mode: "Comfort train",
      departureTime: "21:30",
      arrivalTime: "09:10",
      duration: "11h 40m",
      durationMinutes: 700,
      stops: "Direct",
      price: base,
      co2: "Low",
      ecoScore: 88
    },
    {
      id: `gen-${seed}-fast`,
      bucket: "fastest",
      headline: "Fastest",
      icon: "✈️",
      mode: "Direct flight",
      departureTime: "06:45",
      arrivalTime: "08:20",
      duration: "1h 35m",
      durationMinutes: 95,
      stops: "Non-stop",
      price: base + 4200,
      co2: "High",
      ecoScore: 48
    }
  ];
}

export const demoTrips: Record<string, TripOption[]> = {
  "mumbai-goa": [
    {
      id: "t1",
      bucket: "fastest",
      headline: "Fastest",
      icon: "✈️",
      mode: "Flight",
      departureTime: "07:30",
      arrivalTime: "09:00",
      duration: "1h 30m",
      durationMinutes: 90,
      stops: "Non-stop",
      price: 6200,
      co2: "High",
      ecoScore: 44
    },
    {
      id: "t2",
      bucket: "cheapest",
      headline: "Cheapest",
      icon: "🚆",
      mode: "Train",
      departureTime: "22:00",
      arrivalTime: "10:00",
      duration: "12h",
      durationMinutes: 720,
      stops: "1 stop",
      price: 1800,
      co2: "Low",
      ecoScore: 91
    },
    {
      id: "t3",
      bucket: "best",
      headline: "Best option",
      icon: "✨",
      mode: "Sleeper bus + taxi",
      departureTime: "21:00",
      arrivalTime: "08:30",
      duration: "11h 30m",
      durationMinutes: 690,
      stops: "Direct",
      price: 2400,
      co2: "Medium",
      ecoScore: 76
    }
  ],
  "delhi-jaipur": [
    {
      id: "t4",
      bucket: "fastest",
      headline: "Fastest",
      icon: "✈️",
      mode: "Flight",
      departureTime: "08:00",
      arrivalTime: "09:00",
      duration: "1h",
      durationMinutes: 60,
      stops: "Non-stop",
      price: 5100,
      co2: "High",
      ecoScore: 46
    },
    {
      id: "t5",
      bucket: "cheapest",
      headline: "Cheapest",
      icon: "🚆",
      mode: "Train",
      departureTime: "06:10",
      arrivalTime: "10:45",
      duration: "4h 35m",
      durationMinutes: 275,
      stops: "Non-stop",
      price: 850,
      co2: "Low",
      ecoScore: 93
    },
    {
      id: "t6",
      bucket: "best",
      headline: "Best option",
      icon: "✨",
      mode: "Premium bus",
      departureTime: "07:00",
      arrivalTime: "12:30",
      duration: "5h 30m",
      durationMinutes: 330,
      stops: "1 stop",
      price: 1200,
      co2: "Medium",
      ecoScore: 78
    }
  ],
  "chennai-bangalore": [
    {
      id: "t7",
      bucket: "fastest",
      headline: "Fastest",
      icon: "✈️",
      mode: "Flight",
      departureTime: "09:20",
      arrivalTime: "10:20",
      duration: "1h",
      durationMinutes: 60,
      stops: "Non-stop",
      price: 3900,
      co2: "High",
      ecoScore: 45
    },
    {
      id: "t8",
      bucket: "cheapest",
      headline: "Cheapest",
      icon: "🚆",
      mode: "Train",
      departureTime: "05:30",
      arrivalTime: "11:30",
      duration: "6h",
      durationMinutes: 360,
      stops: "Non-stop",
      price: 650,
      co2: "Low",
      ecoScore: 92
    },
    {
      id: "t9",
      bucket: "best",
      headline: "Best option",
      icon: "✨",
      mode: "AC bus",
      departureTime: "06:30",
      arrivalTime: "12:45",
      duration: "6h 15m",
      durationMinutes: 375,
      stops: "1 stop",
      price: 1100,
      co2: "Medium",
      ecoScore: 80
    }
  ]
};

export const defaultItinerary: ItineraryPayload = buildItineraryPayload("Mumbai", "Goa", 20000);
