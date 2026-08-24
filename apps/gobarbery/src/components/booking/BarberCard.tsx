'use client';

import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { Suspense, useEffect, useRef, useState } from 'react';
import { BarberPortrait } from '@/components/shared/BarberPortrait';
import { BUSINESS_BARBERS, resolveBarberPhoto, TEAM_TRAINING_NOTE } from '@/lib/barbers-catalog';
import { trpc } from '@/lib/trpc/client';
import { useBookingStore } from '@/stores/booking-store';
import { cn } from '@/lib/utils';

type BarberOption = {
  id: string;
  name: string;
  slug: string;
  photoUrl?: string | null;
};

const CATALOG_BARBERS: BarberOption[] = BUSINESS_BARBERS.map((barber, index) => ({
  id: `fallback-${index + 1}`,
  name: barber.name,
  slug: barber.slug,
  photoUrl: barber.photoUrl,
}));

const NEXT_STEP = '/agendar/fecha';

function isPreviewId(id: string) {
  return id.startsWith('fallback-');
}

function BarberCardInner() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const barberSlug = searchParams.get('barber');
  const { data: barbers, isLoading, isError } = trpc.barbers.list.useQuery(undefined, {
    retry: false,
  });
  const barberId = useBookingStore((s) => s.barberId);
  const serviceId = useBookingStore((s) => s.serviceId);
  const setBarber = useBookingStore((s) => s.setBarber);

  const [ready, setReady] = useState(false);
  const navigatingRef = useRef(false);

  useEffect(() => {
    setReady(true);
  }, []);

  const items: BarberOption[] =
    barbers && barbers.length > 0
      ? barbers.map((b) => ({
          id: b.id,
          name: b.name,
          slug: b.slug,
          photoUrl: b.photoUrl,
        }))
      : isError || (!isLoading && (!barbers || barbers.length === 0))
        ? CATALOG_BARBERS
        : [];

  const isPreview = items.length > 0 && items.every((b) => isPreviewId(b.id));

  useEffect(() => {
    if (!barberSlug || !barbers?.length) return;
    const match = barbers.find((barber) => barber.slug === barberSlug);
    if (match) setBarber({ id: match.id, name: match.name });
  }, [barberSlug, barbers, setBarber]);

  const confirmAndContinue = (barber: BarberOption) => {
    if (navigatingRef.current) return;
    navigatingRef.current = true;
    setBarber({ id: barber.id, name: barber.name });
    router.push(NEXT_STEP);
  };

  const handleSelect = (barber: BarberOption) => {
    setBarber({ id: barber.id, name: barber.name });
  };

  if (!serviceId) {
    return (
      <p className="text-muted">
        <Link href="/agendar/servicio" className="text-platinum-light underline underline-offset-4">
          Selecciona un servicio primero
        </Link>
      </p>
    );
  }

  if (isLoading || !ready) {
    return (
      <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="aspect-[3/4] animate-pulse border border-border bg-surface-raised" />
        ))}
      </div>
    );
  }

  if (!items.length) {
    return <p className="text-muted">No hay barberos disponibles en este momento.</p>;
  }

  const hasSelection = Boolean(barberId);

  return (
    <div className="space-y-5">
      <div className="space-y-2">
        <p className="text-sm leading-relaxed text-muted">{TEAM_TRAINING_NOTE}</p>
        <p className="text-xs text-muted">Elige un profesional y pulsa Continuar.</p>
      </div>

      {isPreview && (
        <p className="border border-border px-4 py-3 text-sm text-muted">
          Modo vista previa del equipo. La confirmación final de la cita requiere base de datos.
        </p>
      )}

      <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4" role="listbox" aria-label="Elige tu barbero">
        {items.map((barber) => {
          const photoUrl = resolveBarberPhoto(barber.slug, barber.photoUrl);
          const selected = ready && barberId === barber.id;

          return (
            <button
              key={barber.id}
              type="button"
              role="option"
              aria-selected={selected}
              onClick={() => handleSelect(barber)}
              onKeyDown={(event) => {
                if (event.key !== 'Enter' && event.key !== ' ') return;
                event.preventDefault();
                if (selected) confirmAndContinue(barber);
                else handleSelect(barber);
              }}
              className={cn(
                'group relative flex cursor-pointer flex-col overflow-hidden text-left outline-none',
                'border bg-surface-raised transition-[border-color,box-shadow,opacity,background-color] duration-200 ease-out',
                'focus-visible:ring-2 focus-visible:ring-white/50 focus-visible:ring-offset-2 focus-visible:ring-offset-background',
                !selected && hasSelection && 'opacity-40 hover:opacity-75',
                !selected && !hasSelection && 'border-border hover:border-white/35',
                selected &&
                  'z-[1] border-white bg-white/[0.04] shadow-[0_0_0_1px_rgba(255,255,255,0.7),0_0_36px_rgba(255,255,255,0.2)]',
              )}
              aria-label={
                selected
                  ? `${barber.name} seleccionado. Pulsa Continuar o Enter para seguir.`
                  : `Seleccionar a ${barber.name}`
              }
            >
              <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#1a1a1a]">
                {photoUrl ? (
                  <BarberPortrait
                    src={photoUrl}
                    name={barber.name}
                    alt=""
                    className={cn(
                      'absolute inset-0 h-full w-full transition-[filter] duration-200',
                      selected ? 'brightness-110 contrast-[1.05]' : 'brightness-[0.92]',
                    )}
                    objectPosition="center 20%"
                    interactive={false}
                    sizes="(max-width: 640px) 45vw, 220px"
                  />
                ) : null}

                <div
                  className={cn(
                    'pointer-events-none absolute inset-0 transition-opacity duration-200',
                    selected
                      ? 'bg-gradient-to-t from-black/30 via-white/10 to-white/25 opacity-100'
                      : 'opacity-0 group-hover:bg-white/[0.06] group-hover:opacity-100',
                  )}
                  aria-hidden
                />

                {selected && (
                  <div className="absolute inset-x-0 top-0 flex items-start justify-between p-2.5">
                    <span className="border border-white/55 bg-black/85 px-2 py-1 font-mono text-[9px] uppercase tracking-widest text-foreground backdrop-blur-sm">
                      Seleccionado
                    </span>
                    <span
                      className="flex h-6 w-6 items-center justify-center border border-white bg-white text-black shadow-[0_0_14px_rgba(255,255,255,0.4)]"
                      aria-hidden
                    >
                      <svg
                        viewBox="0 0 16 16"
                        className="h-3.5 w-3.5"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.2"
                      >
                        <path d="M3 8.5 6.5 12 13 4.5" strokeLinecap="square" />
                      </svg>
                    </span>
                  </div>
                )}
              </div>

              <div
                className={cn(
                  'border-t px-3 py-3 text-center transition-colors duration-200 sm:px-4',
                  selected ? 'border-white/35 bg-white/[0.1]' : 'border-border',
                )}
              >
                <p
                  className={cn(
                    'font-heading text-sm sm:text-base',
                    selected ? 'text-foreground' : 'text-copy',
                  )}
                >
                  {barber.name}
                </p>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}

export function BarberCard() {
  return (
    <Suspense
      fallback={
        <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="aspect-[3/4] animate-pulse border border-border bg-surface-raised" />
          ))}
        </div>
      }
    >
      <BarberCardInner />
    </Suspense>
  );
}
