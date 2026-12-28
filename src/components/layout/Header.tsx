"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { Logo } from "@/components/brand/Logo";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

const links = [
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/doctors", label: "Doctors" },
  { href: "/contact", label: "Contact" },
];

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const onDark = pathname === "/";

  return (
    <header
      className={cn(
        "sticky top-0 z-50 border-b backdrop-blur-md",
        onDark
          ? "border-white/10 bg-plum/80 text-white"
          : "border-lilac/30 bg-mist/90 text-ink",
      )}
    >
      <div className="container-narrow flex items-center justify-between gap-4 px-5 py-3 sm:px-8">
        <Link href="/" className="shrink-0" onClick={() => setOpen(false)}>
          <Logo light={onDark} size="sm" />
        </Link>

        <nav className="hidden items-center gap-7 md:flex">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "text-sm font-medium transition hover:opacity-100",
                pathname === link.href
                  ? onDark
                    ? "text-white"
                    : "text-rebecca"
                  : onDark
                    ? "text-lilac/90 opacity-90"
                    : "text-muted",
              )}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-2 md:flex">
          <Button
            href="/login"
            variant={onDark ? "ghost" : "ghost"}
            className={onDark ? "text-white hover:bg-white/10" : undefined}
          >
            Login
          </Button>
          <Button href="/book" variant={onDark ? "light" : "primary"}>
            Book appointment
          </Button>
        </div>

        <button
          type="button"
          className="inline-flex rounded-full p-2 md:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open ? (
        <div
          className={cn(
            "border-t px-5 py-4 md:hidden",
            onDark ? "border-white/10 bg-plum" : "border-lilac/30 bg-mist",
          )}
        >
          <div className="flex flex-col gap-3">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="py-1 text-sm font-medium"
              >
                {link.label}
              </Link>
            ))}
            <Button href="/login" variant="secondary" className="w-full">
              Login
            </Button>
            <Button href="/book" className="w-full">
              Book appointment
            </Button>
          </div>
        </div>
      ) : null}
    </header>
  );
}
