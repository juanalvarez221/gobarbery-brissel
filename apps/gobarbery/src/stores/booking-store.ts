'use client';

import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export type BookingPreferences = {
  preferredMusic?: string;
  preferredFootballTeam?: string;
  preferredTv?: string;
  preferredScent?: string;
  preferredTowel?: string;
  preferredPace?: string;
  preferredTalk?: string;
  preferredFinishing?: string;
  preferredLighting?: string;
};

export type BookingExtraKind = 'drink' | 'wax';

export type BookingCartItem = {
  id: string;
  name: string;
  unitPriceCents: number;
  qty: number;
  kind: BookingExtraKind;
};

const MAX_QTY: Record<BookingExtraKind, number> = {
  drink: 6,
  wax: 4,
};

export type BookingStore = {
  clientName?: string;
  clientPhone?: string;
  clientEmail?: string;
  serviceId?: string;
  serviceName?: string;
  servicePrice?: number;
  serviceDuration?: number;
  barberId?: string;
  barberName?: string;
  date?: string;
  scheduledAt?: string;
  silentMode?: boolean;
  extras: BookingCartItem[];
  /** @deprecated derived from extras — kept for older UI paths */
  drinkProductId?: string;
  drinkProductName?: string;
  drinkProductPrice?: number;
  crossSellProductId?: string;
  crossSellProductName?: string;
  crossSellProductPrice?: number;
} & BookingPreferences & {
  setClientDetails: (data: { name: string; phone: string; email: string }) => void;
  setService: (data: {
    id: string;
    name: string;
    price: number;
    durationMinutes: number;
  }) => void;
  setBarber: (data: { id: string; name: string }) => void;
  setSchedule: (date: string, scheduledAt: string) => void;
  setSilentMode: (value: boolean) => void;
  addExtra: (item: {
    id: string;
    name: string;
    unitPriceCents: number;
    kind: BookingExtraKind;
  }) => void;
  setExtraQty: (id: string, qty: number) => void;
  removeExtra: (id: string) => void;
  /** Toggle helper used by product cards */
  toggleExtra: (item: {
    id: string;
    name: string;
    unitPriceCents: number;
    kind: BookingExtraKind;
  }) => void;
  setDrink: (data?: { id: string; name: string; price: number }) => void;
  setCrossSell: (data?: { id: string; name: string; price: number }) => void;
  setPreferences: (data: BookingPreferences & { silentMode?: boolean }) => void;
  applyPremiumPreset: (data: BookingPreferences & { silentMode: boolean }) => void;
  reset: () => void;
  isComplete: () => boolean;
  totalCents: () => number;
  extrasSubtotalCents: () => number;
  getExtraQty: (id: string) => number;
};

const emptyPreferences: BookingPreferences & { silentMode: boolean } = {
  silentMode: false,
  preferredMusic: undefined,
  preferredFootballTeam: undefined,
  preferredTv: undefined,
  preferredScent: undefined,
  preferredTowel: undefined,
  preferredPace: undefined,
  preferredTalk: undefined,
  preferredFinishing: undefined,
  preferredLighting: undefined,
};

function syncLegacyFields(extras: BookingCartItem[]) {
  const drink = extras.find((e) => e.kind === 'drink');
  const wax = extras.find((e) => e.kind === 'wax');
  return {
    drinkProductId: drink?.id,
    drinkProductName: drink?.name,
    drinkProductPrice: drink ? drink.unitPriceCents * drink.qty : undefined,
    crossSellProductId: wax?.id,
    crossSellProductName: wax?.name,
    crossSellProductPrice: wax ? wax.unitPriceCents * wax.qty : undefined,
  };
}

function clampQty(kind: BookingExtraKind, qty: number) {
  return Math.max(0, Math.min(MAX_QTY[kind], Math.floor(qty)));
}

