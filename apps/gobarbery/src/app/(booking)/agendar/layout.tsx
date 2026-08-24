import { BookingStepper } from '@/components/booking/BookingStepper';

export default function AgendarLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-[70vh]">
      {/*
        Progress lives in normal document flow (not sticky/fixed).
        Sticky/fixed under the navbar was painting over the step title.
      */}
      <div className="border-b border-border bg-background/95 backdrop-blur-xl supports-[backdrop-filter]:bg-background/85">
        <BookingStepper />
      </div>

      <div className="booking-flow-content px-4 pb-[calc(5.5rem+env(safe-area-inset-bottom))] pt-6 sm:px-6 sm:pb-10 sm:pt-8 md:pb-10">
        {children}
      </div>
    </div>
  );
}
