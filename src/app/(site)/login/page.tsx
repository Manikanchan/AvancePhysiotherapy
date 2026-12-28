import type { Metadata } from "next";
import Link from "next/link";
import { LoginForm } from "@/components/auth/LoginForm";

export const metadata: Metadata = { title: "Login" };

const portals = [
  {
    href: "/patient",
    role: "Patient",
    desc: "Forms, plan, exercises, private photos, history",
  },
  {
    href: "/doctor",
    role: "Doctor",
    desc: "Schedule, forms review, plans, exercises, photos, notes",
  },
  {
    href: "/staff",
    role: "Staff",
    desc: "Bookings, forms, exercises, waitlist, WhatsApp reminders",
  },
  {
    href: "/admin",
    role: "Admin",
    desc: "Doctors, services, analytics, clinic settings",
  },
];

export default function LoginPage() {
  return (
    <div className="section-pad">
      <div className="container-narrow max-w-xl">
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-rebecca">
          Login
        </p>
        <h1 className="mt-2 font-display text-4xl text-ink">Access your portal</h1>
        <p className="mt-3 text-muted">
          Sign in with Supabase Auth. New patients can create an account here.
        </p>

        <LoginForm />

        <div className="mt-8 grid gap-3">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-muted">
            Or open a portal directly (demo)
          </p>
          {portals.map((p) => (
            <Link
              key={p.href}
              href={p.href}
              className="rounded-2xl border border-lilac/40 bg-surface p-4 transition hover:border-rebecca/50"
            >
              <p className="font-semibold text-ink">{p.role}</p>
              <p className="text-sm text-muted">{p.desc}</p>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
