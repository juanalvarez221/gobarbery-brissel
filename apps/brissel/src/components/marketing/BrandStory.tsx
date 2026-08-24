import { BrandSeparator } from '@/components/shared/BrandSeparator';

export function BrandStory() {
  return (
    <section className="border-t border-champagne/15 bg-slate/80 px-4 py-16 sm:px-6 sm:py-24">
      <div className="mx-auto max-w-3xl text-center">
        <p className="ui-label text-champagne">Nuestra casa</p>
        <h2 className="font-display mt-4 text-2xl font-black sm:text-3xl">Sobre Brissel</h2>
        <BrandSeparator className="my-8" />
        <p className="font-body text-sm font-light leading-relaxed text-pearl-muted sm:text-base">
          Unimos la tradición joyera, marcada por la elegancia de nuestra herencia, con la precisión
          que exige un mercado en constante movimiento. Cada pieza y cada cotización reflejan el
          mismo compromiso: confianza técnica, transparencia y excelencia atemporal.
        </p>
      </div>
    </section>
  );
}
