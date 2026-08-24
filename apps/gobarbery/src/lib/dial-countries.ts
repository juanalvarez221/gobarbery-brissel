/** Indicativos telefónicos frecuentes para el flujo de reserva */

export type DialCountry = {
  iso: string;
  name: string;
  dial: string;
  /** Dígitos locales esperados (aprox.) */
  nationalLength: { min: number; max: number };
};

export const DIAL_COUNTRIES: DialCountry[] = [
  { iso: 'CO', name: 'Colombia', dial: '57', nationalLength: { min: 10, max: 10 } },
  { iso: 'US', name: 'Estados Unidos', dial: '1', nationalLength: { min: 10, max: 10 } },
  { iso: 'MX', name: 'México', dial: '52', nationalLength: { min: 10, max: 10 } },
  { iso: 'AR', name: 'Argentina', dial: '54', nationalLength: { min: 10, max: 11 } },
  { iso: 'CL', name: 'Chile', dial: '56', nationalLength: { min: 9, max: 9 } },
  { iso: 'PE', name: 'Perú', dial: '51', nationalLength: { min: 9, max: 9 } },
  { iso: 'EC', name: 'Ecuador', dial: '593', nationalLength: { min: 9, max: 9 } },
  { iso: 'VE', name: 'Venezuela', dial: '58', nationalLength: { min: 10, max: 10 } },
  { iso: 'PA', name: 'Panamá', dial: '507', nationalLength: { min: 8, max: 8 } },
  { iso: 'CR', name: 'Costa Rica', dial: '506', nationalLength: { min: 8, max: 8 } },
  { iso: 'ES', name: 'España', dial: '34', nationalLength: { min: 9, max: 9 } },
  { iso: 'BR', name: 'Brasil', dial: '55', nationalLength: { min: 10, max: 11 } },
];

export function findCountryByIso(iso: string): DialCountry | undefined {
  return DIAL_COUNTRIES.find((c) => c.iso === iso);
}

export function findCountryByDial(dial: string): DialCountry | undefined {
  return DIAL_COUNTRIES.find((c) => c.dial === dial);
}

/** Separa E.164 en indicativo + nacional usando la lista conocida */
export function splitE164Phone(phone?: string): { iso: string; dial: string; national: string } {
  if (!phone) return { iso: 'CO', dial: '57', national: '' };
  const digits = phone.replace(/\D/g, '');

  const sorted = [...DIAL_COUNTRIES].sort((a, b) => b.dial.length - a.dial.length);
  for (const country of sorted) {
    if (digits.startsWith(country.dial)) {
      return {
        iso: country.iso,
        dial: country.dial,
        national: digits.slice(country.dial.length),
      };
    }
  }

  return { iso: 'CO', dial: '57', national: digits.replace(/^57/, '') };
}

export function buildE164(dial: string, national: string): string | null {
  const local = national.replace(/\D/g, '');
  if (!local) return null;
  const candidate = `+${dial}${local}`;
  return /^\+[1-9]\d{6,14}$/.test(candidate) ? candidate : null;
}
