import { GoldButton } from '@/components/shared/GoldButton';
import { ServicesShowcase } from '@/components/marketing/ServicesShowcase';
import { BRAND_COPY } from '@/lib/brand-copy';

export const metadata = {
  title: 'Servicios',
};

export default function ServiciosPage() {
  return (
    <section className="bg-background px-4 pb-12 pt-24 sm:px-6 sm:pb-16 sm:pt-28">
      <div className="mx-auto max-w-6xl">
        <p className="section-eyebrow mb-3">Catálogo</p>
        <h1 className="font-heading text-2xl sm:text-4xl md:text-5xl">Servicios</h1>
        <p className="mt-3 max-w-xl text-sm leading-body text-copy sm:text-base">
          {BRAND_COPY.servicesIntro}
        </p>
        <div className="mt-8 sm:mt-10">
          <ServicesShowcase showTitle={false} showFooterCta={false} />
        </div>

        <div className="mt-8 flex justify-center sm:mt-10">
          <GoldButton href="/agendar">Agendar cita</GoldButton>
        </div>
      </div>
    </section>
  );
}
