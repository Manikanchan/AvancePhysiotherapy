import type { Metadata } from "next";
import { Mail, MapPin, Phone } from "lucide-react";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { Button } from "@/components/ui/Button";
import { clinic } from "@/lib/clinic";

export const metadata: Metadata = { title: "Contact" };

export default function ContactPage() {
  return (
    <div className="section-pad">
      <div className="container-narrow grid gap-12 lg:grid-cols-2">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-rebecca">
            Contact
          </p>
          <h1 className="mt-2 font-display text-4xl text-ink sm:text-5xl">
            Talk to the clinic
          </h1>
          <p className="mt-4 text-muted">
            Prefer WhatsApp for quick questions. Use email for reports or formal
            requests. Booking online is fastest for new appointments.
          </p>
          <ul className="mt-8 space-y-4 text-sm text-ink">
            <li className="flex gap-3">
              <MapPin className="mt-0.5 h-5 w-5 text-rebecca" aria-hidden />
              <span>
                {clinic.address}
                <br />
                {clinic.city}
              </span>
            </li>
            <li className="flex gap-3">
              <Phone className="mt-0.5 h-5 w-5 text-rebecca" aria-hidden />
              <span>{clinic.phoneDisplay}</span>
            </li>
            <li className="flex gap-3">
              <Mail className="mt-0.5 h-5 w-5 text-rebecca" aria-hidden />
              <a href={`mailto:${clinic.email}`} className="hover:text-rebecca">
                {clinic.email}
              </a>
            </li>
          </ul>
          <div className="mt-8 flex flex-wrap gap-3">
            <WhatsAppButton />
            <Button href="/book" variant="primary">
              Book online
            </Button>
          </div>
        </div>

        <div className="rounded-[2rem] bg-plum p-8 text-white sm:p-10">
          <div className="exercise-pattern -m-8 mb-6 h-28 rounded-t-[2rem] opacity-50 sm:-m-10 sm:mb-8" />
          <h2 className="font-display text-2xl">Clinic hours</h2>
          <ul className="mt-5 space-y-3 text-lilac">
            {clinic.hours.map((h) => (
              <li key={h.day} className="flex justify-between gap-4 border-b border-white/10 pb-3 text-sm">
                <span className="text-white">{h.day}</span>
                <span>{h.time}</span>
              </li>
            ))}
          </ul>
          <p className="mt-6 text-sm text-lilac/80">
            Timezone: {clinic.timezone}. Update contact details in{" "}
            <code className="text-white">.env</code> — no code change needed.
          </p>
        </div>
      </div>
    </div>
  );
}
