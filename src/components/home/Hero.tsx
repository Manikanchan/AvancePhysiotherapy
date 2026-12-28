import { ArrowRight } from "lucide-react";
import { Logo } from "@/components/brand/Logo";
import { Button } from "@/components/ui/Button";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { clinic } from "@/lib/clinic";

export function Hero() {
  return (
    <section className="relative min-h-[100svh] overflow-hidden hero-glow text-white">
      <div className="exercise-pattern absolute inset-0 opacity-70" aria-hidden />
      <div className="relative container-narrow flex min-h-[100svh] flex-col justify-center px-5 pb-20 pt-10 sm:px-8 lg:px-12">
        <div className="animate-fade-up max-w-2xl">
          <Logo light size="lg" className="mb-10" />
          <h1 className="font-display text-4xl leading-[1.1] tracking-tight sm:text-5xl lg:text-6xl">
            Physiotherapy that restores how you move
          </h1>
          <p className="animate-fade-up-delay mt-5 max-w-lg text-lg text-lilac/95 sm:text-xl">
            {clinic.tagline} Care led by {clinic.doctorPrimary}, with online
            booking and a private patient portal.
          </p>
          <div className="animate-fade-up-delay-2 mt-8 flex flex-wrap gap-3">
            <Button href="/book" variant="light" className="min-w-[10rem]">
              Book appointment
              <ArrowRight className="h-4 w-4" aria-hidden />
            </Button>
            <WhatsAppButton variant="ghost" className="text-white hover:bg-white/10" />
          </div>
        </div>

        <div
          className="animate-soft-float pointer-events-none absolute -right-8 bottom-16 hidden w-[min(42vw,420px)] lg:block"
          aria-hidden
        >
          <div className="rounded-[2.5rem] border border-white/15 bg-white/5 p-8 backdrop-blur-sm">
            <svg viewBox="0 0 320 280" className="h-auto w-full text-lilac">
              <path
                d="M40 160c40-70 80-70 120 0s80 70 120 0"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                opacity="0.5"
              />
              <path
                d="M110 70v70M150 70v70M90 105h80"
                fill="none"
                stroke="currentColor"
                strokeWidth="3"
                strokeLinecap="round"
                opacity="0.85"
              />
              <circle cx="240" cy="190" r="10" fill="currentColor" opacity="0.45" />
              <circle cx="70" cy="200" r="6" fill="currentColor" opacity="0.35" />
              <text
                x="160"
                y="250"
                textAnchor="middle"
                fill="white"
                fontSize="42"
                fontFamily="Georgia, serif"
                fontWeight="700"
                opacity="0.9"
              >
                AP
              </text>
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
}
