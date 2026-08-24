import { ClientDetailsForm } from '@/components/booking/ClientDetailsForm';

export const metadata = {
  title: 'Agendar — Tus datos',
};

export default function AgendarDatosPage() {
  return (
    <div className="mx-auto max-w-4xl">
      <p className="section-eyebrow mb-2">Reserva</p>
      <h1 className="section-title mb-2">Tus datos</h1>
      <p className="mb-6 max-w-md text-sm leading-relaxed text-muted sm:mb-10">
        Déjanos tus datos de contacto para enviarte la confirmación de la cita.
      </p>
      <ClientDetailsForm />
    </div>
  );
}
