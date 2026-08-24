import { cn } from '@/lib/utils';
import {
  resolveServiceIconType,
  SERVICE_ICON_GLYPH,
  SERVICE_ICON_LABEL,
  type ServiceIconType,
} from '@/lib/service-icon-map';
import { SERVICE_ICON_STROKE, ServiceGlyphPaths } from '@/lib/service-icons';

type ServiceIconProps = {
  name: string;
  category?: string | null;
  type?: ServiceIconType;
  size?: 'md' | 'lg' | 'xl';
  className?: string;
};

const FRAME = {
  md: 'h-12 w-12',
  lg: 'h-14 w-14 sm:h-16 sm:w-16',
  xl: 'h-16 w-16 sm:h-[4.5rem] sm:w-[4.5rem]',
} as const;

const GLYPH = {
  md: 'h-6 w-6',
  lg: 'h-7 w-7 sm:h-8 sm:w-8',
  xl: 'h-8 w-8 sm:h-9 sm:w-9',
} as const;

/**
 * Icono de servicio: glifo SVG de barbería alineado al nombre real.
 * Sin assets externos — siempre visible.
 */
export function ServiceIcon({
  name,
  category,
  type,
  size = 'xl',
  className,
}: ServiceIconProps) {
  const resolved = type ?? resolveServiceIconType(name, category);
  const glyph = SERVICE_ICON_GLYPH[resolved];
  const label = SERVICE_ICON_LABEL[resolved];

  return (
    <div
      className={cn(
        'relative flex shrink-0 items-center justify-center border border-white/15 bg-gradient-to-b from-white/[0.07] to-transparent transition-[border-color,background-color] duration-200 group-hover:border-white/30 group-hover:from-white/[0.11]',
        FRAME[size],
        className,
      )}
      role="img"
      aria-label={label}
    >
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={SERVICE_ICON_STROKE}
        strokeLinejoin="round"
        className={cn('text-foreground', GLYPH[size])}
        aria-hidden
      >
        <ServiceGlyphPaths name={glyph} />
      </svg>
    </div>
  );
}

export { resolveServiceIconType, type ServiceIconType };
