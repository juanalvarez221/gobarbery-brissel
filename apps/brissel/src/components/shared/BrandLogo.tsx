import Link from 'next/link';
import { cn } from '@repo/utils';

type BrandLogoProps = {
  href?: string;
  linked?: boolean;
  className?: string;
  imageClassName?: string;
  variant?: 'default' | 'hero';
};

function BrisselMark({
  variant = 'default',
  className,
}: {
  variant?: 'default' | 'hero';
  className?: string;
}) {
  const isHero = variant === 'hero';

  return (
    <div
      className={cn(
        'flex flex-col items-center text-center',
        isHero ? 'gap-4' : 'gap-1.5',
        className,
      )}
      aria-label="Brissel Joyería"
    >
      <div className="flex items-center gap-3">
        <span
          className={cn(
            'relative flex shrink-0 items-center justify-center rounded-full border border-champagne/40 bg-champagne/10',
            isHero ? 'h-12 w-12 sm:h-14 sm:w-14' : 'h-8 w-8',
          )}
        >
          <span className={cn('font-display text-champagne', isHero ? 'text-lg' : 'text-xs')}>
            ☉
          </span>
        </span>
        <div className="flex flex-col items-start gap-1">
          <span
            className={cn(
              'font-display leading-none tracking-editorial text-pearl',
              isHero ? 'text-3xl sm:text-4xl md:text-5xl' : 'text-base sm:text-lg',
            )}
          >
            Brissel
          </span>
          <span
            className={cn(
              'font-accent tracking-luxury text-champagne/90',
              isHero ? 'text-[10px] sm:text-xs' : 'text-[8px] sm:text-[9px]',
            )}
          >
            Joyería de autor
          </span>
        </div>
      </div>

      <div className="flex items-center gap-1.5" aria-hidden>
        {[0, 1, 2, 3].map((i) => (
          <span
            key={i}
            className={cn(
              'rounded-full border border-champagne/50 bg-champagne/20',
              isHero ? 'h-1.5 w-1.5' : 'h-1 w-1',
            )}
          />
        ))}
      </div>
    </div>
  );
}

export function BrandLogo({
  href = '/',
  linked = true,
  className,
  imageClassName,
  variant = 'default',
}: BrandLogoProps) {
  const mark = <BrisselMark variant={variant} className={imageClassName} />;

  if (!linked) {
    return <div className={className}>{mark}</div>;
  }

  return (
    <Link href={href} className={cn('inline-flex items-center transition-opacity hover:opacity-90', className)}>
      {mark}
    </Link>
  );
}
