'use client';

import Link from 'next/link';
import { QuantityStepper } from '@/components/booking/QuantityStepper';
import {
  formatClearAppointmentDate,
  formatClearAppointmentTime,
} from '@/lib/format-appointment';
import { GoldButton } from '@/components/shared/GoldButton';
import { formatCurrency, cn } from '@/lib/utils';
import { useBookingStore } from '@/stores/booking-store';

function SummaryRow({
  label,
  value,
  strong = false,
}: {
  label: string;
  value: string;
  strong?: boolean;
}) {
  return (
    <div className="flex items-start justify-between gap-4 py-2.5">
      <dt className="shrink-0 text-[11px] uppercase tracking-widest text-muted">{label}</dt>
      <dd
        className={cn(
          'text-right text-sm leading-snug',
          strong ? 'font-heading text-base text-foreground' : 'text-foreground',
        )}
      >
        {value}
      </dd>
    </div>
  );
}

type BookingConfirmSidebarProps = {
  formId: string;
  isSubmitting?: boolean;
  className?: string;
  variant?: 'panel' | 'mobile-bar';
};

export function BookingConfirmSidebar({
  formId,
  isSubmitting = false,
  className,
  variant = 'panel',
}: BookingConfirmSidebarProps) {
  const store = useBookingStore();
  const total = store.totalCents();
  const extrasSubtotal = store.extrasSubtotalCents();
  const extras = store.extras;

  if (!store.scheduledAt) return null;

  const dateLabel = formatClearAppointmentDate(store.scheduledAt);
  const timeLabel = formatClearAppointmentTime(store.scheduledAt);
  const serviceLabel = store.serviceName
    ? store.serviceName.charAt(0).toUpperCase() + store.serviceName.slice(1)
    : 'Servicio';

  const preferences = [
    store.silentMode ? 'Cita silenciosa' : null,
    store.preferredMusic ? `Música: ${store.preferredMusic}` : null,
    store.preferredTowel === 'Lavado de cabello' ? 'Lavado de cabello' : null,
  ].filter(Boolean) as string[];

  if (variant === 'mobile-bar') {
    return (
      <div
        className={cn(
          'fixed inset-x-0 bottom-0 z-40 border-t border-border bg-surface/95 px-4 pt-3 backdrop-blur-xl lg:hidden',
          'pb-[max(0.75rem,env(safe-area-inset-bottom))]',
          className,
        )}
      >
        <div className="mx-auto flex max-w-3xl flex-col gap-2.5">
          <div className="flex items-center gap-3">
            <div className="min-w-0 flex-1">
              <p className="truncate text-xs text-muted">
                {timeLabel} · {serviceLabel}
                {extras.length > 0
                  ? ` · ${extras.length} producto${extras.length > 1 ? 's' : ''}`
                  : ''}
              </p>
              <p className="font-heading text-lg leading-tight text-foreground sm:text-xl">
                {total > 0 ? formatCurrency(total, 'es-CO', 'COP') : '—'}
              </p>
            </div>
            <GoldButton
              type="submit"
              form={formId}
              disabled={isSubmitting}
              className="shrink-0 px-5"
            >
              {isSubmitting ? 'Confirmando...' : 'Confirmar'}
            </GoldButton>
          </div>
          <div className="flex items-center justify-between gap-3 text-[11px]">
            <Link
              href="/agendar/fecha"
              className="inline-flex min-h-9 cursor-pointer items-center text-muted transition-colors hover:text-foreground"
            >
              Ajustar horario
            </Link>
            <Link
              href="/agendar"
              className="inline-flex min-h-9 cursor-pointer items-center text-muted transition-colors hover:text-foreground"
            >
              Editar contacto
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <aside
      className={cn('border border-border bg-surface-raised/80', className)}
      aria-label="Resumen de la cita"
    >
      <div className="border-b border-border px-5 py-4">
        <p className="ui-label text-muted">Tu cita</p>
        <p className="mt-3 font-heading text-2xl leading-tight text-foreground">{dateLabel}</p>
        <p className="mt-2 font-mono text-sm tracking-wide text-platinum-light">{timeLabel}</p>
      </div>

      <dl className="divide-y divide-border/70 px-5 py-1">
        <SummaryRow label="Cliente" value={store.clientName ?? '—'} strong />
        <div className="flex items-start justify-between gap-4 py-2.5">
          <dt className="shrink-0 text-[11px] uppercase tracking-widest text-muted">Servicio</dt>
          <dd className="text-right">
            <p className="text-sm text-foreground">{serviceLabel}</p>
            <p className="mt-1 font-mono text-xs text-muted">
              {store.servicePrice != null
                ? formatCurrency(store.servicePrice, 'es-CO', 'COP')
                : '—'}
            </p>
          </dd>
        </div>
        <SummaryRow label="Profesional" value={store.barberName ?? '—'} />
      </dl>

      {extras.length > 0 && (
        <div className="border-t border-border px-5 py-4">
          <p className="mb-3 ui-label text-muted">Productos</p>
          <ul className="space-y-4">
            {extras.map((item) => {
              const line = item.unitPriceCents * item.qty;
              return (
                <li key={item.id} className="space-y-2">
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <p className="truncate text-sm text-foreground">{item.name}</p>
                      <p className="mt-0.5 text-[11px] text-muted">
                        {formatCurrency(item.unitPriceCents, 'es-CO', 'COP')} c/u
                      </p>
                    </div>
                    <p className="shrink-0 font-mono text-sm text-foreground">
                      {formatCurrency(line, 'es-CO', 'COP')}
                    </p>
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <QuantityStepper
                      value={item.qty}
                      min={0}
                      max={item.kind === 'drink' ? 6 : 4}
                      size="sm"
                      onChange={(qty) => store.setExtraQty(item.id, qty)}
                      label={`Cantidad de ${item.name}`}
                    />
                    <button
                      type="button"
                      onClick={() => store.removeExtra(item.id)}
                      className="inline-flex min-h-10 cursor-pointer items-center px-2 text-[10px] uppercase tracking-nav text-muted transition-colors hover:text-foreground"
                    >
                      Quitar
                    </button>
                  </div>
                </li>
              );
            })}
          </ul>
          <div className="mt-4 flex justify-between border-t border-border/70 pt-3 text-xs">
            <span className="text-muted">Subtotal productos</span>
            <span className="font-mono text-foreground">
              {formatCurrency(extrasSubtotal, 'es-CO', 'COP')}
            </span>
          </div>
        </div>
      )}

      {preferences.length > 0 && (
        <div className="border-t border-border px-5 py-4">
          <p className="mb-3 ui-label text-muted">Preferencias</p>
          <ul className="space-y-1.5">
            {preferences.map((item) => (
              <li key={item} className="text-xs leading-relaxed text-copy">
                {item}
              </li>
            ))}
          </ul>
        </div>
      )}

      <div className="border-t border-border px-5 py-5">
        <div className="flex items-end justify-between gap-3">
          <div>
            <p className="ui-label text-muted">Total</p>
            <p className="mt-1 text-[11px] text-muted">Pago en el establecimiento</p>
          </div>
          <p className="font-heading text-3xl text-foreground">
            {total > 0 ? formatCurrency(total, 'es-CO', 'COP') : '—'}
          </p>
        </div>

        <div className="mt-5 space-y-3">
          <GoldButton
            type="submit"
            form={formId}
            disabled={isSubmitting}
            className="w-full"
          >
            {isSubmitting ? 'Confirmando...' : 'Confirmar cita'}
          </GoldButton>
          <Link
            href="/agendar/fecha"
            className="flex min-h-10 items-center justify-center text-xs uppercase tracking-nav text-muted transition-colors hover:text-foreground"
          >
            Ajustar fecha u horario
          </Link>
        </div>

        <div className="mt-5 border-t border-border/70 pt-4 text-[11px] leading-relaxed text-muted">
          <p>{store.clientPhone}</p>
          {store.clientEmail && <p className="mt-1">{store.clientEmail}</p>}
          <Link
            href="/agendar"
            className="mt-2 inline-flex min-h-10 items-center underline-offset-4 transition-colors hover:text-foreground hover:underline"
          >
            Editar contacto
          </Link>
        </div>
      </div>
    </aside>
  );
}
