import Link from 'next/link';
import { BarberCard } from '@/components/booking/BarberCard';
import { GoldButton } from '@/components/shared/GoldButton';

export const metadata = {
  title: 'Agendar — Barbero',
};

export default function AgendarBarberoPage() {
  return (
    <div className="mx-auto max-w-4xl">
      <p className="section-eyebrow mb-3">Reserva</p>
      <h1 className="section-title mb-2">Elige tu barbero</h1>
      <p className="text-muted mb-10">Paso 2 de 4</p>
      <BarberCard />
      <div className="mt-8 flex justify-between">
        <Link href="/agendar" className="text-muted hover:text-foreground text-sm">
          ← Volver
        </Link>
        <GoldButton href="/agendar/fecha" className="px-6 py-2.5 text-[11px]">
          Continuar
        </GoldButton>
      </div>
    </div>
  );
}
