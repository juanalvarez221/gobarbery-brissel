import { BarbersGrid } from '@/components/marketing/BarbersGrid';
import { BRAND_COPY } from '@/lib/brand-copy';

export const metadata = {
  title: 'Profesionales',
};

export default function ProfesionalesPage() {
  return (
    <section className="bg-background px-4 pb-12 pt-24 sm:px-6 sm:pb-16 sm:pt-28">
      <div className="mx-auto max-w-6xl">
        <p className="section-eyebrow mb-3">Equipo</p>
        <h1 className="font-heading text-2xl sm:text-4xl md:text-5xl">Profesionales</h1>
        <p className="mt-3 max-w-lg text-sm text-copy">{BRAND_COPY.professionalsIntro}</p>
        <div className="mt-10 sm:mt-14">
          <BarbersGrid showTitle={false} />
        </div>
      </div>
    </section>
  );
}
