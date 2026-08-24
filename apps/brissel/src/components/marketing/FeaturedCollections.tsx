'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { cn, formatCurrency } from '@repo/utils';
import { SectionHeader } from '@/components/marketing/SectionHeader';
import { Reveal } from '@/components/motion/Reveal';
import { IconChevronLeft, IconChevronRight } from '@/components/shared/BrisselIcons';
import { BRISSel_EASE, DURATION, registerGsapPlugins } from '@/lib/gsap/motion';
import { FALLBACK_PRODUCTS } from '@/lib/products-catalog';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { trpc } from '@/lib/trpc/client';

type CarouselProduct = {
  id: string;
  name: string;
  slug: string;
  price: number;
  shortDescription?: string | null;
  images?: { url: string; alt?: string | null }[] | null;
};

const FEATURED_COUNT = 12;
/** Velocidad editorial: ~36px/s */
const AUTO_SPEED_PX_PER_SEC = 36;
const GAP_PX = 16;

function shuffleProducts<T>(list: T[]): T[] {
  const next = [...list];
  for (let i = next.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    const tmp = next[i]!;
    next[i] = next[j]!;
    next[j] = tmp;
  }
  return next;
}

function productImage(product: CarouselProduct) {
  const image = product.images?.[0];
  return {
    src: image?.url || '/products/pulsera-herraje-caballo.jpg',
    alt: image?.alt || product.name,
  };
}

function FeaturedCard({
  product,
  priority,
  inertClone,
}: {
  product: CarouselProduct;
  priority?: boolean;
  /** Segunda pasada del loop: no anunciada ni enfocable */
  inertClone?: boolean;
}) {
  const image = productImage(product);
  return (
    <Link
      data-carousel-card
      href={`/catalogo/${product.slug}`}
      tabIndex={inertClone ? -1 : undefined}
      aria-hidden={inertClone || undefined}
      className="group w-[min(68vw,13.5rem)] shrink-0 border border-[var(--brissel-border-subtle)] bg-graphite-800 transition-[border-color] duration-ui ease-editorial hover:border-platinum/50 sm:w-56"
    >
      <div className="relative aspect-[4/5] overflow-hidden bg-graphite-900">
        <Image
          src={image.src}
          alt={inertClone ? '' : image.alt}
          fill
          sizes="(max-width: 640px) 68vw, 224px"
          priority={priority}
          className="object-cover opacity-[0.94] transition-opacity duration-ui ease-editorial group-hover:opacity-100"
        />
      </div>
      <div className="p-3">
        <h3 className="font-display text-[0.95rem] font-black leading-snug text-ivory transition-colors duration-feedback group-hover:text-champagne">
          {product.name}
        </h3>
        <p className="price-display mt-2 text-xs text-champagne">
          {product.price > 0 ? formatCurrency(product.price, 'es-CO', 'COP') : 'Consultar precio'}
        </p>
      </div>
    </Link>
  );
}

