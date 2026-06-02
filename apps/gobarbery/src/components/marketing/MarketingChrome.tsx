'use client';

import { LayoutGroup } from 'framer-motion';
import { createContext, useContext } from 'react';
import { Footer } from '@/components/shared/Footer';
import { Navbar } from '@/components/shared/Navbar';
import { useMarketingScroll } from '@/hooks/useMarketingScroll';

type MarketingScrollContextValue = ReturnType<typeof useMarketingScroll>;

const MarketingScrollContext = createContext<MarketingScrollContextValue | null>(null);

export function useMarketingScrollContext() {
  const ctx = useContext(MarketingScrollContext);
  if (!ctx) {
    throw new Error('useMarketingScrollContext debe usarse dentro de MarketingChrome');
  }
  return ctx;
}

export function useOptionalMarketingScroll() {
  return useContext(MarketingScrollContext);
}

export function MarketingChrome({ children }: { children: React.ReactNode }) {
  const scroll = useMarketingScroll();

  return (
    <MarketingScrollContext.Provider value={scroll}>
      <LayoutGroup id="gobarbery-marketing">
        <Navbar />
        <main className="overflow-x-hidden">{children}</main>
        <Footer />
      </LayoutGroup>
    </MarketingScrollContext.Provider>
  );
}
