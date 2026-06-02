'use client';

import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { AmbientBackground } from '@/components/motion/AmbientBackground';
import { GraphiteLightningFx } from '@/components/motion/GraphiteLightningFx';
import { SectionHeader } from '@/components/motion/SectionHeader';
import { BRAND_COPY } from '@/lib/brand-copy';
import { TESTIMONIALS, type Testimonial } from '@/lib/testimonials-catalog';
import { cn } from '@/lib/utils';

const MAX_VISIBLE = 14;
const STICK_INTERVAL_MS = 1400;
const INITIAL_SEED_COUNT = 4;

type StickSlot = {
  left?: string;
  right?: string;
  top: string;
  rotate: number;
};

/** Posiciones repartidas por toda el área de la sección */
const STICK_SLOTS: StickSlot[] = [
  { left: '3%', top: '8%', rotate: -4 },
  { right: '3%', top: '6%', rotate: 3 },
  { left: '32%', top: '12%', rotate: -2 },
  { left: '8%', top: '34%', rotate: 2 },
  { right: '6%', top: '30%', rotate: -3 },
  { left: '44%', top: '26%', rotate: 1 },
  { left: '2%', top: '58%', rotate: -5 },
  { right: '2%', top: '54%', rotate: 4 },
  { left: '22%', top: '70%', rotate: -2 },
  { right: '18%', top: '66%', rotate: 3 },
  { left: '38%', top: '46%', rotate: -1 },
  { right: '4%', top: '76%', rotate: -4 },
  { left: '12%', top: '82%', rotate: 2 },
  { left: '48%', top: '78%', rotate: -3 },
  { left: '56%', top: '16%', rotate: 4 },
  { right: '28%', top: '42%', rotate: -2 },
];

type PlacedReview = {
  key: string;
  item: Testimonial;
  slotIndex: number;
};

function entryOffset(slot: StickSlot) {
  if (slot.left !== undefined) {
    const left = Number.parseFloat(slot.left);
    if (left < 25) return { x: -58, y: -14 };
    if (left > 40) return { x: 0, y: -62 };
    return { x: -38, y: 24 };
  }

  const right = Number.parseFloat(slot.right ?? '0');
  if (right < 25) return { x: 58, y: -14 };
  return { x: 42, y: 26 };
}

function Stars({ count = 5 }: { count?: number }) {
  return (
    <span className="inline-flex gap-0.5 text-[9px] tracking-widest text-platinum-light" aria-hidden>
      {Array.from({ length: count }).map((_, i) => (
        <span key={i}>★</span>
      ))}
    </span>
  );
}

