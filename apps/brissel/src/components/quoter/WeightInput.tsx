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
      <div className="mb-3 flex items-end justify-between gap-4">
        <label className="ui-label" htmlFor="quoter-weight">
          Peso en gramos
        </label>
        {value > 0 ? (
          <span className="price-display text-xl text-champagne">{value.toFixed(2)} g</span>
        ) : null}
      </div>

      {showSlider ? (
        <input
          type="range"
          min={0.1}
          max={100}
          step={0.1}
          value={value || 0.1}
          onChange={(e) => onChange(parseFloat(e.target.value))}
          aria-label="Ajustar peso en gramos"
          className="quoter-range mb-5 w-full"
        />
      ) : null}

      <input
        id="quoter-weight"
        type="number"
        min={0.01}
        step={0.01}
        inputMode="decimal"
        value={display}
        onChange={(e) => onChange(parseFloat(e.target.value) || 0)}
        className="ui-input price-display text-xl"
        placeholder="0.00"
      />
      <p className="mt-2 font-body text-xs font-light text-stone">
        Puedes pesar tu pieza en joyería o farmacia con balanza de precisión.
      </p>
    </div>
  );
}
