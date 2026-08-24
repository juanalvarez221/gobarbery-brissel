import { Navbar } from '@/components/shared/Navbar';

export default function BookingLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      {/* Offset for fixed navbar (h-16) — keep in sync with Navbar height */}
      <div className="pt-16">{children}</div>
    </div>
  );
}
