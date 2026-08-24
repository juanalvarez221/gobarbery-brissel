'use client';

import { useRouter } from 'next/navigation';
import { ServiceIcon } from '@/components/shared/ServiceIcon';
import { BUSINESS_SERVICES, pesosToCents } from '@/lib/services-catalog';
import { formatCurrency } from '@/lib/utils';
import { trpc } from '@/lib/trpc/client';
import { useBookingStore } from '@/stores/booking-store';
import { cn } from '@/lib/utils';

const FALLBACK_SERVICES = BUSINESS_SERVICES.map((service, index) => ({
  id: `fallback-${index + 1}`,
  name: service.name,
  description: service.description ?? null,
  durationMinutes: service.durationMinutes,
  price: pesosToCents(service.pricePesos),
  category: service.category,
  isPopular: service.isPopular ?? false,
}));

export function ServiceSelector() {
  const router = useRouter();
  const { data: services, isLoading, isError } = trpc.services.list.useQuery(undefined, {
    retry: false,
  });
  const { serviceId, setService } = useBookingStore();
  const items =
    services?.length ? services : isError || (!isLoading && !services?.length) ? FALLBACK_SERVICES : [];

  if (isLoading) {
    return (
      <div className="grid gap-3">
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="h-24 animate-pulse border border-border bg-border/20" />
        ))}
      </div>
    );
  }

  if (!items.length) {
    return <p className="text-muted">No hay servicios disponibles.</p>;
  }

  const usingFallback = !services?.length || services.every((s) => String(s.id).startsWith('fallback-'));

  return (
    <div className="grid gap-3">
      {usingFallback && (
        <p className="border border-border px-4 py-3 text-sm text-muted">
          Vista previa del catálogo. La confirmación final de la cita requiere base de datos.
        </p>
      )}
      {items.map((service) => (
        <button
          key={service.id}
          type="button"
          onClick={() => {
            setService({
              id: service.id,
              name: service.name,
              price: service.price,
              durationMinutes: service.durationMinutes,
            });
            router.push('/agendar/barbero');
          }}
          className={cn(
            'group card-elegant focus-ring flex w-full cursor-pointer flex-col gap-3 p-4 text-left transition-colors sm:flex-row sm:items-center sm:gap-5 sm:p-5',
            'active:border-white/50 hover:border-white/40',
            serviceId === service.id ? 'border-white/60 bg-white/[0.06]' : '',
          )}
          aria-pressed={serviceId === service.id}
        >
          <div className="flex min-w-0 flex-1 items-start gap-3 sm:items-center sm:gap-5">
            <ServiceIcon name={service.name} category={service.category} size="lg" />

            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-2">
                {service.isPopular && (
                  <span className="ui-label border border-white/15 px-2 py-0.5 text-[9px]">Top</span>
                )}
                <p className="font-heading text-base capitalize text-foreground sm:text-lg">
                  {service.name}
                </p>
              </div>
              {service.description && (
                <p className="mt-1 text-xs leading-relaxed text-copy">{service.description}</p>
              )}
              <p className="mt-1 font-mono text-xs text-muted">
                {service.durationMinutes} min · {service.category}
              </p>
            </div>
          </div>

          <span className="shrink-0 self-end font-mono text-sm text-foreground sm:self-auto sm:text-base">
            {formatCurrency(service.price, 'es-CO', 'COP')}
          </span>
        </button>
      ))}
    </div>
  );
}
