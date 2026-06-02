import { cn } from '@/lib/utils';
import {
  BARBER_ICON_STROKE,
  BarberShopIconPaths,
  type BarberShopIconName,
} from '@/lib/barber-icons';

type BarberIconFrameProps = {
  name: BarberShopIconName;
  className?: string;
  iconClassName?: string;
  size?: 'sm' | 'md' | 'lg';
};

const FRAME = {
  sm: 'h-10 w-10',
  md: 'h-14 w-14',
  lg: 'h-16 w-16',
} as const;

const ICON = {
  sm: 'h-4 w-4',
  md: 'h-6 w-6',
  lg: 'h-7 w-7',
} as const;

export function BarberIconFrame({
  name,
  className,
  iconClassName,
  size = 'md',
}: BarberIconFrameProps) {
  return (
    <div
      className={cn(
        'relative flex shrink-0 items-center justify-center border border-white/10 bg-gradient-to-br from-white/[0.07] to-transparent transition-all duration-500 group-hover:border-white/25 group-hover:from-white/[0.11]',
        FRAME[size],
        className,
      )}
      aria-hidden
    >
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={BARBER_ICON_STROKE}
        className={cn('text-platinum-light transition-transform duration-500 group-hover:scale-105', ICON[size], iconClassName)}
      >
        <BarberShopIconPaths name={name} />
      </svg>
    </div>
  );
}

export { type BarberShopIconName };
