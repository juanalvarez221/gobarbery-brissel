'use client';

import { useMemo } from 'react';
import Link from 'next/link';
import { AmbientBackground } from '@/components/motion/AmbientBackground';
import { GraphiteLightningFx } from '@/components/motion/GraphiteLightningFx';
import { SectionHeader } from '@/components/motion/SectionHeader';
import { Stagger, StaggerItem } from '@/components/motion/Stagger';
import { GoldButton } from '@/components/shared/GoldButton';
import { ServiceIcon } from '@/components/shared/ServiceIcon';
import { BRAND_COPY } from '@/lib/brand-copy';
import { BUSINESS_SERVICES } from '@/lib/services-catalog';
import { formatCurrency, cn } from '@/lib/utils';
import { trpc } from '@/lib/trpc/client';

const CATEGORY_ORDER = ['Corte', 'Barba', 'Combo', 'Tratamiento', 'Depilación'] as const;

const FALLBACK_SERVICES = BUSINESS_SERVICES.map((service, index) => ({
  id: String(index + 1),
  name: service.name,
  description: service.description ?? null,
  durationMinutes: service.durationMinutes,
  price: pesosToCentsFallback(service.pricePesos),
  category: service.category,
  isPopular: service.isPopular ?? false,
}));

function pesosToCentsFallback(pesos: number) {
  return Math.round(pesos * 100);
}

type ServiceItem = {
  id: string;
  name: string;
  description?: string | null;
  durationMinutes: number;
  price: number;
  category?: string | null;
  isPopular?: boolean | null;
};

function formatServiceName(name: string) {
  if (!name) return name;
  return name.charAt(0).toUpperCase() + name.slice(1);
}

function groupByCategory(items: ServiceItem[]) {
  const groups = new Map<string, ServiceItem[]>();

  items.forEach((item) => {
    const category = item.category ?? 'Otros';
    const list = groups.get(category) ?? [];
    list.push(item);
    groups.set(category, list);
  });

  const ordered = CATEGORY_ORDER.filter((category) => groups.has(category)).map((category) => ({
    category,
    services: groups.get(category) ?? [],
  }));

  const rest = [...groups.entries()]
    .filter(([category]) => !CATEGORY_ORDER.includes(category as (typeof CATEGORY_ORDER)[number]))
    .map(([category, services]) => ({ category, services }));

  return [...ordered, ...rest];
}

type Props = {
  showTitle?: boolean;
  showFooterCta?: boolean;
};

export function ServicesShowcase({ showTitle = true, showFooterCta = true }: Props) {
  const { data: services } = trpc.services.list.useQuery(undefined, { retry: false });
  const items = services?.length ? services : FALLBACK_SERVICES;

  const categories = useMemo(() => groupByCategory(items), [items]);
  const totalCount = items.length;
  const popularCount = items.filter((s) => s.isPopular).length;

  return (
    <section
      className={cn(
        'relative overflow-hidden',
        showTitle
          ? 'border-y border-border bg-graphite px-4 py-10 sm:px-6 sm:py-12 lg:py-14'
          : 'bg-graphite',
      )}
      id="servicios"
    >
      <GraphiteLightningFx seed="a" />
      {showTitle && <AmbientBackground variant="section" />}

      <div className="relative z-10 mx-auto max-w-6xl">
        {showTitle && (
          <SectionHeader
            align="center"
            className="mb-6 sm:mb-8"
            eyebrow="Catálogo"
            title="Servicios"
            description={BRAND_COPY.servicesIntro}
          />
        )}

        <div className="mb-5 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 sm:justify-between">
          <p className="ui-label text-muted">
            {totalCount} servicios · atención personalizada
          </p>
          {popularCount > 0 && (
            <p className="ui-label text-platinum">{popularCount} más solicitados</p>
          )}
        </div>

        <Stagger className="grid gap-5 lg:grid-cols-2 lg:gap-6">
          {categories.map(({ category, services: categoryServices }) => (
            <StaggerItem key={category}>
              <CategoryPanel category={category} services={categoryServices} />
            </StaggerItem>
          ))}
        </Stagger>

        {showFooterCta && (
          <div className="mt-8 flex flex-col items-center justify-center gap-2.5 sm:mt-10 sm:flex-row sm:gap-3">
            <GoldButton href="/agendar" className="w-full px-6 py-2.5 sm:w-auto">
              Agendar cita
            </GoldButton>
            <GoldButton href="/servicios" variant="outline" className="w-full px-6 py-2.5 sm:w-auto">
              Ver catálogo completo
            </GoldButton>
          </div>
        )}
      </div>
    </section>
  );
}

function CategoryPanel({
  category,
  services,
}: {
  category: string;
  services: ServiceItem[];
}) {
  return (
    <div className="border border-border bg-black/25 shadow-[inset_0_1px_0_rgba(255,255,255,0.04)]">
      <div className="flex items-center justify-between gap-3 border-b border-border px-3 py-2.5 sm:px-4">
        <h3 className="ui-label text-platinum">{category}</h3>
        <span className="ui-label text-muted">{services.length}</span>
      </div>

      <ul className="divide-y divide-border/80">
        {services.map((service) => (
          <ServiceRow key={service.id} service={service} />
        ))}
      </ul>
    </div>
  );
}

function ServiceRow({ service }: { service: ServiceItem }) {
  return (
    <li>
      <Link
        href="/agendar"
        className="group flex items-center gap-2.5 px-3 py-2.5 transition-colors hover:bg-white/[0.03] sm:gap-3 sm:px-4 sm:py-3"
      >
        <ServiceIcon
          name={service.name}
          category={service.category}
          className="h-8 w-8 [&_svg]:h-3.5 [&_svg]:w-3.5"
        />

        <div className="min-w-0 flex-1">
          <div className="flex items-start justify-between gap-2">
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5">
                <span className="font-heading text-[11px] leading-tight text-foreground transition-colors group-hover:text-platinum-light sm:text-xs">
                  {formatServiceName(service.name)}
                </span>
                {service.isPopular && (
                  <span className="ui-label border border-white/10 px-1.5 py-px text-[9px] text-platinum">
                    Top
                  </span>
                )}
              </div>
              {service.description && (
                <p className="mt-0.5 line-clamp-1 text-[11px] leading-snug text-muted sm:text-xs">
                  {service.description}
                </p>
              )}
            </div>

            <div className="shrink-0 text-right">
              <p className="font-mono text-xs text-foreground sm:text-sm">
                {formatCurrency(service.price, 'es-CO', 'COP')}
              </p>
              <p className="ui-label mt-0.5 text-[9px] text-muted">{service.durationMinutes} min</p>
            </div>
          </div>
        </div>

        <span
          className="ui-label hidden shrink-0 text-platinum opacity-0 transition-all group-hover:translate-x-0.5 group-hover:opacity-100 sm:inline"
          aria-hidden
        >
          →
        </span>
      </Link>
    </li>
  );
}
