'use client';

import { CONDITION_OPTIONS, type QuoterCondition } from '@/lib/quoter-flow';
import { cn } from '@repo/utils';

type Props = {
  value: QuoterCondition;
  onChange: (value: QuoterCondition) => void;
};

export function ConditionPicker({ value, onChange }: Props) {
  return (
    <fieldset>
      <legend className="ui-label mb-3 block">Condición de la pieza</legend>
      <div className="grid gap-2 sm:grid-cols-2">
        {CONDITION_OPTIONS.map((option) => {
          const selected = value === option.value;
          return (
            <button
              key={option.value}
              type="button"
              onClick={() => onChange(option.value)}
              aria-pressed={selected}
              className={cn(
                'border px-4 py-3 text-left transition-[border-color,background-color] duration-ui ease-editorial',
                selected
                  ? 'border-champagne bg-champagne/[0.07]'
                  : 'border-[var(--brissel-border-subtle)] bg-graphite-900/40 hover:border-platinum/45',
              )}
            >
              <span className="font-body text-sm font-medium text-ivory">{option.label}</span>
              <span className="mt-1 block font-body text-xs font-light leading-relaxed text-pearl">
                {option.hint}
              </span>
            </button>
          );
        })}
      </div>
    </fieldset>
  );
}
