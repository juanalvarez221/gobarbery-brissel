'use client';

import Image from 'next/image';
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type PointerEvent as ReactPointerEvent,
  type ReactNode,
} from 'react';
import { PremiumRitualBuilder } from '@/components/booking/PremiumRitualBuilder';
import { QuantityStepper } from '@/components/booking/QuantityStepper';
import {
  BOOKING_DRINKS,
} from '@/lib/booking-drinks';
import { BOOKING_WAXES } from '@/lib/booking-waxes';
import { formatCurrency, cn } from '@/lib/utils';
import { useBookingStore } from '@/stores/booking-store';

function ProductCardShell({
  qty,
  maxQty,
  badge,
  imageUrl,
  imageAlt,
  name,
  subtitle,
  priceCents,
  onAdd,
  onQtyChange,
}: {
  qty: number;
  maxQty: number;
  badge?: string;
  imageUrl: string;
  imageAlt: string;
  name: string;
  subtitle: string;
  priceCents: number;
  onAdd: () => void;
  onQtyChange: (qty: number) => void;
}) {
  const selected = qty > 0;
  const lineTotal = priceCents * qty;

  return (
    <article
      className={cn(
        'relative w-[min(78vw,220px)] shrink-0 border transition-colors duration-200',
        selected
          ? 'border-white bg-white/[0.06]'
          : 'border-border bg-surface-raised/60 hover:border-white/30',
      )}
    >
      {badge && (
        <span className="pointer-events-none absolute right-3 top-3 z-10 border border-white/20 bg-black/55 px-1.5 py-0.5 font-mono text-[9px] uppercase tracking-widest text-muted backdrop-blur-sm">
          {badge}
        </span>
      )}

      <div className="pointer-events-none relative flex h-44 items-center justify-center bg-black/40 px-3 pt-4">
        <Image
          src={imageUrl}
          alt={imageAlt}
          width={160}
          height={160}
          draggable={false}
          className="h-36 w-auto max-w-full object-contain"
        />
      </div>

      <div className="p-4">
        <p className="pointer-events-none font-heading text-lg leading-tight text-foreground">{name}</p>
        <p className="pointer-events-none mt-1 text-xs text-muted">{subtitle}</p>
        <p className="pointer-events-none mt-3 font-mono text-base text-foreground">
          {formatCurrency(priceCents, 'es-CO', 'COP')}
          <span className="text-muted"> / und.</span>
        </p>

        {selected ? (
          <div className="mt-4 space-y-3" data-no-drag>
            <div className="flex items-center justify-between gap-2">
              <QuantityStepper
                value={qty}
                min={0}
                max={maxQty}
                size="sm"
                onChange={onQtyChange}
                label={`Cantidad de ${name}`}
              />
              <p className="font-mono text-xs text-foreground">
                {formatCurrency(lineTotal, 'es-CO', 'COP')}
              </p>
            </div>
            <button
              type="button"
              onClick={() => onQtyChange(0)}
              className="inline-flex min-h-10 cursor-pointer items-center text-[10px] uppercase tracking-nav text-muted transition-colors hover:text-foreground"
            >
              Quitar
            </button>
          </div>
        ) : (
          <button
            type="button"
            data-no-drag
            onClick={onAdd}
            className="mt-4 flex min-h-11 w-full cursor-pointer items-center justify-center border border-border px-3 text-[10px] uppercase tracking-nav text-foreground transition-colors hover:border-white/40"
          >
            Agregar
          </button>
        )}
      </div>
    </article>
  );
}

