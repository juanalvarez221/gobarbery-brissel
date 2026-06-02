import { BrandStory } from '@/components/marketing/BrandStory';
import { FeaturedCollections } from '@/components/marketing/FeaturedCollections';
import { Hero } from '@/components/marketing/Hero';
import { GoldEstimator } from '@/components/quoter/GoldEstimator';

export default function HomePage() {
  return (
    <>
      <Hero />
      <FeaturedCollections />
      <GoldEstimator />
      <BrandStory />
    </>
  );
}
