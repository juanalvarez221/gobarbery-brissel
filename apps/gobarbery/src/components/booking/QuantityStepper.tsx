'use client';

import { cn } from '@/lib/utils';

type QuantityStepperProps = {
  value: number;
  min?: number;
  max?: number;
  onChange: (next: number) => void;
  size?: 'sm' | 'md';
  className?: string;
  label?: string;
};

export function QuantityStepper({
  value,
  min = 0,
  max = 99,
  onChange,
  size = 'md',
  className,
  label = 'Cantidad',
}: QuantityStepperProps) {
  const compact = size === 'sm';

  return (
    <div
      className={cn(
        'inline-flex items-stretch border border-border',
        compact ? 'h-10' : 'h-11',
        className,
      )}
      role="group"
      aria-label={label}
    >
      <button
        type="button"
        aria-label="Disminuir"
        disabled={value <= min}
        onClick={() => onChange(Math.max(min, value - 1))}
        className={cn(
          'flex min-w-10 cursor-pointer items-center justify-center text-muted transition-colors hover:text-foreground disabled:cursor-not-allowed disabled:opacity-30',
          compact ? 'px-2.5 text-base' : 'px-3 text-lg',
        )}
      >
        −
      </button>
      <span
        className={cn(
          'flex min-w-[2rem] items-center justify-center border-x border-border text-center font-mono text-foreground',
          compact ? 'text-xs' : 'text-sm',
        )}
      >
        {value}
      </span>
      <button
        type="button"
        aria-label="Aumentar"
        disabled={value >= max}
        onClick={() => onChange(Math.min(max, value + 1))}
        className={cn(
          'flex min-w-10 cursor-pointer items-center justify-center text-muted transition-colors hover:text-foreground disabled:cursor-not-allowed disabled:opacity-30',
          compact ? 'px-2.5 text-base' : 'px-3 text-lg',
        )}
      >
        +
      </button>
    </div>
  );
}