export function FeaturedCollections() {
  const reducedMotion = useReducedMotion();
  const { data: products, isLoading } = trpc.products.list.useQuery();
  const [paused, setPaused] = useState(false);
  const [ready, setReady] = useState(false);

  const catalog = products && products.length > 0 ? products : null;

  const [items, setItems] = useState<CarouselProduct[]>([]);
  const [picked, setPicked] = useState(false);

  const carouselRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const offsetRef = useRef(0);
  const loopWidthRef = useRef(0);
  const pausedRef = useRef(false);

  /** Selección aleatoria en cliente (cualquier joya del catálogo). */
  useEffect(() => {
    if (isLoading) {
      setPicked(false);
      return;
    }
    const pool = (catalog ?? FALLBACK_PRODUCTS) as CarouselProduct[];
    setItems(pool.length === 0 ? [] : shuffleProducts(pool).slice(0, FEATURED_COUNT));
    setPicked(true);
  }, [catalog, isLoading]);

  useEffect(() => {
    pausedRef.current = paused;
  }, [paused]);

  const measureLoop = useCallback(() => {
    const track = trackRef.current;
    if (!track || items.length === 0) return 0;
    const cards = track.querySelectorAll<HTMLElement>('[data-carousel-card]');
    const half = cards.length / 2;
    if (half < 1) return 0;
    let width = 0;
    for (let i = 0; i < half; i += 1) {
      width += cards[i]!.offsetWidth;
    }
    width += GAP_PX * half;
    loopWidthRef.current = width;
    return width;
  }, [items.length]);

  const applyOffset = useCallback((value: number) => {
    const track = trackRef.current;
    const loop = loopWidthRef.current;
    if (!track || loop <= 0) return;
    let next = value % loop;
    if (next < 0) next += loop;
    offsetRef.current = next;
    gsap.set(track, { x: -next });
  }, []);

  const stepByCard = useCallback(
    (direction: -1 | 1) => {
      const track = trackRef.current;
      if (!track) return;
      const card = track.querySelector<HTMLElement>('[data-carousel-card]');
      const amount = card ? card.offsetWidth + GAP_PX : 200;
      const target = offsetRef.current + direction * amount;
      pausedRef.current = true;
      gsap.killTweensOf(track);
      gsap.to(track, {
        x: -target,
        duration: DURATION.ui,
        ease: BRISSel_EASE,
        onComplete: () => {
          applyOffset(target);
          pausedRef.current = false;
        },
      });
    },
    [applyOffset],
  );

  useEffect(() => {
    if (items.length === 0) {
      setReady(false);
      return;
    }
    setReady(false);
    const id = window.requestAnimationFrame(() => {
      measureLoop();
      applyOffset(0);
      setReady(true);
    });
    const onResize = () => {
      const prevLoop = loopWidthRef.current || 1;
      const ratio = offsetRef.current / prevLoop;
      measureLoop();
      applyOffset(ratio * (loopWidthRef.current || 0));
    };
    window.addEventListener('resize', onResize);
    return () => {
      window.cancelAnimationFrame(id);
      window.removeEventListener('resize', onResize);
    };
  }, [items, measureLoop, applyOffset]);

  useGSAP(
    () => {
      registerGsapPlugins();
      if (reducedMotion || !ready || items.length < 2) return;

      const tick = (_time: number, deltaTime: number) => {
        if (!pausedRef.current && !document.hidden && loopWidthRef.current > 0) {
          applyOffset(offsetRef.current + (AUTO_SPEED_PX_PER_SEC * deltaTime) / 1000);
        }
      };

      gsap.ticker.add(tick);
      return () => {
        gsap.ticker.remove(tick);
      };
    },
    { scope: carouselRef, dependencies: [reducedMotion, ready, items.length, applyOffset] },
  );

  useGSAP(
    () => {
      registerGsapPlugins();
      const track = trackRef.current;
      if (!track || !ready || reducedMotion) return;

      gsap.fromTo(
        track,
        { opacity: 0 },
        { opacity: 1, duration: DURATION.editorial, ease: BRISSel_EASE },
      );
    },
    { scope: carouselRef, dependencies: [ready, reducedMotion] },
  );

  const loopItems = useMemo(() => {
    if (items.length === 0) return [];
    return [
      ...items.map((p) => ({ product: p, key: `a-${p.id}`, clone: false })),
      ...items.map((p) => ({ product: p, key: `b-${p.id}`, clone: true })),
    ];
  }, [items]);

  return (
    <section className="border-t border-[var(--brissel-border-subtle)] px-4 py-16 sm:px-6 sm:py-24">
      <div className="mx-auto max-w-wide">
        <Reveal>
          <SectionHeader
            eyebrow="Colección"
            title="Piezas destacadas"
            description="Una selección al azar de nuestro catálogo. Desliza o deja que el carrusel avance solo."
          />
        </Reveal>

        {!picked || isLoading ? (
          <div className="mt-12 flex gap-4 overflow-hidden">
            {[0, 1, 2, 3, 4].map((i) => (
              <div
                key={i}
                className="aspect-[4/5] w-[min(68vw,13.5rem)] shrink-0 border border-[var(--brissel-border-subtle)] bg-graphite-800/60 sm:w-56"
              />
            ))}
          </div>
        ) : items.length === 0 ? (
          <div className="mt-12 text-center">
            <Link href="/catalogo" className="btn-secondary">
              Ver catálogo
            </Link>
          </div>
        ) : (
          <div ref={carouselRef} className="relative mt-12">
            <div
              className="overflow-hidden"
              onMouseEnter={() => setPaused(true)}
              onMouseLeave={() => setPaused(false)}
              onFocusCapture={() => setPaused(true)}
              onBlurCapture={(event) => {
                if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
                  setPaused(false);
                }
              }}
            >
              <div
                ref={trackRef}
                className={cn('flex w-max will-change-transform', ready ? '' : 'opacity-0')}
                style={{ gap: GAP_PX }}
                aria-label="Carrusel infinito de piezas destacadas"
              >
                {loopItems.map(({ product, key, clone }, index) => (
                  <FeaturedCard
                    key={key}
                    product={product}
                    priority={!clone && index < 3}
                    inertClone={clone}
                  />
                ))}
              </div>
            </div>

            <div
              aria-hidden
              className="pointer-events-none absolute inset-y-0 left-0 w-8 bg-gradient-to-r from-graphite-950 to-transparent sm:w-12"
            />
            <div
              aria-hidden
              className="pointer-events-none absolute inset-y-0 right-0 w-8 bg-gradient-to-l from-graphite-950 to-transparent sm:w-12"
            />

            <div className="mt-8 flex items-center justify-between gap-4">
              <div className="flex gap-2">
                <button
                  type="button"
                  aria-label="Pieza anterior"
                  onClick={() => stepByCard(-1)}
                  className="inline-flex h-11 w-11 items-center justify-center border border-[var(--brissel-border-strong)] text-ivory transition-[border-color,color] duration-feedback hover:border-platinum hover:text-champagne"
                >
                  <IconChevronLeft />
                </button>
                <button
                  type="button"
                  aria-label="Pieza siguiente"
                  onClick={() => stepByCard(1)}
                  className="inline-flex h-11 w-11 items-center justify-center border border-[var(--brissel-border-strong)] text-ivory transition-[border-color,color] duration-feedback hover:border-platinum hover:text-champagne"
                >
                  <IconChevronRight />
                </button>
              </div>
              <Link href="/catalogo" className="btn-secondary">
                Ver catálogo
              </Link>
            </div>

            {reducedMotion ? (
              <p className="mt-3 font-body text-body-sm font-light text-stone">
                Autoavance desactivado por preferencia de movimiento reducido. Usa las flechas para navegar.
              </p>
            ) : null}
          </div>
        )}
      </div>
    </section>
  );
}
