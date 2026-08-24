'use client';

import { cn } from '@repo/utils';
import {
  METAL_FILTERS,
  PRICE_FILTERS,
  type CatalogFilterState,
} from '@/lib/catalog-filters';

type Props = {
  filters: CatalogFilterState;
  onChange: (next: CatalogFilterState) => void;
  onReset: () => void;
  options: {
    tejidos: string[];
    estilos: string[];
    cierres: string[];
    acabados: string[];
  };
  resultCount: number;
  className?: string;
};

function FilterSelect({
  id,
  label,
  value,
  onChange,
  choices,
}: {
  id: string;
  label: string;
  value: string;
  onChange: (v: string) => void;
  choices: { id: string; label: string }[];
}) {
  return (
    <div>
      <label htmlFor={id} className="ui-label mb-2 block text-silver">
        {label}
      </label>
      <select
        id={id}
        className="ui-input py-2.5 text-sm"
        value={value}
        onChange={(e) => onChange(e.target.value)}
      >
        {choices.map((c) => (
          <option key={c.id} value={c.id}>
            {c.label}
          </option>
        ))}
      </select>
    </div>
  );
}

export function CatalogFilters({
  filters,
  onChange,
  onReset,
  options,
  resultCount,
  className,
}: Props) {
  const patch = (key: keyof CatalogFilterState, value: string) => {
    onChange({ ...filters, [key]: value });
  };

  const toChoices = (values: string[]) =>
    values.map((v) => ({ id: v, label: v === 'all' ? 'Todos' : v }));

  return (
    <aside
      className={cn(
        'border border-[var(--brissel-border-subtle)] bg-graphite-800/50 p-4 sm:p-5',
        className,
      )}
    >
      <div className="flex items-center justify-between gap-3">
        <p className="ui-label text-silver">Filtros</p>
        <button
          type="button"
          onClick={onReset}
          className="font-ui text-[0.625rem] font-medium uppercase tracking-[0.14em] text-pearl transition-colors hover:text-ivory"
        >
          Limpiar
        </button>
      </div>

      <div className="mt-5 space-y-5">
        <FilterSelect
          id="filtro-precio"
          label="Precio"
          value={filters.precio}
          onChange={(precio) => patch('precio', precio)}
          choices={[...PRICE_FILTERS]}
        />
        <FilterSelect
          id="filtro-metal"
          label="Kilates / metal"
          value={filters.metal}
          onChange={(metal) => patch('metal', metal)}
          choices={[...METAL_FILTERS]}
        />
        <FilterSelect
          id="filtro-tejido"
          label="Tejido"
          value={filters.tejido}
          onChange={(tejido) => patch('tejido', tejido)}
          choices={toChoices(options.tejidos)}
        />
        <FilterSelect
          id="filtro-estilo"
          label="Estilo"
          value={filters.estilo}
          onChange={(estilo) => patch('estilo', estilo)}
          choices={toChoices(options.estilos)}
        />
        <FilterSelect
          id="filtro-acabado"
          label="Acabado"
          value={filters.acabado}
          onChange={(acabado) => patch('acabado', acabado)}
          choices={toChoices(options.acabados)}
        />
        <FilterSelect
          id="filtro-cierre"
          label="Cierre"
          value={filters.cierre}
          onChange={(cierre) => patch('cierre', cierre)}
          choices={toChoices(options.cierres)}
        />
      </div>

      <p className="mt-6 font-body text-body-sm font-light text-pearl">
        {resultCount} {resultCount === 1 ? 'pieza' : 'piezas'}
      </p>
    </aside>
  );
}
