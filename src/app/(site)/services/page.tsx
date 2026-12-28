import type { Metadata } from "next";
import { ServicesDirectory } from "@/components/catalog/ServicesDirectory";

export const metadata: Metadata = { title: "Services" };

export default function ServicesPage() {
  return (
    <div className="section-pad">
      <div className="container-narrow">
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-rebecca">
          Services
        </p>
        <h1 className="mt-2 max-w-2xl font-display text-4xl text-ink sm:text-5xl">
          Treatment paths for every stage of recovery
        </h1>
        <p className="mt-4 max-w-2xl text-muted">
          Live from Supabase. Edit prices and durations in the services table.
        </p>
        <ServicesDirectory />
      </div>
    </div>
  );
}