function ChevronIcon({ direction }: { direction: 'left' | 'right' }) {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" aria-hidden>
      <path
        d={direction === 'left' ? 'M15 6 9 12l6 6' : 'M9 6l6 6-6 6'}
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function InteractiveProductCarousel({
  direction,
  label,
  renderItems,
}: {
  direction: 'forward' | 'reverse';
  label: string;
  renderItems: (loopKey: string) => ReactNode;
}) {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const setWidthRef = useRef(0);
  const pausedRef = useRef(false);
  const draggingRef = useRef(false);
  const dragMovedRef = useRef(false);
  const pointerIdRef = useRef<number | null>(null);
  const dragStartXRef = useRef(0);
  const dragStartScrollRef = useRef(0);
  const resumeTimerRef = useRef<number | null>(null);
  const reduceMotionRef = useRef(false);
  const [isDragging, setIsDragging] = useState(false);

  const clearResumeTimer = () => {
    if (resumeTimerRef.current != null) {
      window.clearTimeout(resumeTimerRef.current);
      resumeTimerRef.current = null;
    }
  };

  const pauseInteraction = useCallback((resumeMs = 2400) => {
    pausedRef.current = true;
    clearResumeTimer();
    if (reduceMotionRef.current) return;
    resumeTimerRef.current = window.setTimeout(() => {
      pausedRef.current = false;
      resumeTimerRef.current = null;
    }, resumeMs);
  }, []);

  const wrapScroll = useCallback(() => {
    const el = scrollerRef.current;
    const setWidth = setWidthRef.current;
    if (!el || setWidth <= 0) return;

    if (el.scrollLeft < setWidth * 0.5) {
      el.scrollLeft += setWidth;
    } else if (el.scrollLeft > setWidth * 1.5) {
      el.scrollLeft -= setWidth;
    }
  }, []);

  const measureAndCenter = useCallback(() => {
    const el = scrollerRef.current;
    if (!el) return;
    const setWidth = el.scrollWidth / 3;
    setWidthRef.current = setWidth;
    if (setWidth > 0) {
      el.scrollLeft = setWidth;
    }
  }, []);

  const nudge = useCallback(
    (delta: number) => {
      const el = scrollerRef.current;
      if (!el) return;
      pauseInteraction();
      el.scrollBy({ left: delta, behavior: 'smooth' });
      window.setTimeout(wrapScroll, 360);
    },
    [pauseInteraction, wrapScroll],
  );

  useEffect(() => {
    const el = scrollerRef.current;
    if (!el) return;

    reduceMotionRef.current = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const coarsePointer = window.matchMedia('(pointer: coarse)').matches;
    measureAndCenter();

    const onResize = () => {
      const previousRatio =
        setWidthRef.current > 0 ? el.scrollLeft / setWidthRef.current : 1;
      const setWidth = el.scrollWidth / 3;
      setWidthRef.current = setWidth;
      if (setWidth > 0) {
        el.scrollLeft = setWidth * Math.min(Math.max(previousRatio, 0.5), 1.5);
      }
    };

    const ro = new ResizeObserver(onResize);
    ro.observe(el);

    const onNativeWheel = (event: WheelEvent) => {
      const delta =
        Math.abs(event.deltaX) > Math.abs(event.deltaY) ? event.deltaX : event.deltaY;
      if (delta === 0) return;
      event.preventDefault();
      pauseInteraction();
      el.scrollLeft += delta;
      wrapScroll();
    };

    el.addEventListener('wheel', onNativeWheel, { passive: false });

    const onScroll = () => {
      wrapScroll();
    };
    el.addEventListener('scroll', onScroll, { passive: true });

    // Touch / coarse pointers: manual swipe only — auto-scroll fights gestures
    if (coarsePointer || reduceMotionRef.current) {
      pausedRef.current = true;
      return () => {
        ro.disconnect();
        el.removeEventListener('wheel', onNativeWheel);
        el.removeEventListener('scroll', onScroll);
        clearResumeTimer();
      };
    }

    let raf = 0;
    const speed = direction === 'forward' ? 0.45 : -0.45;

    const tick = () => {
      if (!pausedRef.current && !draggingRef.current && !reduceMotionRef.current) {
        el.scrollLeft += speed;
        wrapScroll();
      }
      raf = window.requestAnimationFrame(tick);
    };

    raf = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(raf);
      ro.disconnect();
      el.removeEventListener('wheel', onNativeWheel);
      el.removeEventListener('scroll', onScroll);
      clearResumeTimer();
    };
  }, [direction, measureAndCenter, pauseInteraction, wrapScroll]);

  const onPointerDown = (event: ReactPointerEvent<HTMLDivElement>) => {
    // Touch/pen: native scroll; mouse: custom drag
    if (event.pointerType !== 'mouse' || event.button !== 0) return;

    const target = event.target as HTMLElement | null;
    // Never steal clicks from product actions / steppers
    if (target?.closest('button, a, input, textarea, select, [data-no-drag]')) return;

    const el = scrollerRef.current;
    if (!el) return;

    draggingRef.current = true;
    dragMovedRef.current = false;
    pointerIdRef.current = event.pointerId;
    dragStartXRef.current = event.clientX;
    dragStartScrollRef.current = el.scrollLeft;
    pausedRef.current = true;
    clearResumeTimer();
    setIsDragging(true);

    el.setPointerCapture(event.pointerId);
  };

  const onPointerMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current || pointerIdRef.current !== event.pointerId) return;
    const el = scrollerRef.current;
    if (!el) return;

    const delta = event.clientX - dragStartXRef.current;
    if (Math.abs(delta) > 6) {
      dragMovedRef.current = true;
    }

    el.scrollLeft = dragStartScrollRef.current - delta;
    wrapScroll();
  };

  const endDrag = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (pointerIdRef.current !== event.pointerId) return;
    const el = scrollerRef.current;
    draggingRef.current = false;
    pointerIdRef.current = null;
    setIsDragging(false);

    if (el?.hasPointerCapture(event.pointerId)) {
      el.releasePointerCapture(event.pointerId);
    }

    wrapScroll();
    pauseInteraction(dragMovedRef.current ? 2800 : 1600);

    // Keep suppress active briefly so the click after drag is ignored
    if (dragMovedRef.current) {
      window.setTimeout(() => {
        dragMovedRef.current = false;
      }, 80);
    }
  };

  return (
    <div className="relative" role="region" aria-label={label}>
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-8 bg-gradient-to-r from-background to-transparent sm:w-12" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-8 bg-gradient-to-l from-background to-transparent sm:w-12" />

      <button
        type="button"
        aria-label="Desplazar hacia la izquierda"
        onClick={() => nudge(-240)}
        className="absolute left-1 top-1/2 z-20 flex h-11 w-11 -translate-y-1/2 items-center justify-center border border-border bg-background/90 text-foreground transition-colors hover:border-white/40"
      >
        <ChevronIcon direction="left" />
      </button>
      <button
        type="button"
        aria-label="Desplazar hacia la derecha"
        onClick={() => nudge(240)}
        className="absolute right-1 top-1/2 z-20 flex h-11 w-11 -translate-y-1/2 items-center justify-center border border-border bg-background/90 text-foreground transition-colors hover:border-white/40"
      >
        <ChevronIcon direction="right" />
      </button>

      <div
        ref={scrollerRef}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onTouchStart={() => pauseInteraction(3200)}
        className={cn(
          'flex touch-pan-x gap-3 overflow-x-auto pb-2 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden',
          'select-none',
          isDragging ? 'cursor-grabbing' : 'cursor-grab',
        )}
        style={{ WebkitOverflowScrolling: 'touch' }}
      >
        {renderItems('a')}
        {renderItems('b')}
        {renderItems('c')}
      </div>
    </div>
  );
}

