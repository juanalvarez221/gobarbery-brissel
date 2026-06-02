'use client';

import { trpc } from '@/lib/trpc/client';

export function MetalsTicker() {
  const { data: metals } = trpc.metals.ticker.useQuery(undefined, {
    refetchInterval: 15 * 60 * 1000,
  });

  return (
    <div className="border-b border-champagne/20 bg-slate-deep/95 overflow-hidden">
      <div className="mx-auto flex max-w-6xl items-center gap-8 overflow-x-auto whitespace-nowrap px-4 py-2.5 font-data text-[11px] sm:px-6">
        <span className="ui-label shrink-0 text-champagne">Mercado en vivo</span>
        {(metals ?? []).map((m) => (
          <span key={m.symbol} className="shrink-0 text-pearl-muted">
            {m.name}{' '}
            <span className="font-semibold text-champagne tabular-nums">
              ${m.priceUSDPerTroyOz.toLocaleString('en-US', { maximumFractionDigits: 0 })}/oz
            </span>
          </span>
        ))}
        {!metals?.length && (
          <span className="text-muted">Actualizando precios de metales…</span>
        )}
      </div>
    </div>
  );
}
