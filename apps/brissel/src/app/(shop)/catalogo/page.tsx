'use client';

import { Suspense, useMemo, useState } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { CatalogCategoryHub } from '@/components/shop/CatalogCategoryHub';
import { CatalogFilters } from '@/components/shop/CatalogFilters';
import { FabricantesDesigner } from '@/components/shop/FabricantesDesigner';
import { ProductGridReveal } from '@/components/motion/ProductGridReveal';
import { ProductCard } from '@/components/shop/ProductCard';
import { SectionHeader } from '@/components/marketing/SectionHeader';
import {
  getCatalogCategory,
  isCatalogCategoryId,
  type CatalogCategoryId,
} from '@/lib/catalog-categories';
import {
  collectFilterOptions,
  countActiveFilters,
  EMPTY_FILTERS,
  productMatchesFilters,
  type CatalogFilterState,
} from '@/lib/catalog-filters';
import { trpc } from '@/lib/trpc/client';
import { cn } from '@repo/utils';

function CatalogoContent() {
  const searchParams = useSearchParams();
  const rawCategory = searchParams.get('categoria');
  const activeCategory: CatalogCategoryId | null =
    rawCategory && isCatalogCategoryId(rawCategory) ? rawCategory : null;
  const categoryMeta = activeCategory ? getCatalogCategory(activeCategory) : null;

  const [filters, setFilters] = useState<CatalogFilterState>(EMPTY_FILTERS);
  const [filtersOpen, setFiltersOpen] = useState(false);

  const productCategory =
    activeCategory && activeCategory !== 'fabricantes' ? activeCategory : undefined;

  const { data: products, isLoading } = trpc.products.list.useQuery(
    productCategory ? { category: productCategory } : undefined,
    { enabled: Boolean(productCategory) },
  );

  const categoryProducts = useMemo(() => {
    if (!products || !productCategory) return [];
    return products.filter((p) => p.category === productCategory);
  }, [products, productCategory]);

  const filterOptions = useMemo(
    () => collectFilterOptions(categoryProducts.map((p) => p.slug)),
    [categoryProducts],
  );

  const filtered = useMemo(
    () => categoryProducts.filter((p) => productMatchesFilters(p, filters)),
    [categoryProducts, filters],
  );

  const activeFilterCount = countActiveFilters(filters);

  if (!activeCategory) {
    return (
      <section className="px-4 py-10 sm:px-6 sm:py-12">
        <div className="mx-auto max-w-wide">
          <SectionHeader
            eyebrow="Catálogo"
            title="Elige una colección"
            description="Explora por categoría o diseña una pieza a tu medida con Fabricantes."
          />
          <CatalogCategoryHub />
        </div>
      </section>
    );
  }

  if (activeCategory === 'fabricantes') {
    return (
      <section className="px-4 py-12 sm:px-6 sm:py-16">
        <div className="mx-auto max-w-wide">
          <nav aria-label="Miga de pan" className="font-ui text-label uppercase tracking-[0.14em]">
            <ol className="flex flex-wrap items-center gap-2 text-stone">
              <li>
                <Link href="/catalogo" className="text-pearl transition-colors hover:text-ivory">
                  Catálogo
                </Link>
              </li>
              <li aria-hidden>/</li>
              <li className="text-ivory">Fabricantes</li>
            </ol>
          </nav>
          <FabricantesDesigner />
        </div>
      </section>
    );
  }

  return (
    <section className="px-4 py-12 sm:px-6 sm:py-16">
      <div className="mx-auto max-w-wide">
        <nav aria-label="Miga de pan" className="font-ui text-label uppercase tracking-[0.14em]">
          <ol className="flex flex-wrap items-center gap-2 text-stone">
            <li>
              <Link href="/catalogo" className="text-pearl transition-colors hover:text-ivory">
                Catálogo
              </Link>
            </li>
            <li aria-hidden>/</li>
            <li className="text-ivory">{categoryMeta?.label}</li>
          </ol>
        </nav>

        <header className="mt-6 flex flex-col gap-4 sm:mt-8 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-xl">
            <h1 className="font-display text-display-lg font-black text-ivory">
              {categoryMeta?.label}
            </h1>
            {categoryMeta?.description ? (
              <p className="mt-2 font-body text-body-md font-light text-pearl">
                {categoryMeta.description}
              </p>
            ) : null}
          </div>
          <button
            type="button"
            className="btn-secondary w-full sm:hidden"
            aria-expanded={filtersOpen}
            onClick={() => setFiltersOpen((o) => !o)}
          >
            Filtros{activeFilterCount ? ` (${activeFilterCount})` : ''}
          </button>
        </header>

        {isLoading ? (
          <p className="mt-10 font-body font-light text-pearl">Cargando colección…</p>
        ) : categoryProducts.length === 0 ? (
          <div className="mt-10 max-w-lg border border-[var(--brissel-border-subtle)] bg-graphite-800/50 p-6">
            <p className="font-display text-xl font-black text-ivory">Próximamente</p>
            <p className="mt-3 font-body text-body-md font-light text-pearl">
              Aún no hay piezas publicadas aquí. Diseña la tuya en Fabricantes.
            </p>
            <Link href="/catalogo?categoria=fabricantes" className="btn-primary mt-6 inline-flex">
              Ir a Fabricantes
            </Link>
          </div>
        ) : (
          <div className="mt-8 lg:grid lg:grid-cols-[15.5rem_minmax(0,1fr)] lg:gap-8">
            <div className={cn(filtersOpen ? 'mb-6 block' : 'hidden lg:block')}>
              <CatalogFilters
                filters={filters}
                onChange={setFilters}
                onReset={() => setFilters(EMPTY_FILTERS)}
                options={filterOptions}
                resultCount={filtered.length}
              />
            </div>

            <div>
              {filtered.length === 0 ? (
                <div className="border border-[var(--brissel-border-subtle)] bg-graphite-800/40 p-6">
                  <p className="font-display text-lg font-black text-ivory">Sin resultados</p>
                  <p className="mt-2 font-body text-body-sm font-light text-pearl">
                    Prueba otros filtros o limpia la selección.
                  </p>
                  <button type="button" className="btn-secondary mt-4" onClick={() => setFilters(EMPTY_FILTERS)}>
                    Limpiar filtros
                  </button>
                </div>
              ) : (
                <ProductGridReveal className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 xl:grid-cols-4">
                  {filtered.map((p) => (
                    <ProductCard key={p.id} product={p} />
                  ))}
                </ProductGridReveal>
              )}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

export default function CatalogoPage() {
  return (
    <Suspense fallback={<p className="p-12 font-body font-light text-pearl">Cargando…</p>}>
      <CatalogoContent />
    </Suspense>
  );
}
