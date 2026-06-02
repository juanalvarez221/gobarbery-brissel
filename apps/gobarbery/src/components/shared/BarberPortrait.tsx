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
};

function BarberPlaceholder({ name, className }: { name: string; className?: string }) {
  const initial = name.trim().charAt(0).toUpperCase() || 'G';

  return (
    <div
      className={cn(
        'relative flex items-center justify-center overflow-hidden bg-[#232323]',
        className,
      )}
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_30%,rgba(201,162,39,0.15),transparent_55%)]" />
      <span className="font-display text-7xl text-white/20">{initial}</span>
    </div>
  );
}

/**
 * Retrato profesional: cuerpo completo visible, leve recorte superior,
 * fondo neutro que contrasta con PNG transparentes.
 */
export function BarberPortrait({
  src,
  alt,
  name = alt,
  className,
  sizes = '(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 300px',
  priority = false,
}: BarberPortraitProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return <BarberPlaceholder name={name} className={className} />;
  }

  return (
    <div
      className={cn(
        'group/photo relative overflow-hidden bg-[#232323]',
        className,
      )}
    >
      <div
        className="pointer-events-none absolute inset-0 z-10 bg-[radial-gradient(ellipse_90%_70%_at_50%_100%,rgba(24,24,24,0.85),transparent_55%)]"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute inset-0 z-10 bg-[radial-gradient(circle_at_50%_20%,rgba(255,255,255,0.06),transparent_45%)]"
        aria-hidden
      />

      <Image
        src={src}
        alt={alt}
        fill
        priority={priority}
        onError={() => setFailed(true)}
        className="object-cover object-[center_14%] transition-transform duration-700 group-hover/photo:scale-[1.03]"
        sizes={sizes}
      />

      <div
        className="pointer-events-none absolute inset-x-0 top-0 z-10 h-[6%] bg-gradient-to-b from-[#232323] to-transparent"
        aria-hidden
      />
    </div>
  );
}
