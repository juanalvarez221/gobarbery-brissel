'use client';

import Image from 'next/image';
import { useState } from 'react';
import { cn } from '@/lib/utils';

type BarberPortraitProps = {
  src: string;
  alt: string;
  name?: string;
  className?: string;
  sizes?: string;
  priority?: boolean;
  /** Reposo claro + foco al hover del card padre `.group` */
  interactive?: boolean;
  /** Ancla del recorte (`object-position`) — prioriza el rostro */
  objectPosition?: string;
  /** `cover` recorta; `contain` muestra el retrato completo */
  objectFit?: 'cover' | 'contain';
};

function BarberPlaceholder({ name, className }: { name: string; className?: string }) {
  const initial = name.trim().charAt(0).toUpperCase() || 'G';

  return (
    <div
      className={cn(
        'relative flex items-center justify-center overflow-hidden bg-[#1a1a1a]',
        'transition-all duration-500 ease-out group-hover:bg-[#222]',
        className,
      )}
    >
      <div className="absolute inset-0 bg-black/20 transition-colors duration-500 group-hover:bg-black/5" />
      <span className="relative z-[1] font-display text-7xl text-white/25 transition-colors duration-500 group-hover:text-white/45">
        {initial}
      </span>
    </div>
  );
}

/**
 * Retrato claro en reposo; al hover gana luz, foco y un zoom muy sutil (card `.group`).
 */
export function BarberPortrait({
  src,
  alt,
  name = alt,
  className,
  sizes = '(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 300px',
  priority = false,
  interactive = true,
  objectPosition = 'center 22%',
  objectFit = 'cover',
}: BarberPortraitProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return <BarberPlaceholder name={name} className={className} />;
  }

  return (
    <div
      className={cn(
        'relative overflow-hidden bg-[#1a1a1a]',
        interactive && 'transition-shadow duration-500 group-hover:shadow-[inset_0_0_0_1px_rgba(255,255,255,0.2)]',
        className,
      )}
    >
      {interactive && (
        <>
          {/* Viñeta suave: ancla la base del retrato */}
          <div
            className="pointer-events-none absolute inset-0 z-20 bg-gradient-to-t from-black/45 via-black/10 to-black/5 transition-opacity duration-500 ease-out group-hover:opacity-30"
            aria-hidden
          />
          {/* Velo ligero que se retira al hover */}
          <div
            className="pointer-events-none absolute inset-0 z-20 bg-black/10 transition-all duration-500 ease-out group-hover:bg-transparent"
            aria-hidden
          />
        </>
      )}

      <Image
        src={src}
        alt={alt}
        fill
        priority={priority}
        onError={() => setFailed(true)}
        style={{ objectPosition, objectFit }}
        className={cn(
          objectFit === 'contain' ? 'object-contain' : 'object-cover',
          'transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]',
          interactive
            ? [
                'brightness-[0.92] contrast-[1.02] saturate-[0.94]',
                'group-hover:brightness-100 group-hover:contrast-[1.04] group-hover:saturate-100',
                'group-hover:scale-[1.045] motion-reduce:scale-100 motion-reduce:transition-none',
              ]
            : 'brightness-100 contrast-100 saturate-100',
        )}
        sizes={sizes}
      />

      {interactive && (
        <>
          <div
            className="barber-portrait-sweep pointer-events-none absolute inset-0 z-30 translate-x-[-110%] bg-gradient-to-r from-transparent via-white/[0.18] to-transparent opacity-0 transition-all duration-[750ms] ease-out group-hover:translate-x-[110%] group-hover:opacity-100"
            aria-hidden
          />
          <div
            className="pointer-events-none absolute inset-0 z-30 border border-white/10 transition-all duration-500 group-hover:border-white/35"
            aria-hidden
          />
        </>
      )}
    </div>
  );
}