export const useBookingStore = create<BookingStore>()(
  persist(
    (set, get) => ({
      extras: [],
      setClientDetails: (data) =>
        set({
          clientName: data.name,
          clientPhone: data.phone,
          clientEmail: data.email,
        }),
      setService: (data) =>
        set({
          serviceId: data.id,
          serviceName: data.name,
          servicePrice: data.price,
          serviceDuration: data.durationMinutes,
          barberId: undefined,
          barberName: undefined,
          date: undefined,
          scheduledAt: undefined,
          extras: [],
          ...syncLegacyFields([]),
        }),
      setBarber: (data) =>
        set({
          barberId: data.id,
          barberName: data.name,
          date: undefined,
          scheduledAt: undefined,
        }),
      setSchedule: (date, scheduledAt) => set({ date, scheduledAt }),
      setSilentMode: (value) => set({ silentMode: value }),
      addExtra: (item) => {
        const extras = [...(get().extras ?? [])];
        const idx = extras.findIndex((e) => e.id === item.id);
        if (idx >= 0) {
          extras[idx] = {
            ...extras[idx],
            qty: clampQty(item.kind, extras[idx].qty + 1),
          };
        } else {
          extras.push({
            id: item.id,
            name: item.name,
            unitPriceCents: item.unitPriceCents,
            kind: item.kind,
            qty: 1,
          });
        }
        set({ extras, ...syncLegacyFields(extras) });
      },
      setExtraQty: (id, qty) => {
        const list = get().extras ?? [];
        const current = list.find((e) => e.id === id);
        if (!current) return;
        const nextQty = clampQty(current.kind, qty);
        const extras =
          nextQty <= 0
            ? list.filter((e) => e.id !== id)
            : list.map((e) => (e.id === id ? { ...e, qty: nextQty } : e));
        set({ extras, ...syncLegacyFields(extras) });
      },
      removeExtra: (id) => {
        const extras = (get().extras ?? []).filter((e) => e.id !== id);
        set({ extras, ...syncLegacyFields(extras) });
      },
      toggleExtra: (item) => {
        const exists = (get().extras ?? []).some((e) => e.id === item.id);
        if (exists) {
          get().removeExtra(item.id);
        } else {
          get().addExtra(item);
        }
      },
      setDrink: (data) => {
        if (!data) {
          const extras = (get().extras ?? []).filter((e) => e.kind !== 'drink');
          set({ extras, ...syncLegacyFields(extras) });
          return;
        }
        get().toggleExtra({
          id: data.id,
          name: data.name,
          unitPriceCents: data.price,
          kind: 'drink',
        });
      },
      setCrossSell: (data) => {
        if (!data) {
          const extras = (get().extras ?? []).filter((e) => e.kind !== 'wax');
          set({ extras, ...syncLegacyFields(extras) });
          return;
        }
        get().toggleExtra({
          id: data.id,
          name: data.name,
          unitPriceCents: data.price,
          kind: 'wax',
        });
      },
      setPreferences: (data) => set(data),
      applyPremiumPreset: (data) => set(data),
      reset: () =>
        set({
          clientName: undefined,
          clientPhone: undefined,
          clientEmail: undefined,
          serviceId: undefined,
          serviceName: undefined,
          servicePrice: undefined,
          serviceDuration: undefined,
          barberId: undefined,
          barberName: undefined,
          date: undefined,
          scheduledAt: undefined,
          extras: [],
          ...syncLegacyFields([]),
          ...emptyPreferences,
        }),
      isComplete: () => {
        const s = get();
        return !!(
          s.clientName &&
          s.clientPhone &&
          s.clientEmail &&
          s.serviceId &&
          s.barberId &&
          s.scheduledAt
        );
      },
      extrasSubtotalCents: () =>
        (get().extras ?? []).reduce((sum, item) => sum + item.unitPriceCents * item.qty, 0),
      totalCents: () => (get().servicePrice ?? 0) + get().extrasSubtotalCents(),
      getExtraQty: (id) => (get().extras ?? []).find((e) => e.id === id)?.qty ?? 0,
    }),
    {
      name: 'gobarbery-booking',
      version: 2,
      migrate: (persisted) => {
        const state = persisted as Partial<BookingStore> & {
          drinkProductId?: string;
          drinkProductName?: string;
          drinkProductPrice?: number;
          crossSellProductId?: string;
          crossSellProductName?: string;
          crossSellProductPrice?: number;
        };
        if (state.extras && Array.isArray(state.extras)) return state as BookingStore;
        const extras: BookingCartItem[] = [];
        if (state.drinkProductId && state.drinkProductName && state.drinkProductPrice != null) {
          extras.push({
            id: state.drinkProductId,
            name: state.drinkProductName,
            unitPriceCents: state.drinkProductPrice,
            qty: 1,
            kind: 'drink',
          });
        }
        if (
          state.crossSellProductId &&
          state.crossSellProductName &&
          state.crossSellProductPrice != null
        ) {
          extras.push({
            id: state.crossSellProductId,
            name: state.crossSellProductName,
            unitPriceCents: state.crossSellProductPrice,
            qty: 1,
            kind: 'wax',
          });
        }
        return { ...state, extras, ...syncLegacyFields(extras) };
      },
    },
  ),
);
