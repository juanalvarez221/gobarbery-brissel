'use client';

import { useRouter } from 'next/navigation';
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
  const { data: services, isLoading, isError } = trpc.services.list.useQuery();
  const { serviceId, setService } = useBookingStore();
  const items =
    services?.length ? services : isError || (!isLoading && !services?.length) ? FALLBACK_SERVICES : [];

  if (isLoading) {
    return (
      <div className="grid gap-3">
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="h-20 animate-pulse border border-border bg-border/20" />
        ))}
      </div>
    );
  }

  if (!items.length) {
    return <p className="text-muted">No hay servicios disponibles en este momento.</p>;
  }

  const usingFallback = !services?.length;

  return (
    <div className="grid gap-3">
      {usingFallback && (
        <p className="text-muted text-sm border border-border px-4 py-3">
          Catálogo visible en modo vista previa. Las reservas en línea se activan al conectar la base
          de datos del negocio.
        </p>
      )}
      {items.map((service) => (
        <button
          key={service.id}
          type="button"
          onClick={() => {
            if (usingFallback) return;
            setService({
              id: service.id,
              name: service.name,
              price: service.price,
              durationMinutes: service.durationMinutes,
            });
            router.push('/agendar/barbero');
          }}
          className={cn(
            'flex w-full flex-col gap-3 p-5 text-left transition-colors sm:flex-row sm:items-center sm:justify-between card-elegant',
            usingFallback && 'cursor-not-allowed opacity-80',
            !usingFallback && 'hover:border-gold/40',
            serviceId === service.id ? 'border-gold/50 bg-gold/5' : '',
          )}
        >
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-2">
              {'isStyleOfWeek' in service && service.isStyleOfWeek && (
                <span className="ui-label border border-foreground/25 bg-foreground/10 px-2 py-1 text-foreground">
                  Estilo de la semana
                </span>
              )}
              {service.isPopular && (
                <span className="ui-label border border-platinum/30 px-2 py-1">
                  Popular
                </span>
              )}
              <p className="font-heading text-xl capitalize">{service.name}</p>
            </div>
            {service.description && (
              <p className="text-muted mt-1 text-sm line-clamp-2">{service.description}</p>
            )}
            <p className="font-mono text-xs text-muted mt-2">
              {service.durationMinutes} min · {service.category}
            </p>
          </div>
          <span className="font-mono text-foreground sm:text-lg">
            {formatCurrency(service.price, 'es-CO', 'COP')}
          </span>
        </button>
      ))}
    </div>
  );
}
