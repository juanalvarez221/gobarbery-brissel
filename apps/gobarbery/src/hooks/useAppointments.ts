'use client';

import { trpc } from '@/lib/trpc/client';

export function useAppointments(phone: string) {
  return trpc.appointments.listByPhone.useQuery(
    { phone },
    { enabled: !!phone },
  );
}
