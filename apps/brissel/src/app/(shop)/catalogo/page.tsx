'use client';

import { ProductCard } from '@/components/shop/ProductCard';
import { SectionHeader } from '@/components/marketing/SectionHeader';
import { trpc } from '@/lib/trpc/client';

export default function CatalogoPage() {
  const { data: products, isLoading } = trpc.products.list.useQuery();

  return (
    <section className="px-4 py-14 sm:px-6 sm:py-20">
      <div className="mx-auto max-w-6xl">
        <SectionHeader
          eyebrow="E-commerce"
          title="Catálogo"
          description="Explora nuestra colección con el estándar Brissel: diseño, nobleza y transparencia."
        />
        {isLoading ? (
          <p className="mt-12 text-center font-body text-muted">Cargando colección…</p>
        ) : (
          <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {(products ?? []).map((p, i) => (
              <ProductCard key={p.id} product={p} index={i} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
