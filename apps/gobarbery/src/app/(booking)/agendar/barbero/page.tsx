import { BarberCard } from '@/components/booking/BarberCard';
import { BookingStepNav } from '@/components/booking/BookingStepNav';

export const metadata = {
  title: 'Agendar — Barbero',
};

export default function AgendarBarberoPage() {
  return (
    <div className="mx-auto max-w-4xl">
      <p className="section-eyebrow mb-2">Reserva</p>
      <h1 className="section-title mb-2">Elige tu barbero</h1>
      <p className="mb-6 max-w-md text-sm leading-relaxed text-muted sm:mb-10">
        Elige al profesional que te atenderá.
      </p>
      <BarberCard />
      <BookingStepNav step={3} backHref="/agendar/servicio" backLabel="Servicio" />
    </div>
  );
}
