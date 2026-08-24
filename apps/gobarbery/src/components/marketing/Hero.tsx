import { BrandTicker } from '@/components/marketing/BrandTicker';
import { HeroScrollBrand } from '@/components/marketing/HeroScrollBrand';
import { GoldButton } from '@/components/shared/GoldButton';
import { BRAND_COPY } from '@/lib/brand-copy';

export function Hero() {
  return (
    <section
      id="inicio"
      data-marketing-section="hero"
      className="relative flex min-h-[100dvh] flex-col overflow-hidden bg-background"
    >
      <div className="pointer-events-none absolute inset-0 bg-hero-mesh" aria-hidden />
      <div
        className="pointer-events-none absolute inset-x-0 top-1/3 h-96 -translate-y-1/2 opacity-40"
        aria-hidden
        style={{
          background:
            'radial-gradient(ellipse 50% 60% at 70% 50%, rgba(255, 255, 255, 0.06), transparent 70%)',
        }}
      />

      <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-1 flex-col justify-center px-4 pb-4 pt-20 sm:px-6 sm:pb-6 sm:pt-28 lg:pt-32">
        <div className="grid grid-cols-1 items-center gap-8 sm:gap-12 lg:grid-cols-[minmax(0,1fr)_auto] lg:gap-16">
          <div className="order-2 w-full max-w-md lg:order-1">
            <p className="section-eyebrow text-muted">Barbershop</p>

            <h1 className="font-heading mt-3 text-[1.75rem] leading-[1.05] text-foreground sm:mt-4 sm:text-4xl md:text-5xl">
              {BRAND_COPY.heroHeadline}
            </h1>

            <div className="divider-shimmer my-5 h-px w-12 sm:my-7" aria-hidden />

            <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:gap-4">
              <GoldButton href="/agendar" className="w-full sm:w-auto">
                Agendar cita
              </GoldButton>
              <GoldButton href="/#servicios" variant="outline" className="w-full sm:w-auto">
                Servicios
              </GoldButton>
            </div>
          </div>

          <div className="order-1 flex justify-center lg:order-2 lg:justify-end">
            <HeroScrollBrand />
          </div>
        </div>
      </div>

      <div className="relative z-10 mt-auto w-full">
        <a
          href="#servicios"
          className="flex min-h-11 flex-col items-center justify-center gap-1.5 pb-3 pt-2 text-muted transition-colors hover:text-copy sm:pb-4"
          aria-label="Ver servicios"
        >
          <span className="ui-label tracking-brand-wide">Explorar</span>
          <span className="flex h-8 w-5 items-start justify-center border border-border-subtle pt-1.5">
            <span className="block h-1.5 w-px animate-fade-edge bg-foreground/80" />
          </span>
        </a>
        <BrandTicker />
      </div>
    </section>
  );
}
