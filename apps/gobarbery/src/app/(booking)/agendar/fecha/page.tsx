'use client';

import Link from 'next/link';
import { CalendarPicker } from '@/components/booking/CalendarPicker';
import { TimeSlotGrid } from '@/components/booking/TimeSlotGrid';
import { GoldButton } from '@/components/shared/GoldButton';
import { useBookingStore } from '@/stores/booking-store';

export default function AgendarFechaPage() {
  const { barberId, serviceId, scheduledAt } = useBookingStore();

  if (!barberId || !serviceId) {
    return (
      <p className="text-muted">
        <Link href="/agendar" className="text-gold-dark underline">
          Completa los pasos anteriores
        </Link>
      </p>
    );
  }

  return (
    <div className="mx-auto max-w-4xl">
      <p className="section-eyebrow mb-3">Reserva</p>
      <h1 className="section-title mb-2">Fecha y horario</h1>
      <p className="text-muted mb-10">Paso 3 de 4</p>
      <div className="grid gap-10 md:grid-cols-2">
        <CalendarPicker />
        <TimeSlotGrid />
      </div>
      <div className="mt-8 flex justify-between">
        <Link href="/agendar/barbero" className="text-muted hover:text-foreground text-sm">
          ← Volver
        </Link>
        {scheduledAt ? (
          <GoldButton href="/agendar/confirmar" className="px-6 py-2.5 text-[11px]">
            Continuar
          </GoldButton>
        ) : (
          <GoldButton className="px-6 py-2.5 text-[11px] opacity-40" disabled>
            Continuar
          </GoldButton>
        )}
      </div>
    </div>
  );
}
