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
  showDescriptions?: boolean;
};

export function ServicesShowcase({
  showTitle = true,
  showFooterCta = true,
  showDescriptions = false,
}: Props) {
  const { data: services } = trpc.services.list.useQuery(undefined, { retry: false });
  const items = services?.length ? services : FALLBACK_SERVICES;
  const categories = useMemo(() => groupByCategory(items), [items]);
  const totalCount = items.length;

  return (
    <section
      data-marketing-section="servicios"
      className={cn(
        'relative overflow-hidden',
        showTitle
          ? 'border-y border-border bg-surface px-4 py-10 sm:px-6 sm:py-12 lg:py-14'
          : 'bg-surface',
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

        <Stagger>
          <StaggerItem>
            <div className="overflow-hidden border border-border bg-black shadow-[inset_0_1px_0_rgba(255,255,255,0.04)]">
              <div className="flex items-center justify-between gap-4 border-b border-border bg-black px-4 py-3 sm:px-5">
                <p className="ui-label text-platinum">Menú de servicios</p>
                <p className="font-mono text-xs tabular-nums text-muted">{totalCount} ítems</p>
              </div>

              {categories.map(({ category, services: categoryServices }, index) => (
                <div key={category}>
                  {index > 0 && <div className="h-px bg-border" aria-hidden />}

                  <div className="flex items-center justify-between gap-3 border-b border-border/80 bg-black px-4 py-2.5 sm:px-5">
                    <h3 className="ui-label text-foreground">{category}</h3>
                    <span className="font-mono text-[10px] tabular-nums text-muted">
                      {categoryServices.length}
                    </span>
                  </div>

                  <ul className="divide-y divide-border/70">
                    {categoryServices.map((service) => (
                      <ServiceRow
                        key={service.id}
                        service={service}
                        showDescription={showDescriptions}
                      />
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </StaggerItem>
        </Stagger>

        {showFooterCta && (
          <div className="mt-8 flex flex-col items-center justify-center gap-2.5 sm:mt-10 sm:flex-row sm:gap-3">
            <GoldButton href="/agendar" className="w-full px-6 py-2.5 sm:w-auto">
              Agendar cita
            </GoldButton>
            <GoldButton href="/#profesionales" variant="outline" className="w-full px-6 py-2.5 sm:w-auto">
              Conoce al equipo
            </GoldButton>
          </div>
        )}
      </div>
    </section>
  );
}

function ServiceRow({
  service,
  showDescription,
}: {
  service: ServiceItem;
  showDescription: boolean;
}) {
  return (
    <li>
      <Link
        href="/agendar"
        className="group grid grid-cols-[auto_1fr_auto] items-center gap-3 bg-black px-4 py-3 transition-colors hover:bg-white/[0.03] sm:gap-4 sm:px-5 sm:py-3.5"
      >
        <ServiceIcon name={service.name} category={service.category} size="lg" />

        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
            <span className="font-heading text-sm leading-snug text-foreground transition-colors group-hover:text-platinum-light sm:text-base">
              {formatServiceName(service.name)}
            </span>
            {service.isPopular && (
              <span className="ui-label border border-white/15 px-1.5 py-px text-[9px] text-platinum">
                Top
              </span>
            )}
          </div>
          {showDescription && service.description && (
            <p className="mt-0.5 line-clamp-1 text-xs text-muted">{service.description}</p>
          )}
        </div>

        <div className="shrink-0 text-right">
          <p className="font-mono text-sm tabular-nums text-foreground sm:text-base">
            {formatCurrency(service.price, 'es-CO', 'COP')}
          </p>
          <p className="ui-label mt-0.5 text-[9px] tabular-nums text-muted">
            {service.durationMinutes} min
          </p>
        </div>
      </Link>
    </li>
  );
}
