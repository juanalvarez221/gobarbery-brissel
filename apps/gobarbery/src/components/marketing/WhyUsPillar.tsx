'use client';

import { motion, useReducedMotion } from 'framer-motion';
import { ExperiencePillarIcon, PILLAR_META } from '@/components/marketing/ExperiencePillarIcon';
import { MOTION_EASE, viewportOnce } from '@/lib/motion-presets';
import { cn } from '@/lib/utils';

type Pillar = { title: string; desc: string };

const ENTRY_OFFSET = [-32, 0, 32] as const;

export function WhyUsPillar({ reason, index }: { reason: Pillar; index: number }) {
  const reduceMotion = useReducedMotion();
  const meta = PILLAR_META[reason.title] ?? { icon: 'scissors' as const, index: '01' };

  const card = (
    <article
      className={cn(
        'pillar-card group relative flex h-full flex-col overflow-hidden',
        'border border-border bg-surface-raised p-5 sm:p-6',
        'transition-[border-color,box-shadow] duration-500',
        'hover:border-white/25 hover:shadow-[0_24px_48px_rgba(0,0,0,0.45)]',
      )}
    >
      <span
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/45 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        aria-hidden
      />

      <div className="mb-5 flex items-start justify-between gap-3">
        <ExperiencePillarIcon icon={meta.icon} pulse={index === 1} />
        <motion.span
          className="font-mono text-[10px] uppercase tracking-[0.35em] text-muted"
          aria-hidden
        >
          {meta.index}
        </motion.span>
      </div>

      <h3 className="font-heading mb-2 text-base text-foreground sm:text-lg">{reason.title}</h3>
      <p className="text-sm leading-relaxed text-copy">{reason.desc}</p>

      <div className="mt-auto pt-5">
        <div className="relative h-px w-full overflow-hidden bg-border/80">
          <span
            className="pillar-bar-fill absolute inset-y-0 left-0 w-0 bg-gradient-to-r from-white/50 to-white/10 transition-[width] duration-700 ease-out group-hover:w-full"
            aria-hidden
          />
        </div>
      </div>
    </article>
  );

  if (reduceMotion) {
    return <div className="h-full">{card}</div>;
  }

  return (
    <motion.div
      className="h-full"
      custom={index}
      initial="hidden"
      whileInView="visible"
      viewport={viewportOnce}
      variants={{
        hidden: {
          opacity: 0,
          y: 40,
          x: ENTRY_OFFSET[index] ?? 0,
          filter: 'blur(6px)',
        },
        visible: (i: number) => ({
          opacity: 1,
          y: 0,
          x: 0,
          filter: 'blur(0px)',
          transition: {
            duration: 0.75,
            delay: 0.08 + i * 0.14,
            ease: MOTION_EASE,
          },
        }),
      }}
      whileHover={{
        y: -8,
        transition: { duration: 0.4, ease: MOTION_EASE },
      }}
    >
      {card}
    </motion.div>
  );
}

export function WhyUsTimeline({ count }: { count: number }) {
  const reduceMotion = useReducedMotion();

  if (reduceMotion) return null;

  return (
    <div className="relative mx-auto mb-10 hidden max-w-3xl sm:block sm:mb-12" aria-hidden>
      <div className="absolute left-[12%] right-[12%] top-1/2 h-px -translate-y-1/2 bg-border">
        <motion.div
          className="h-full origin-left bg-gradient-to-r from-white/10 via-white/45 to-white/10"
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={viewportOnce}
          transition={{ duration: 1.1, ease: MOTION_EASE, delay: 0.15 }}
        />
      </div>

      <div className="relative flex items-center justify-between px-[8%]">
        {Array.from({ length: count }).map((_, i) => (
          <motion.span
            key={i}
            className="relative z-[1] flex h-3 w-3 items-center justify-center border border-white/30 bg-background"
            initial={{ scale: 0, rotate: -45 }}
            whileInView={{ scale: 1, rotate: 0 }}
            viewport={viewportOnce}
            transition={{
              type: 'spring',
              stiffness: 520,
              damping: 24,
              delay: 0.25 + i * 0.12,
            }}
          >
            <motion.span
              className="block h-1 w-1 bg-white/70"
              animate={{ opacity: [0.4, 1, 0.4] }}
              transition={{ duration: 2.4, repeat: Infinity, delay: i * 0.35 }}
            />
          </motion.span>
        ))}
      </div>
    </div>
  );
}
