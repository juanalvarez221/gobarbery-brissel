'use client';

import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export type BookingStore = {
  serviceId?: string;
  serviceName?: string;
  servicePrice?: number;
  serviceDuration?: number;
  barberId?: string;
  barberName?: string;
  date?: string;
  scheduledAt?: string;
  silentMode?: boolean;
  drinkProductId?: string;
  drinkProductName?: string;
  drinkProductPrice?: number;
  crossSellProductId?: string;
  crossSellProductName?: string;
  crossSellProductPrice?: number;
  preferredMusic?: string;
  preferredFootballTeam?: string;
  preferredTv?: string;
  setService: (data: {
    id: string;
    name: string;
    price: number;
    durationMinutes: number;
  }) => void;
  setBarber: (data: { id: string; name: string }) => void;
  setSchedule: (date: string, scheduledAt: string) => void;
  setSilentMode: (value: boolean) => void;
  setDrink: (data?: { id: string; name: string; price: number }) => void;
  setCrossSell: (data?: { id: string; name: string; price: number }) => void;
  setPreferences: (data: {
    preferredMusic?: string;
    preferredFootballTeam?: string;
    preferredTv?: string;
  }) => void;
  reset: () => void;
  isComplete: () => boolean;
  totalCents: () => number;
};

export const useBookingStore = create<BookingStore>()(
  persist(
    (set, get) => ({
      setService: (data) =>
        set({
          serviceId: data.id,
          serviceName: data.name,
          servicePrice: data.price,
          serviceDuration: data.durationMinutes,
          crossSellProductId: undefined,
          crossSellProductName: undefined,
          crossSellProductPrice: undefined,
        }),
      setBarber: (data) => set({ barberId: data.id, barberName: data.name }),
      setSchedule: (date, scheduledAt) => set({ date, scheduledAt }),
      setSilentMode: (value) => set({ silentMode: value }),
      setDrink: (data) =>
        set(
          data
            ? {
                drinkProductId: data.id,
                drinkProductName: data.name,
                drinkProductPrice: data.price,
              }
            : {
                drinkProductId: undefined,
                drinkProductName: undefined,
                drinkProductPrice: undefined,
              },
        ),
      setCrossSell: (data) =>
        set(
          data
            ? {
                crossSellProductId: data.id,
                crossSellProductName: data.name,
                crossSellProductPrice: data.price,
              }
            : {
                crossSellProductId: undefined,
                crossSellProductName: undefined,
                crossSellProductPrice: undefined,
              },
        ),
      setPreferences: (data) => set(data),
      reset: () =>
        set({
          serviceId: undefined,
          serviceName: undefined,
          servicePrice: undefined,
          serviceDuration: undefined,
          barberId: undefined,
          barberName: undefined,
          date: undefined,
          scheduledAt: undefined,
          silentMode: false,
          drinkProductId: undefined,
          drinkProductName: undefined,
          drinkProductPrice: undefined,
          crossSellProductId: undefined,
          crossSellProductName: undefined,
          crossSellProductPrice: undefined,
          preferredMusic: undefined,
          preferredFootballTeam: undefined,
          preferredTv: undefined,
        }),
      isComplete: () => {
        const s = get();
        return !!(s.serviceId && s.barberId && s.scheduledAt);
      },
      totalCents: () => {
        const s = get();
        return (
          (s.servicePrice ?? 0) +
          (s.drinkProductPrice ?? 0) +
          (s.crossSellProductPrice ?? 0)
        );
      },
    }),
    { name: 'gobarbery-booking' },
  ),
);
