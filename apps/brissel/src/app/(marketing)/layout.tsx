import { GsapProvider } from '@/components/motion/GsapProvider';
import { SiteFooter, SiteHeader } from '@/components/shared/SiteChrome';

export default function MarketingLayout({ children }: { children: React.ReactNode }) {
  return (
    <GsapProvider>
      <div className="min-h-screen bg-graphite-950">
        <SiteHeader />
        <main id="main">{children}</main>
        <SiteFooter />
      </div>
    </GsapProvider>
  );
}
