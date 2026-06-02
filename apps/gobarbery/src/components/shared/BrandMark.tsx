import { cn } from '@/lib/utils';

type BrandMarkProps = {
  size?: 'compact' | 'default' | 'hero';
  showWordmark?: boolean;
  showTagline?: boolean;
  className?: string;
};

function BarberMonogram({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 64"
      aria-hidden
      className={cn('shrink-0', className)}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <rect x="4" y="4" width="56" height="56" stroke="currentColor" strokeWidth="1.5" />
      <path
        d="M12 52L52 12M20 52L52 20M12 44L44 12"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="square"
      />
      <circle cx="32" cy="32" r="10" stroke="currentColor" strokeWidth="1.5" />
      <path d="M32 22V42M22 32H42" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}

export function BrandMark({
  size = 'default',
  showWordmark = true,
  showTagline = false,
  className,
}: BrandMarkProps) {
  const isHero = size === 'hero';
  const isCompact = size === 'compact';

  return (
    <div
      className={cn(
        'flex items-center text-foreground',
        isHero ? 'flex-col gap-4 sm:flex-row-reverse sm:gap-6' : 'flex-row-reverse gap-2.5',
        className,
      )}
      aria-label="GoBarbery Barbershop"
    >
      <div
        className={cn(
          'flex items-center justify-center border border-border bg-surface-raised text-platinum-light',
          isHero && 'h-28 w-28 sm:h-36 sm:w-36 md:h-44 md:w-44',
          isCompact && 'h-9 w-9 md:h-10 md:w-10',
          !isHero && !isCompact && 'h-12 w-12',
        )}
      >
        <BarberMonogram
          className={cn(
            isHero && 'h-16 w-16 sm:h-20 sm:w-20',
            isCompact && 'h-5 w-5 md:h-6 md:w-6',
            !isHero && !isCompact && 'h-7 w-7',
          )}
        />
      </div>

      {showWordmark && (
        <div
          className={cn(
            'flex flex-col',
            isHero ? 'items-center text-center sm:items-end sm:text-right' : 'items-end text-right',
          )}
        >
          <span
            className={cn(
              'font-display font-black uppercase leading-none tracking-brand-wide text-foreground',
              isHero && 'text-2xl sm:text-4xl md:text-5xl',
              isCompact && 'text-[11px] md:text-xs',
              !isHero && !isCompact && 'text-lg',
            )}
          >
            GoBarbery
          </span>
          {(showTagline || isHero) && (
            <span
              className={cn(
                'ui-label tracking-brand-wide text-muted',
                isHero ? 'mt-2' : 'mt-0.5',
                isCompact && 'hidden sm:inline',
              )}
            >
              Barbershop
            </span>
          )}
        </div>
      )}
    </div>
  );
}