export function BookingExperiencePanel() {
  const store = useBookingStore();
  const extras = store.extras ?? [];

  return (
    <div className="space-y-14">
      <PremiumRitualBuilder />

      <section>
        <div className="mb-5">
          <div>
            <p className="ui-label text-muted">Nevera de la cita</p>
            <h2 className="mt-2 font-heading text-xl text-foreground">Elige tu bebida</h2>
            <p className="mt-2 max-w-lg text-sm leading-relaxed text-muted">
              Agrega unidades y ajusta la cantidad. Se suma al total al instante.
            </p>
          </div>
        </div>

        <InteractiveProductCarousel
          direction="forward"
          label="Carrusel de bebidas"
          renderItems={(loopKey) =>
            BOOKING_DRINKS.map((drink) => {
              const qty = extras.find((e) => e.id === drink.id)?.qty ?? 0;
              return (
                <ProductCardShell
                  key={`${loopKey}-${drink.id}`}
                  qty={qty}
                  maxQty={6}
                  badge={drink.badge}
                  imageUrl={drink.imageUrl}
                  imageAlt={drink.name}
                  name={drink.name}
                  subtitle={drink.subtitle}
                  priceCents={drink.priceCents}
                  onAdd={() =>
                    store.addExtra({
                      id: drink.id,
                      name: drink.name,
                      unitPriceCents: drink.priceCents,
                      kind: 'drink',
                    })
                  }
                  onQtyChange={(next) => store.setExtraQty(drink.id, next)}
                />
              );
            })
          }
        />

        <p className="mt-3 text-[11px] leading-relaxed text-muted">
          El exceso de alcohol es perjudicial para la salud. Prohíbase el expendio de bebidas
          embriagantes a menores de edad.
        </p>
      </section>

      <section>
        <div className="mb-5">
          <div>
            <p className="ui-label text-muted">Estantería de barbería</p>
            <h2 className="mt-2 font-heading text-xl text-foreground">Ceras para el cabello</h2>
            <p className="mt-2 max-w-lg text-sm leading-relaxed text-muted">
              Lleva producto a casa. Puedes sumar varias unidades.
            </p>
          </div>
        </div>

        <InteractiveProductCarousel
          direction="reverse"
          label="Carrusel de ceras"
          renderItems={(loopKey) =>
            BOOKING_WAXES.map((wax) => {
              const qty = extras.find((e) => e.id === wax.id)?.qty ?? 0;
              return (
                <ProductCardShell
                  key={`${loopKey}-${wax.id}`}
                  qty={qty}
                  maxQty={4}
                  badge={wax.badge}
                  imageUrl={wax.imageUrl}
                  imageAlt={wax.name}
                  name={wax.name}
                  subtitle={wax.subtitle}
                  priceCents={wax.priceCents}
                  onAdd={() =>
                    store.addExtra({
                      id: wax.id,
                      name: wax.name,
                      unitPriceCents: wax.priceCents,
                      kind: 'wax',
                    })
                  }
                  onQtyChange={(next) => store.setExtraQty(wax.id, next)}
                />
              );
            })
          }
        />
      </section>
    </div>
  );
}
