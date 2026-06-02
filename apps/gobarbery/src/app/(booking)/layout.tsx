import { Navbar } from '@/components/shared/Navbar';
import { BookingStepper } from '@/components/booking/BookingStepper';

export default function BookingLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="border-b border-border bg-surface/90 pt-20 backdrop-blur-xl">
        <BookingStepper />
      </div>
      <main className="min-h-[70vh] px-6 py-12">{children}</main>
    </div>
  );
}
