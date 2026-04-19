import { ItineraryPayload } from "@/types/trip";

function cityPack(destination: string) {
  const d = destination.toLowerCase();
  if (d.includes("goa")) {
    return {
      vibe: "sun, sea, and susegad",
      gems: ["Fontainhas art walk", "Butterfly beach at golden hour", "Local feni tasting (responsibly)"],
      foods: ["Spicy Goan recheado", "Bebinca at a family bakery", "Beach shack brunch"],
      attractions: ["Chapora Fort", "Dudhsagar viewpoint", "Old Goa churches"],
      tips: ["Book scooters early", "Carry cash for beach shacks", "Respect swim flags"],
      savings: ["Travel mid-week for better stays", "Bundle airport taxi with hotel"],
      stayName: "Sea Mist Cliff Resort",
      hotels: [
        { name: "Sea Mist Cliff Resort", price: 5200, rating: 4.7 },
        { name: "Palms Boutique Baga", price: 6100, rating: 4.6 },
        { name: "Riverfront Heritage Suite", price: 7400, rating: 4.8 }
      ]
    };
  }
  if (d.includes("manali")) {
    return {
      vibe: "pine forests and crisp mountain air",
      gems: ["Jogini waterfall short trek", "Cafe 1947 riverside", "Old Manali vinyl bars"],
      foods: ["Siddu with ghee", "Thukpa at a Tibetan kitchen", "Apple crumble at a hillside cafe"],
      attractions: ["Solang Valley", "Hadimba Temple", "Rohtang viewpoint"],
      tips: ["Layer clothing", "Start early to beat traffic", "Carry reusable water"],
      savings: ["Share cabs to Solang", "Book stays with breakfast included"],
      stayName: "Alpine Ridge Lodge",
      hotels: [
        { name: "Alpine Ridge Lodge", price: 4800, rating: 4.5 },
        { name: "Snowline Cottage", price: 5600, rating: 4.6 },
        { name: "Pine Haven Suites", price: 6900, rating: 4.7 }
      ]
    };
  }
  if (d.includes("jaipur")) {
    return {
      vibe: "royal forts and bustling bazaars",
      gems: ["Panna Meena ka Kund", "Anokhi museum block prints", "Sunset at Nahargarh"],
      foods: ["Laal maas thali", "Kulfi falooda", "Masala chai at a rooftop"],
      attractions: ["Amber Fort", "City Palace", "Hawa Mahal"],
      tips: ["Hire licensed guides inside forts", "Carry scarf for sun", "Negotiate politely in bazaars"],
      savings: ["Combo tickets where available", "Metro for short hops"],
      stayName: "Rani Bagh Heritage Haveli",
      hotels: [
        { name: "Rani Bagh Heritage Haveli", price: 5400, rating: 4.6 },
        { name: "Pink City Suites", price: 6200, rating: 4.5 },
        { name: "Nahargarh View Hotel", price: 7100, rating: 4.7 }
      ]
    };
  }
  if (d.includes("paris")) {
    return {
      vibe: "café culture and luminous boulevards",
      gems: ["Canal Saint-Martin picnic", "Marché d'Aligre morning", "Hidden jazz caves in Latin Quarter"],
      foods: ["Croque madame brunch", "Natural wine bar small plates", "Late gelato along Seine"],
      attractions: ["Louvre timed entry", "Montmartre steps", "Eiffel sparkle at night"],
      tips: ["Pre-book museums", "Mind metro pickpockets", "Walk arrondissements slowly"],
      savings: ["Paris Museum Pass if museum-heavy", "Picnic dinners from markets"],
      stayName: "Le Marais Atelier Hotel",
      hotels: [
        { name: "Le Marais Atelier Hotel", price: 14500, rating: 4.7 },
        { name: "Seine View Boutique", price: 16800, rating: 4.6 },
        { name: "Saint-Germain Loft", price: 18200, rating: 4.8 }
      ]
    };
  }
  return {
    vibe: "new streets and local rhythm",
    gems: ["Sunrise city viewpoint", "Neighborhood food hall", "Micro-roastery tasting"],
    foods: ["Chef-led tasting menu", "Street food crawl", "Chef's counter dessert"],
    attractions: ["Signature landmark", "Old quarter walk", "Waterfront promenade"],
    tips: ["Download offline maps", "Carry universal adapter", "Book airport transfers early"],
    savings: ["Bundle experiences on one day", "Use metro day passes"],
    stayName: "Central Skyline Hotel",
    hotels: [
      { name: "Central Skyline Hotel", price: 5200, rating: 4.5 },
      { name: "District Loft Stays", price: 6000, rating: 4.6 },
      { name: "Harbour View Suites", price: 7200, rating: 4.7 }
    ]
  };
}

