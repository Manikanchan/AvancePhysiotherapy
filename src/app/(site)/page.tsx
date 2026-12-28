import Link from "next/link";
import { Activity, CalendarCheck2, ClipboardList, Shield } from "lucide-react";
import { Hero } from "@/components/home/Hero";
import { Button } from "@/components/ui/Button";
import { clinic, doctorsSeed, servicesSeed } from "@/lib/clinic";

const pillars = [
  {
    icon: CalendarCheck2,
    title: "Easy booking",
    body: "Choose a service and slot online. We confirm before you visit.",
  },
  {
    icon: ClipboardList,
    title: "Patient history",
    body: "Visits, notes, exercises, and plans stay in one private portal.",
  },
  {
    icon: Activity,
    title: "Guided recovery",
    body: "Exercise prescriptions and progress tracking between sessions.",
  },
  {
    icon: Shield,
    title: "Clinic-grade privacy",
    body: "Role-based access for patients, staff, doctors, and admin.",
  },
];

export default function HomePage() {
  const doctor = doctorsSeed[0];

  return (
    <>
      <Hero />

      <section className="section-pad bg-mist">
        <div className="container-narrow">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-rebecca">
            Why Avance
          </p>
          <h2 className="mt-2 max-w-xl font-display text-3xl text-ink sm:text-4xl">
            Healthcare clarity without the clinic chaos
          </h2>
          <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {pillars.map((item) => (
              <div key={item.title} className="border-t border-lilac/50 pt-5">
                <item.icon className="h-6 w-6 text-rebecca" aria-hidden />
                <h3 className="mt-3 font-display text-xl text-ink">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{item.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad bg-surface">
        <div className="container-narrow grid items-center gap-12 lg:grid-cols-2">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-rebecca">
              Lead clinician
            </p>
            <h2 className="mt-2 font-display text-3xl text-ink sm:text-4xl">
              {doctor.name}
            </h2>
            <p className="mt-1 text-muted">{doctor.title}</p>
            <p className="mt-5 leading-relaxed text-muted">{doctor.bio}</p>
            <ul className="mt-5 flex flex-wrap gap-2">
              {doctor.specialties.map((s) => (
                <li
                  key={s}
                  className="rounded-full bg-lilac-soft px-3 py-1 text-xs font-semibold text-plum"
                >
                  {s}
                </li>
              ))}
            </ul>
            <div className="mt-8">
              <Button href="/doctors">Meet the team</Button>
            </div>
          </div>
          <div className="relative overflow-hidden rounded-[2rem] bg-plum p-8 text-white sm:p-10">
            <div className="exercise-pattern absolute inset-0 opacity-40" aria-hidden />
            <div className="relative">
              <p className="font-display text-2xl">Growing with you</p>
              <p className="mt-3 text-lilac/90">
                Avance is built for more than one clinician. Add new doctors from
                admin when someone joins—schedules, bookings, and records stay
                organised.
              </p>
              <p className="mt-6 text-sm text-lilac">
                Currently accepting patients with {clinic.doctorPrimary}.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section-pad bg-mist">
        <div className="container-narrow">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-rebecca">
                Services
              </p>
              <h2 className="mt-2 font-display text-3xl text-ink">Care that fits your recovery</h2>
            </div>
            <Link href="/services" className="text-sm font-semibold text-rebecca hover:underline">
              View all services
            </Link>
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {servicesSeed.slice(0, 4).map((service) => (
              <div
                key={service.id}
                className="rounded-3xl border border-lilac/40 bg-surface p-6 transition hover:border-rebecca/40"
              >
                <div className="flex items-start justify-between gap-3">
                  <h3 className="font-display text-xl text-ink">{service.name}</h3>
                  <span className="text-sm text-muted">{service.durationMin} min</span>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-muted">
                  {service.description}
                </p>
              </div>
            ))}
          </div>
          <div className="mt-10">
            <Button href="/book">Book your first visit</Button>
          </div>
        </div>
      </section>
    </>
  );
}
