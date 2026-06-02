import { BookingForm } from '@/components/booking/BookingForm';
import { BookingSummary } from '@/components/booking/BookingSummary';

export const metadata = {
  title: 'Confirmar cita',
};

export default function AgendarConfirmarPage() {
  return (
    <div className="mx-auto max-w-5xl">
      <p className="section-eyebrow mb-3">Reserva</p>
      <h1 className="section-title mb-2">Confirma tu cita</h1>
      <p className="text-muted mb-10">Paso 4 de 4</p>
      <div className="grid gap-12 lg:grid-cols-5">
        <div className="lg:col-span-3">
          <BookingForm />
        </div>
        <div className="lg:col-span-2">
          <BookingSummary />
        </div>
      </div>
    </div>
  );
}
