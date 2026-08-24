import { FeaturedCollections } from '@/components/marketing/FeaturedCollections';
import { Hero } from '@/components/marketing/Hero';
import { HomeCatalogCta } from '@/components/marketing/HomeCatalogCta';
import { HomeSellCta } from '@/components/marketing/HomeSellCta';
import { WhyBuyWithUs } from '@/components/marketing/WhyBuyWithUs';

export default function HomePage() {
  return (
    <>
      <Hero />
      <FeaturedCollections />
      <WhyBuyWithUs />
      <HomeCatalogCta />
      <HomeSellCta />
    </>
  );
}
