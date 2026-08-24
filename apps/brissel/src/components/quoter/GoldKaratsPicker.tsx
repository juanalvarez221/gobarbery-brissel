'use client';

import { GOLD_KARATS, type GoldKaratValue } from '@/lib/quoter-flow';
import { cn } from '@repo/utils';

type Props = {
  value: GoldKaratValue;
  onChange: (value: GoldKaratValue) => void;
};

export function GoldKaratsPicker({ value, onChange }: Props) {
  return (
    <fieldset>
      <legend className="ui-label mb-3 block">Ley del oro</legend>
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-5">
        {GOLD_KARATS.map((karat) => {
          const selected = value === karat.value;
          return (
            <button
              key={karat.value}
              type="button"
              onClick={() => onChange(karat.value)}
              aria-pressed={selected}
              className={cn(
                'min-h-[4.5rem] border px-3 py-3 text-left transition-[border-color,background-color] duration-ui ease-editorial',
                selected
                  ? 'border-champagne bg-champagne/[0.08]'
                  : 'border-[var(--brissel-border-subtle)] bg-graphite-900/50 hover:border-platinum/50',
              )}
            >
              <span
                className={cn(
                  'font-display text-xl font-black',
                  selected ? 'text-champagne' : 'text-ivory',
                )}
              >
                {karat.label}
              </span>
              <span className="mt-1 block font-ui text-[0.6rem] uppercase tracking-[0.12em] text-pearl">
                {karat.purity}
              </span>
              <span className="mt-1 block font-body text-[0.7rem] font-light text-stone">
                {karat.hint}
              </span>
            </button>
          );
        })}
      </div>
    </fieldset>
  );
}
