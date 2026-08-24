'use client';

import { QUOTER_STEPS, type QuoterStepId } from '@/lib/quoter-flow';
import { cn } from '@repo/utils';

type Props = {
  current: QuoterStepId;
  className?: string;
};

export function QuoterStepper({ current, className }: Props) {
  const currentIndex = QUOTER_STEPS.findIndex((s) => s.id === current);
  const progress = ((currentIndex + 1) / QUOTER_STEPS.length) * 100;

  return (
    <nav aria-label="Pasos del cotizador" className={cn('w-full', className)}>
      <div className="mb-3 flex items-center justify-between gap-3 md:hidden">
        <p className="font-ui text-[0.625rem] uppercase tracking-[0.16em] text-pearl">
          Paso {currentIndex + 1} de {QUOTER_STEPS.length}
        </p>
        <p className="font-ui text-[0.625rem] uppercase tracking-[0.16em] text-ivory">
          {QUOTER_STEPS[currentIndex]?.label}
        </p>
      </div>

      <div
        aria-hidden
        className="relative h-px w-full overflow-hidden bg-[var(--brissel-border-subtle)]"
      >
        <div
          className="absolute inset-y-0 left-0 bg-champagne transition-[width] duration-[280ms] ease-editorial"
          style={{ width: `${progress}%` }}
        />
      </div>

      <ol className="mt-4 hidden grid-cols-3 gap-2 md:grid">
        {QUOTER_STEPS.map((step, index) => {
          const active = step.id === current;
          const complete = index < currentIndex;
          return (
            <li
              key={step.id}
              aria-current={active ? 'step' : undefined}
              className={cn(
                'border px-3 py-2.5 transition-[border-color,background-color] duration-ui ease-editorial',
                active
                  ? 'border-champagne/60 bg-champagne/[0.07]'
                  : complete
                    ? 'border-platinum/40 bg-graphite-900/60'
                    : 'border-[var(--brissel-border-subtle)] bg-graphite-900/30',
              )}
            >
              <p
                className={cn(
                  'font-ui text-[0.6rem] uppercase tracking-[0.14em]',
                  active ? 'text-champagne' : complete ? 'text-pearl' : 'text-stone',
                )}
              >
                {String(index + 1).padStart(2, '0')}
              </p>
              <p className="mt-1 font-body text-sm font-light text-ivory">{step.label}</p>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
