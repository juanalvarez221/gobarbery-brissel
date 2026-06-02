const TICKER_ITEMS = [
  'Precisión',
  'Estilo',
  'Confianza',
  'Corte clásico',
  'Barba definida',
  'Grooming premium',
  'Técnica profesional',
  'Atención personalizada',
  'Detalle impecable',
  'Imagen elevada',
  'Ritual de barbería',
  'Excelencia',
] as const;

export function BrandTicker() {
  const loop = [...TICKER_ITEMS, ...TICKER_ITEMS];

  return (
    <div className="brand-ticker" aria-hidden>
      <div className="brand-ticker-track">
        {loop.map((item, index) => (
          <span key={`${item}-${index}`} className="brand-ticker-item">
            {item}
            <span className="brand-ticker-dot" />
          </span>
        ))}
      </div>
    </div>
  );
}
