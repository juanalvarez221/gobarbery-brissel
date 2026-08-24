import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/** Formatea centavos a moneda (COP por defecto en Brissel, USD opcional) */
export function formatCurrency(
  amountInCents: number,
  locale = 'es-CO',
  currency = 'COP',
): string {
  return new Intl.NumberFormat(locale, {
    style: 'currency',
    currency,
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amountInCents / 100);
}

/** Valida formato E.164 básico para WhatsApp */
export function isE164Phone(phone: string): boolean {
  return /^\+[1-9]\d{6,14}$/.test(phone);
}

/**
 * Normaliza un teléfono a E.164.
 * Colombia por defecto: `3001234567` → `+573001234567`.
 */
export function normalizeToE164(input: string, defaultCountryCode = '57'): string | null {
  const trimmed = input.trim();
  if (!trimmed) return null;

  const digits = trimmed.replace(/\D/g, '');
  if (!digits) return null;

  let candidate: string;
  if (trimmed.startsWith('+')) {
    candidate = `+${digits}`;
  } else if (
    digits.startsWith(defaultCountryCode) &&
    digits.length >= defaultCountryCode.length + 7
  ) {
    candidate = `+${digits}`;
  } else if (defaultCountryCode === '57' && /^3\d{9}$/.test(digits)) {
    candidate = `+57${digits}`;
  } else {
    candidate = `+${digits}`;
  }

  return isE164Phone(candidate) ? candidate : null;
}

/** Convierte Troy Oz a gramos */
export const TROY_OZ_TO_GRAMS = 31.1035;

export function troyOzToGrams(pricePerTroyOz: number): number {
  return pricePerTroyOz / TROY_OZ_TO_GRAMS;
}

/** Slugify simple para URLs */
export function slugify(text: string): string {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}
