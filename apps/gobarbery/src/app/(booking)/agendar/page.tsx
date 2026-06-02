import { ServiceSelector } from '@/components/booking/ServiceSelector';

export const metadata = {
  title: 'Agendar — Servicio',
};

export default function AgendarServicioPage() {
  return (
    <div className="mx-auto max-w-4xl">
      <p className="section-eyebrow mb-3">Reserva</p>
      <h1 className="section-title mb-2">Elige tu servicio</h1>
      <p className="text-muted mb-10">Paso 1 de 4</p>
      <ServiceSelector />
    </div>
  );
}
