'use client';

type Props = {
  value: number;
  onChange: (value: number) => void;
  showSlider?: boolean;
};

export function WeightInput({ value, onChange, showSlider = false }: Props) {
  const display = value > 0 ? value : '';

  return (
    <div>
      <div className="mb-2 flex items-end justify-between gap-4">
        <label className="ui-label">Peso (gramos)</label>
        {value > 0 && (
          <span className="price-display text-lg text-champagne">{value.toFixed(2)} g</span>
        )}
      </div>

      {showSlider && (
        <input
          type="range"
          min={0.1}
          max={100}
          step={0.1}
          value={value || 0.1}
          onChange={(e) => onChange(parseFloat(e.target.value))}
          className="mb-4 h-1 w-full cursor-pointer appearance-none bg-slate-light accent-champagne"
        />
      )}

      <input
        type="number"
        min={0.01}
        step={0.01}
        value={display}
        onChange={(e) => onChange(parseFloat(e.target.value) || 0)}
        className="ui-input price-display text-lg"
        placeholder="0.00"
      />
      <p className="mt-2 font-body text-xs text-muted">
        Puedes pesar tu pieza en joyería o farmacia con balanza de precisión.
      </p>
    </div>
  );
}
