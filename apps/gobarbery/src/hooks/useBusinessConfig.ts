'use client';

import { BRAND_COPY } from '@/lib/brand-copy';

export function useBusinessConfig() {
  return {
    name: process.env.NEXT_PUBLIC_BUSINESS_NAME ?? 'GoBarbery',
    tagline: process.env.NEXT_PUBLIC_BUSINESS_TAGLINE ?? BRAND_COPY.taglineShort,
    description: BRAND_COPY.mission,
    copy: BRAND_COPY,
  };
}
