import { cn } from '@repo/utils';

/** Motivo inspirado en el isotipo solar y los cuatro círculos del logo */
export function BrandSeparator({ className = '' }: { className?: string }) {
  return (
    <div className={cn('flex flex-col items-center gap-3', className)} aria-hidden>
      <div className="divider-luxury w-24 sm:w-32" />
      <div className="flex items-center gap-2">
        {[0, 1, 2, 3].map((i) => (
          <span
            key={i}
            className="h-1.5 w-1.5 rounded-full border border-champagne/70 bg-champagne/30 shadow-[0_0_8px_rgba(197,160,89,0.35)]"
          />
        ))}
      </div>
      <div className="relative flex h-9 w-9 items-center justify-center">
        <span className="absolute inset-0 rounded-full border border-champagne/50 bg-champagne/10" />
        <span className="font-display text-sm text-champagne">☉</span>
      </div>
      <div className="divider-luxury w-16 sm:w-24" />
    </div>
  );
}
