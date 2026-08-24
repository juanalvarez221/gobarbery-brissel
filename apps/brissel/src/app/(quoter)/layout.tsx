import { GsapProvider } from '@/components/motion/GsapProvider';
import { SiteFooter, SiteHeader } from '@/components/shared/SiteChrome';

export default function QuoterLayout({ children }: { children: React.ReactNode }) {
  return (
    <GsapProvider>
      <div className="min-h-screen bg-graphite-950">
        <SiteHeader />
        <main className="px-4 py-6 sm:px-6 sm:py-8">{children}</main>
        <SiteFooter />
      </div>
    </GsapProvider>
  );
}
