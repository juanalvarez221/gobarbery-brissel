import { BookingForm } from '@/components/booking/BookingForm';
import { BookingRouteGuard } from '@/components/booking/BookingRouteGuard';

export const metadata = {
  title: 'Confirmar cita',
};

export default function AgendarConfirmarPage() {
  return (
    <div className="mx-auto max-w-6xl">
      <div className="mb-6 max-w-2xl sm:mb-8 lg:mb-10">
        <p className="section-eyebrow mb-2">Reserva</p>
        <h1 className="section-title mb-2">Confirma tu cita</h1>
        <p className="text-sm leading-relaxed text-muted">
          Revisa el resumen y personaliza tu visita.
        </p>
      </div>

      <BookingRouteGuard>
        <BookingForm />
      </BookingRouteGuard>
    </div>
  );
}
