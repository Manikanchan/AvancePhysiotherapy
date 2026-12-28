import type { Metadata } from "next";
import { Suspense } from "react";
import { BookingWizard } from "@/components/booking/BookingWizard";

export const metadata: Metadata = { title: "Book appointment" };

function BookingFallback() {
  return (
    <div className="rounded-[2rem] border border-lilac/40 bg-surface p-8 text-sm text-muted">
      Loading booking…
    </div>
  );
}

export default function BookPage() {
  return (
    <div className="section-pad">
      <div className="container-narrow max-w-2xl">
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-rebecca">
          Book
        </p>
        <h1 className="mt-2 font-display text-4xl text-ink">
          Request your appointment
        </h1>
        <p className="mt-3 text-muted">
          Takes about a minute. We confirm slots to keep the schedule reliable.
        </p>
        <div className="mt-8">
          <Suspense fallback={<BookingFallback />}>
            <BookingWizard />
          </Suspense>
        </div>
      </div>
    </div>
  );
}
