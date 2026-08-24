'use client';

import Image from 'next/image';
import {
  IconCatalog,
  IconGoldBuy,
  IconQuoteScale,
} from '@/components/shared/BrisselIcons';
import { Reveal } from '@/components/motion/Reveal';
import { StaggerGroup } from '@/components/motion/StaggerGroup';

const REASONS = [
  {
    icon: IconCatalog,
    title: 'Piezas reales',
    line: 'Catálogo con fotografía, metal y precio en COP.',
    image: '/products/anillo-sello-leon.jpg',
    alt: 'Anillo sello en oro',
  },
  {
    icon: IconQuoteScale,
    title: 'Cotización clara',
    line: 'Referencia de mercado, sin sorpresas.',
    image: '/fabricantes/tejidos/foto-cadena-close.jpg',
    alt: 'Detalle de cadena en oro',
  },
  {
    icon: IconGoldBuy,
    title: 'Compramos oro',
    line: 'Metal, peso y oferta con total transparencia.',
    image: '/fabricantes/tejidos/foto-joyeria-oro.jpg',
    alt: 'Joyería en oro',
  },
] as const;

export function WhyBuyWithUs() {
  return (
    <section className="relative overflow-hidden border-t border-[var(--brissel-border-subtle)] px-4 py-16 sm:px-6 sm:py-24">
      <div className="relative mx-auto max-w-wide">
        <Reveal as="header" className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between sm:gap-8">
          <div>
            <p className="ui-label text-champagne/90">Brissel</p>
            <h2 className="font-display mt-3 max-w-[14ch] text-heading-lg font-black text-ivory sm:text-display-lg">
              Por qué comprar con nosotros
            </h2>
          </div>
          <p className="max-w-xs font-body text-body-sm font-light leading-relaxed text-pearl sm:pb-1 sm:text-right">
            Un mismo criterio, compres o vendas.
          </p>
        </Reveal>

        <StaggerGroup as="ul" className="mt-10 grid gap-3 sm:mt-12 sm:grid-cols-3 sm:gap-4">
          {REASONS.map(({ icon: Icon, title, line, image, alt }) => (
            <li
              key={title}
              data-stagger-item
              className="group relative isolate min-h-[22rem] overflow-hidden border border-[var(--brissel-border-subtle)] bg-graphite-900 sm:min-h-[26rem]"
            >
              <Image
                src={image}
                alt={alt}
                fill
                sizes="(max-width: 640px) 100vw, 33vw"
                className="object-cover opacity-[0.88] transition-opacity duration-ui ease-editorial group-hover:opacity-100"
              />

              <div
                aria-hidden
                className="absolute inset-0 bg-gradient-to-t from-graphite-950 via-graphite-950/55 to-graphite-950/15"
              />
              <div
                aria-hidden
                className="absolute inset-0 bg-gradient-to-br from-graphite-950/40 via-transparent to-transparent"
              />

              <div className="absolute inset-x-0 top-0 flex justify-end p-4 sm:p-5">
                <span className="inline-flex h-10 w-10 items-center justify-center border border-platinum/35 bg-graphite-950/55 text-platinum backdrop-blur-[2px] transition-[border-color,color] duration-feedback group-hover:border-champagne/55 group-hover:text-champagne">
                  <Icon className="h-5 w-5" />
                </span>
              </div>

              <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5">
                <div
                  aria-hidden
                  className="mb-3 h-px w-8 bg-champagne/60 transition-[width] duration-ui ease-editorial group-hover:w-12"
                />
                <h3 className="font-display text-2xl font-black text-ivory sm:text-[1.65rem]">
                  {title}
                </h3>
                <p className="mt-2 max-w-[18ch] font-body text-body-sm font-light leading-snug text-pearl">
                  {line}
                </p>
              </div>
            </li>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}
