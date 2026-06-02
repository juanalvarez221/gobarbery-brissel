import { BRAND_COPY } from '@/lib/brand-copy';
import { GobarberyBrandCluster } from '@/components/shared/GobarberyBrandCluster';

export function BrandStrip() {
  return (
    <section className="relative overflow-hidden border-y border-border bg-surface px-4 py-10 sm:px-6 sm:py-12">
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-transparent via-accent-glow to-transparent" />
      <div className="relative z-10 mx-auto flex max-w-6xl flex-col items-center justify-center gap-4 text-center">
        <GobarberyBrandCluster size="compact" linked={false} />
        <p className="max-w-md text-sm leading-body text-platinum">{BRAND_COPY.taglineShort}</p>
      </div>
    </section>
  );
}
