import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { Logo } from "@/components/brand/Logo";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { clinic } from "@/lib/clinic";

export function Footer() {
  return (
    <footer className="border-t border-lilac/30 bg-plum text-lilac-soft">
      <div className="container-narrow section-pad grid gap-10 md:grid-cols-[1.2fr_1fr_1fr]">
        <div>
          <Logo light showWordmark size="md" />
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-lilac/90">
            {clinic.tagline} Physiotherapy care with clear plans, careful
            tracking, and room to grow as more doctors join Avance.
          </p>
          <div className="mt-5">
            <WhatsAppButton variant="light" label="Chat on WhatsApp" />
          </div>
        </div>

        <div>
          <h3 className="font-display text-lg text-white">Explore</h3>
          <ul className="mt-4 space-y-2 text-sm">
            {[
              ["/about", "About"],
              ["/services", "Services"],
              ["/doctors", "Doctors"],
              ["/book", "Book"],
              ["/login", "Patient / staff login"],
            ].map(([href, label]) => (
              <li key={href}>
                <Link href={href} className="hover:text-white">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="font-display text-lg text-white">Visit</h3>
          <ul className="mt-4 space-y-3 text-sm text-lilac/90">
            <li className="flex gap-2">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
              <span>
                {clinic.address}
                <br />
                {clinic.city}
              </span>
            </li>
            <li className="flex gap-2">
              <Phone className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
              <span>{clinic.phoneDisplay}</span>
            </li>
            <li className="flex gap-2">
              <Mail className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
              <a href={`mailto:${clinic.email}`} className="hover:text-white">
                {clinic.email}
              </a>
            </li>
          </ul>
          <ul className="mt-4 space-y-1 text-sm text-lilac/80">
            {clinic.hours.map((h) => (
              <li key={h.day}>
                <span className="text-white/90">{h.day}:</span> {h.time}
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10 px-5 py-4 text-center text-xs text-lilac/70">
        © 2026 {clinic.name}. Built for easy, near-zero-cost maintenance.
      </div>
    </footer>
  );
}
