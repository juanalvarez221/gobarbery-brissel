'use client';

import { useReducedMotion } from 'framer-motion';
import { cn } from '@/lib/utils';

type AmbientBackgroundProps = {
  variant?: 'hero' | 'section';
  className?: string;
};

export function AmbientBackground({ variant = 'hero', className }: AmbientBackgroundProps) {
  const reduceMotion = useReducedMotion();

  return (
    <div
      className={cn('pointer-events-none absolute inset-0 overflow-hidden', className)}
      aria-hidden
    >
      <div className="absolute inset-0 bg-hero-mesh" />
      <div className="absolute inset-0 bg-subtle-grid bg-[length:48px_48px] opacity-[0.12] sm:opacity-[0.18]" />
      {!reduceMotion && (
        <>
          <div
            className={cn(
              'absolute rounded-full bg-platinum/5 blur-3xl',
              variant === 'hero'
                ? 'animate-ambient-drift -right-[10%] top-[8%] h-[min(55vw,420px)] w-[min(55vw,420px)]'
                : 'animate-ambient-drift-slow right-0 top-0 h-64 w-64',
            )}
          />
          <div
            className={cn(
              'absolute rounded-full bg-white/[0.03] blur-3xl',
              variant === 'hero'
                ? 'animate-ambient-drift-alt -left-[15%] bottom-[12%] h-[min(45vw,360px)] w-[min(45vw,360px)]'
                : 'animate-ambient-drift-alt left-0 bottom-0 h-48 w-48',
            )}
          />
        </>
      )}
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/15 to-transparent" />
    </div>
  );
}
