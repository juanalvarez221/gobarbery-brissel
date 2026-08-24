import { QuoterWizard } from '@/components/quoter/QuoterWizard';

export const metadata = { title: 'Cotizar tu joya' };

export default function CotizarPage() {
  return (
    <section className="py-6 sm:py-10">
      <QuoterWizard />
    </section>
  );
}
