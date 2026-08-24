'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useMemo, useState } from 'react';
import { IconChevronRight } from '@/components/shared/BrisselIcons';
import {
  FABRICANTES_ACABADOS,
  FABRICANTES_BALINES,
  FABRICANTES_CIERRES,
  FABRICANTES_DEFAULTS,
  FABRICANTES_ESTILOS,
  FABRICANTES_GRABADO,
  FABRICANTES_GROSORES,
  FABRICANTES_HERRAJES,
  FABRICANTES_KILATES,
  FABRICANTES_LARGOS,
  FABRICANTES_METAL_COLOR,
  FABRICANTES_PIEZAS,
  FABRICANTES_TEJIDOS,
  labelFrom,
  type FabricantesSelection,
} from '@/lib/fabricantes-config';
import { hasWhatsApp, whatsappHref } from '@/lib/site-contact';
import { cn } from '@repo/utils';

type SidebarSection =
  | 'pieza'
  | 'metal'
  | 'tejido'
  | 'acabado'
  | 'medida'
  | 'detalles';

const SECTIONS: { id: SidebarSection; label: string }[] = [
  { id: 'pieza', label: 'Pieza y estilo' },
  { id: 'metal', label: 'Metal' },
  { id: 'tejido', label: 'Tejido' },
  { id: 'acabado', label: 'Acabado' },
  { id: 'medida', label: 'Medida y cierre' },
  { id: 'detalles', label: 'Detalles' },
];

function ChipGroup({
  label,
  options,
  value,
  onChange,
}: {
  label: string;
  options: readonly { id: string; label: string }[];
  value: string;
  onChange: (id: string) => void;
}) {
  return (
    <fieldset>
      <legend className="ui-label mb-3 text-silver">{label}</legend>
      <div className="flex flex-wrap gap-2">
        {options.map((opt) => {
          const active = value === opt.id;
          return (
            <button
              key={opt.id}
              type="button"
              aria-pressed={active}
              onClick={() => onChange(opt.id)}
              className={cn(
                'border px-3 py-2 font-ui text-[0.625rem] font-medium uppercase tracking-[0.14em] transition-colors duration-feedback',
                active
                  ? 'border-platinum bg-graphite-800 text-ivory'
                  : 'border-[var(--brissel-border-subtle)] text-pearl hover:border-[var(--brissel-border-strong)] hover:text-ivory',
              )}
            >
              {opt.label}
            </button>
          );
        })}
      </div>
    </fieldset>
  );
}

