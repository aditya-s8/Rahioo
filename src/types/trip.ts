export type TripBucket = "best" | "cheapest" | "fastest";

export type TripOption = {
  id: string;
  bucket: TripBucket;
  headline: string;
  icon: string;
  mode: string;
  departureTime: string;
  arrivalTime: string;
  duration: string;
  /** Approximate minutes for sorting (demo). */
  durationMinutes: number;
  stops: string;
  price: number;
  co2: string;
  ecoScore: number;
};

export type TimeSlot = "Morning" | "Afternoon" | "Evening";

export type SegmentItem = {
  title: string;
  detail?: string;
  estimateInr?: number;
};

export type DaySegment = {
  slot: TimeSlot;
  items: SegmentItem[];
};

export type RichDayPlan = {
  day: number;
  title: string;
  segments: DaySegment[];
};

export type HotelCard = {
  id: string;
  name: string;
  rating: number;
  priceFromInr: number;
  distanceKm: number;
  image: string;
  address?: string;
};

export type ItineraryPayload = {
  id: string;
  route: string;
  days: number;
  estimatedCost: number;
  stay: { name: string; price: number; rating: number };
  hotels: HotelCard[];
  foods: string[];
  attractions: string[];
  hiddenGems: string[];
  savingsTips: string[];
  travelTips: string[];
  budgetBreakdown: { label: string; amount: number }[];
  dayPlans: RichDayPlan[];
};
