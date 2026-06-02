'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import { useBookingStore } from '@/stores/booking-store';

const steps = [
  { href: '/agendar', label: 'Servicio', step: 1 },
  { href: '/agendar/barbero', label: 'Barbero', step: 2 },
  { href: '/agendar/fecha', label: 'Fecha', step: 3 },
  { href: '/agendar/confirmar', label: 'Confirmar', step: 4 },
] as const;

export function BookingStepper() {
  const pathname = usePathname();
  const store = useBookingStore();

  const currentIndex = steps.findIndex((s) => pathname === s.href);

  function isStepComplete(step: number) {
    switch (step) {
      case 1:
        return !!store.serviceId;
      case 2:
        return !!store.barberId;
      case 3:
        return !!store.scheduledAt;
      case 4:
        return store.isComplete();
      default:
        return false;
    }
  }

  function canNavigate(step: number) {
    if (step === 1) return true;
    if (step === 2) return !!store.serviceId;
    if (step === 3) return !!store.serviceId && !!store.barberId;
    if (step === 4)
      return store.isComplete() || (!!store.serviceId && !!store.barberId && !!store.scheduledAt);
    return false;
  }

  return (
    <nav className="mx-auto flex max-w-4xl items-center justify-between gap-2 px-6 py-5">
      {steps.map((step, index) => {
        const active = currentIndex === index;
        const complete = isStepComplete(step.step);
        const disabled = !canNavigate(step.step);

        return (
          <Link
            key={step.href}
            href={step.href}
            aria-current={active ? 'step' : undefined}
            className={cn(
              'group flex flex-1 items-center gap-2 text-sm transition-colors',
              active ? 'text-foreground' : complete ? 'text-foreground/80' : 'text-muted',
              disabled && !active && 'pointer-events-none opacity-40',
            )}
          >
            <span
              className={cn(
                'flex h-8 w-8 shrink-0 items-center justify-center border font-mono text-xs transition-colors',
                active
                  ? 'border-gold bg-gold/15 text-gold-light'
                  : complete
                    ? 'border-gold/40 bg-gold/10 text-gold-light'
                    : 'border-border bg-surface-raised',
              )}
            >
              {complete && !active ? '✓' : step.step}
            </span>
            <span className="hidden truncate text-[11px] uppercase tracking-[0.18em] sm:inline">
              {step.label}
            </span>
          </Link>
        );
      })}
    </nav>
  );
}
