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
  size?: 'sm' | 'md' | 'lg' | 'xl';
  /** `black` alinea el marco con iconos raster sobre fondo negro */
  tone?: 'glass' | 'black';
};

const FRAME = {
  sm: 'h-10 w-10',
  md: 'h-14 w-14',
  lg: 'h-16 w-16',
  xl: 'h-[4.5rem] w-[4.5rem] sm:h-20 sm:w-20',
} as const;

const ICON = {
  sm: 'h-4 w-4',
  md: 'h-6 w-6',
  lg: 'h-7 w-7',
  xl: 'h-9 w-9 sm:h-10 sm:w-10',
} as const;

const TONE = {
  glass:
    'border border-white/20 bg-gradient-to-br from-white/[0.12] to-white/[0.03] shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] group-hover:border-white/35 group-hover:from-white/[0.16]',
  black:
    'border border-white/10 bg-black shadow-none group-hover:border-white/25',
} as const;

export function BarberIconFrame({
  name,
  className,
  iconClassName,
  size = 'md',
  tone = 'glass',
}: BarberIconFrameProps) {
  return (
    <div
      className={cn(
        'relative flex shrink-0 items-center justify-center transition-all duration-300',
        TONE[tone],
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
        className={cn(
          'text-foreground transition-transform duration-300 group-hover:scale-105',
          ICON[size],
          iconClassName,
        )}
      >
        <BarberShopIconPaths name={name} />
      </svg>
    </div>
  );
}

export { type BarberShopIconName };
