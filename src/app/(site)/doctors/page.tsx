import type { Metadata } from "next";
import { DoctorsDirectory } from "@/components/catalog/DoctorsDirectory";

export const metadata: Metadata = { title: "Doctors" };

export default function DoctorsPage() {
  return (
    <div className="section-pad">
      <div className="container-narrow">
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-rebecca">
          Doctors
        </p>
        <h1 className="mt-2 max-w-2xl font-display text-4xl text-ink sm:text-5xl">
          Clinicians you can trust
        </h1>
        <p className="mt-4 max-w-2xl text-muted">
          Loaded from your Supabase clinic database. Add more doctors in Admin /
          Table Editor anytime.
        </p>
        <DoctorsDirectory />
      </div>
    </div>
  );
}
