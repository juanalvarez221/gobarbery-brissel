import { SiteFooter, SiteHeader } from '@/components/shared/SiteChrome';

export default function QuoterLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-slate-deep">
      <SiteHeader />
      <main className="px-4 py-8 sm:px-6">{children}</main>
      <SiteFooter />
    </div>
  );
}
