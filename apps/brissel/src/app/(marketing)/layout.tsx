import { SiteFooter, SiteHeader } from '@/components/shared/SiteChrome';

export default function MarketingLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-slate-deep">
      <SiteHeader />
      <main>{children}</main>
      <SiteFooter />
    </div>
  );
}
