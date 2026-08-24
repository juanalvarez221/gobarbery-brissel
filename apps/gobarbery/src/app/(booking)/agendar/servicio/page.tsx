'use client';

import Link from 'next/link';
import { ServiceSelector } from '@/components/booking/ServiceSelector';
import { BookingStepNav } from '@/components/booking/BookingStepNav';
import { hasClientDetails } from '@/lib/booking-flow';
import { useBookingStore } from '@/stores/booking-store';

export default function AgendarServicioPage() {
  const clientName = useBookingStore((s) => s.clientName);
  const clientPhone = useBookingStore((s) => s.clientPhone);
  const clientEmail = useBookingStore((s) => s.clientEmail);

  if (!hasClientDetails({ clientName, clientPhone, clientEmail })) {
    return (
      <div className="mx-auto max-w-4xl">
        <p className="font-heading text-lg text-foreground">Completa tus datos</p>
        <p className="mt-2 text-sm text-muted">
          Antes de elegir el servicio necesitamos tu nombre, celular y correo.
        </p>
        <Link
          href="/agendar"
          className="mt-6 inline-flex min-h-11 cursor-pointer items-center text-sm text-platinum-light underline underline-offset-4"
        >
          Ir al paso de datos
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-4xl">
      <p className="section-eyebrow mb-2">Reserva</p>
      <h1 className="section-title mb-2">Elige tu servicio</h1>
      <p className="mb-6 max-w-md text-sm leading-relaxed text-muted sm:mb-10">
        Toca un servicio para continuar con el profesional.
      </p>
      <ServiceSelector />
      <BookingStepNav step={2} backHref="/agendar" backLabel="Datos" />
    </div>
  );
}
