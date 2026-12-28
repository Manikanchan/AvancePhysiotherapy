"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Logo } from "@/components/brand/Logo";
import { createClient, isSupabaseConfigured } from "@/lib/supabase/client";
import { cn } from "@/lib/utils";

type NavItem = { href: string; label: string };

type Props = {
  title: string;
  roleLabel: string;
  nav: NavItem[];
  children: React.ReactNode;
};

export function PortalShell({ title, roleLabel, nav, children }: Props) {
  const pathname = usePathname();
  const router = useRouter();

  async function signOut() {
    if (isSupabaseConfigured()) {
      const supabase = createClient();
      await supabase.auth.signOut();
    }
    router.push("/login");
    router.refresh();
  }

  return (
    <div className="min-h-screen bg-mist">
      <div className="border-b border-lilac/30 bg-surface">
        <div className="container-narrow flex flex-wrap items-center justify-between gap-4 px-5 py-4 sm:px-8">
          <div className="flex items-center gap-4">
            <Link href="/">
              <Logo size="sm" />
            </Link>
            <div className="hidden h-8 w-px bg-lilac/40 sm:block" />
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-rebecca">
                {roleLabel}
              </p>
              <h1 className="font-display text-xl text-ink">{title}</h1>
            </div>
          </div>
          <div className="flex items-center gap-3 text-sm">
            <Link href="/login" className="font-medium text-muted hover:text-rebecca">
              Switch
            </Link>
            <button
              type="button"
              onClick={signOut}
              className="font-medium text-muted hover:text-rebecca"
            >
              Sign out
            </button>
          </div>
        </div>
        <nav className="container-narrow flex gap-1 overflow-x-auto px-5 pb-3 sm:px-8">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "whitespace-nowrap rounded-full px-4 py-1.5 text-sm font-medium transition",
                pathname === item.href
                  ? "bg-rebecca text-white"
                  : "text-muted hover:bg-lilac-soft hover:text-ink",
              )}
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
      <div className="container-narrow px-5 py-8 sm:px-8">{children}</div>
    </div>
  );
}
