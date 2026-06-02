'use client';

import { useReducedMotion } from 'framer-motion';
import { cn } from '@/lib/utils';

type GraphiteLightningFxProps = {
  className?: string;
  /** Desfase inicial para que cada sección no pulse al mismo tiempo */
  seed?: 'a' | 'b' | 'c';
};

export function GraphiteLightningFx({ className, seed = 'a' }: GraphiteLightningFxProps) {
  const reduceMotion = useReducedMotion();

  if (reduceMotion) return null;

  return (
    <div
      className={cn('pointer-events-none absolute inset-0 z-[1] overflow-hidden', className)}
      aria-hidden
    >
      <div className={cn('graphite-lightning-wash', `graphite-lightning-wash-${seed}`)} />
      <div className={cn('graphite-lightning-wash', `graphite-lightning-wash-alt-${seed}`)} />
      <div className={cn('graphite-lightning-streak', `graphite-lightning-streak-${seed}`)} />
      <div className={cn('graphite-lightning-edge', `graphite-lightning-edge-${seed}`)} />
    </div>
  );
}