function StickyReviewPopup({
  item,
  slot,
  isNew,
  zIndex,
}: {
  item: Testimonial;
  slot: StickSlot;
  isNew: boolean;
  zIndex: number;
}) {
  const entry = entryOffset(slot);

  return (
    <motion.figure
      className={cn(
        'pointer-events-none absolute w-[min(42vw,188px)] border border-white/14 bg-black/90 px-3.5 py-3 shadow-[0_8px_28px_rgba(0,0,0,0.5)] backdrop-blur-md sm:w-[200px]',
        isNew && 'testimonial-popup-stick',
      )}
      style={{
        left: slot.left,
        right: slot.right,
        top: slot.top,
        zIndex,
        rotate: slot.rotate,
      }}
      initial={{ x: entry.x, y: entry.y, scale: 0.52, opacity: 0 }}
      animate={{ x: 0, y: 0, scale: 1, opacity: 1 }}
      exit={{ scale: 0.92, opacity: 0, filter: 'blur(3px)', transition: { duration: 0.22 } }}
      transition={
        isNew
          ? { type: 'spring', stiffness: 560, damping: 30, mass: 0.72 }
          : { duration: 0.28, ease: [0.22, 1, 0.36, 1] }
      }
    >
      {isNew ? (
        <>
          <motion.span
            className="pointer-events-none absolute -inset-1 rounded-sm bg-white/20"
            aria-hidden
            initial={{ opacity: 0.65, scale: 0.9 }}
            animate={{ opacity: 0, scale: 1.55 }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
          />
          <motion.span
            className="pointer-events-none absolute -inset-px rounded-sm border border-white/35"
            aria-hidden
            initial={{ opacity: 0.85 }}
            animate={{ opacity: 0 }}
            transition={{ duration: 0.55, ease: 'easeOut' }}
          />
        </>
      ) : null}

      <Stars count={item.rating ?? 5} />
      <blockquote className="mt-1.5 line-clamp-2 text-[11px] leading-snug text-copy sm:text-xs">
        &ldquo;{item.quote}&rdquo;
      </blockquote>
      <figcaption className="ui-label mt-2 text-[10px] text-platinum">— {item.author}</figcaption>
    </motion.figure>
  );
}

function StaticTestimonialCard({ item }: { item: Testimonial }) {
  return (
    <figure className="card-elegant px-4 py-4">
      <Stars count={item.rating ?? 5} />
      <blockquote className="mt-2 text-xs leading-relaxed text-copy">&ldquo;{item.quote}&rdquo;</blockquote>
      <figcaption className="ui-label mt-3 text-platinum">— {item.author}</figcaption>
    </figure>
  );
}

function TestimonialField() {
  const indexRef = useRef(INITIAL_SEED_COUNT);
  const slotRef = useRef(INITIAL_SEED_COUNT);
  const intervalRef = useRef<number | null>(null);
  const [activeGlowKey, setActiveGlowKey] = useState<string | null>(null);
  const [placed, setPlaced] = useState<PlacedReview[]>([]);
  const [pulse, setPulse] = useState(false);

  useEffect(() => {
    let seed = 0;

    const seedNext = () => {
      const item = TESTIMONIALS[seed];
      if (!item) return;

      const key = `${item.id}-seed-${seed}`;
      setPlaced((prev) => [{ key, item, slotIndex: seed % STICK_SLOTS.length }, ...prev]);
      setActiveGlowKey(key);
      setPulse(true);
      seed += 1;

      if (seed < INITIAL_SEED_COUNT) {
        window.setTimeout(seedNext, 380);
      }
    };

    seedNext();
  }, []);

  useEffect(() => {
    const startDelay = INITIAL_SEED_COUNT * 380 + 300;

    const startTimer = window.setTimeout(() => {
      const tick = () => {
        const item = TESTIMONIALS[indexRef.current % TESTIMONIALS.length];
        if (!item) return;

        const key = `${item.id}-${indexRef.current}`;
        const slotIndex = slotRef.current % STICK_SLOTS.length;

        indexRef.current += 1;
        slotRef.current += 1;

        setActiveGlowKey(key);
        setPulse(true);
        setPlaced((prev) => [{ key, item, slotIndex }, ...prev].slice(0, MAX_VISIBLE));
      };

      tick();
      const timer = window.setInterval(tick, STICK_INTERVAL_MS);
      intervalRef.current = timer;
    }, startDelay);

    return () => {
      window.clearTimeout(startTimer);
      if (intervalRef.current) window.clearInterval(intervalRef.current);
    };
  }, []);

  useEffect(() => {
    if (!pulse) return;
    const timer = window.setTimeout(() => setPulse(false), 420);
    return () => window.clearTimeout(timer);
  }, [pulse]);

  return (
    <div className="relative min-h-[420px] sm:min-h-[480px] lg:min-h-[520px]">
      <motion.div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.06),transparent_70%)]"
        animate={{ opacity: pulse ? 0.75 : 0.4 }}
        transition={{ duration: 0.32 }}
        aria-hidden
      />

      <AnimatePresence mode="popLayout">
        {placed.map((entry, index) => {
          const slot = STICK_SLOTS[entry.slotIndex];
          if (!slot) return null;

          return (
            <StickyReviewPopup
              key={entry.key}
              item={entry.item}
              slot={slot}
              isNew={entry.key === activeGlowKey}
              zIndex={30 + (MAX_VISIBLE - index)}
            />
          );
        })}
      </AnimatePresence>

      <p className="ui-label pointer-events-none absolute bottom-2 left-1/2 -translate-x-1/2 text-[10px] tracking-[0.18em] text-muted sm:bottom-3">
        {TESTIMONIALS.length}+ reseñas · valoración 5.0
      </p>
    </div>
  );
}

export function Testimonials() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      className="layout-section relative overflow-hidden border-y border-border bg-graphite px-4 sm:px-6"
      id="testimonios"
    >
      <GraphiteLightningFx seed="c" />
      <AmbientBackground variant="section" />

      <div className="pointer-events-none absolute inset-x-0 top-0 z-[5] h-24 bg-gradient-to-b from-graphite to-transparent" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-[5] h-20 bg-gradient-to-t from-graphite to-transparent" />

      <div className="relative z-10 mx-auto max-w-6xl">
        <SectionHeader
          align="center"
          className="relative z-20 mb-6 sm:mb-8"
          eyebrow="Testimonios"
          title="Lo que dicen"
          description={BRAND_COPY.testimonialsIntro}
        />

        {reduceMotion ? (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {TESTIMONIALS.slice(0, 6).map((item) => (
              <StaticTestimonialCard key={item.id} item={item} />
            ))}
          </div>
        ) : (
          <TestimonialField />
        )}
      </div>
    </section>
  );
}
