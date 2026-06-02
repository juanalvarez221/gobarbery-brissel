'use client';

import Image from 'next/image';
import { motion, useReducedMotion, useTransform } from 'framer-motion';
import { useMarketingScrollContext } from '@/components/marketing/MarketingChrome';
import { cn } from '@/lib/utils';

const LOGO_SRC = '/branding/logo-mark-hero.png';

export function HeroScrollBrand() {
  const { scrollY, isCompact } = useMarketingScrollContext();
  const reduceMotion = useReducedMotion();

  const scale = useTransform(scrollY, [0, 280, 520], [1, 0.88, 0.62]);
  const rotateY = useTransform(scrollY, [0, 520], [0, 22]);
  const rotateZ = useTransform(scrollY, [0, 520], [0, -4]);
  const y = useTransform(scrollY, [0, 520], [0, -72]);
  const logoOpacity = useTransform(scrollY, [0, 420, 520], [1, 0.75, 0]);
  const ringRotate = useTransform(scrollY, [0, 520], [0, 140]);
  const ringScale = useTransform(scrollY, [0, 520], [1, 1.18]);
  const ringRotateAlt = useTransform(scrollY, [0, 520], [0, -90]);
  const wordmarkY = useTransform(scrollY, [0, 520], [0, 28]);
  const wordmarkOpacity = useTransform(scrollY, [0, 180, 420], [1, 1, 0]);
  const letterSpacing = useTransform(scrollY, [0, 520], ['0.22em', '0.38em']);
  const lineWidth = useTransform(scrollY, [0, 520], ['3rem', '6rem']);

  if (isCompact && !reduceMotion) {
    return null;
  }

  return (
    <div className="relative flex flex-col items-center gap-6 sm:gap-7">
      <div
        className="relative h-44 w-44 sm:h-56 sm:w-56 md:h-72 md:w-72 lg:h-80 lg:w-80"
        style={{ perspective: reduceMotion ? undefined : '1200px' }}
      >
        <motion.div
          layoutId={reduceMotion ? undefined : 'gobarbery-brand-mark'}
          className="relative h-full w-full animate-float-soft"
          style={
            reduceMotion
              ? undefined
              : {
                  scale,
                  y,
                  rotateY,
                  rotateZ,
                  opacity: logoOpacity,
                  transformStyle: 'preserve-3d',
                }
          }
        >
          {!reduceMotion && (
            <>
              <motion.div
                className="pointer-events-none absolute -inset-6 rounded-full border border-white/[0.06]"
                style={{ rotate: ringRotate, scale: ringScale }}
                aria-hidden
              />
              <motion.div
                className="pointer-events-none absolute -inset-3 rounded-full border border-dashed border-white/[0.08]"
                style={{ rotate: ringRotateAlt }}
                aria-hidden
              />
            </>
          )}
          <div
            className="pointer-events-none absolute inset-0 scale-110 blur-3xl"
            aria-hidden
            style={{ background: 'radial-gradient(circle, rgba(255,255,255,0.1) 0%, transparent 70%)' }}
          />
          <Image
            src={LOGO_SRC}
            alt="GOBARBERY"
            fill
            priority
            className="object-contain drop-shadow-[0_0_40px_rgba(255,255,255,0.12)]"
            sizes="(max-width: 640px) 176px, (max-width: 1024px) 224px, 320px"
          />
        </motion.div>
      </div>

      <motion.div
        className="flex flex-col items-center gap-3 text-center"
        style={reduceMotion ? undefined : { y: wordmarkY, opacity: wordmarkOpacity }}
      >
        <motion.div
          className="h-px bg-gradient-to-r from-transparent via-white/40 to-transparent"
          style={reduceMotion ? { width: '3rem' } : { width: lineWidth }}
          aria-hidden
        />
        <motion.span
          className={cn(
            'font-display text-xl font-black uppercase leading-none text-foreground sm:text-2xl md:text-3xl lg:text-4xl',
          )}
          style={reduceMotion ? undefined : { letterSpacing }}
        >
          GOBARBERY
        </motion.span>
        <motion.div
          className="h-px bg-gradient-to-r from-transparent via-white/25 to-transparent"
          style={reduceMotion ? { width: '3rem' } : { width: lineWidth }}
          aria-hidden
        />
      </motion.div>
    </div>
  );
}
