'use client';

import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import type { QuoterPhoto } from '@/lib/quoter-photos';
import type { GoldKaratValue, QuoterCondition, QuoterStepId } from '@/lib/quoter-flow';

export type StoredQuoteResult = {
  brisselOfferCOP: number;
  adjustedValueCOP: number;
  metalValueCOP: number;
  metalSource?: string;
  fetchedAt?: string;
  exchangeRateCOP?: number;
  breakdown?: {
    pricePerGramUSD: number;
    pricePerGramCOP: number;
    purity: number;
    conditionFactor: number;
    purchaseFactor: number;
  };
};

type QuoterStore = {
  step: QuoterStepId;
  metalType: GoldKaratValue;
  weightGrams: number;
  condition: QuoterCondition;
  notes: string;
  photos: QuoterPhoto[];
  result: StoredQuoteResult | null;
  setStep: (step: QuoterStepId) => void;
  setMetalType: (metal: GoldKaratValue) => void;
  setWeightGrams: (grams: number) => void;
  setCondition: (condition: QuoterCondition) => void;
  setNotes: (notes: string) => void;
  addPhoto: (photo: QuoterPhoto) => void;
  removePhoto: (id: string) => void;
  setResult: (result: StoredQuoteResult | null) => void;
  reset: () => void;
};

const initialState = {
  step: 'metal' as QuoterStepId,
  metalType: 'gold_18k' as GoldKaratValue,
  weightGrams: 5,
  condition: 'good' as QuoterCondition,
  notes: '',
  photos: [] as QuoterPhoto[],
  result: null as StoredQuoteResult | null,
};

export const useQuoterStore = create<QuoterStore>()(
  persist(
    (set) => ({
      ...initialState,
      setStep: (step) => set({ step }),
      setMetalType: (metalType) => set({ metalType }),
      setWeightGrams: (weightGrams) => set({ weightGrams }),
      setCondition: (condition) => set({ condition }),
      setNotes: (notes) => set({ notes }),
      addPhoto: (photo) =>
        set((state) => ({ photos: [...state.photos, photo] })),
      removePhoto: (id) =>
        set((state) => ({ photos: state.photos.filter((p) => p.id !== id) })),
      setResult: (result) => set({ result }),
      reset: () => set({ ...initialState }),
    }),
    {
      name: 'brissel-quoter',
      storage: createJSONStorage(() => sessionStorage),
      partialize: (state) => ({
        step: state.step,
        metalType: state.metalType,
        weightGrams: state.weightGrams,
        condition: state.condition,
        notes: state.notes,
        photos: state.photos,
        result: state.result,
      }),
    },
  ),
);
