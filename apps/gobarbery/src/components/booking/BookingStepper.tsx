'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  canNavigateBookingStep,
  isBookingStepComplete,
  type BookingStep,
} from '@/lib/booking-flow';
import { cn } from '@/lib/utils';
import { useBookingStore } from '@/stores/booking-store';

const steps = [
  { href: '/agendar', label: 'Datos', short: 'Datos', step: 1 as const },
  { href: '/agendar/servicio', label: 'Servicio', short: 'Servicio', step: 2 as const },
  { href: '/agendar/barbero', label: 'Barbero', short: 'Barbero', step: 3 as const },
  { href: '/agendar/fecha', label: 'Fecha', short: 'Fecha', step: 4 as const },
  { href: '/agendar/confirmar', label: 'Confirmar', short: 'Confirmar', step: 5 as const },
];

export function BookingStepper() {
  const pathname = usePathname();
  const store = useBookingStore();

  const currentIndex = steps.findIndex((s) => pathname === s.href);
  const current = currentIndex >= 0 ? steps[currentIndex] : null;
  const progress =
    currentIndex >= 0 ? ((currentIndex + 1) / steps.length) * 100 : 0;

  const flowState = {
    clientName: store.clientName,
    clientPhone: store.clientPhone,
    clientEmail: store.clientEmail,
    serviceId: store.serviceId,
    barberId: store.barberId,
    scheduledAt: store.scheduledAt,
  };

  return (
    <nav className="mx-auto max-w-5xl" aria-label="Pasos de reserva">
      {/* Mobile: compact progress — does not steal viewport */}
      <div className="px-4 py-2.5 md:hidden">
        <div className="mb-2 flex items-center justify-between gap-3">
          <p className="min-w-0 truncate font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
            {current ? (
              <>
                <span className="text-foreground">
                  {current.step}/{steps.length}
                </span>
                <span className="text-muted"> · </span>
                <span className="text-foreground">{current.label}</span>
              </>
            ) : (
              'Reserva'
            )}
          </p>
          <ol className="flex shrink-0 items-center gap-1" aria-hidden>
            {steps.map((step, index) => {
              const active = currentIndex === index;
              const complete = isBookingStepComplete(step.step as BookingStep, flowState);
              const disabled = !canNavigateBookingStep(step.step as BookingStep, flowState);

              return (
                <li key={step.href}>
                  <Link
                    href={step.href}
                    aria-label={`Paso ${step.step}: ${step.label}`}
                    aria-current={active ? 'step' : undefined}
                    aria-disabled={disabled && !active ? true : undefined}
                    className={cn(
                      'block h-1.5 w-1.5 cursor-pointer rounded-none transition-colors',
                      active
                        ? 'bg-foreground'
                        : complete
                          ? 'bg-foreground/55'
                          : 'bg-border',
                      disabled && !active && 'pointer-events-none opacity-40',
                    )}
                  />
                </li>
              );
            })}
          </ol>
        </div>

        <div
          className="h-[2px] w-full overflow-hidden bg-border"
          role="progressbar"
          aria-valuemin={1}
          aria-valuemax={steps.length}
          aria-valuenow={current?.step ?? 1}
          aria-label="Progreso de la reserva"
        >
          <div
            className="h-full bg-foreground transition-[width] duration-300 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      {/* Tablet/desktop: full step rail */}
      <ol className="hidden items-stretch justify-between gap-2 px-6 py-3 md:flex">
        {steps.map((step, index) => {
          const active = currentIndex === index;
          const complete = isBookingStepComplete(step.step as BookingStep, flowState);
          const disabled = !canNavigateBookingStep(step.step as BookingStep, flowState);

          return (
            <li key={step.href} className="min-w-0 flex-1">
              <Link
                href={step.href}
                aria-current={active ? 'step' : undefined}
                aria-disabled={disabled && !active ? true : undefined}
                className={cn(
                  'group flex min-h-11 w-full cursor-pointer flex-row items-center justify-center gap-2 px-1 text-sm transition-colors',
                  active ? 'text-foreground' : complete ? 'text-foreground/80' : 'text-muted',
                  disabled && !active && 'pointer-events-none opacity-40',
                )}
              >
                <span
                  className={cn(
                    'flex h-8 w-8 shrink-0 items-center justify-center border font-mono text-[11px] transition-colors sm:h-9 sm:w-9 sm:text-xs',
                    active
                      ? 'border-white bg-white/10 text-foreground'
                      : complete
                        ? 'border-white/40 bg-white/[0.06] text-foreground'
                        : 'border-border bg-surface-raised',
                  )}
                >
                  {complete && !active ? '✓' : step.step}
                </span>
                <span
                  className={cn(
                    'max-w-full truncate text-[10px] uppercase tracking-[0.16em]',
                    active ? 'text-foreground' : 'text-muted',
                  )}
                >
                  {step.label}
                </span>
              </Link>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
