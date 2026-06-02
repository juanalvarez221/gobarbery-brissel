import Link from 'next/link';
import { BrandSeparator } from '@/components/shared/BrandSeparator';

export const metadata = { title: 'Cotizar tu joya' };

export default function CotizarLandingPage() {
  const steps = [
    { n: '01', title: 'Detalles', desc: 'Metal, peso y condición de la pieza' },
    { n: '02', title: 'Mercado', desc: 'Precios en tiempo real' },
    { n: '03', title: 'Oferta', desc: 'Propuesta transparente Brissel' },
  ];

  return (
    <section className="mx-auto max-w-3xl px-4 py-16 text-center sm:py-24">
      <p className="ui-label text-champagne">Cotización</p>
      <h1 className="font-display mt-4 text-3xl sm:text-4xl">
        Rápido, justo y transparente
      </h1>
      <p className="mx-auto mt-6 max-w-lg font-body text-sm text-pearl-muted sm:text-base">
        Estimación basada en cotizaciones de metales actualizadas y criterios técnicos de nuestra
        casa joyera.
      </p>
      <BrandSeparator className="my-10" />

      <div className="grid gap-6 sm:grid-cols-3 sm:gap-8">
        {steps.map((s) => (
          <div key={s.n} className="glass-panel p-6">
            <span className="price-display text-2xl text-champagne">{s.n}</span>
            <h3 className="font-accent mt-4 text-xs tracking-luxury">{s.title}</h3>
            <p className="mt-2 font-body text-xs text-muted">{s.desc}</p>
          </div>
        ))}
      </div>

      <Link href="/cotizar/detalles" className="btn-champagne mt-12 inline-block">
        Comenzar cotización
      </Link>
    </section>
  );
}
