import { ArrowRight } from "lucide-react";
import { Logo } from "@/components/brand/Logo";
import { Button } from "@/components/ui/Button";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { clinic } from "@/lib/clinic";

type Props = {
  photoUrl?: string | null;
  photoAlt?: string;
};

function OrbitFigure({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 280 280" className={className} aria-hidden>
      <circle cx="118" cy="72" r="16" fill="white" />
      <path
        d="M118 90 C110 125 104 155 98 185"
        fill="none"
        stroke="white"
        strokeWidth="11"
        strokeLinecap="round"
      />
      <path
        d="M112 108 C88 92 62 70 42 48"
        fill="none"
        stroke="currentColor"
        strokeWidth="10"
        strokeLinecap="round"
      />
      <circle cx="42" cy="48" r="7" fill="#5eead4" />
      <path
        d="M110 120 L155 145"
        fill="none"
        stroke="currentColor"
        strokeWidth="10"
        strokeLinecap="round"
      />
      <circle cx="155" cy="145" r="7" fill="#5eead4" />
      <path
        d="M98 185 L72 248"
        fill="none"
        stroke="white"
        strokeWidth="11"
        strokeLinecap="round"
      />
      <path
        d="M98 185 L138 248"
        fill="none"
        stroke="white"
        strokeWidth="11"
        strokeLinecap="round"
      />
      <path
        d="M188 245 V70"
        fill="none"
        stroke="white"
        strokeWidth="12"
        strokeLinecap="round"
      />
      <path
        d="M188 70 C238 70 258 105 258 138 C258 172 236 205 188 205"
        fill="none"
        stroke="white"
        strokeWidth="12"
        strokeLinecap="round"
      />
      <circle cx="258" cy="138" r="7" fill="#5eead4" />
    </svg>
  );
}

export function Hero({ photoUrl, photoAlt }: Props) {
  return (
    <section className="relative min-h-[100svh] overflow-hidden hero-glow text-white">
      {photoUrl ? (
        <>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={photoUrl}
            alt=""
            aria-hidden
            className="absolute inset-0 h-full w-full scale-105 object-cover object-[center_16%] animate-hero-ken sm:object-[center_20%]"
          />
          <div
            className="absolute inset-0 bg-[linear-gradient(180deg,rgba(12,6,24,0.55)_0%,rgba(12,6,24,0.2)_32%,rgba(12,6,24,0.55)_58%,rgba(12,6,24,0.96)_100%)] sm:hidden"
            aria-hidden
          />
          <div
            className="absolute inset-0 hidden bg-gradient-to-r from-plum via-plum/92 to-plum/45 sm:block"
            aria-hidden
          />
          <div
            className="absolute inset-0 hidden bg-gradient-to-t from-plum via-transparent to-plum/50 sm:block"
            aria-hidden
          />
        </>
      ) : (
        <>
          <div className="futuristic-grid absolute inset-0" aria-hidden />
          <div
            className="exercise-pattern absolute inset-0 opacity-40"
            aria-hidden
          />
          <div className="hero-scan" aria-hidden />
        </>
      )}
      <div className="hero-vignette" aria-hidden />

      <div
        className="animate-pulse-soft pointer-events-none absolute left-[-10%] top-[18%] h-64 w-64 rounded-full bg-signal/10 blur-3xl sm:h-80 sm:w-80"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute right-[-5%] top-[10%] h-72 w-72 rounded-full bg-rebecca/35 blur-3xl sm:h-[26rem] sm:w-[26rem]"
        aria-hidden
      />

      <div className="relative container-narrow flex min-h-[100svh] flex-col justify-end px-4 pb-28 pt-24 sm:justify-center sm:px-8 sm:pb-28 sm:pt-14 lg:px-12">
        <div className="animate-fade-up relative z-10 max-w-xl lg:max-w-2xl">
          <Logo
            light
            size="lg"
            className="mb-5 drop-shadow-[0_8px_24px_rgba(0,0,0,0.35)] sm:mb-11 [&>svg]:h-[3.2rem] [&>svg]:w-[3.2rem] sm:[&>svg]:h-[5rem] sm:[&>svg]:w-[5rem]"
          />

          <div
            className="mb-5 h-px w-14 bg-gradient-to-r from-signal to-transparent sm:mb-0 sm:hidden"
            aria-hidden
          />

          <h1 className="font-display text-[2.45rem] leading-[1.04] tracking-[-0.048em] sm:text-5xl lg:text-[4.1rem]">
            Move with precision.
            <span className="mt-1.5 block text-lilac/95 sm:mt-0 sm:inline sm:text-inherit">
              {" "}
              Recover with purpose.
            </span>
          </h1>
          <p className="animate-fade-up-delay mt-4 max-w-[19.5rem] text-[1rem] leading-[1.55] text-lilac/92 sm:mt-6 sm:max-w-md sm:text-lg">
            {clinic.tagline} {clinic.heroSupport}
          </p>

          <div className="animate-fade-up-delay-2 mt-7 sm:mt-11">
            <div className="mobile-hero-cta flex w-full flex-col gap-2 sm:contents sm:gap-0">
              <Button
                href="/book"
                variant="light"
                className="tap-smooth w-full border border-signal/35 sm:w-auto sm:min-w-[11rem]"
              >
                {clinic.bookCta}
                <ArrowRight className="h-4 w-4" aria-hidden />
              </Button>
              <WhatsAppButton
                variant="ghost"
                className="tap-smooth w-full border border-white/20 text-white hover:bg-white/10 sm:mt-0 sm:w-auto"
              />
            </div>
          </div>
        </div>

        {!photoUrl ? (
          <div
            className="pointer-events-none absolute inset-y-[10%] right-[-8%] hidden w-[48%] max-w-[540px] lg:block"
            aria-hidden
          >
            <div className="relative mx-auto aspect-square w-full">
              <div className="animate-orbit absolute inset-[8%] rounded-full border border-dashed border-white/15" />
              <div className="animate-orbit-rev absolute inset-[18%] rounded-full border border-signal/25" />
              <div className="glass-panel absolute inset-[22%] flex items-center justify-center rounded-full">
                <OrbitFigure className="h-[72%] w-[72%] text-lilac" />
              </div>
            </div>
          </div>
        ) : (
          <span className="sr-only">{photoAlt ?? "Clinic care"}</span>
        )}
      </div>
    </section>
  );
}