export function buildItineraryPayload(source: string, destination: string, budgetHint = 20000): ItineraryPayload {
  const pack = cityPack(destination);
  const route = `${source} → ${destination}`;
  const estimatedCost = Math.min(Math.max(budgetHint * 0.55, 9000), budgetHint * 0.95);

  const dayPlans = [
    {
      day: 1,
      title: "Arrive & settle in",
      segments: [
        {
          slot: "Morning" as const,
          items: [
            { title: `Arrival in ${destination}`, detail: `Kick off the ${pack.vibe} mood with a relaxed start.`, estimateInr: 800 },
            { title: "Hotel check-in", detail: "Early luggage drop if available.", estimateInr: 0 }
          ]
        },
        {
          slot: "Afternoon" as const,
          items: [
            { title: "Neighborhood orientation", detail: pack.attractions[0], estimateInr: 1200 },
            { title: "Light local lunch", detail: pack.foods[0], estimateInr: 900 }
          ]
        },
        {
          slot: "Evening" as const,
          items: [
            { title: "Golden hour viewpoint", detail: pack.gems[2] ?? pack.attractions[2], estimateInr: 600 },
            { title: "Chef-led dinner", detail: pack.foods[1], estimateInr: 1800 }
          ]
        }
      ]
    },
    {
      day: 2,
      title: "Signature day out",
      segments: [
        {
          slot: "Morning" as const,
          items: [
            { title: "Iconic landmark visit", detail: pack.attractions[1], estimateInr: 1500 },
            { title: "Coffee pause", detail: pack.foods[2], estimateInr: 400 }
          ]
        },
        {
          slot: "Afternoon" as const,
          items: [
            { title: "Hidden gem experience", detail: pack.gems[0], estimateInr: 1100 },
            { title: "Local shopping / crafts", detail: pack.gems[1], estimateInr: 2000 }
          ]
        },
        {
          slot: "Evening" as const,
          items: [
            { title: "Sunset ritual", detail: pack.attractions[2], estimateInr: 700 },
            { title: "Night bites", detail: pack.foods[0], estimateInr: 1200 }
          ]
        }
      ]
    },
    {
      day: 3,
      title: "Local depth & return",
      segments: [
        {
          slot: "Morning" as const,
          items: [
            { title: "Market morning", detail: "Pick up snacks + souvenirs.", estimateInr: 1500 },
            { title: "Breakfast specialty", detail: pack.foods[2], estimateInr: 600 }
          ]
        },
        {
          slot: "Afternoon" as const,
          items: [
            { title: "Museum / culture slot", detail: pack.attractions[0], estimateInr: 1200 },
            { title: "Return transit buffer", detail: `Head back towards ${source}.`, estimateInr: 1800 }
          ]
        },
        {
          slot: "Evening" as const,
          items: [{ title: "Wind down", detail: "Journal the trip highlights.", estimateInr: 0 }]
        }
      ]
    }
  ];

  const hotels = pack.hotels.map((h, idx) => ({
    id: `h-${idx}`,
    name: h.name,
    rating: h.rating,
    priceFromInr: h.price,
    distanceKm: Number((1 + idx * 0.7).toFixed(1)),
    image:
      "https://images.unsplash.com/photo-1566073771259-6a850e9a6a9f?auto=format&fit=crop&w=900&q=80"
  }));

  return {
    id: `it-${destination.toLowerCase().replace(/\s+/g, "-")}`,
    route,
    days: 3,
    estimatedCost: Math.round(estimatedCost),
    stay: { name: pack.stayName, price: hotels[0]?.priceFromInr ?? 5200, rating: hotels[0]?.rating ?? 4.6 },
    hotels,
    foods: pack.foods,
    attractions: pack.attractions,
    hiddenGems: pack.gems,
    savingsTips: pack.savings,
    travelTips: pack.tips,
    budgetBreakdown: [
      { label: "Travel", amount: Math.round(estimatedCost * 0.22) },
      { label: "Stay", amount: Math.round(estimatedCost * 0.35) },
      { label: "Food", amount: Math.round(estimatedCost * 0.2) },
      { label: "Activities", amount: Math.round(estimatedCost * 0.15) },
      { label: "Buffer", amount: Math.round(estimatedCost * 0.08) }
    ],
    dayPlans
  };
}
