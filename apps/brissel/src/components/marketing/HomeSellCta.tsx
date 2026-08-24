'use client';

import Image from 'next/image';
import Link from 'next/link';
import { IconChevronRight } from '@/components/shared/BrisselIcons';
import { Reveal } from '@/components/motion/Reveal';

export function HomeSellCta() {
  return (
    <section
      aria-labelledby="home-sell-cta-heading"
      className="relative overflow-hidden border-t border-champagne/25"
    >
      <div className="grid lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
        <Reveal
          variant="scale-in"
          duration={0.55}
          className="relative order-2 min-h-[20rem] sm:min-h-[24rem] lg:order-1 lg:min-h-full"
        >
          <Image
            src="/products/cadena-cable-dije-medallon-caballo.jpg"
            alt="Detalle de cadena en oro"
            fill
            sizes="(max-width: 1024px) 100vw, 45vw"
            className="object-cover object-center"
          />
          <div
            aria-hidden
            className="absolute inset-0 bg-gradient-to-r from-graphite-950/30 via-graphite-950/55 to-graphite-950/90 lg:bg-gradient-to-r lg:from-graphite-950/20 lg:via-graphite-950/50 lg:to-graphite-950"
          />
          <div
            aria-hidden
            className="absolute inset-0 bg-gradient-to-t from-graphite-950 via-transparent to-graphite-950/40 lg:hidden"
          />

          <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6 lg:hidden">
            <p className="font-ui text-[0.625rem] font-medium uppercase tracking-[0.18em] text-champagne">
              Brissel compra oro
            </p>
          </div>
        </Reveal>

        <Reveal
          variant="fade-right"
          className="relative order-1 flex flex-col justify-center bg-graphite-950 px-4 py-16 sm:px-8 sm:py-20 lg:order-2 lg:px-12 lg:py-24"
        >
          <p className="ui-label text-champagne/90">Cotización</p>
          <h2
            id="home-sell-cta-heading"
            className="font-display mt-4 max-w-[14ch] text-display-lg font-black text-ivory"
          >
            Cotiza tu joya. Nosotros la compramos.
          </h2>
          <p className="mt-5 max-w-md font-body text-body-md font-light leading-relaxed text-pearl">
            Indica metal y peso, recibe una estimación alineada con el mercado y continúa cuando
            decidas vender con Brissel. Un proceso claro, medible y expresado en pesos colombianos.
          </p>

          <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center">
            <Link href="/cotizar" className="btn-primary group inline-flex items-center justify-center gap-2">
              Cotizar tus joyas
              <IconChevronRight className="h-3.5 w-3.5 transition-transform duration-feedback group-hover:translate-x-0.5" />
            </Link>
            <Link
              href="/cotizar"
              className="font-ui text-[0.65rem] font-medium uppercase tracking-[0.16em] text-pearl transition-colors duration-feedback hover:text-ivory"
            >
              Ir al cotizador →
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
