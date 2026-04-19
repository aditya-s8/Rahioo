"use client";

import { TripOption } from "@/types/trip";
import { create } from "zustand";

type TripStore = {
  savedTrips: TripOption[];
  saveTrip: (trip: TripOption) => void;
  removeTrip: (id: string) => void;
};

export const useTripStore = create<TripStore>((set) => ({
  savedTrips: [],
  saveTrip: (trip) =>
    set((state) => ({
      savedTrips: state.savedTrips.some((t) => t.id === trip.id) ? state.savedTrips : [...state.savedTrips, trip]
    })),
  removeTrip: (id) => set((state) => ({ savedTrips: state.savedTrips.filter((trip) => trip.id !== id) }))
}));
