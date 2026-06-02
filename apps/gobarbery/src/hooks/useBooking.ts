'use client';

import { useCallback, useState } from 'react';

export type BookingState = {
  serviceId?: string;
  barberId?: string;
  scheduledAt?: Date;
};

export function useBooking() {
  const [state, setState] = useState<BookingState>({});

  const update = useCallback((patch: Partial<BookingState>) => {
    setState((prev) => ({ ...prev, ...patch }));
  }, []);

  const reset = useCallback(() => setState({}), []);

  return { state, update, reset };
}
