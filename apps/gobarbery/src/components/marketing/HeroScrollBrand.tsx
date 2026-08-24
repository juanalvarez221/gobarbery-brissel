'use client';

import Image from 'next/image';
import { useEffect, useState } from 'react';
import { motion, useReducedMotion, useSpring, useTransform } from 'framer-motion';
import { useMarketingScrollContext } from '@/components/marketing/MarketingChrome';
import { GOBARBERY_BRAND_LAYOUT_ID, GOBARBERY_LOGO } from '@/lib/brand-assets';
import { BRAND_HANDOFF_Y } from '@/hooks/useMarketingScroll';
import { MOTION_EASE } from '@/lib/motion-presets';
import { cn } from '@/lib/utils';

const WORDMARK = 'GOBARBERY';

const LAYOUT_SPRING = {
  type: 'spring' as const,
  stiffness: 320,
  damping: 34,
  mass: 0.85,
};

const HERO_FRAME =
  'relative h-28 w-40 sm:h-48 sm:w-72 md:h-60 md:w-[22rem] lg:h-72 lg:w-[28rem]';

/** Evita re-entrance al volver del navbar (no pelear con layoutId) */
let heroBrandHasEntered = false;

export function HeroScrollBrand() {
  const { scrollY, isCompact, scrollProgress } = useMarketingScrollContext();
  const reduceMotion = useReducedMotion();
  const motionActive = !reduceMotion;
  const [playEntrance] = useState(() => !heroBrandHasEntered && !reduceMotion);

  useEffect(() => {
    heroBrandHasEntered = true;
  }, []);

  const smoothY = useSpring(scrollY, {
    stiffness: 150,
    damping: 30,
    mass: 0.35,
    restDelta: 0.001,
  });

  const handoff = BRAND_HANDOFF_Y;

  const markScale = useTransform(smoothY, [0, handoff * 0.5, handoff], [1, 0.95, 0.88]);
  const markY = useTransform(smoothY, [0, handoff], [0, -22]);

  const wordmarkOpacity = useTransform(smoothY, [0, handoff * 0.4, handoff * 0.9], [1, 0.85, 0]);
  const wordmarkY = useTransform(smoothY, [0, handoff], [0, 12]);
  const lineWidth = useTransform(smoothY, [0, handoff], ['2.75rem', '4.5rem']);
  const haloOpacity = useTransform(smoothY, [0, handoff * 0.65, handoff], [1, 0.55, 0]);

  const resting = scrollProgress < 0.04;

  if (isCompact) {
    return motionActive ? <div className={HERO_FRAME} aria-hidden /> : null;
  }

  return (
    <div className="relative flex flex-col items-center gap-5 sm:gap-7">
      <div className={HERO_FRAME}>
        {/* Halo suave — sin marco ni caja */}
        {motionActive && (
          <motion.div
            className="pointer-events-none absolute left-1/2 top-1/2 h-[130%] w-[120%] -translate-x-1/2 -translate-y-1/2 rounded-full"
            aria-hidden
            style={{
              opacity: haloOpacity,
              background:
                'radial-gradient(ellipse at center, rgba(255,255,255,0.12) 0%, rgba(255,255,255,0.03) 45%, transparent 70%)',
            }}
            animate={resting ? { opacity: [0.5, 0.9, 0.5] } : undefined}
            transition={
              resting ? { duration: 5, repeat: Infinity, ease: 'easeInOut' } : undefined
            }
          />
        )}

        <motion.div
          layoutId={motionActive ? GOBARBERY_BRAND_LAYOUT_ID : undefined}
          transition={LAYOUT_SPRING}
          className="relative h-full w-full will-change-transform"
          style={motionActive ? { scale: markScale, y: markY } : undefined}
          initial={playEntrance ? { opacity: 0 } : false}
          animate={{ opacity: 1 }}
        >
          <motion.div
            className="relative h-full w-full"
            animate={motionActive && resting ? { y: [0, -5, 0] } : { y: 0 }}
            transition={
              motionActive && resting
                ? { duration: 7.5, repeat: Infinity, ease: 'easeInOut' }
                : { duration: 0.35, ease: MOTION_EASE }
            }
          >
            <Image
              src={GOBARBERY_LOGO}
              alt="GOBARBERY"
              fill
              priority
              className="object-contain object-center brightness-110 drop-shadow-[0_0_40px_rgba(255,255,255,0.28)]"
              sizes="(max-width: 640px) 208px, (max-width: 1024px) 352px, 448px"
            />
          </motion.div>
        </motion.div>
      </div>

      <motion.div
        className="flex flex-col items-center gap-2.5 text-center sm:gap-3"
        style={motionActive ? { y: wordmarkY, opacity: wordmarkOpacity } : undefined}
        initial={motionActive ? { opacity: 0, y: 12 } : undefined}
        animate={motionActive ? { opacity: 1, y: 0 } : undefined}
        transition={motionActive ? { duration: 0.8, delay: 0.28, ease: MOTION_EASE } : undefined}
      >
        <motion.div
          className="h-px bg-gradient-to-r from-transparent via-white/40 to-transparent"
          style={motionActive ? { width: lineWidth } : { width: '2.75rem' }}
          aria-hidden
        />
        <span
          className={cn(
            'font-display text-xl font-black uppercase leading-none tracking-[0.2em] text-foreground sm:text-2xl md:text-3xl lg:text-4xl',
          )}
        >
          {WORDMARK}
        </span>
        <motion.div
          className="h-px bg-gradient-to-r from-transparent via-white/25 to-transparent"
          style={motionActive ? { width: lineWidth } : { width: '2.75rem' }}
          aria-hidden
        />
      </motion.div>
    </div>
  );
}
