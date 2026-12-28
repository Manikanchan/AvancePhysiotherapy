import type { Metadata } from "next";
import { Button } from "@/components/ui/Button";
import { clinic } from "@/lib/clinic";

export const metadata: Metadata = { title: "About" };

export default function AboutPage() {
  return (
    <div className="section-pad">
      <div className="container-narrow max-w-3xl">
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-rebecca">
          About Avance
        </p>
        <h1 className="mt-2 font-display text-4xl text-ink sm:text-5xl">
          A physiotherapy clinic designed for clarity
        </h1>
        <div className="prose-clinic mt-8 space-y-5 text-base">
          <p>
            {clinic.name} exists to make recovery straightforward: precise
            assessment, honest timelines, and a digital experience that keeps
            your history, exercises, and appointments in one place.
          </p>
          <p>
            Led by {clinic.doctorPrimary}, Avance combines hands-on clinical care
            with modern clinic tools—booking, reminders, treatment plans, and
            patient portals—without forcing you to manage servers or complex
            software.
          </p>
          <p>
            As the practice grows, new doctors can be added from the admin
            console. Schedules, packages, and patient records scale with the
            team.
          </p>
        </div>
        <div className="mt-10 flex flex-wrap gap-3">
          <Button href="/book">Book appointment</Button>
          <Button href="/doctors" variant="secondary">
            Meet {clinic.doctorPrimary}
          </Button>
        </div>
      </div>
    </div>
  );
}
