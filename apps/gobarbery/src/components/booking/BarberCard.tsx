'use client';

import { useRouter, useSearchParams } from 'next/navigation';
import { Suspense, useEffect } from 'react';
import { BarberPortrait } from '@/components/shared/BarberPortrait';
import {
  BUSINESS_BARBERS,
  resolveBarberBio,
  resolveBarberPhoto,
} from '@/lib/barbers-catalog';
import { trpc } from '@/lib/trpc/client';
import { useBookingStore } from '@/stores/booking-store';
import { cn } from '@/lib/utils';

const FALLBACK_BARBERS = BUSINESS_BARBERS.map((barber, index) => ({
  id: `fallback-${index + 1}`,
  ...barber,
}));

function BarberCardInner() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const barberSlug = searchParams.get('barber');
  const { data: barbers, isLoading, isError } = trpc.barbers.list.useQuery();
  const { barberId, setBarber, serviceId } = useBookingStore();
  const items =
    barbers?.length ? barbers : isError || (!isLoading && !barbers?.length) ? FALLBACK_BARBERS : [];
  const usingFallback = !barbers?.length;

  useEffect(() => {
    if (!barberSlug || usingFallback || !barbers?.length) return;
    const match = barbers.find((barber) => barber.slug === barberSlug);
    if (match) setBarber({ id: match.id, name: match.name });
  }, [barberSlug, barbers, setBarber, usingFallback]);

  if (!serviceId) {
    return (
      <p className="text-muted">
        <a href="/agendar" className="text-gold underline">
          Selecciona un servicio primero
        </a>
      </p>
    );
  }

  if (isLoading) {
    return (
      <div className="grid gap-6 sm:grid-cols-2">
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="aspect-[4/5] animate-pulse border border-border bg-surface-raised" />
        ))}
      </div>
    );
  }

  if (!items.length) {
    return <p className="text-muted">No hay barberos disponibles en este momento.</p>;
  }

  return (
    <div className="grid gap-6 sm:grid-cols-2">
      {usingFallback && (
        <p className="text-muted sm:col-span-2 border border-border px-4 py-3 text-sm">
          Equipo visible en modo vista previa. Las reservas se activan al conectar la base de datos
          del negocio.
        </p>
      )}
      {items.map((barber) => {
        const bio = resolveBarberBio(barber.slug, barber.bio);
        const photoUrl = resolveBarberPhoto(barber.slug, barber.photoUrl);
        const selected = barberId === barber.id;

        return (
          <button
            key={barber.id}
            type="button"
            onClick={() => {
              if (usingFallback) return;
              setBarber({ id: barber.id, name: barber.name });
              router.push('/agendar/fecha');
            }}
            className={cn(
              'group flex flex-col overflow-hidden text-left outline-none transition-all',
              'border border-border bg-surface-raised shadow-elegant',
              usingFallback && 'cursor-not-allowed opacity-80',
              !usingFallback && 'hover:border-gold/45',
              selected && 'border-gold/60 ring-1 ring-gold/25',
            )}
          >
            {photoUrl && (
              <BarberPortrait
                src={photoUrl}
                name={barber.name}
                alt={barber.name}
                className="aspect-[4/5] w-full min-h-[240px]"
                sizes="(max-width: 640px) 100vw, 360px"
              />
            )}
            <div className="border-t border-border p-5">
              <p className="font-mono text-[10px] uppercase tracking-[0.28em] text-gold-light">
                Barbero · GoBarbery
              </p>
              <p className="mt-1 font-heading text-xl text-foreground">{barber.name}</p>
              {bio && (
                <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-[#b5b5b5]">{bio}</p>
              )}
            </div>
          </button>
        );
      })}
    </div>
  );
}

export function BarberCard() {
  return (
    <Suspense fallback={<p className="text-muted">Cargando barberos...</p>}>
      <BarberCardInner />
    </Suspense>
  );
}
