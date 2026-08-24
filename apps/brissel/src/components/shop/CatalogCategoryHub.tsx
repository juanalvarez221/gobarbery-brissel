'use client';

import Image from 'next/image';
import Link from 'next/link';
import { IconChevronRight } from '@/components/shared/BrisselIcons';
import { CATALOG_CATEGORIES } from '@/lib/catalog-categories';
import { cn } from '@repo/utils';

const tileClass = cn(
  'group flex flex-col overflow-hidden border border-[var(--brissel-border-subtle)] bg-graphite-800',
  'outline outline-1 outline-transparent outline-offset-[-1px]',
  'transition-[border-color,outline-color,background-color] duration-ui ease-editorial',
  'hover:border-platinum/50 hover:outline-platinum/20 hover:bg-graphite-800/90',
  'focus-visible:border-platinum focus-visible:outline-platinum focus-visible:outline-offset-2',
);

export function CatalogCategoryHub() {
  const productCategories = CATALOG_CATEGORIES.filter((c) => c.id !== 'fabricantes');
  const fabricantes = CATALOG_CATEGORIES.find((c) => c.id === 'fabricantes');

  return (
    <div className="mt-8 sm:mt-10">
      <ul className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 sm:gap-3 lg:grid-cols-3 xl:grid-cols-6">
        {productCategories.map((category) => (
          <li key={category.id}>
            <Link
              href={`/catalogo?categoria=${category.id}`}
              className={cn(tileClass, 'h-full')}
              aria-label={`Ver ${category.label}`}
            >
              <div className="relative aspect-[5/4] w-full overflow-hidden border-b border-[var(--brissel-border-subtle)] transition-[border-color] duration-ui group-hover:border-platinum/35">
                <Image
                  src={category.image}
                  alt=""
                  fill
                  sizes="(max-width: 640px) 50vw, (max-width: 1280px) 33vw, 16vw"
                  className="object-cover opacity-90 transition-opacity duration-ui ease-editorial group-hover:opacity-100 motion-reduce:transition-none"
                />
                <div
                  aria-hidden
                  className="absolute inset-0 bg-gradient-to-t from-graphite-950/50 via-transparent to-transparent opacity-80"
                />
              </div>

              <div className="flex flex-1 flex-col px-3 py-3 sm:px-3.5 sm:py-3.5">
                <div
                  aria-hidden
                  className="mb-2 h-px w-6 bg-platinum/35 transition-[width,background-color] duration-ui ease-editorial group-hover:w-10 group-hover:bg-platinum/75 motion-reduce:transition-none"
                />
                <h2 className="font-display text-base font-black leading-tight text-ivory transition-colors duration-feedback group-hover:text-champagne sm:text-lg">
                  {category.label}
                </h2>
                <p className="mt-1 line-clamp-2 font-body text-[0.65rem] font-light leading-snug text-pearl/80 sm:text-[0.7rem]">
                  {category.description}
                </p>
                <span className="mt-auto inline-flex min-h-10 items-center gap-1 pt-3 font-ui text-[0.625rem] uppercase tracking-[0.16em] text-silver/65 transition-colors duration-feedback group-hover:text-ivory group-focus-visible:text-ivory">
                  Explorar
                  <IconChevronRight className="h-3 w-3 text-platinum/70 transition-colors duration-feedback group-hover:text-platinum" />
                </span>
              </div>
            </Link>
          </li>
        ))}
      </ul>

      {fabricantes ? (
        <Link
          href={`/catalogo?categoria=${fabricantes.id}`}
          className={cn(
            tileClass,
            'mt-3 grid min-h-0 grid-cols-1 sm:mt-4 sm:grid-cols-[minmax(0,11rem)_minmax(0,1fr)] lg:grid-cols-[minmax(0,14rem)_minmax(0,1fr)]',
          )}
          aria-label={`Ir a ${fabricantes.label}`}
        >
          <div className="relative aspect-[16/10] overflow-hidden border-b border-[var(--brissel-border-subtle)] sm:aspect-auto sm:min-h-[7.5rem] sm:border-b-0 sm:border-r sm:border-[var(--brissel-border-subtle)]">
            <Image
              src={fabricantes.image}
              alt=""
              fill
              sizes="(max-width: 640px) 100vw, 14rem"
              className="object-cover opacity-90 transition-opacity duration-ui ease-editorial group-hover:opacity-100 motion-reduce:transition-none"
            />
          </div>
          <div className="flex flex-col justify-center px-4 py-4 sm:px-6 sm:py-5">
            <p className="font-ui text-[0.625rem] uppercase tracking-luxury text-silver transition-colors duration-feedback group-hover:text-pearl">
              A medida
            </p>
            <div
              aria-hidden
              className="mt-2 h-px w-8 bg-platinum/40 transition-[width,background-color] duration-ui ease-editorial group-hover:w-12 group-hover:bg-platinum/80 motion-reduce:transition-none"
            />
            <h2 className="font-display mt-2 text-xl font-black text-ivory transition-colors duration-feedback group-hover:text-champagne sm:text-2xl">
              {fabricantes.label}
            </h2>
            <p className="mt-1.5 max-w-md font-body text-body-sm font-light text-pearl/85">
              {fabricantes.description}
            </p>
            <span className="mt-3 inline-flex min-h-10 items-center gap-1.5 font-ui text-[0.625rem] uppercase tracking-[0.16em] text-champagne transition-colors duration-feedback group-hover:text-ivory">
              Diseñar mi joya
              <IconChevronRight className="h-3 w-3 text-platinum" />
            </span>
          </div>
        </Link>
      ) : null}
    </div>
  );
}
