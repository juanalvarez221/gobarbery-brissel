'use client';

import Image from 'next/image';
import Link from 'next/link';
import { IconChevronRight } from '@/components/shared/BrisselIcons';
import { Reveal } from '@/components/motion/Reveal';
import { CATALOG_CATEGORIES } from '@/lib/catalog-categories';

const PRODUCT_CATEGORIES = CATALOG_CATEGORIES.filter((c) => c.id !== 'fabricantes');

const SHOWCASE = [
  { src: '/products/cadena-rolo-dije-caballo.jpg', alt: 'Cadena con dije' },
  { src: '/products/anillo-sello-leon.jpg', alt: 'Anillo sello' },
  { src: '/products/pulsera-herraje-caballo.jpg', alt: 'Pulsera con herraje' },
] as const;

export function HomeCatalogCta() {
  return (
    <section
      aria-labelledby="home-catalog-cta-heading"
      className="relative overflow-hidden border-t border-[var(--brissel-border-subtle)]"
    >
      <div className="grid lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)]">
        <Reveal
          variant="fade-left"
          className="flex flex-col justify-center bg-graphite-900 px-4 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-24"
        >
          <p className="ui-label text-champagne/90">Catálogo</p>
          <h2
            id="home-catalog-cta-heading"
            className="font-display mt-4 max-w-[12ch] text-display-lg font-black text-ivory"
          >
            Encuentra tu pieza
          </h2>
          <p className="mt-5 max-w-md font-body text-body-md font-light leading-relaxed text-pearl">
            Navega por colección, compara metales y elige con el mismo rigor con el que cotizamos
            oro. Piezas reales, no una vitrina genérica.
          </p>

          <ul className="mt-8 flex flex-wrap gap-2">
            {PRODUCT_CATEGORIES.map((category) => (
              <li key={category.id}>
                <Link
                  href={`/catalogo?categoria=${category.id}`}
                  className="inline-flex min-h-10 items-center border border-[var(--brissel-border-subtle)] px-3 font-ui text-[0.625rem] font-medium uppercase tracking-[0.14em] text-pearl transition-[border-color,color,background-color] duration-feedback hover:border-platinum/60 hover:bg-graphite-800 hover:text-ivory"
                >
                  {category.label}
                </Link>
              </li>
            ))}
          </ul>

          <div className="mt-10">
            <Link href="/catalogo" className="btn-secondary group inline-flex items-center gap-2">
              Ver catálogo completo
              <IconChevronRight className="h-3.5 w-3.5 transition-transform duration-feedback group-hover:translate-x-0.5" />
            </Link>
          </div>
        </Reveal>

        <Reveal
          variant="scale-in"
          duration={0.55}
          className="relative min-h-[22rem] bg-graphite-950 sm:min-h-[26rem] lg:min-h-full"
        >
          <div className="absolute inset-0 grid grid-cols-3 gap-px bg-[var(--brissel-border-subtle)]">
            {SHOWCASE.map((image, index) => (
              <div key={image.src} className="relative overflow-hidden bg-graphite-900">
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  sizes="(max-width: 1024px) 33vw, 18vw"
                  className="object-cover opacity-90 transition-opacity duration-ui ease-editorial hover:opacity-100"
                  priority={index === 0}
                />
                <div
                  aria-hidden
                  className="absolute inset-0 bg-gradient-to-t from-graphite-950/55 via-transparent to-graphite-950/20"
                />
              </div>
            ))}
          </div>

          <div className="pointer-events-none absolute inset-x-0 bottom-0 p-5 sm:p-6">
            <p className="font-ui text-[0.625rem] font-medium uppercase tracking-[0.18em] text-ivory/80">
              Selección del taller
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
