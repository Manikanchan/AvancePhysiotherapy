"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/Button";
import type { Doctor } from "@/types/database";

export function DoctorsDirectory() {
  const [doctors, setDoctors] = useState<Doctor[]>([]);

  useEffect(() => {
    fetch("/api/catalog")
      .then((r) => r.json())
      .then((data) => setDoctors(data.doctors ?? []));
  }, []);

  return (
    <div className="mt-12 grid gap-8">
      {doctors.map((doctor) => (
        <article
          key={doctor.id}
          className="overflow-hidden rounded-[2rem] border border-lilac/40 bg-surface lg:grid lg:grid-cols-[280px_1fr]"
        >
          <div className="relative min-h-56 bg-plum p-8 text-white">
            <div className="exercise-pattern absolute inset-0 opacity-50" aria-hidden />
            <div className="relative flex h-full flex-col justify-end">
              <p className="font-display text-5xl opacity-90">AP</p>
              <p className="mt-2 text-sm text-lilac">Clinician</p>
            </div>
          </div>
          <div className="p-8 sm:p-10">
            <h2 className="font-display text-3xl text-ink">{doctor.name}</h2>
            <p className="mt-1 text-muted">{doctor.title}</p>
            <p className="mt-5 max-w-2xl leading-relaxed text-muted">
              {doctor.bio}
            </p>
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
              <Button href={`/book?doctor=${doctor.id}`}>
                Book with {doctor.name.split(" ").slice(-1)}
              </Button>
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}
