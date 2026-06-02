'use client';

const METALS = [
  { value: 'gold_24k', label: 'Oro 24k (999)' },
  { value: 'gold_22k', label: 'Oro 22k (916)' },
  { value: 'gold_18k', label: 'Oro 18k (750)' },
  { value: 'gold_14k', label: 'Oro 14k (585)' },
  { value: 'gold_10k', label: 'Oro 10k (417)' },
  { value: 'silver_925', label: 'Plata 925' },
  { value: 'platinum_950', label: 'Platino 950' },
];

type Props = {
  value: string;
  onChange: (value: string) => void;
};

export function MetalSelector({ value, onChange }: Props) {
  return (
    <div>
      <label className="ui-label mb-2 block">Pureza del metal</label>
      <div className="relative">
        <span
          className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 font-display text-champagne"
          aria-hidden
        >
          ◆
        </span>
        <select
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="ui-input appearance-none pl-10 pr-10"
        >
          {METALS.map((m) => (
            <option key={m.value} value={m.value} className="bg-slate-deep text-pearl">
              {m.label}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
}
