import { cn } from "@/lib/utils";

type LogoProps = {
  className?: string;
  showWordmark?: boolean;
  size?: "sm" | "md" | "lg";
  light?: boolean;
};

const sizes = {
  sm: { mark: "h-9 w-9 text-sm", word: "text-base" },
  md: { mark: "h-11 w-11 text-base", word: "text-lg" },
  lg: { mark: "h-16 w-16 text-xl", word: "text-2xl" },
};

export function Logo({
  className,
  showWordmark = true,
  size = "md",
  light = false,
}: LogoProps) {
  const s = sizes[size];

  return (
    <span className={cn("inline-flex items-center gap-3", className)}>
      <span
        className={cn(
          "relative inline-flex items-center justify-center overflow-hidden rounded-2xl font-display font-semibold tracking-tight shadow-[0_8px_24px_rgba(42,21,64,0.25)]",
          s.mark,
          light ? "bg-white text-rebecca" : "bg-rebecca text-white",
        )}
        aria-hidden
      >
        <svg
          className="pointer-events-none absolute inset-0 h-full w-full opacity-40"
          viewBox="0 0 64 64"
          fill="none"
        >
          <path
            d="M8 32c12-16 24-16 36 0s24 16 36 0"
            stroke="currentColor"
            strokeWidth="1.5"
            opacity="0.55"
            transform="translate(-12 0) scale(0.7)"
          />
          <path
            d="M22 18v16M30 18v16M18 26h16"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            opacity="0.7"
          />
          <circle cx="46" cy="40" r="2.5" fill="currentColor" opacity="0.55" />
        </svg>
        <span className="relative z-10">AP</span>
      </span>
      {showWordmark ? (
        <span className="leading-tight">
          <span
            className={cn(
              "block font-display font-semibold tracking-tight",
              s.word,
              light ? "text-white" : "text-ink",
            )}
          >
            Avance
          </span>
          <span
            className={cn(
              "block text-[0.65rem] font-medium uppercase tracking-[0.18em]",
              light ? "text-lilac" : "text-muted",
            )}
          >
            Physiotherapy
          </span>
        </span>
      ) : null}
    </span>
  );
}
