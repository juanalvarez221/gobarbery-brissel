import { BarbersGrid } from '@/components/marketing/BarbersGrid';
import { Hero } from '@/components/marketing/Hero';
import { ServicesShowcase } from '@/components/marketing/ServicesShowcase';
import { Testimonials } from '@/components/marketing/Testimonials';
import { WhyUs } from '@/components/marketing/WhyUs';
import { WhatsAppButton } from '@/components/shared/WhatsAppButton';

export default function HomePage() {
  return (
    <>
      <Hero />
      <ServicesShowcase showDescriptions />
      <WhyUs />
      <BarbersGrid />
      <Testimonials />
      <WhatsAppButton />
    </>
  );
}
