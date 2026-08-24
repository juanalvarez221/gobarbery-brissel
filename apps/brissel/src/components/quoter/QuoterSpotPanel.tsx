'use client';

import { formatCurrency } from '@repo/utils';
import { trpc } from '@/lib/trpc/client';

export function QuoterSpotPanel() {
  const { data, isLoading, isError } = trpc.quoter.marketRates.useQuery(undefined, {
    refetchInterval: 60_000,
    staleTime: 30_000,
  });

  return (
    <aside className="border border-[var(--brissel-border-subtle)] bg-graphite-900/60 p-4 sm:p-5">
      <p className="ui-label text-champagne/90">Mercado en vivo</p>
      <p className="mt-2 font-body text-xs font-light leading-relaxed text-pearl">
        Referencia internacional del oro (XAU) convertida a pesos colombianos.
      </p>

      <div className="mt-5 space-y-3">
        <div className="flex items-end justify-between gap-3 border-b border-[var(--brissel-border-subtle)] pb-3">
          <span className="font-body text-sm font-light text-pearl">Oro spot</span>
          {isLoading ? (
            <span className="font-body text-sm text-stone">…</span>
          ) : isError || !data ? (
            <span className="font-body text-sm text-stone">No disponible</span>
          ) : (
            <span className="price-display text-lg text-ivory">
              USD {data.goldUsdPerOz.toLocaleString('en-US', { maximumFractionDigits: 2 })}/oz
            </span>
          )}
        </div>

        <div className="flex items-end justify-between gap-3 border-b border-[var(--brissel-border-subtle)] pb-3">
          <span className="font-body text-sm font-light text-pearl">Por gramo (aprox.)</span>
          {data ? (
            <span className="price-display text-base text-champagne">
              {formatCurrency(data.goldCopPerGram, 'es-CO', 'COP')}
            </span>
          ) : (
            <span className="font-body text-sm text-stone">—</span>
          )}
        </div>

        {data ? (
          <p className="font-ui text-[0.6rem] uppercase tracking-[0.12em] text-stone">
            Fuente · {data.source} · TRM {formatCurrency(data.exchangeRateCOP, 'es-CO', 'COP').replace(',00', '')}
          </p>
        ) : null}
      </div>
    </aside>
  );
}