export function FabricantesDesigner() {
  const [form, setForm] = useState<FabricantesSelection>(FABRICANTES_DEFAULTS);
  const [section, setSection] = useState<SidebarSection>('tejido');
  const [filtersOpen, setFiltersOpen] = useState(false);

  const patch = (partial: Partial<FabricantesSelection>) => {
    setForm((prev) => ({ ...prev, ...partial }));
  };

  const selectedTejido = FABRICANTES_TEJIDOS.find((t) => t.id === form.tejido);

  const summaryLines = useMemo(
    () => [
      `Pieza: ${labelFrom(FABRICANTES_PIEZAS, form.pieza)}`,
      `Estilo: ${labelFrom(FABRICANTES_ESTILOS, form.estilo)}`,
      `Metal: ${labelFrom(FABRICANTES_METAL_COLOR, form.metalColor)} · ${labelFrom(FABRICANTES_KILATES, form.kilates)}`,
      `Tejido: ${labelFrom(FABRICANTES_TEJIDOS, form.tejido)}`,
      `Acabado: ${labelFrom(FABRICANTES_ACABADOS, form.acabado)}`,
      `Grosor: ${labelFrom(FABRICANTES_GROSORES, form.grosor)} · Largo: ${labelFrom(FABRICANTES_LARGOS, form.largo)}`,
      `Cierre: ${labelFrom(FABRICANTES_CIERRES, form.cierre)}`,
      `Herraje: ${labelFrom(FABRICANTES_HERRAJES, form.herraje)}`,
      `Balines: ${labelFrom(FABRICANTES_BALINES, form.balines)}`,
      `Grabado: ${labelFrom(FABRICANTES_GRABADO, form.grabado)}`,
      form.notas.trim() ? `Notas: ${form.notas.trim()}` : null,
    ].filter(Boolean) as string[],
    [form],
  );

  const contactHref = useMemo(() => {
    const body = ['Hola Brissel, quiero fabricar una joya a medida:', ...summaryLines.map((l) => `• ${l}`)].join(
      '\n',
    );
    const wa = whatsappHref(body);
    if (hasWhatsApp() && wa) return wa;
    return `/contacto?mensaje=${encodeURIComponent(body)}`;
  }, [summaryLines]);

  return (
    <div className="mt-10 border border-[var(--brissel-border-subtle)] bg-graphite-900">
      <div className="border-b border-[var(--brissel-border-subtle)] px-4 py-5 sm:px-6 lg:px-8">
        <h3 className="font-display text-2xl font-black text-ivory sm:text-3xl">Diseña tu joya</h3>
        <p className="mt-2 max-w-2xl font-body text-body-md font-light text-pearl">
          Configura pieza, metal, tejido y detalles. Elige el tejido viendo la referencia visual.
        </p>
      </div>

      <div className="lg:grid lg:grid-cols-[16.5rem_minmax(0,1fr)]">
        {/* Mobile filters toggle */}
        <div className="border-b border-[var(--brissel-border-subtle)] p-4 lg:hidden">
          <button
            type="button"
            className="btn-secondary w-full"
            aria-expanded={filtersOpen}
            onClick={() => setFiltersOpen((o) => !o)}
          >
            {filtersOpen ? 'Ocultar filtros' : 'Mostrar filtros'}
          </button>
        </div>

        {/* Sidebar */}
        <aside
          className={cn(
            'border-b border-[var(--brissel-border-subtle)] bg-graphite-800/70 lg:border-b-0 lg:border-r',
            filtersOpen ? 'block' : 'hidden lg:block',
          )}
        >
          <nav aria-label="Pasos del diseño" className="sticky top-20 p-4 sm:p-5">
            <p className="ui-label mb-4 text-silver">Filtros</p>
            <ul className="space-y-1">
              {SECTIONS.map((item) => {
                const active = section === item.id;
                return (
                  <li key={item.id}>
                    <button
                      type="button"
                      onClick={() => {
                        setSection(item.id);
                        setFiltersOpen(false);
                      }}
                      className={cn(
                        'flex w-full items-center justify-between border px-3 py-3 text-left font-ui text-label uppercase tracking-[0.14em] transition-colors duration-feedback',
                        active
                          ? 'border-platinum bg-graphite-900 text-ivory'
                          : 'border-transparent text-pearl hover:border-[var(--brissel-border-subtle)] hover:text-ivory',
                      )}
                    >
                      <span>{item.label}</span>
                      <IconChevronRight className="text-stone" />
                    </button>
                  </li>
                );
              })}
            </ul>

            <div className="mt-8 hidden border border-[var(--brissel-border-subtle)] bg-graphite-900/80 p-4 lg:block">
              <p className="ui-label text-silver">Resumen vivo</p>
              <ul className="mt-3 space-y-1.5 font-body text-[0.75rem] font-light leading-relaxed text-pearl">
                {summaryLines.slice(0, 6).map((line) => (
                  <li key={line}>{line}</li>
                ))}
              </ul>
            </div>
          </nav>
        </aside>

        {/* Main */}
        <div className="min-w-0 p-4 sm:p-6 lg:p-8">
          {section === 'pieza' ? (
            <div className="space-y-8">
              <ChipGroup
                label="Tipo de pieza"
                options={FABRICANTES_PIEZAS}
                value={form.pieza}
                onChange={(pieza) => patch({ pieza })}
              />
              <ChipGroup
                label="Estilo"
                options={FABRICANTES_ESTILOS}
                value={form.estilo}
                onChange={(estilo) => patch({ estilo })}
              />
            </div>
          ) : null}

          {section === 'metal' ? (
            <div className="space-y-8">
              <ChipGroup
                label="Color del metal"
                options={FABRICANTES_METAL_COLOR}
                value={form.metalColor}
                onChange={(metalColor) => patch({ metalColor })}
              />
              <ChipGroup
                label="Kilates"
                options={FABRICANTES_KILATES}
                value={form.kilates}
                onChange={(kilates) => patch({ kilates })}
              />
              <div className="relative aspect-[16/9] max-w-xl overflow-hidden border border-[var(--brissel-border-subtle)]">
                <Image
                  src="/fabricantes/tejidos/foto-joyeria-oro.jpg"
                  alt="Referencia de acabado en oro"
                  fill
                  sizes="(max-width: 768px) 100vw, 560px"
                  className="object-cover"
                />
              </div>
            </div>
          ) : null}

          {section === 'tejido' ? (
            <div>
              <div className="mb-6 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <p className="ui-label text-silver">Selecciona el tejido</p>
                  <p className="mt-2 font-body text-body-sm font-light text-pearl">
                    Toca la referencia que más se acerque a lo que quieres fabricar.
                  </p>
                </div>
                {selectedTejido ? (
                  <p className="font-display text-lg font-black text-ivory">{selectedTejido.label}</p>
                ) : null}
              </div>

              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
                {FABRICANTES_TEJIDOS.map((tejido) => {
                  const active = form.tejido === tejido.id;
                  return (
                    <button
                      key={tejido.id}
                      type="button"
                      aria-pressed={active}
                      onClick={() => patch({ tejido: tejido.id })}
                      className={cn(
                        'group overflow-hidden border text-left transition-colors duration-feedback',
                        active
                          ? 'border-platinum'
                          : 'border-[var(--brissel-border-subtle)] hover:border-[var(--brissel-border-strong)]',
                      )}
                    >
                      <div className="relative aspect-square bg-graphite-950">
                        {tejido.image ? (
                          <Image
                            src={tejido.image}
                            alt={`Tejido ${tejido.label}`}
                            fill
                            sizes="(max-width: 640px) 45vw, 180px"
                            className="object-cover"
                          />
                        ) : null}
                      </div>
                      <div className="p-3">
                        <p className="font-ui text-label uppercase tracking-[0.14em] text-ivory">
                          {tejido.label}
                        </p>
                        {tejido.description ? (
                          <p className="mt-1 font-body text-[0.7rem] font-light leading-snug text-pearl">
                            {tejido.description}
                          </p>
                        ) : null}
                      </div>
                    </button>
                  );
                })}
              </div>

              {selectedTejido?.image ? (
                <div className="mt-8 grid gap-4 lg:grid-cols-[1.2fr_0.8fr]">
                  <div className="relative aspect-[4/3] overflow-hidden border border-[var(--brissel-border-subtle)]">
                    <Image
                      src={selectedTejido.image}
                      alt={`Vista ampliada: ${selectedTejido.label}`}
                      fill
                      sizes="(max-width: 1024px) 100vw, 60vw"
                      className="object-cover"
                    />
                  </div>
                  <div className="border border-[var(--brissel-border-subtle)] bg-graphite-800/50 p-5">
                    <p className="ui-label text-silver">Tejido elegido</p>
                    <p className="mt-3 font-display text-2xl font-black text-ivory">
                      {selectedTejido.label}
                    </p>
                    <p className="mt-2 font-body text-body-sm font-light text-pearl">
                      {selectedTejido.description}
                    </p>
                    <div className="relative mt-5 aspect-video overflow-hidden border border-[var(--brissel-border-subtle)]">
                      <Image
                        src="/fabricantes/tejidos/foto-cadena-close.jpg"
                        alt="Detalle fotográfico de cadena en oro"
                        fill
                        sizes="320px"
                        className="object-cover"
                      />
                    </div>
                    <p className="mt-2 font-body text-[0.65rem] font-light text-stone">
                      Referencias visuales orientativas para el taller.
                    </p>
                  </div>
                </div>
              ) : null}
            </div>
          ) : null}

          {section === 'acabado' ? (
            <ChipGroup
              label="Acabado superficial"
              options={FABRICANTES_ACABADOS}
              value={form.acabado}
              onChange={(acabado) => patch({ acabado })}
            />
          ) : null}

          {section === 'medida' ? (
            <div className="space-y-8">
              <ChipGroup
                label="Grosor"
                options={FABRICANTES_GROSORES}
                value={form.grosor}
                onChange={(grosor) => patch({ grosor })}
              />
              <ChipGroup
                label="Largo / talla"
                options={FABRICANTES_LARGOS}
                value={form.largo}
                onChange={(largo) => patch({ largo })}
              />
              <ChipGroup
                label="Cierre"
                options={FABRICANTES_CIERRES}
                value={form.cierre}
                onChange={(cierre) => patch({ cierre })}
              />
            </div>
          ) : null}

          {section === 'detalles' ? (
            <div className="space-y-8">
              <ChipGroup
                label="Herraje"
                options={FABRICANTES_HERRAJES}
                value={form.herraje}
                onChange={(herraje) => patch({ herraje })}
              />
              <ChipGroup
                label="Balines"
                options={FABRICANTES_BALINES}
                value={form.balines}
                onChange={(balines) => patch({ balines })}
              />
              <ChipGroup
                label="Grabado"
                options={FABRICANTES_GRABADO}
                value={form.grabado}
                onChange={(grabado) => patch({ grabado })}
              />
              <div>
                <label htmlFor="fab-notas" className="ui-label mb-2 block">
                  Notas para el taller
                </label>
                <textarea
                  id="fab-notas"
                  rows={5}
                  className="ui-input min-h-[8rem] resize-y"
                  placeholder="Medida exacta, peso deseado, referencias, combinación de tejidos…"
                  value={form.notas}
                  onChange={(e) => patch({ notas: e.target.value })}
                />
              </div>
            </div>
          ) : null}

          <div className="mt-10 border border-[var(--brissel-border-subtle)] bg-graphite-800/60 p-5 sm:p-6">
            <p className="ui-label text-silver">Tu diseño</p>
            <ul className="mt-4 columns-1 gap-x-8 space-y-1.5 font-body text-body-sm font-light text-pearl sm:columns-2">
              {summaryLines.map((line) => (
                <li key={line} className="break-inside-avoid">
                  {line}
                </li>
              ))}
            </ul>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <Link
                href={contactHref}
                target={hasWhatsApp() ? '_blank' : undefined}
                rel={hasWhatsApp() ? 'noopener noreferrer' : undefined}
                className="btn-primary w-full text-center sm:w-auto"
              >
                {hasWhatsApp() ? 'Enviar por WhatsApp' : 'Continuar en Visítanos'}
              </Link>
              <button
                type="button"
                className="btn-secondary w-full sm:w-auto"
                onClick={() => {
                  setForm(FABRICANTES_DEFAULTS);
                  setSection('tejido');
                }}
              >
                Reiniciar
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
