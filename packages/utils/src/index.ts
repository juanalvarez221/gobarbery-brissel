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
