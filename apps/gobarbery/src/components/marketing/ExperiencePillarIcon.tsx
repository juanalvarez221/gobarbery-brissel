'use client';

import { motion, useReducedMotion } from 'framer-motion';
import { BarberIconFrame } from '@/components/shared/BarberIconFrame';
import type { BarberShopIconName } from '@/lib/barber-icons';
import { MOTION_EASE } from '@/lib/motion-presets';
import { cn } from '@/lib/utils';

export const PILLAR_META: Record<
  string,
  { icon: BarberShopIconName; index: string }
> = {
  Profesionalismo: { icon: 'scissors', index: '01' },
  Calidez: { icon: 'hot-towel', index: '02' },
  Experiencia: { icon: 'barber-pole', index: '03' },
};

type ExperiencePillarIconProps = {
  icon: BarberShopIconName;
  /** Pulso al entrar en viewport */
  pulse?: boolean;
};

export function ExperiencePillarIcon({ icon, pulse = true }: ExperiencePillarIconProps) {
  const reduceMotion = useReducedMotion();

  return (
    <div className="relative h-[4.5rem] w-[4.5rem] shrink-0 sm:h-20 sm:w-20">
      {!reduceMotion && (
        <>
          <motion.span
            className="pointer-events-none absolute inset-0 border border-white/[0.08]"
            aria-hidden
            animate={{ rotate: 360 }}
            transition={{ duration: 22, repeat: Infinity, ease: 'linear' }}
          />
          <motion.span
            className="pointer-events-none absolute inset-1.5 border border-dashed border-white/[0.12]"
            aria-hidden
            animate={{ rotate: -360 }}
            transition={{ duration: 28, repeat: Infinity, ease: 'linear' }}
          />
          {pulse && (
            <motion.span
              className="pointer-events-none absolute inset-3 rounded-full bg-white/[0.06]"
              aria-hidden
              animate={{ opacity: [0.35, 0.75, 0.35], scale: [0.92, 1.06, 0.92] }}
              transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
            />
          )}
        </>
      )}

      <motion.div
        className="relative z-[1] h-full w-full"
        whileHover={reduceMotion ? undefined : { scale: 1.06, rotate: -3 }}
        transition={{ type: 'spring', stiffness: 420, damping: 22 }}
      >
        <BarberIconFrame name={icon} size="lg" className="h-full w-full [&_svg]:h-8 [&_svg]:w-8 sm:[&_svg]:h-9 sm:[&_svg]:w-9" />
      </motion.div>
    </div>
  );
}
