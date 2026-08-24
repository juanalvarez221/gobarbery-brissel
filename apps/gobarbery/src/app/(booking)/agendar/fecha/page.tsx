'use client';

import Link from 'next/link';
import { CalendarPicker } from '@/components/booking/CalendarPicker';
import { BookingStepNav } from '@/components/booking/BookingStepNav';
import { TimeSlotGrid } from '@/components/booking/TimeSlotGrid';
import { useBookingStore } from '@/stores/booking-store';

export default function AgendarFechaPage() {
  const { barberId, serviceId } = useBookingStore();

  if (!barberId || !serviceId) {
    return (
      <div className="mx-auto max-w-4xl">
        <p className="font-heading text-lg text-foreground">Faltan pasos previos</p>
        <p className="mt-2 text-sm text-muted">
          {!serviceId
            ? 'Primero elige un servicio.'
            : 'Selecciona un barbero antes de elegir fecha y hora.'}
        </p>
        <Link
          href={!serviceId ? '/agendar/servicio' : '/agendar/barbero'}
          className="mt-6 inline-flex min-h-11 cursor-pointer items-center text-sm text-platinum-light underline underline-offset-4"
        >
          Volver al paso anterior
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-5xl">
      <p className="section-eyebrow mb-2">Reserva</p>
      <h1 className="section-title mb-2">Fecha y horario</h1>
      <p className="mb-6 max-w-xl text-sm leading-relaxed text-muted sm:mb-8">
        Festivos de Colombia y domingos permanecen cerrados.
      </p>
      <div className="grid gap-5 sm:gap-6 lg:grid-cols-2 lg:gap-8">
        <CalendarPicker />
        <TimeSlotGrid />
      </div>
      <BookingStepNav step={4} backHref="/agendar/barbero" backLabel="Barbero" />
    </div>
  );
}
