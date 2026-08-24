'use client';

import Link from 'next/link';
import { missingBookingStepMessage } from '@/lib/booking-flow';
import { useBookingStore } from '@/stores/booking-store';

type Props = {
  children: React.ReactNode;
};

/** Bloquea confirmación si faltan pasos previos en el store persistido */
export function BookingRouteGuard({ children }: Props) {
  const store = useBookingStore();
  const message = missingBookingStepMessage({
    clientName: store.clientName,
    clientPhone: store.clientPhone,
    clientEmail: store.clientEmail,
    serviceId: store.serviceId,
    barberId: store.barberId,
    scheduledAt: store.scheduledAt,
  });

  if (message) {
    return (
      <div className="card-elegant border-border p-6 sm:p-8">
        <p className="font-heading text-lg text-foreground">Completa tu reserva</p>
        <p className="mt-2 text-sm text-muted">{message}</p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link href="/agendar" className="btn-gold-outline px-5 py-2.5 text-[10px]">
            Ir a mis datos
          </Link>
          {store.clientName && store.clientPhone && store.clientEmail && !store.serviceId ? (
            <Link href="/agendar/servicio" className="btn-gold-outline px-5 py-2.5 text-[10px]">
              Elegir servicio
            </Link>
          ) : null}
          {store.serviceId && !store.barberId ? (
            <Link href="/agendar/barbero" className="btn-gold-outline px-5 py-2.5 text-[10px]">
              Elegir barbero
            </Link>
          ) : null}
          {store.barberId && !store.scheduledAt ? (
            <Link href="/agendar/fecha" className="btn-gold-outline px-5 py-2.5 text-[10px]">
              Elegir fecha
            </Link>
          ) : null}
        </div>
      </div>
    );
  }

  return children;
}
