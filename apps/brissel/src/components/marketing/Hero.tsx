import Link from 'next/link';
import { BrandLogo } from '@/components/shared/BrandLogo';
import { BrandSeparator } from '@/components/shared/BrandSeparator';

export function Hero() {
  return (
    <section className="relative min-h-[92vh] overflow-hidden bg-slate-texture text-pearl">
      <div
        className="pointer-events-none absolute inset-0 opacity-40"
        aria-hidden
        style={{
          background:
            'radial-gradient(circle at 50% 0%, rgba(197, 160, 89, 0.12), transparent 55%)',
        }}
      />

      <div className="relative z-10 mx-auto flex max-w-6xl flex-col items-center px-4 py-20 text-center sm:px-6 sm:py-28">
        <BrandLogo linked={false} variant="hero" imageClassName="scale-100" />

        <BrandSeparator className="my-10" />

        <p className="font-accent text-[10px] tracking-luxury text-champagne sm:text-xs">
          Joyería de autor
        </p>

        <h1 className="font-display mx-auto mt-6 max-w-3xl text-3xl leading-tight sm:text-4xl md:text-5xl lg:text-6xl">
          Herencia, lujo y precisión
        </h1>

        <p className="mx-auto mt-8 max-w-xl font-body text-sm leading-relaxed text-pearl-muted sm:text-base">
          Piezas que realzan tu imagen con artesanía excepcional y un cotizador de metales en tiempo
          real, transparente y confiable.
        </p>

        <div className="mt-12 flex w-full max-w-md flex-col gap-3 sm:flex-row sm:justify-center">
          <Link href="/catalogo" className="btn-champagne w-full sm:w-auto">
            Ver catálogo
          </Link>
          <Link href="#cotizador" className="btn-outline-pearl w-full sm:w-auto">
            Cotizar mi joya
          </Link>
        </div>
      </div>
    </section>
  );
}
